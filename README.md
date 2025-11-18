# Crypto-Tracker

Crypto-Tracker is a small React + Vite application that shows live cryptocurrency prices, 7-day price charts, and detailed coin pages powered by the CoinGecko API.

**Quick Start**

```
cd crypto-tracker
npm install
npm run dev
```

**Tech Stack**

- **Runtime & Tooling:** `Node.js` + `Vite` for fast dev server and production builds.
- **Framework:** `React` (functional components + hooks).
- **Data & APIs:** CoinGecko public REST API (no API key required) — wrapper code lives in `src/api/coinGecko.js`.
- **Charting:** `Recharts` for 7-day sparkline/price charts.
- **Styling:** Simple CSS (see `src/index.css`); project-size styling only — no heavy CSS framework assumed.

**Project Structure**

- `index.html` — app entry HTML used by Vite.
- `src/main.jsx` — React entry point and app bootstrap.
- `src/App.jsx` — top-level application component.
- `src/index.css` — global styles.
- `src/api/coinGecko.js` — small API helper for fetching market/coin data from CoinGecko.
- `src/components/` — reusable UI components:
	- `CryptoCard.jsx` — card for individual coin summaries.
	- `CustomSelect.jsx` — select/dropdown used for filtering/sorting.
- `src/pages/` — route-level pages:
	- `Home.jsx` — markets list and overview.
	- `CoinDetail.jsx` — detailed view with 7-day chart and market information.
- `src/utils/formatter.js` — helpers for formatting currency, percentages and timestamps.

**Scripts**

- `npm run dev` — start Vite dev server.
- `npm run build` — produce a production build in `dist`.
- `npm run preview` — locally preview the production build.

If your `package.json` does not include the above scripts, add them as the typical Vite defaults.

**API & Data Notes**

- The app uses CoinGecko's public API endpoints to fetch current prices, market data, and historical price arrays for charting. CoinGecko does not require an API key for basic market data, but respect their rate limits.
- Network code is isolated in `src/api/coinGecko.js` so you can swap the provider or add caching later.

**Development Tips**

- Recommended Node.js: v16 or later.
- Use the browser devtools network tab when debugging API responses.
- To change the chart timeframe (currently 7-day), update the endpoint parameters in `src/api/coinGecko.js` and the chart component props in `src/pages/CoinDetail.jsx`.

**Production & Deployment**

- Build: `npm run build` creates static assets in `dist`.
- Deploy the `dist` folder to any static host (Netlify, Vercel, GitHub Pages, or S3 + CloudFront).
- For single-page-app routing, ensure your host serves `index.html` for unknown routes (history API fallback).

**Testing, Linting & Formatting**

- This starter app does not include tests by default. You can add tests with `vitest` or `jest`.
- Add linting via `eslint` and formatting via `prettier` if you want stricter style enforcement.

**Contributing**

- Fork and open a pull request with a clear description and a minimal, focused change.
- When adding features that hit the API more often (e.g., polling), consider exponential backoff and client-side caching.

