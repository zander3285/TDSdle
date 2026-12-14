
// ==========================================
// CONFIGURATION
// ==========================================

const Compares = Object.freeze({
    NO: "no",
    LOWER: "lower",
    HIGHER: "higher",
    LITTLE_LOWER: "little_lower",
    LITTLE_HIGHER: "little_higher",
    INTERSECTS: "intersects",
    MATCH: "match",
    EQUAL: "equal"
});


const versionsSorted = ["BETA v1.0.0", "BETA v1.0.1", 
    "BETA v1.1.0", "BETA v1.1.0a", "BETA v1.1.1",
    "BETA v1.2.0", "BETA v1.2.0a", "BETA v1.2.0b", "BETA v1.2.0c", "BETA v1.3.0", "BETA v1.3.0a", "BETA v1.3.0b", "BETA v1.3.0c",
    "BETA v1.4.0", "BETA v1.4.0a", "BETA v1.4.1", "BETA v1.4.2",
    "BETA v1.5.0", "BETA v1.5.1", "BETA v1.5.1a", 
    "BETA v1.6.0", "BETA v1.6.0a", "BETA v1.6.0b", "BETA v1.6.0c", "BETA v1.6.0d", "BETA v1.6.1", "BETA v1.6.2", 
    "BETA v1.7.0", "BETA v1.7.0a", "BETA v1.7.1", 
    "BETA v1.8.0", 
    "BETA v1.9.0", "BETA v1.9.1", "BETA v1.9.2", "BETA v1.9.3",
    "BETA v1.10.0", "BETA v1.10.0a", "BETA v1.10.0b", "BETA v1.10.0c", "BETA v1.10.0d",
    "Release v1.0.0", "Release v1.0.1", "Release v1.1.0", 
    "Release v1.1.0a", "Release v1.1.1", "Release v1.1.1a", "Release v1.1.1b", 
    "Release v1.2.0", "Release v1.2.0a", "Release v1.2.0b", 
    "Release v1.3.0", "Release v1.3.0a", "Release v1.3.0b", "Release v1.3.0c", 
    "Release v1.4.0", "Release v1.4.0a", "Release v1.4.1", 
    "Release v1.5.0", "Release v1.5.0a", "Release v1.5.0b", "Release v1.5.0c", "Release v1.5.1", "Release v1.5.1a", 
    "Release v1.6.0", "Release v1.6.0a", "Release v1.6.1", 
    "Release v1.7.0", "Release v1.7.1",
    "Release v1.8.0", "Release v1.8.1", "Release v1.8.1a", "Release v1.8.2", "Release v1.8.2a", 
    "Release v1.9.0", "Release v1.9.0a", "Release v1.9.0b", "Release v1.9.0c", "Release v1.9.0d", "Release v1.9.0e", 
    "Release v1.10.0", "Release v1.10.0a", "Release v1.10.0b", 
    "Release v1.11.0", "Release v1.11.1", "Release v1.11.2", "Release v1.11.2a", "Release v1.11.2b",

    "Hardcore Testing BETA", "Overhaul v1.0.0", 
    "Overhaul v1.1.0", "Overhaul v1.1.0a", "Overhaul v1.1.0b", 
    "Overhaul v1.1.1", "Overhaul v1.1.1a", "Overhaul v1.1.1b",  "Overhaul v1.1.1c", "Overhaul v1.1.1d", "Overhaul v1.1.1e", 
    "Overhaul v1.2.0", "Overhaul v1.2.0a", "Overhaul v1.2.0b", 
    "Overhaul v1.3.0", "Overhaul v1.3.0a", "Overhaul v1.3.0b", "Overhaul v1.3.0c",  "Overhaul v1.3.1", "Overhaul v1.3.1a", "Overhaul v1.3.1b", "Overhaul v1.3.1c", "Overhaul v1.3.1d", "Overhaul v1.3.1e",
    "Overhaul v1.4.0", "Overhaul v1.4.0a", "Overhaul v1.4.0b", "Overhaul v1.4.0c", "Overhaul v1.4.0d", "Overhaul v1.4.0e", "Overhaul v1.4.0f", "Overhaul v1.4.1", "Overhaul v1.4.1a", "Overhaul v1.4.1b", "Overhaul v1.4.1c", "Overhaul v1.4.1d",

    "v1.0.0", "v1.0.0a", "v1.0.0b", "v1.0.0c", "v1.0.0d", "v1.0.0e", "v1.0.0f", "v1.0.0g", "v1.0.0h", "v1.0.0i", "v1.0.0j", "v1.0.0k", "v1.0.0l", "v1.0.0m", "v1.0.0n", "v1.0.1", "v1.0.1a", "v1.0.2", "v1.0.2a", "v1.0.2b", "v1.0.2c", "v1.0.2d", 
    "v1.1.0", "v1.1.0a", "v1.1.0b", "v1.1.0c", "v1.1.0d", "v1.1.0e", "v1.1.0f", "v1.1.0g", "v1.1.0h", "v1.1.0i", "v1.1.0j", "v1.1.0k", 
    "v1.2.0", "v1.2.0a", "v1.2.0b", "v1.2.1", "v1.2.1a", "v1.2.2", "v1.2.2a", "v1.2.2b", "v1.2.3", "v1.2.3a", "v1.2.3b", "v1.2.4", "v1.2.4a", "v1.2.4b", "v1.2.4c", "v1.2.4d", "v1.2.4e", "v1.2.5", "v1.2.5a", "v1.2.5b", "v1.2.5c", "v1.2.5d", "v1.2.5e", "v1.2.5f", "v1.2.5g", 
    "v1.3.0", "v1.3.0a", "v1.3.0b", "v1.3.0c", "v1.3.1", "v1.3.1a", "v1.3.1b", "v1.3.2", "v1.3.2a", "v1.3.2b", "v1.3.2c", 
    "v1.4.0", "v1.4.0a","v1.4.0b", "v1.4.0c", "v1.4.0d", "v1.4.0e", "v1.4.2", "v1.4.2a", "v1.4.2b", "v1.4.2c","v1.4.2d", "v1.4.2e", "v1.4.2f", "v1.4.2g", 
    "v1.5.0", "v1.5.0a", "v1.5.0b", "v1.5.0c", "v1.5.0d", "v1.5.0e", 
    "v1.6.0", "v1.6.0a", "v1.6.0b", "v1.6.0c", "v1.6.0d", "v1.6.0e", "v1.6.0f", "v1.6.0g", "v1.6.0h", "v1.6.0i", "v1.6.0j", "v1.6.0k", "v1.6.1", "v1.6.1a", "v1.6.1b", "v1.6.2", "v1.6.2a", "v1.6.3", "v1.6.3a", "v1.6.3b", "v1.6.3c", "v1.6.3d", "v1.6.3e", "v1.6.3f", "v1.6.3g", "v1.6.4", "v1.6.4a", "v1.6.4b", 
    "v1.7.0", "v1.7.0a", "v1.7.1", "v1.7.1a", "v1.7.1b", "v1.7.2", "v1.7.2a", "v1.7.3", "v1.7.3a", "v1.7.5", "v1.7.5a", 
    "v1.8.0", "v1.8.0a", "v1.8.0b", "v1.8.0c", "v1.8.2", "v1.8.2a", "v1.8.2b", "v1.8.2c", "v1.8.2d", "v1.8.2e", "v1.8.2f", "v1.8.2g", "v1.8.2h", "v1.8.2i", "v1.8.4", "v1.8.4a", "v1.8.4b", "v1.8.5", "v1.8.5a", "v1.8.5b", "v1.8.5c", "v1.8.5d", 
    "v1.9.0", "v1.9.0a", "v1.9.0b", "v1.9.0c", "v1.9.0d", "v1.9.0e", "v1.9.0f", "v1.9.0g", "v1.9.0h", "v1.9.0i", "v1.9.0j", "v1.9.0k", "v1.9.0l", "v1.9.0m", "v1.9.0n", "v1.9.4", "v1.9.4a", "v1.9.4b", "v1.9.4c", "v1.9.4d", "v1.9.4e", 
    "v1.10.0", "v1.10.0a", 
    "v1.11.0", "v1.11.0a", "v1.11.0b", "v1.11.0c", "v1.11.0d", "v1.11.0e", "v1.11.0f", "v1.11.0e", 
    "v1.12.0", "v1.12.0a", "v1.12.0b", "v1.12.0c", 
    "v1.13.0", "v1.13.0a", "v1.13.0b", 
    "v1.14.0", "v1.14.0a", "v1.14.0b", 
    "v1.15.0", "v1.15.0a", "v1.15.0b", "v1.15.0c", "v1.15.0d", "v1.15.0e", 
    "v1.16.0", "v1.16.0a", "v1.16.0b", "v1.16.0c", "v1.16.0d", "v1.16.0e", 
    "v1.17.0", "v1.17.0a", "v1.17.0b", //??
    "v1.17.2", "v1.17.2a", "v1.17.2b", 
    "v1.18.0", "v1.18.0a", "v1.18.0b", "v1.18.0c", "v1.18.0d", "v1.18.4", "v1.18.4a", "v1.18.4b", "v1.18.4c", "v1.18.6", 
    "v1.19.0", "v1.19.0a", "v1.19.1", "v1.19.1a", "v1.19.2", "v1.19.2a", "v1.19.2b", 
    "v1.20.0", "v1.20.0a", "v1.20.0b", "v1.20.1", 
    "v1.21.0", "v1.21.1", "v1.21.2", "v1.21.3", "v1.21.4", "v1.21.5", "v1.21.6", "v1.21.7", "v1.21.8", "v1.21.9", "v1.21.9a", 
    "v1.22.0", "v1.22.1", "v1.22.1a", 
    "v1.23.0", "v1.23.0a", "v1.23.0b", "v1.23.1", "v1.23.2", "v1.23.2a", "v1.23.3", "v1.23.3a", "v1.23.4", "v1.23.4a", "v1.23.5", "v1.23.5a", "v1.23.6", "v1.23.8", "v1.23.9", 
    "v1.24.0", "v1.24.1", "v1.24.2", "v1.24.2a", "v1.24.2b", 
    "v1.25.0", "v1.25.1", "v1.25.1a", "v1.25.2", "v1.25.3", "v1.25.3a", "v1.25.4", "v1.25.4a", 
    "v1.26.0", "v1.26.0a", "v1.26.1", "v1.26.1a", "v1.26.1b", "v1.26.1c", "v1.26.2", "v1.26.3", 
    "v1.27.0", "v1.27.1", "v1.27.2", "v1.27.3", "v1.27.4", "v1.27.5", "v1.27.5a", "v1.27.6", "v1.27.6a", "v1.27.7", "v1.27.8", "v1.27.9", "v1.27.10", "v1.27.11", 
    "v1.28.0", "v1.28.1", "v1.28.2", "v1.28.3", "v1.28.4", "v1.28.5", "v1.28.6", "v1.28.7", 
    "v1.29.0", "v1.29.1", "v1.29.2", "v1.29.3", "v1.29.4", "v1.29.5", "v1.29.6", "v1.29.7", 
    "v1.30.0", "v1.30.1", "v1.30.2", 
    "v1.31.0", "v1.31.1", 
    "v1.32.0", "v1.32.1", "v1.32.2", "v1.32.2a", "v1.32.2b", "v1.32.2c", 
    "v1.33.0", "v1.33.0a", 
    "v1.34.0", "v1.34.1", "v1.34.2", "v1.34.3", "v1.34.4", "v1.34.5", 
    "v1.35.0", "v1.35.1", "v1.35.1a", "v1.35.1b", "v1.35.1c", "v1.35.2", "v1.35.3", 
    "v1.36.0", "v1.36.1", "v1.36.2", "v1.36.3", 
    "v1.37.0", "v1.37.1", "v1.37.2", "v1.37.3", 
    "v1.38.0", "v1.38.1", "v1.38.2", "v1.38.3", "v1.38.3a", "v1.38.4", "v1.38.4a", "v1.38.5", "v1.38.6", 
    "v1.39.0", "v1.39.1", "v1.39.2", "v1.39.3", "v1.39.3a", "v1.39.4", "v1.39.5", "v1.39.6", "v1.39.7", 
    "v1.40.0", "v1.40.0a", "v1.40.1", "v1.40.2", "v1.40.3", "v1.40.4", "v1.40.4a", "v1.40.4b", 
    "v1.41.0", "v1.41.1", "v1.41.2", "v1.41.3", "v1.41.4", "v1.41.4a", "v1.41.5", "v1.41.6", "v1.41.6a", "v1.41.6b", "v1.41.6c", "v1.41.6d", 
    "v1.42.0", "v1.42.0a", 
    "v1.43.0", "v1.43.1", "v1.43.1a", "v1.43.2", "v1.43.2a", "v1.43.2b", "v1.43.3", 
    "v1.44.0", "v1.44.0a", "v1.44.0b", 
    "v1.45.0", "v1.45.1", "v1.45.1a", "v1.45.1b", "v1.45.1c", "v1.45.1d", "v1.45.1e", 
    "v1.46.0", "v1.46.1", "v1.46.2", "v1.46.3", "v1.46.4", "v1.46.5", "v1.46.6", "v1.46.6a", "v1.46.7", "v1.46.8",
    "v1.47.0", "v1.47.1", "v1.47.1a", "v1.47.2", "v1.47.3", "v1.47.4", "v1.47.5", "v1.47.5a", "v1.47.5b", "v1.47.5c", "v1.47.6", "v1.47.6a", "v1.47.6b", "v1.47.6c", 
    "v1.48.1a", "v1.48.1", //??
    "v1.49.0", "v1.49.1", "v1.49.2", 
    "v1.50.0", "v1.50.0a", "v1.50.0b", "v1.50.1", "v1.50.1a", "v1.50.2", "v1.50.3", "v1.50.4", "v1.50.5", "v1.50.6", "v1.50.7", "v1.50.8", "v1.50.9", 
    "v1.51.0", "v1.51.0a", "v1.51.1", "v1.51.1a", 
    "v1.52.0", "v1.52.1", "v1.52.2", "v1.52.3", "v1.52.4", "v1.52.4a", "v1.52.4b", 
    "v1.53.0", "v1.53.1", "v1.53.2", "v1.53.3", "v1.53.3a", "v1.53.3b", "v1.53.4", "v1.53.4a", "v1.53.5", 
    "v1.54.0", "v1.54.1", 
    "v1.55.0", "v1.55.0a", 
    "v1.56.0", "v1.56.1", "v1.56.2", 
    "v1.57.0", "v1.57.1", "v1.57.2", "v1.57.3", "v1.57.4", "v1.57.5", "v1.57.6", "v1.57.7", "v1.57.8", "v1.57.8a", "v1.57.9", "v1.57.10", "v1.57.10a", 
    "v1.58.0", "v1.58.1", "v1.58.1a", 
    "v1.59.0", "v1.59.0a", "v1.59.1", "v1.59.2", "v1.59.3", "v1.59.4", "v1.59.5", "v1.59.6", "v1.59.6a", 
    "v1.60.0", "v1.60.0a", 
    "v1.61.0", "v1.61.1", "v1.61.2", "v1.61.3", "v1.61.4", "v1.61.5", "v1.61.6", "v1.61.6a", 
    "v1.62.0", "v1.62.1", "v1.62.1a", 
    "v1.63.0", "v1.63.0a", 
    "v1.64.0", "v1.64.0a", "v1.64.0b", "v1.65.0", 
    "v1.65.1", "v1.65.2", "v1.65.3", 
    "v1.66.0", "v1.66.1", "v1.66.1a", 
    "v1.67.0", "v1.67.0a", "v1.67.1", "v1.67.2", "v1.67.3", "v1.67.4", "v1.67.4a", "v1.67.4b", "v1.67.5", "v1.67.6", "v1.68.0", 
    "v1.68.0a", "release/v1.68.1", "v1.68.2", 
    "v1.69.0", "v1.69.1", "v1.69.2", "v1.69.2a", "v1.69.2b", 
    "v1.70.0", "v1.70.0a", "v1.70.0b", "v1.70.1", "v1.70.1a", 
    "v1.71.0", "v1.71.1", "v1.71.2", "v1.71.3", "v1.71.4", "v1.71.4a", "v1.71.5", "v1.71.5a", "v1.71.6", "v1.71.7", "v1.71.8", "v1.71.9", "v1.71.10", "v1.71.11", "v1.71.12", 
    "v1.72.0", "v1.72.1", "v1.72.1a", "v1.72.2", "v1.72.2a", 
    "v1.73.0", "v1.73.1", "v1.73.2", "v1.73.3", "v1.73.4", "v1.73.5", 
    "v1.74.0", "v1.74.0a", "v1.74.1", "v1.74.2", "v1.74.3", "v1.74.3a", "v1.74.3b", "v1.74.3c", "v1.74.3d", "v1.74.3e", "v1.74.3f", "v1.74.3g", 
    "v1.75.0", "v1.75.1", "v1.75.2", "v1.75.3", "v1.75.4", "v1.75.5", "v1.75.6", "v1.75.7", 
    "v1.76.0", "v1.76.0a", "v1.76.0b", "v1.76.1", "v1.76.2", "v1.76.2a", "v1.76.2b", "v1.76.2c", "v1.76.2d", "v1.76.3", "v1.76.4", "v1.76.4a", "v1.76.4b", 
    "v1.77.0", "v1.77.1", "v1.77.2", "v1.77.3", "v1.77.3a", "v1.77.3b", "v1.77.4", "v1.77.4a", "v1.77.5", "v1.77.5a", "v1.77.6", 
    "v1.78.0", "v1.78.0a", "v1.78.0b", "v1.78.0c", "v1.78.1", "v1.78.1a", "v1.78.1b", "v1.78.1c", 
    "v1.79.0", "v1.79.1", "v1.79.1a", "v1.80.0", "v1.80.1", 
    "v1.80.1a", "v1.80.1b", "v1.80.1c", "v1.80.1d", "v1.80.1e", 
    "v1.81.0", "v1.81.1", "v1.81.1a", "v1.81.1b", "v1.81.2", "v1.81.3", "v1.81.4", "v1.81.4a", 
    "v1.82.0", "v1.82.0a", "v1.82.0b", "v1.82.0c", "v1.82.0d", "v1.82.0e", "v1.82.1", "v1.82.2", "v1.82.2a", 
    "v1.83.0", "v1.83.0a", "v1.83.1", "v1.83.2", "v1.83.3", "v1.83.3a", "v1.83.4", "v1.83.5", "v1.83.6", "v1.83.7", "v1.83.7a", "v1.83.8", "v1.83.9", "v1.83.9a", "v1.83.9b", "v1.83.10", "v1.83.11", 
    "v1.84.0", "v1.84.1", "v1.84.1a", "v1.84.2", 
    "v1.85.0", "v1.85.1", "v1.85.1a", "v1.85.2", "v1.85.3", "v1.85.4", "v1.85.4a", "v1.85.4b", "v1.85.4c", 
    "v1.86.0", "v1.86.1", "v1.86.2", "v1.86.3", "v1.86.4", "v1.86.5", "v1.86.5a", 
    "v1.87.0", "v1.87.1", "v1.87.2", "v1.87.3", "v1.87.3a", "v1.87.3b", 
    "v1.88.0", "v1.88.1", "v1.88.1a", "v1.88.2", "v1.88.2a", "v1.88.2b", 
    "v1.89.0", "v1.89.0a", "v1.89.1", "v1.89.2", "v1.89.3", "v1.89.4", "v1.89.5", "v1.89.6", "v1.89.7", "v1.89.7a", 
    "v1.90.0", "v1.90.0a", "v1.90.1", "v1.90.1a", "v1.90.1b", 
    "v1.91.0", "v1.91.1", "v1.91.2", "v1.91.3", "v1.91.4", "v1.91.4a", "v1.91.5", "v1.91.6", 
    "v2.0.0", "v2.0.0a", "v2.0.1", "v2.0.2", "v2.0.3", "v2.0.4", "v2.0.5", "v2.0.6", "v2.0.6a", "v2.0.7", "v2.0.7a", "v2.0.8", "v2.0.9", 
    "v2.1.0", "v2.1.1", "v2.1.1a", "v2.1.2", "v2.1.3", "v2.1.4", "v2.1.5", "v2.1.6", 
    "v2.2.0", "v2.2.1", "v2.2.1a", "v2.2.2", "v2.2.3", "v2.2.4", "v2.2.5", 
    "v2.3.0", "v2.3.1", "v2.3.2", "v2.3.3", "v2.3.3a", "v2.3.4", "v2.3.5", 
    "v2.4.0", "v2.4.1", "v2.4.2", "v2.4.2a", "v2.4.3", 
    "v2.5.0", "v2.5.1", "v2.5.2", 
    "v2.6.0", "v2.6.1", 
    "v2.7.0", "v2.7.1", "v2.7.2", 
    "v2.8.0", "v2.8.0a", "v2.8.1", "v2.8.2", "v2.8.2", 
    "v2.9.0", "v2.9.1", "v2.9.1a", 
    "v2.10.0", "v2.10.1", "v2.10.2", "v2.10.3", 
    "v2.11.0", "v2.11.1", "v2.11.2", 
    "v2.12.0", "v2.12.1", "v2.12.1a", 
    "v2.13.0", "v2.13.0a", 
    "v2.14.0", "v2.14.1", "v2.14.2", 
    "v2.15.0", 
    "v2.16.0", 
    "v2.17.3", "v2.17.2", "v2.17.1", "v2.17.0a", "v2.17.0", //?? reverse order?
    "v2.18.2", "v2.18.1", "v2.18.0", 
    "v2.19.1", "v2.19.0a", "v2.19.0", 
    "v2.20.5a", "v2.20.5", "v2.20.4", "v2.20.3", "v2.20.2", "v2.20.1", "v2.20.0a", "v2.20.0", 
    "v2.21.2", "v2.21.1a", "v2.21.1", "v2.21.0", 
    "v2.22.2", "v2.22.1", "v2.22.0"];
