# About Admin Dashboard

## What this is

Admin Dashboard is a front-end admin panel built with React, TypeScript and Vite.
It presents the three screens almost every internal tool needs — an analytics
overview, searchable record lists, and a detail view per record — wired together
with real routing and a fully typed data layer.

It is a **front-end project**. There is no server, no database and no
authentication behind it. Every figure on screen comes from typed fixtures in
`src/data.ts`, which means the app runs immediately after `npm install` with
nothing else to configure.

## Why it exists

Admin panels are where a lot of real front-end difficulty actually lives: dense
data tables, charts that must stay readable at any width, repetitive detail
screens, and a navigation shell that has to survive on a phone. This project was
built to work through those problems properly rather than to ship a product.

The goal throughout was to solve each problem **once**. Rather than write a users
table and then a near-identical products table, the app has a single generic
`DataTable` driven by MUI column definitions, and a single `Single` detail
component that both users and products render through. Adding a third entity
type is mostly a matter of supplying data and columns.

## What it demonstrates

- **Typed data modelling** — every dataset is checked against interfaces in
  `src/types/index.ts`, so a malformed fixture is a compile error rather than a
  blank cell at runtime.
- **Component reuse over duplication** — `DataTable`, `Single`, `ChartBox` and
  `BarChartBox` are each written once and configured by props.
- **Layout as a first-class concern** — the dashboard home is a CSS grid whose
  areas rearrange at each breakpoint; the sidebar degrades to icon-only below
  1024px and the navbar wordmark drops below 480px.
- **Composable routing** — a layout route holds the navbar, sidebar and footer,
  and every page renders into its `<Outlet />`, so the shell never remounts on
  navigation.
- **Charting** — Recharts area, bar, line and donut charts, all inside
  `ResponsiveContainer` so they reflow with the grid rather than overflowing it.

## How it is put together

```
Layout (navbar + sidebar + footer)
  └── <Outlet />
        ├── /                 Home        grid of chart + KPI cards
        ├── /users            Users       DataTable + Add modal
        ├── /users/:id        User        Single
        ├── /products         Products    DataTable + Add modal
        └── /products/:id     Product     Single
  /login                      Login       (outside the layout)
```

Styling is plain Sass, one `.scss` file per component, with shared breakpoint
mixins and colour variables in `src/styles/`. There is no CSS-in-JS and no
utility framework — the stylesheet sits next to the component it styles.

## Scope and current limitations

These are deliberate boundaries of a front-end demo, not defects to report:

- **The data is fixtures.** Nothing persists. Reloading resets everything.
- **The login page is a placeholder** — it renders its own name and does not
  authenticate. Nothing in the app is access-controlled.
- **Create and delete are not implemented.** The Add modal builds its fields
  correctly from the column definitions but its submit handler only calls
  `preventDefault()`; the row delete action logs the id to the console.
- **Some sidebar links are inert.** `Orders` and `Posts` point at routes that do
  not exist yet, and several entries under *general*, *maintenance* and
  *analytics* deliberately point at `/`.
- **The fixtures exist twice.** `src/data.ts` is the copy the app imports and
  bundles; `src/data/index.ts` is a typed refactor of the same content that
  nothing imports yet. Both are type-checked, so the unused one can still break
  the build. Consolidating onto the typed version is the next cleanup.

The natural next step is to replace the fixture imports with API calls returning
the same shapes already defined in `src/types/index.ts`, then give the write
paths real handlers.

## Author

Built and maintained by **Zahid Hussain** — [@zahidhussain123](https://github.com/zahidhussain123).

For installation, scripts and project structure, see [README.md](README.md).
