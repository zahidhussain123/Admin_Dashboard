# Admin Dashboard

A responsive admin dashboard built with React, TypeScript and Vite. It ships an
analytics home page, paginated user and product tables, and detail pages for
individual records — all driven by typed mock data, so it runs with no backend.

## Tech Stack

| Concern | Library |
| --- | --- |
| UI runtime | React 18 |
| Language | TypeScript 5 |
| Build tool | Vite 5 |
| Routing | React Router 6 (`createBrowserRouter`) |
| Tables | MUI X DataGrid |
| Charts | Recharts |
| Components | MUI (Material UI) + Emotion |
| Styling | Sass (SCSS modules per component) |
| Linting | ESLint + `@typescript-eslint` |

## Features

- **Analytics home** — a CSS-grid dashboard of KPI cards (users, products,
  conversion, revenue) with sparkline area charts, plus pie, bar and multi-series
  line charts.
- **Users & Products lists** — MUI DataGrid tables with quick-filter search,
  pagination, checkbox selection, and per-row view/delete actions.
- **Detail pages** — `/users/:id` and `/products/:id` render through one generic
  `Single` component reused for both entity types.
- **Add dialog** — a modal form for creating a new record, generated from the
  grid's column definitions.
- **Responsive layout** — the sidebar collapses to icons only below 1024px, and
  the grid reflows via the shared breakpoint mixins in `src/styles/responsive.scss`.
- **Fully typed data layer** — every dataset in `src/data/index.ts` is checked
  against the interfaces in `src/types/index.ts`.

## Getting Started

### Prerequisites

Node.js 18 or newer and npm.

### Installation

```bash
git clone https://github.com/zahidhussain123/Admin_Dashboard.git
cd Admin_Dashboard
npm install
```

### Development

```bash
npm run dev
```

Vite serves the app at <http://localhost:5173> with hot module replacement.

## Available Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check with `tsc`, then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over `.ts`/`.tsx` (zero warnings allowed) |

## Project Structure

```
src/
├── App.tsx                 # Router + shared layout (navbar, menu, footer)
├── main.tsx                # React entry point
├── components/             # Reusable UI, each with its own .scss
│   ├── add/                # Add-record modal
│   ├── barChartBox/        # Bar chart card
│   ├── bigChartBox/        # Multi-series area chart
│   ├── chartBox/           # KPI card with sparkline
│   ├── dataTable/          # MUI DataGrid wrapper
│   ├── footer/
│   ├── menu/               # Sidebar navigation
│   ├── navbar/
│   ├── pieChartBox/        # Donut chart card
│   ├── single/             # Generic detail view (users + products)
│   └── topbar/
├── pages/
│   ├── home/               # Dashboard grid
│   ├── login/
│   ├── products/  product/ # List + detail
│   └── users/     user/    # List + detail
├── data/index.ts           # Typed mock data (menu, charts, rows)
├── types/index.ts          # Shared TypeScript interfaces
└── styles/                 # global.scss, variables.scss, responsive.scss
```

Static icons and images are served from `public/`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard home |
| `/users` | Users list |
| `/users/:id` | User detail |
| `/products` | Products list |
| `/products/:id` | Product detail |
| `/login` | Login (placeholder) |

## Data

There is no API layer. All content comes from `src/data/index.ts`, exported as
typed constants (`menu`, `chartBoxUser`, `userRows`, `products`, …). To wire
up a real backend, replace those imports with fetch calls that return the same
shapes defined in `src/types/index.ts`.

## Author

**Zahid Hussain** — [@zahidhussain123](https://github.com/zahidhussain123)