// i did it yay


let enemyImages = {};

const guessedEnemies = new Set();


// ==========================================
// DAILY ENEMY
// ==========================================

function getDay() {
    const date = new Date(Date.now());

    return date.toISOString().slice(0, 10);
}

function getDate() {
    const date = new Date(Date.now());

    return date.toISOString();
}


function getDailyEnemy(enemies) {
    const names = Object.keys(enemies).sort();

    // Deterministic hash
    const seedString = `TDS-dle-${getDay()}`;

    let hash = 2166136261;

    for (let i = 0; i < seedString.length; i++) {
        hash ^= seedString.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    const index = (hash >>> 0) % names.length;

    return {
        ...enemies[names[index]],
        name: names[index]
    };
}

function startNextInfiniteRound(enemies){
    const names = Object.keys(enemies).sort();

    // Deterministic hash
    const seedString = `TDS-dle-INF${getDate()}`;

    let hash = 2166136261;

    for (let i = 0; i < seedString.length; i++) {
        hash ^= seedString.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }

    const index = (hash >>> 0) % names.length;

    return {
        ...enemies[names[index]],
        name: names[index]
    };
}


function getRandomEnemy(enemies) {
    let names = Object.keys(enemies).filter(
        name => !usedInfiniteAnswers.has(name)
    );

    // Если все враги уже использованы, начинаем новый цикл
    if (names.length === 0) {
        usedInfiniteAnswers.clear();
        names = Object.keys(enemies);
    }

    if (names.length === 0) return null;

    const name = names[Math.floor(Math.random() * names.length)];
    usedInfiniteAnswers.add(name);

    return {
        ...enemies[name],
        name
    };
}



function getTimeUntilNextEnemy() {
    const now = Date.now();

    const date = new Date(now);

    const nextMidnight =
        Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate() + 1
        );

    return nextMidnight - now;
}


