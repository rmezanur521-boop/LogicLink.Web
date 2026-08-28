# LogicLink Web

The frontend for **LogicLink** — a real-time collaborative logic circuit builder. Built with React, TypeScript, and Tailwind CSS, and talks to the [LogicLink API](../LogicLink.Api) over REST and a SignalR WebSocket connection.

No sign-up — enter a display name and start building.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for dev server and build
- **Tailwind CSS** for styling
- **React Router** for client-side routing
- **@microsoft/signalr** for real-time collaboration

## Features

- Landing page with name capture (persisted to `localStorage`)
- Dashboard: browse, search, filter, create, and soft-delete circuits
- Trash: restore or permanently delete circuits
- Circuit Editor: drag-and-drop gate palette, wire drawing between pins, gate properties panel, grid snapping
- Circuit settings modal (name, grid size, snap-to-grid, show labels — persisted; appearance preferences — session-only)
- Real-time multi-user collaboration: live cursors, and instant gate/wire sync across everyone viewing the same circuit
- Simulation panel: toggle inputs, run the circuit, see live signal values on the canvas
- Truth table panel with the current input combination highlighted, plus CSV export
- PDF export of the circuit diagram
- About and Privacy modals

## Project structure

LogicLink.Web/
├── src/
│ ├── pages/ # LandingPage, DashboardPage, TrashPage, CircuitEditorPage, NotFoundPage
│ ├── components/
│ │ ├── gates/ # GateNode — per-type SVG shapes
│ │ ├── editor/ # EditorTopBar, GatePalette, CanvasBoard, PropertiesPanel
│ │ ├── simulation/ # SimulationPanel, InputsPanel, OutputsPanel, SimulationCanvas
│ │ ├── truthtable/ # TruthTablePanel
│ │ └── ... # Sidebar, CircuitCard, modals, Footer, RemoteCursor
│ ├── hooks/
│ │ └── useSignalR.ts # SignalR connection, hub calls, event handling
│ ├── services/
│ │ └── api.ts # Typed REST client for every backend endpoint
│ ├── types/ # circuit.types.ts, signalr.types.ts (mirror backend DTOs)
│ └── utils/ # gateVisuals, wireGeometry, throttle, csvExport, storage
├── index.html
└── vite.config.ts


## Getting started

### Prerequisites

- Node.js 18+
- The [LogicLink API](../LogicLink.Api) running locally (default `http://localhost:8080`)

### Setup

```bash
npm install
```

Set the API base URL in `.env`:

VITE_API_BASE_URL=https://localhost:7142


### Run

```bash
npm run dev
```

Opens at `http://localhost:5173`.

### Build

```bash
npm run build
npm run preview
```

## Notes

- `GateType` on the wire matches the backend's C# enum member names exactly (e.g. `"And"`, `"Nand"`), since the API serializes enums via `JsonStringEnumConverter`.
- Gate/wire creation and movement are only ever persisted through the SignalR hub — there is no REST endpoint for them, by design (the backend keeps circuit-graph mutation strictly real-time).
- The Appearance tab in Circuit Settings (grid style, alignment guides, remote-cursor visibility) is session-only and intentionally not sent to the backend.