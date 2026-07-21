# Frontend (React)

## Current state
- Basic Create React App–style scaffold in `frontend/`.
- No UI logic or routing yet.

## Key locations
- **App root:** `frontend/src/App.js`
- **Entry point:** `frontend/src/index.js`
- **Static html:** `frontend/public/index.html`

## Developer workflow
- Install dependencies: `npm install`
- Start dev server: `npm start`

## Frontend standards & tooling
This project uses **Tailwind CSS v3** for styling and **Create React App** (CRA) for the dev environment.

### Tailwind + PostCSS
- Tailwind config: `frontend/tailwind.config.js`
- PostCSS config: `frontend/postcss.config.js`
- Tailwind is enabled via `frontend/src/index.css` (`@tailwind base; @tailwind components; @tailwind utilities;`).

### Live reload / fast refresh
- CRA uses React Fast Refresh by default.
- For some environments (Docker, remote mounts, WSL), the file watcher may not fire reliably. A polling-based watcher is enabled in:
  - `frontend/.env.development`:
    - `CHOKIDAR_USEPOLLING=true`
    - `FAST_REFRESH=true`

## Notes
- Node version is managed via `.nvmrc` (recommended to use `nvm install && nvm use`).
- Add UI components under `frontend/src/components`.

## Next steps (when ready)
- Add routing via `react-router-dom`.
- Add shared API client to call backend endpoints.