// ==========================================
// COMPARISON FUNCTIONS
// ==========================================

function compareVersion(user, game) {
    const indexUser = versionsSorted.indexOf(user);
    const indexGame = versionsSorted.indexOf(game);

    if (indexUser === -1 || indexGame === -1) {
        return Compares.NO;
    }

    if (indexGame - indexUser >= 15) return Compares.LOWER;
    if (indexGame - indexUser <= -15) return Compares.HIGHER;
    if (indexGame - indexUser == 0) return Compares.EQUAL;
    if (indexGame - indexUser > 0) return Compares.LITTLE_LOWER;
    if (indexGame - indexUser < 0) return Compares.LITTLE_HIGHER;
}


function compareHp(user, game) {
    const sortedUser = [...user].sort((a, b) => a - b);
    const sortedGame = [...game].sort((a, b) => a - b);

    // Exact equality
    if (
        JSON.stringify(sortedUser) ===
        JSON.stringify(sortedGame)
    ) {
        return Compares.EQUAL;
    }

    // At least one common value
    if (sortedUser.some(hp => sortedGame.includes(hp))) {
        return Compares.MATCH;
    }

    // Interval intersection
    if (
    sortedUser[0] <= sortedGame[sortedGame.length - 1] &&
    sortedGame[0] <= sortedUser[sortedUser.length - 1]
    ) {
        return Compares.INTERSECTS;
    }

    // Entire user interval is lower
    if (sortedUser[sortedUser.length - 1] < sortedGame[0]) {
        return Compares.LOWER;
    }

    return Compares.HIGHER;
}


