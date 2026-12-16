import bs4
import requests
import json
import random
import re


URL = "https://tds.wiki"

with open("versions.json", "r") as f:
    versions_sorted: list[str] = json.load(f)


def get_soup(url: str):
    response = requests.get(
        url,
        headers={"User-Agent": "Mozilla/5.0"}
    )
    response.raise_for_status()
    soup = bs4.BeautifulSoup(response.text, "lxml")
    return soup


def garbage_to_num(t: str, par):
    try:
        if par == "hp":
            t = t.replace(",", "")
            reg_ex = r"\d+"
        else:
            reg_ex = r"\d+(\.\d+)?"
        result = re.search(reg_ex, t)
        if par == "hp":
            return int(result.group())
        return float(result.group())
    except AttributeError:
        return 676767


def garbage_to_str(t: str):
    s = ''
    for i in t:
        if i.lower() in "qwertyuiopasdfghjklzxcvbnm -":
            s += i
    return s


def proccess_enemy(url: str):
    soup = get_soup(url)
    # print(str(soup)[:200])
    name_html = soup.find("h1", class_="firstHeading")
    # print(name_html)
    if name_html.find("span") is None:
        name = name_html.text
    else:
        name = name_html.find("span").text
    name = str(name)
    if "(" in url:
        name+= " "
        name += url[url.find("("):].replace("_", " ")
    print("Name:", name)
    content = soup.find("div", class_="mw-content-ltr")

    target_h2 = content.find("h2", string="History")
    if target_h2 is None:
        target_h2 = content.find("h2", string="Update History")
    if target_h2 is None:
        target_h2 = content.find("h2", string="Version History")
    version = target_h2.parent.find_next_sibling("div", class_="scroll-box")
    if version is None:
        version = target_h2.parent.find_next_sibling("ul")
    version = version.find("a").text
    version_check_regex = r"v\d+\.\d+$"
    result = re.search(version_check_regex, version)
    if result is not None:
        version += ".0"

    print("Version:", version)
    box = soup.select_one("#mw-content-text > div > aside")

    hp_spans = box.find("div", attrs={"data-source": "base_hp"}).find_all("span", attrs={"typeof": "mw:File"})
    hps = []
    for hp in hp_spans:
        hps.append(garbage_to_num(hp.next_sibling, "hp"))
    print("Hps:", hps)
    # print(box)
    try:
        speed = garbage_to_num(box.find("div", attrs={"data-source": "speed"}).find("span").next_sibling, "speed")
        print("Speed:", speed)
    except ValueError:
        speed = 676767
        print("Speed:", speed, "SIX SEVEEEEEEEEEN")

    attributes = [-1, -1, -1, -1]
    data_sources = ["hidden", "fly", "ghost", "lead"]
    for i in range(4):
        if "<br/>" in str(box.find("div", attrs={"data-source": data_sources[i]})):
            attributes[i] = 0
        elif "Yes" in str(box.find("div", attrs={"data-source": data_sources[i]})):
            attributes[i] = 1
        elif "No" in str(box.find("div", attrs={"data-source": data_sources[i]})):
            attributes[i] = -1
        else:
            attributes[i] = 0
    hidden, flying, ghost, lead = map(int, attributes)
    print("Hidden? Flying? Ghost? Lead?")
    print(hidden, flying, ghost, lead)
    # target_h3 = box.find("h3", string="Mode Appearance")
    # links = target_h3.find_next_sibling("div").find_all("a", recursive=False)
    # game_modes = []
    # for link in links:
    #     game_modes.append(link.get("title"))
    # print(game_modes)
    url_image = get_image(url)
    print("\n")
    return {"name": name,
            "version": version,
            "hp_values": hps,
            "speed": speed,
            "hidden": hidden,
            "flying": flying,
            "ghost": ghost,
            "lead": lead,
            # "race": "dremov",
            # "type": "dremov",
            # "game_modes": game_modes,
            "link": url,
            "image": url_image
            }

    # modes_html = box.find("div", attrs={"data-source":"mode_appearance"}).find_all("a")
    # modes = []
    # for mode in modes_html:
    #     if mode.find("span") is not None:
    #         modes.append(mode.find("span").text)
    #     else:
    #         modes.append(mode.text)
    # print(modes)


def scrape_enemies():
    soup = get_soup(f"{URL}/w/Enemies")
    contents = soup.find_all("div", class_="tabber__panel")
    tables = []
    for content in contents:
        if content.get("id") not in ["tabber-Normal_Gamemodes", "tabber-Arcade", "tabber-Sandbox_Only",
                                     "tabber-Event_Maps"]:
            continue
        if content.get("id") == "tabber-Sandbox_Only":
            is_sandbox = True
            is_event = False
        else:
            is_sandbox = False
            if content.get("id") == "tabber-Event_Maps":
                is_event = True
            else:
                is_event = False
        # print(content)
        divs_with_tables = content.find_all("div", class_="tabber__panel")
        for div in divs_with_tables:
            if is_sandbox:
                if div.get("id") == "tabber-Other":
                    continue
            if is_event:
                if div.get("id") in ["tabber-2020", "tabber-2019"]:
                    continue
            tbls = div.find_all("table", class_="empty-table")
            for tbl in tbls:
                tables.append(tbl)
    links = set()
    enemies = []
    for table in tables:
        for link in table.find_all("a"):
            if "/w/" in link.get("href"):
                links.add(f"{URL}{link.get("href")}")
    links = list(links)
    with open("links.json", "w") as f:
        json.dump(links, f)


def get_sorted_versions():
    soup = get_soup("https://tds.wiki/w/Update_Log")
    divs = soup.find_all("div", class_="mw-collapsible")
    ps = []
    for div in divs:
        ps_in_div = div.find_all("p")
        for p in ps_in_div:
            vers = p.text.split("\n")
            vers.pop(-1)
            print(vers)
            for i in vers:
                ps.append(i[:(i.find("•") - 1)])
    print(ps)
    sorted_vers = ps[::-1]
    return sorted_vers


def get_image(url):
    soup = get_soup(url)
    box = soup.select_one("#mw-content-text > div > aside")
    image = box.find("img", class_="pi-image-thumbnail")
    return f"https://tds.wiki{image.get('src')}"


def main():
    pass
if __name__ == '__main__':
    main()
