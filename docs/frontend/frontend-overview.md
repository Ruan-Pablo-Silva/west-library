# Frontend Overview

## Current state
- The frontend is a lightweight React + Tailwind scaffold.
- The current visible screen is a login view rendered from `frontend/src/components/LoginView.js`.
- There is no router, API client, or state-management layer in place yet.

## Key locations
- **Application entry:** `frontend/src/App.js`
- **UI entry point:** `frontend/src/index.js`
- **Login UI:** `frontend/src/components/LoginView.js`
- **Global styling:** `frontend/src/index.css`
- **Static HTML shell:** `frontend/public/index.html`
- **Tailwind configuration:** `frontend/tailwind.config.js`
- **PostCSS configuration:** `frontend/postcss.config.js`

## Developer workflow
- Install dependencies: `npm install`
- Start the development server: `npm start`
- Create a production build: `npm run build`

## Frontend standards & tooling
- The project uses **React** with **Create React App**.
- Styling is handled with **Tailwind CSS v3**.
- The app currently relies on CSS custom properties and utility classes to define the visual theme.

## Environment notes
- Node version management is handled through `frontend/.nvmrc`.
- The local development watcher configuration lives in `frontend/.env.development`.

## Design direction
- The current interface uses a warm, accessible visual style with rounded cards, soft shadows, and a simple single-screen login workflow.
- This is a good baseline for adding more pages and shared components later.

## Next steps
- Add routing for the main library flow.
- Introduce a shared API layer for backend communication.
- Split reusable UI into more focused component modules as the app grows.