function compareSpeed(user, game) {
    if (user < game) return Compares.LOWER;
    if (user > game) return Compares.HIGHER;

    return Compares.EQUAL;
}

function compareAttr(user, game) {
    if (user === game) return Compares.EQUAL
    return Compares.NO
}


// ==========================================
// RACE
// ==========================================

function compareRace(user, game) {
    if (arraysEqual(user, game)){ return Compares.EQUAL};

    if (user.some(race => game.includes(race))) {
        return Compares.MATCH;
    }

    return Compares.NO;
}

function arraysEqual(user, game) {
    if (user.length !== game.length) return false;

    const a = [...user].sort();
    const b = [...game].sort();

    return a.every((value, index) => value === b[index]);
}


// ==========================================
// GENERAL COMPARISON
// ==========================================

function compareEnemy(user, game) {
    return {
        version: compareVersion(user.version, game.version),
        hp: compareHp(user.hp_values, game.hp_values),
        speed: compareSpeed(user.speed, game.speed),
        hidden: compareAttr(user.hidden, game.hidden),
        flying: compareAttr(user.flying, game.flying),
        ghost: compareAttr(user.ghost, game.ghost),
        lead: compareAttr(user.lead, game.lead),
        race: compareRace(user.race, game.race)
    };
}


// ==========================================
// GAME
// ==========================================

