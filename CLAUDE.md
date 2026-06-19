# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the project

No build step. Open `index.html` directly in a browser:

```bash
open index.html
```

Chart.js is loaded from CDN (`cdn.jsdelivr.net`), so an internet connection is needed for charts to render.

## Architecture

A single-page static dashboard for **Badam Holiday Homes** — a short-term rental property management UI. Three files, no framework, no build tooling:

- **`index.html`** — Full page structure: fixed sidebar with collapsible nav groups, sticky frosted-glass header, and a three-row grid dashboard (metrics + occupancy gauge / trends chart + channel donut / operations table + activity timeline).
- **`style.css`** — Design system via CSS custom properties in `:root`. Dark mode is applied by toggling `body.dark` (no `prefers-color-scheme` — it's manual only). Responsive breakpoints at 1280px, 1024px, 768px, and 480px.
- **`script.js`** — All JavaScript in strict mode, no modules. Hardcoded mock data at the top (`OPERATIONS_DATA`, `ACTIVITY_DATA`, `TRENDS_DATA`, `CHANNEL_DATA`). Two Chart.js instances (`trendsChart`, `channelChart`) are module-level variables; `currentTrendKey` tracks which tab is active so theme toggling can rebuild chart options correctly. The SVG occupancy gauge is hand-drawn with `buildGaugeArcPath` / `buildGaugeTrackPath` helpers using polar math. Everything is wired up in `init()` which runs on `DOMContentLoaded`.

## Key patterns

- **Dark mode + charts**: When the theme toggles, `updateChartThemes()` rebuilds chart options via `buildTrendChartOptions(currentTrendKey)` and calls `.update()` — grid line colors differ between light/dark and must be recalculated.
- **Collapsible sidebar groups**: Toggled by adding/removing `.open` on `.nav-group`; CSS handles showing `.nav-sub` and rotating `.nav-chevron`.
- **Mobile sidebar**: Slides in via CSS transform; a dynamically created `.sidebar-overlay` div handles tap-to-close.
- **All data is static**: There is no backend or API. To update displayed values, edit the data constants in `script.js`.
