# GapSense AI

GapSense AI helps urban planners compare three sample service gaps in Mysuru on an interactive map.

## What it does

- Compare demand scores by marker color on a full-screen map centered on Mysuru.
- Click a marker to see the neighborhood, service category, and exact score.
- Explore late-night food in Ashokapuram, EV charging at Race Course, and pharmacy access in Vijayanagar.

## How it works

[The dataset](data/gaps.ts) defines each gap as a TypeScript record with coordinates, an area, a category, and a score. [MapView](components/MapView.tsx) creates a Mapbox map in the browser and adds one marker and popup per record. React removes the map when the component unmounts.

| Marker | Demand score | Sample |
| --- | --- | --- |
| Red | Above 0.8 | Vijayanagar (0.9) |
| Yellow | Above 0.6 through 0.8 | Race Course (0.7) |
| Green | 0.6 or below | Ashokapuram (0.45) |

## Built with

Next.js 16, React 19, TypeScript, Mapbox GL JS, and Tailwind CSS 4.

## Run it locally

Use Node.js 20.9.0 or later and npm. In `.env.local` at the repository root, set `NEXT_PUBLIC_MAPBOX_TOKEN` to a public Mapbox access token.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Limitations

All three locations and scores are hardcoded examples. The app displays the scores directly. It has no live demand feed or AI model to estimate demand.