let enemies = {};
let answer = null;
let attempts = 0;
let gameWon = false;

let gameMode = "daily";
const modeStates = {};
const usedInfiniteAnswers = new Set();

function saveCurrentModeState() {
    modeStates[gameMode] = {
        answer: answer,
        attempts: attempts,
        gameWon: gameWon,

        guessedEnemies: [...guessedEnemies],

        tableHTML: document.getElementById("guess-results").innerHTML,
        emptyState: document.getElementById("empty-state").style.display,

        inputValue: document.getElementById("enemy-input").value,
        guessStatus: document.getElementById("guess-status").textContent
    };
}

function restoreModeState(state) {
    answer = state.answer;
    attempts = state.attempts;
    gameWon = state.gameWon;

    guessedEnemies.clear();

    state.guessedEnemies.forEach(name => {
        guessedEnemies.add(name);
    });

    document.getElementById("guess-results").innerHTML = state.tableHTML;
    document.getElementById("empty-state").style.display = state.emptyState;

    document.getElementById("attempt-count").textContent = attempts;

    document.getElementById("enemy-input").value = state.inputValue;
    document.getElementById("guess-status").textContent = state.guessStatus;

    document.getElementById("enemy-input").disabled = gameWon;
    document.getElementById("guess-button").disabled = gameWon;

    const winMessage = document.getElementById("win-message");
    winMessage.hidden = !gameWon;

    if (gameWon) {
        document.getElementById("win-enemy-name").textContent = answer.name;
        document.getElementById("win-attempts").textContent = attempts;
    }

    document.getElementById("next-enemy-button").hidden =
        !gameWon || gameMode !== "infinite";
}

