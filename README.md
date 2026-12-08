# Tropicarto

**An interactive tropical cyclone atlas.**

Tropicarto is a web-based application for exploring historical tropical cyclones through interactive maps, best-track datasets, and agency-specific intensity classifications.

## Features

- Interactive tropical cyclone track visualization
- Storm browsing by basin and year
- Intensity-colored tracks and observation markers
- Directional track arrows
- Detailed storm and observation information
- Chronological storm catalog
- Agency-specific intensity scales
- Satellite imagery basemap
- Responsive dark-mode interface

## Data Sources

Currently supported:

- **India Meteorological Department (IMD)** - North Indian Ocean best-track data (1982–2026)

Support for additional tropical cyclone basins and meteorological agencies is planned.

## Tech Stack

- React
- TypeScript
- Vite
- Mantine
- Leaflet
- React Leaflet
- Esri World Imagery

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Roadmap

- Additional basins and data sources
- Storm selection and comparison
- Track animation

## Motivation

The India Meteorological Department (IMD) maintains and publicly releases decades of valuable tropical cyclone best-track data. While its Cyclone eAtlas provides a platform for exploring this information, it requires users to register and log in.

I believe that scientific data collected by publicly funded institutions should be as accessible as possible, with minimal barriers to exploration, education and research.

**Public data should not merely be available. It should be accessible, usable, and understandable.**

Tropicarto was born out of this belief — an independent, open-source effort to make historical tropical cyclone data accessible through a modern, intuitive and interactive platform.

While IMD's best-track data serves as the starting point, Tropicarto ultimately aims to bring together tropical cyclone datasets from meteorological agencies around the world.

No accounts. No subscriptions. No paywalls. Just data, maps and science.
- Advanced filtering and search
- Historical cyclone statistics
- Season summaries

## Contributions

Tropicarto is currently an independently developed and maintained project. While pull requests are not being accepted at this time, community feedback is always welcome.

If you encounter a bug, notice a data discrepancy, have a feature request, or have suggestions for improving the platform, please open a GitHub issue. I will review and address them as time permits.

## License

Tropicarto is released under the [MIT License](https://opensource.org/license/mit), a permissive open-source license that allows anyone to use, modify, reproduce, and distribute the software, including for commercial purposes, provided the original copyright and license notice are retained.

In keeping with the philosophy behind this project, I believe that software built to make scientific data more accessible should itself be freely accessible.

Third-party meteorological datasets and map imagery remain subject to their respective providers' licensing and usage terms.

## Disclaimer

Tropicarto is an independent, open-source project and is not affiliated with, endorsed by, or officially associated with the India Meteorological Department (IMD), Joint Typhoon Warning Center (JTWC), World Meteorological Organization (WMO), or any other meteorological agency.

All credit for the original tropical cyclone best-track data belongs to the respective data providers. Tropicarto aims to complement, rather than replace, their existing services by providing an accessible and interactive visualization platform.

While every effort is made to preserve the accuracy and integrity of the original datasets, errors, omissions, and discrepancies may occur during data processing and visualization.

Tropicarto is intended for educational, research, and historical analysis purposes only. It should not be used for operational forecasting, navigation, emergency preparedness, or other safety-critical decisions. Always consult the relevant meteorological authorities for official forecasts and warnings.

Third-party datasets and map imagery remain subject to their respective licensing and usage terms.
