# Project Alpha

A clean full-stack TypeScript starter, set up as an npm-workspaces monorepo.

- **web** — React 18 + Vite
- **server** — Express API (run directly with `tsx`, no build step in dev)
- **shared** — TypeScript types imported by both sides, so the API contract lives in one place

The web app proxies `/api/*` to the server, so the browser only ever talks to a single origin in development.

## Prerequisites

- Node.js 20+
- npm 9+ (workspaces)

## Getting started

```bash
npm install
npm run dev
```

This starts both servers together:

- Web: http://localhost:5173
- API: http://localhost:4000

Open the web app and you should see a live "Connected" indicator, confirming the frontend is reaching the backend.

## Project layout

```
project-alpha/
├── package.json            # workspace root + dev scripts
├── tsconfig.base.json      # shared compiler options
└── packages/
    ├── shared/             # types shared across web + server
    │   └── src/index.ts
    ├── server/             # Express API
    │   └── src/
    │       ├── index.ts    # entry point
    │       ├── app.ts      # express app + middleware
    │       ├── env.ts      # environment config
    │       └── routes/
    │           └── health.ts
    └── web/                # React + Vite client
        ├── vite.config.ts
        ├── index.html
        └── src/
            ├── main.tsx
            ├── App.tsx
            ├── api.ts
            └── styles.css
```

## Scripts (run from the root)

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Run web + server together with live reload    |
| `npm run dev:web`   | Run only the web client                       |
| `npm run dev:server`| Run only the API                              |
| `npm run build`     | Build the web client for production           |
| `npm run start`     | Run the API (e.g. for a production-ish check) |
| `npm run typecheck` | Type-check every package                      |

## Environment

The server reads its config from the environment. Copy the example file if you want to override defaults:

```bash
cp packages/server/.env.example packages/server/.env
```

| Variable   | Default       | Notes               |
| ---------- | ------------- | ------------------- |
| `PORT`     | `4000`        | API port            |
| `NODE_ENV` | `development` | Standard node env   |

## Adding your first feature

1. Add a type to `packages/shared/src/index.ts`.
2. Add an endpoint under `packages/server/src/routes` and mount it in `app.ts`.
3. Call it from `packages/web/src/api.ts` and render the result in `App.tsx`.

Because the request and response shapes come from `@alpha/shared`, a mismatch between client and server shows up as a type error instead of a runtime surprise.
