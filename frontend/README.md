# Frontend — Full-Stack Auth Practice

React + TypeScript + Vite + Tailwind CSS frontend for practicing login authentication with an Express + JWT backend.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (dev server & bundler)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Oxlint** (linting)

## Project Structure

```text
frontend/
├── src/
│   ├── pages/auth/login.tsx   # Login form UI
│   ├── App.tsx                # Root component rendering Login
│   ├── main.tsx               # App entry point
│   └── index.css              # Tailwind CSS entry
└── vite.config.ts
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (runs on `http://localhost:5173` by default):
   ```bash
   npm run dev
   ```

> Make sure the `backend` server is also running on `http://localhost:5000` so login requests succeed.

## Available Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check (`tsc -b`) and build for production
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the production build locally