function updateModeUI() {
    const dailyButton = document.getElementById("daily-mode-button");
    const infiniteButton = document.getElementById("infinite-mode-button");
    const countdownSection = document.querySelector(".countdown-section");
    const dateLabel = document.getElementById("daily-date");

    dailyButton?.classList.toggle("active", gameMode === "daily");
    infiniteButton?.classList.toggle("active", gameMode === "infinite");

    if (countdownSection) {
        countdownSection.hidden = gameMode === "infinite";
    }

    if (dateLabel && gameMode === "infinite") {
        dateLabel.textContent = "INFINITE MODE";
    }
}

function resetRound(nextAnswer) {
    if (!nextAnswer) return;

    answer = nextAnswer;
    attempts = 0;
    gameWon = false;
    guessedEnemies.clear();

    document.getElementById("attempt-count").textContent = "0";
    document.getElementById("guess-results").replaceChildren();
    document.getElementById("empty-state").style.display = "";
    document.getElementById("win-message").hidden = true;
    document.getElementById("guess-status").textContent = "";

    const input = document.getElementById("enemy-input");
    const guessButton = document.getElementById("guess-button");

    input.value = "";
    input.disabled = false;
    guessButton.disabled = false;

    const nextButton = document.getElementById("next-enemy-button");
    if (nextButton) nextButton.hidden = true;

    input.focus();

    console.log(`${gameMode} enemy:`, answer.name);
}

