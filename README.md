# Predictable Prices, Higher Margins — interactive

Interactive web visualization of the ZEW/DICE working paper:

> **Jung, L., Schildknecht, J., Gregor, L., & Haucap, J. (April 2026).**
> *Predictable Prices, Higher Margins? Early Evidence on Germany's 12 o'clock Fuel Regulation.*
> ZEW – Leibniz Centre for European Economic Research / DICE.
> [PDF](https://www.zew.de/fileadmin/FTP/gutachten/ZEW-DICE-Analysis-Predictable-Prices-Higher-Margins-April2026.pdf)

The paper studies the **Kraftstoffanpassungsgesetz (KPAnG)** — Germany's "12 o'clock"
fuel regulation that took effect on 1 April 2026, capping daily price increases to
one per day at noon while leaving cuts unrestricted. Using ≈15,000 stations from
the MTS-K registry and an interrupted time-series design, the authors find:

- **+5.74 c/l** higher gasoline (E5) margins after the reform (95% CI ±2.6).
- **No significant** effect on diesel margins.
- **Smallest stations and Southern Germany** drove the increase.
- The intraday pricing cycle collapsed from **8 peaks to 1**.

This site re-presents these findings as an interactive narrative for talks and
classrooms.

## What's in here

| Section | Source in the paper |
|---|---|
| Headline result (gasoline +6 c/l) | Table 1 |
| Heterogeneity by brand size | Table 2 |
| Heterogeneity by region (map) | Table 3 |
| Hourly intraday effect | Figure 5 |
| Pre/post Edgeworth-cycle compare | Figure 3 |
| Counterfactual time series | Figure 2 |
| Cost calculator | Author's own |

All numerical results in the page are traceable to the paper's tables/figures.

## Tech

- **Vite** + **React 19** + **TypeScript**
- **Tailwind CSS** for styling
- **Recharts** for charts
- **Framer Motion** for transitions
- Pre-rendered Germany state SVG paths (16 Bundesländer → 4 macro regions)

## Run locally

```bash
npm install
npm run dev          # http://127.0.0.1:5173
npm run build        # production bundle in dist/
npm run preview      # serve the built bundle
```

To regenerate the Germany SVG map from the GeoJSON source:

```bash
npm run build:map
```

## Deploy

The site is deployed to GitHub Pages from the `gh-pages` branch.
The `npm run deploy` script builds with the right base path and pushes
`dist/` to `gh-pages`.

```bash
VITE_BASE=/fuel-price-viz/ npm run build
npm run deploy
```

## How this was made

The repository was created end-to-end with **Claude (Anthropic)** as a coding
agent: the agent fetched the published PDF, parsed the regression tables and
figures, designed the visualization, and wrote every component.

## License & attribution

The visualization (code) is provided for educational use during AI-capability
demonstrations. Underlying data, tables, and figures are © the original
authors of the ZEW/DICE working paper.
