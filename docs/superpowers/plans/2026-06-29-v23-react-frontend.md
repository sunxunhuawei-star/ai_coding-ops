# v2.3 React Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a runnable frontend application for the v2.3 AI coding operations platform using the reference project's frontend technology stack.

**Architecture:** Add a `frontend/` Vite React app with typed local mock data derived from the v2.3 document and the static HTML prototype. The app renders the five P0 pages, local navigation, tabs, ECharts charts, and a reusable drill-down drawer while keeping an API boundary for later backend integration.

**Tech Stack:** React 19, TypeScript, Vite, ECharts, echarts-for-react, lucide-react, PowerShell structural checks.

---

## File Structure

- `tests/frontend-structure-checks.ps1`: RED/GREEN structure test for stack, pages, and key interactions.
- `frontend/package.json`: npm scripts and dependencies matching the reference frontend stack.
- `frontend/index.html`: Vite HTML entry.
- `frontend/vite.config.ts`: React plugin and `/api` proxy.
- `frontend/tsconfig.json`: strict TypeScript settings.
- `frontend/src/main.tsx`: React root bootstrap.
- `frontend/src/types.ts`: UI data types.
- `frontend/src/data.ts`: local v2.3 mock data.
- `frontend/src/charts.ts`: ECharts option builders.
- `frontend/src/api.ts`: mock data loader boundary for later API swap.
- `frontend/src/App.tsx`: page shell, navigation, tabs, cards, tables, charts, drawer.
- `frontend/src/styles.css`: operational console styling.
- `frontend/src/vite-env.d.ts`: Vite typing.

## Task 1: RED Structural Test

**Files:**
- Test: `tests/frontend-structure-checks.ps1`

- [x] **Step 1: Write the failing structure test**

The test checks for `frontend/`, stack dependencies, five P0 page markers, chart markers, drawer markers, and compact style markers.

- [x] **Step 2: Run the test and verify RED**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\frontend-structure-checks.ps1
```

Expected: fails with `frontend directory is missing`.

## Task 2: Frontend Scaffold

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/index.html`
- Create: `frontend/vite.config.ts`
- Create: `frontend/tsconfig.json`
- Create: `frontend/src/vite-env.d.ts`
- Create: `frontend/src/main.tsx`

- [ ] **Step 1: Create Vite React TypeScript scaffold**

Create the same stack as the reference frontend: React, React DOM, Vite, TypeScript, ECharts, echarts-for-react, lucide-react.

- [ ] **Step 2: Add build/dev scripts**

Use:

```json
{
  "dev": "vite --host 127.0.0.1",
  "build": "tsc -b && vite build",
  "preview": "vite preview --host 127.0.0.1"
}
```

## Task 3: Typed Mock Data and Charts

**Files:**
- Create: `frontend/src/types.ts`
- Create: `frontend/src/data.ts`
- Create: `frontend/src/charts.ts`
- Create: `frontend/src/api.ts`

- [ ] **Step 1: Define data contracts**

Define page, KPI, trend, department, AR/MR detail, session anomaly, issue, and drawer types.

- [ ] **Step 2: Add local v2.3 mock data**

Include five departments, eight AR rows, ten anomaly sessions, overview risks, issue KPIs, and capability metrics.

- [ ] **Step 3: Add ECharts options**

Implement the AI-led AR mixed bar/line chart and simple trend charts.

## Task 4: App UI

**Files:**
- Create: `frontend/src/App.tsx`
- Create: `frontend/src/styles.css`

- [ ] **Step 1: Render five P0 pages**

Add `data-page="overview"`, `experience`, `capability`, `sessions`, and `issues`.

- [ ] **Step 2: Implement page navigation, tabs, and drawer**

Expose `showPage` and `openDrawer` markers in the app source and implement equivalent React state handlers.

- [ ] **Step 3: Mirror v2.3 prototype content**

Include global filters with time range, time granularity, and organization; overview layer cards; grouped user experience KPIs; AI-led AR chart as one row; AR/MR details; ten anomaly sessions; compact metric styling.

## Task 5: GREEN Verification

**Files:**
- Test: `tests/frontend-structure-checks.ps1`
- Run: `frontend/package.json`

- [ ] **Step 1: Run structural check**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\frontend-structure-checks.ps1
```

Expected: `frontend structure checks passed`.

- [ ] **Step 2: Install dependencies if needed**

Run from `frontend/`:

```powershell
npm install
```

Expected: dependencies installed.

- [ ] **Step 3: Build**

Run from `frontend/`:

```powershell
npm run build
```

Expected: TypeScript and Vite build succeed.