function setGameMode(mode) {
    if (mode !== "daily" && mode !== "infinite") return;
    if (gameMode === mode || Object.keys(enemies).length === 0) return;

    saveCurrentModeState();

    gameMode = mode;

    if (modeStates[mode]) {
        restoreModeState(modeStates[mode]);
    } else {
        const nextAnswer = mode === "daily"
            ? getDailyEnemy(enemies)
            : getRandomEnemy(enemies);
        resetRound(nextAnswer);
    }
    updateModeUI();
}


function startNextInfiniteRound() {
    if (gameMode !== "infinite" || !gameWon) return;

    resetRound(getRandomEnemy(enemies));
}


async function initGame() {
    try {
        const [enemiesResponse, imagesResponse] = await Promise.all([
            fetch("data/enemies.json"),
            fetch("data/enemy_images.json")
        ]);

        if (!enemiesResponse.ok || !imagesResponse.ok) {
            throw new Error("Failed to load JSON files");
        }

        enemies = await enemiesResponse.json();
        enemyImages = await imagesResponse.json();

        if (Object.keys(enemies).length === 0) {
            throw new Error("Enemy database is empty");
        }

        answer = gameMode === "daily"
            ? getDailyEnemy(enemies)
            : getRandomEnemy(enemies);
        activeDate = getDate();

        setupAutocomplete();
        updateTimer();
        updateModeUI();

        setInterval(updateTimer, 1000);
        guessedEnemies.clear();

    } catch (error) {
        console.error(error);

        document.getElementById("guess-status").textContent =
            "FAILED TO LOAD DATA";
    }
}


// ==========================================
// GUESS HANDLING
// ==========================================

function makeGuess() {
    if (gameWon || !answer) return;

    const input = document.getElementById("enemy-input");
    const name = input.value.trim();

    if (!name) return;

    if (!Object.hasOwn(enemies, name)) {
        document.getElementById("guess-status").textContent =
            "Unkown enemy!";
        return;
    }

    if (guessedEnemies.has(name)) {
        document.getElementById("guess-status").textContent =
            "Already guessed!";
        return;
    }

    document.getElementById("guess-status").textContent = "";

    guessedEnemies.add(name);

    const user = {
        name,
        ...enemies[name]
    };

    user.hp_values.sort((a, b) => a - b);

    const result = compareEnemy(user, answer);

    attempts++;

    addGuessToTable(user, result);

    document.getElementById("attempt-count").textContent = attempts;
    // document.getElementById("guess-status").textContent =
    //     `${attempts} ${attempts === 1 ? "GUESS" : "GUESSES"}`;

    input.value = "";
    input.focus();

    if (name === answer.name) {
        winGame();
    }
}


// ==========================================
// TABLE RENDERING
// ==========================================

function createResultCell(value, result) {
    const td = document.createElement("td");

    td.classList.add(result);

    const content = document.createElement("span");
    content.className = "cell-content";
    content.textContent = value;

    td.appendChild(content);

    if (result === Compares.LOWER || result === Compares.HIGHER || result === Compares.LITTLE_HIGHER || result === Compares.LITTLE_LOWER) {
        const arrow = document.createElement("span");
        arrow.className = "direction-arrow";

        td.appendChild(arrow);
    }

    return td;
}

function formatAttribute(value) {
    const labels = {
        [-1]: "No",
        [0]: "Partial",
        [1]: "Yes"
    };

    return labels[value] ?? "Unknown";
}


