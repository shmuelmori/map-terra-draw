# PulseWatch Lite

A small real-time server monitoring dashboard. A Node/Express backend simulates 5 servers (new metrics every 2 s), keeps recent history in memory, evaluates alert rules, and pushes updates to a React dashboard over Socket.IO. No database.

**Stack:** React, TypeScript, Vite, Tailwind CSS, Recharts · Node.js, Express, Socket.IO · Vitest

## Setup

Requires Node.js 22+.

```bash
npm install
cp .env.example .env   # optional; defaults work
npm run dev            # API on :4000, UI on http://localhost:5173
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Backend (watch mode) + Vite dev server |
| `npm run dev:server` / `dev:client` | Run one side only |
| `npm test` | Vitest (server + client tests) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | Typecheck and build the client to `client/dist` |
| `npm start` | Run the backend once (no watch) |

Environment (`.env`): `PORT` (default 4000), `TICK_MS` (default 2000).

## Features

- **Dashboard** – totals, online/offline, average CPU/memory (online servers), fleet CPU/memory charts, alerts, server list. Live via Socket.IO.
- **Servers** – search by name, filter by status, open details.
- **Server details** – info, current metrics, CPU and memory history charts.
- **Alerts** – CPU > 90 % (critical), memory > 85 % (warning), offline (critical). One active alert per server + condition; an alert resolves when the condition clears and can be acknowledged.

## API

| Method | Path |
| --- | --- |
| GET | `/api/servers` |
| GET | `/api/servers/:id` |
| GET | `/api/alerts` |
| POST | `/api/alerts/:id/acknowledge` |

Socket events (server → client): `servers:update`, `alerts:update`.

## Layout

```
server/src
  routes/api.ts        HTTP routes (thin)
  services/            metrics.ts, serverStore.ts, alerts.ts (business logic)
  simulator.ts         tick loop
  socket.ts            Socket.IO wiring
  app.ts, index.ts, types.ts
client/src
  pages/ components/ hooks/ services/ types/
```

Tests live in `server/tests` (metrics, alerts, API) and `client/tests` (filtering, summaries).
