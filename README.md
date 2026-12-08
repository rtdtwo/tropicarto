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
- Advanced filtering and search
- Historical cyclone statistics
- Season summaries

## Disclaimer

Tropicarto is intended for educational, research, and historical analysis purposes. It is not an official forecasting or emergency warning service. Always refer to the relevant meteorological authorities for official tropical cyclone information.

## Motivation

The India Meteorological Department (IMD), as the Regional Specialized Meteorological Centre (RSMC) for the North Indian Ocean, maintains and publishes historical tropical cyclone best-track data. However, its own Cyclone eAtlas places barriers to accessing and visualizing this information.

I believe that scientific data collected by publicly funded institutions should serve the public, not be unnecessarily restricted. Citizens should not have to navigate access restrictions simply to explore their own country's meteorological history.

**Public data should not merely be available. It should be accessible, usable, and understandable.**

Tropicarto was born out of this frustration, with the intention of making tropical cyclone data freely accessible through a modern, intuitive, and interactive platform.

No paywalls. No accounts. No unnecessary barriers. Just data, maps, and science - as it should be.