function addGuessToTable(user, result) {
    const tbody = document.getElementById("guess-results");

    const row = document.createElement("tr");

    // Image
    const imageCell = document.createElement("td");
    imageCell.className = "image-cell";

    const imageUrl = enemyImages[user.name];
    const wikiUrl = user.link;

    const link = document.createElement("a");
    link.href = wikiUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = `Open ${user.name} on TDS Wiki`;

    if (imageUrl) {
        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = user.name;
        img.className = "enemy-image";
        img.loading = "lazy";
        img.decoding = "async";

        img.onerror = () => {
            link.replaceWith(createImagePlaceholder(user.name));
        };

        link.appendChild(img);
    } else {
        link.appendChild(createImagePlaceholder(user.name));
    }

    imageCell.appendChild(link);
    row.appendChild(imageCell);

    // Version
    row.appendChild(createResultCell(
        user.version,
        result.version
    ));

    // HP
    row.appendChild(createResultCell(
        user.hp_values.join(", "),
        result.hp
    ));

    // Speed
    row.appendChild(createResultCell(
        user.speed,
        result.speed
    ));

    // Attributes


    row.appendChild(createResultCell(
        formatAttribute(user.hidden),
        result.hidden
    ));

    row.appendChild(createResultCell(
        formatAttribute(user.flying),
        result.flying
    ));

    row.appendChild(createResultCell(
        formatAttribute(user.ghost),
        result.ghost
    ));

    row.appendChild(createResultCell(
        formatAttribute(user.lead),
        result.lead
    ));

    // Race
    row.appendChild(createResultCell(
        user.race ?? "None",
        result.race
    ));

    // Newest guesses appear first
    tbody.prepend(row);

    // Animate cells from left to right
    const cells = row.querySelectorAll("td");

    cells.forEach((cell, index) => {
        // Запоминаем итоговый цвет клетки из существующих CSS-стилей
        const resultColor = getComputedStyle(cell).backgroundColor;

        const delay = (index-1) * 500;

        cell.style.setProperty("--reveal-color", resultColor);
        cell.style.setProperty("--reveal-delay", `${delay}ms`);
        cell.style.animationDelay = `${delay}ms`;

        cell.classList.add("reveal-cell");
    });

    

    document.getElementById("empty-state").style.display = "none";
}


function createImagePlaceholder(name) {
    const placeholder = document.createElement("div");

    placeholder.className = "enemy-image-placeholder";
    placeholder.textContent = name.slice(0, 2).toUpperCase();

    return placeholder;
}


// ==========================================
// WIN
// ==========================================

function winGame() {
    gameWon = true;

    const input = document.getElementById("enemy-input");
    const button = document.getElementById("guess-button");

    input.disabled = true;
    button.disabled = true;

    const winMessage = document.getElementById("win-message");

    winMessage.hidden = false;
    const nextButton = document.getElementById("next-enemy-button");

    if (nextButton) {
        nextButton.hidden = gameMode !== "infinite";
    }

    document.getElementById("win-enemy-name").textContent =
        answer.name;

    document.getElementById("win-attempts").textContent =
        attempts;
}


// ==========================================
// AUTOCOMPLETE
// ==========================================

function setupAutocomplete() {
    const input = document.getElementById("enemy-input");
    const list = document.getElementById("autocomplete-list");

    const names = Object.keys(enemies).sort();

    function hideList() {
        list.classList.remove("active");
        list.replaceChildren();
    }

    function showSuggestions() {
        const query = input.value.trim().toLowerCase();

        // Не показываем подсказки, если поле пустое
        if (!query) {
            hideList();
            return;
        }

        // Ищем совпадения
        const matches = names
        .filter(name => name.toLowerCase().includes(query))
        .sort((a, b) => {
            const aStarts = a.toLowerCase().startsWith(query);
            const bStarts = b.toLowerCase().startsWith(query);

            return Number(bStarts) - Number(aStarts);
        })
        .slice(0, 5);

        list.replaceChildren();

        if (matches.length === 0) {
            hideList();
            return;
        }

        matches.forEach(name => {
            const item = document.createElement("button");

            item.type = "button";
            item.className = "autocomplete-item";
            item.textContent = name;

            item.addEventListener("mousedown", event => {
                // Не даём input потерять фокус до выбора
                event.preventDefault();

                input.value = name;
                hideList();
                input.focus();
            });

            list.appendChild(item);
        });

        list.classList.add("active");
    }

    input.addEventListener("input", showSuggestions);

    input.addEventListener("blur", () => {
        // Небольшая задержка позволяет выбрать подсказку
        setTimeout(hideList, 100);
    });

    input.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            hideList();
        }
    });
}
    // const datalist = document.getElementById("enemy-options");

    // Object.keys(enemies).sort().forEach(name => {
    //     const option = document.createElement("option");

    //     option.value = name;
    //     datalist.appendChild(option);
    // });
// }


// ==========================================
// COUNTDOWN
// ==========================================

function updateTimer() {
    const remaining = getTimeUntilNextEnemy();

    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    document.getElementById("countdown").textContent =
        [hours, minutes, seconds]
            .map(value => String(value).padStart(2, "0"))
            .join(":");

    if (gameMode === "daily") {
        document.getElementById("daily-date").textContent =
            `DAILY CHALLENGE · ${getDate()}`;
    }
}


// ==========================================
// EVENT LISTENERS
// ==========================================

document.getElementById("guess-button")
    .addEventListener("click", makeGuess);

document.getElementById("daily-mode-button")
    .addEventListener("click", () => setGameMode("daily"));

document.getElementById("infinite-mode-button")
    .addEventListener("click", () => setGameMode("infinite"));

document.getElementById("next-enemy-button")
    ?.addEventListener("click", startNextInfiniteRound);

document.getElementById("enemy-input")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            makeGuess();
        }
    });


initGame();
