# BriefPDF Reader — frontend

React app built with [Vite](https://vite.dev). Requires Node 20.19+ to build
(Node 22.12+ to run the tests).

## Scripts

- `npm start` (or `npm run dev`) — dev server on http://localhost:3000. Requests
  to `/api` are proxied to the backend on http://localhost:5000 (see `vite.config.js`).
- `npm test` — runs the tests once with Vitest.
- `npm run build` — production build into `build/`.
- `npm run preview` — serves the production build locally.

## Environment

`REACT_APP_API_BASE_URL` sets the backend URL at build time (see `.env.example`).
Leave it empty for local dev. The `REACT_APP_` prefix is kept from Create React
App via Vite's `envPrefix`, so existing deploy settings don't need to change.
