# TerraMargin (`CD_bitSync`)

Geospatial Pre-Acquisition Screening & Deterministic Financial Feasibility Platform for Indian real estate developers, builders, and civil contractors (Ahmedabad, Gujarat).

## Data Sources & Static Snapshots
All spatial and terrain layers are **static regional snapshots** bundled locally (no external runtime API dependency beyond map tiles):
- **Parcel Geometries & Local Landmarks**: Extracted from OpenStreetMap (`/api/0.6/map`, snapshot **Dec 2026**) — unbuilt, road-bounded blocks across **Shela**, **South Bopal**, **Sanand**, and **Dholera**, plus nearby roads, transit, schools, hospitals, and water bodies.
- **Urban Growth History (2020–Dec 2026)**: Static land-cover percentage series derived from Dynamic World (Sentinel-2 10m) composites (`2020` to `Dec 2026`).
- **Building Density Heatmap**: Kernel-density overlay rendered on canvas from the Dec 2026 OSM building and street-network snapshot.
- **Terrain & Drainage Elevation Baseline**: Derived from Copernicus DEM elevations via Open-Meteo (snapshot **Dec 2026**).

> **Disclaimer**: Indicative estimates only, based on static snapshot data (OSM & Copernicus DEM: Dec 2026; Dynamic World: 2020–Dec 2026). Not financial, legal, or valuation advice. Verify title, zoning, GDCR, and RERA compliance independently.

## Tile Usage Notice
The Street map view uses the public OpenStreetMap tile server (`tile.openstreetmap.org`), which is intended for light development/demo usage only. Configure a dedicated commercial or self-hosted tile provider before production deployment.

## Key Capabilities
- **Full-Screen Interactive Map**: Leaflet Street (OSM) / Esri World Imagery toggle, OSM building-density growth heatmap, Copernicus DEM low-elevation drainage overlay, and 50 road-bounded candidate parcels.
- **Custom Plot Drawing**: Draw freeform polygons or circles with geometry validation (minimum 3 distinct points, self-intersection check via `@turf/turf` `kinks`, area bounds `50`–`5,000,000` sq. yd) and geodesic `sq. yd` calculation.
- **MarginGuard Feasibility Engine**: Deterministic Indian real estate formulas (`1 sq. yd = 9 sq. ft`, SBUA loading factor, permissible FSI, target profit margin, safe max acquisition price, and 3-scenario stress test).
- **Plot Comparison & Print Brief**: Side-by-side 2-plot comparison modal and print-formatted feasibility brief.

## Local Development & Verification
```bash
npm install
npm run dev
npm run lint
npx tsc -b
npm test
npm run build
```
