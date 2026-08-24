# Admin Dashboard

A **static, front-end-only** admin dashboard built with React, TypeScript and
Vite. It is a UI/design project: the layout, charts, tables and navigation are
fully built, but there is no backend, no database and no authentication behind
them. Every number on screen comes from mock data committed to the repo.

**Live demo:** <https://admin-dashboard-alpha-jade-32.vercel.app>

> **Read this first:** this is a design showcase, not a working admin tool.
> Nothing you do in the app is saved. See [Scope](#scope) below for exactly what
> is and isn't wired up.

## Scope

### What works

- The complete visual design and responsive layout, down to mobile.
- All charts, rendered from mock data.
- Client-side table behaviour: search, sorting, pagination, row selection.
- Routing between the dashboard, list pages and detail pages.

### What doesn't

| Area | Status |
| --- | --- |
| Backend / API | None. All data is hardcoded in `src/data.ts`. |
| Persistence | None. Every change is lost on refresh. |
| Login | Placeholder page. Renders the word "Login"; no auth anywhere in the app. |
| Create | The Add modal renders correct fields, but submitting does nothing. |
| Update | The "Update" button on detail pages is not wired up. |
| Delete | The row delete icon only logs the row id to the console. |
| Some nav links | `Orders` and `Posts` have no routes; several sidebar entries point at `/` on purpose. |

Wiring this to a real API is the natural next step — see [Data](#data).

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

## Design & UI

- **Analytics home** — a CSS-grid dashboard of KPI cards (users, products,
  conversion, revenue) with sparkline area charts, plus pie, bar and
  multi-series line charts.
- **Users & Products lists** — MUI DataGrid tables with quick-filter search,
  pagination and checkbox selection, all operating client-side on the mock rows.
- **Detail pages** — `/users/:id` and `/products/:id` render through one generic
  `Single` component reused for both entity types.
- **Add modal** — builds its form fields automatically from the grid's column
  definitions. Presentational only; it does not submit.
- **Responsive layout** — the sidebar collapses to icons only below 1024px, the
  navbar wordmark hides below 480px, and the home grid reflows via shared
  breakpoint mixins in `src/styles/responsive.scss`.
- **Typed data** — the mock datasets are checked against the interfaces in
  `src/types/index.ts`.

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

Vite serves the app at <http://localhost:5173> with hot module replacement. No
environment variables or services are needed — it runs standalone.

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
│   ├── add/                # Add-record modal (presentational)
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
│   ├── login/              # Placeholder
│   ├── products/  product/ # List + detail
│   └── users/     user/    # List + detail
├── data.ts                 # Mock data actually imported by the app
├── data/index.ts           # Typed copy (see note below)
├── types/index.ts          # Shared TypeScript interfaces
└── styles/                 # global.scss, variables.scss, responsive.scss
```

Icons and images are served statically from `public/`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard home |
| `/users` | Users list |
| `/users/:id` | User detail |
| `/products` | Products list |
| `/products/:id` | Product detail |
| `/login` | Login (placeholder) |

Sidebar links outside this table are not implemented.

## Data

There is no API layer. Pages import from `../../data`, which resolves to
`src/data.ts` — that is the file whose contents ship in the bundle. It exports
`menu`, `chartBoxUser`, `userRows`, `products`, `singleUser`, `singleProduct`
and friends.

> **Note:** `src/data/index.ts` is a typed refactor of the same fixtures that
> nothing currently imports. It is still type-checked by `tsc` (so errors there
> can break the build) but it is not bundled. The two files should be
> consolidated.

To make the dashboard functional, replace those imports with fetch calls
returning the shapes already defined in `src/types/index.ts`, then give the
create, update and delete handlers real implementations.

## Author

**Zahid Hussain** — [@zahidhussain123](https://github.com/zahidhussain123)
