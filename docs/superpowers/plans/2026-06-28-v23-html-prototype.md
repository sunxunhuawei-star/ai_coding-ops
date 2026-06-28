# v2.3 HTML Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a self-contained HTML prototype for the AI coding operations platform based on the v2.3 document.

**Architecture:** Use one static HTML file with embedded CSS and JavaScript. The page renders a fixed operations shell, page sections, local mock data, tab switching, and a reusable drill-down drawer without external dependencies.

**Tech Stack:** HTML, CSS, vanilla JavaScript, PowerShell structural verification.

---

## File Structure

- Create `tests/prototype-v23-checks.ps1`: verifies the prototype contains the required P0 pages, key tabs, key metrics, drawer behavior hooks, and no external assets.
- Create `prototype-v2.3.html`: the complete static prototype.

### Task 1: Structural Verification

**Files:**
- Create: `tests/prototype-v23-checks.ps1`
- Test target: `prototype-v2.3.html`

- [ ] **Step 1: Write the failing structural test**

Create a PowerShell script that reads `prototype-v2.3.html`, fails if the file is missing, and verifies these strings:

```powershell
$ErrorActionPreference = 'Stop'
$prototypePath = Join-Path (Get-Location) 'prototype-v2.3.html'

if (-not (Test-Path -LiteralPath $prototypePath)) {
  throw 'prototype-v2.3.html is missing'
}

$html = Get-Content -LiteralPath $prototypePath -Raw -Encoding UTF8

$required = @(
  'data-page="overview"',
  'data-page="experience"',
  'data-page="capability"',
  'data-page="sessions"',
  'data-page="issues"',
  'data-tab="result"',
  'data-tab="ai-adoption"',
  'data-tab="sdd-adoption"',
  'data-tab="sdd-experience"',
  'data-tab="sdd"',
  'data-tab="skill"',
  'data-tab="subagent"',
  'data-tab="mcp"',
  'data-tab="tool"',
  'showPage(',
  'openDrawer(',
  'createIssueFromSession',
  'relation_confidence',
  'prototype-v2.3'
)

foreach ($item in $required) {
  if ($html -notlike "*$item*") {
    throw "Missing required prototype content: $item"
  }
}

$externalPatterns = @('https://', 'http://', 'cdn.', 'unpkg', 'cdnjs')
foreach ($pattern in $externalPatterns) {
  if ($html -like "*$pattern*") {
    throw "External dependency found: $pattern"
  }
}

Write-Host 'prototype-v2.3.html structure checks passed'
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected: failure with `prototype-v2.3.html is missing`.

### Task 2: Static Prototype

**Files:**
- Create: `prototype-v2.3.html`

- [ ] **Step 1: Implement the HTML prototype**

Create one static HTML file with:

- A sidebar with the 5 P0 navigation items.
- Top filters for time range, organization, repo, data update time, and confidence.
- 运营总览 with 8 grouped KPI cards and 29 visible mini metrics.
- 用户体验分析 with 4 tabs: 结果指标, AI 渗透指标, SDD 框架渗透指标, SDD 会话体验指标.
- 工程能力分析 with 5 tabs and full SDD and Skill sections.
- Session 诊断 with list, detail, timeline, validation, and create-issue action.
- 问题闭环 with KPIs, issue categories, list, state flow, details, and verification result.
- A right drawer opened by `openDrawer()`.
- A `createIssueFromSession()` interaction linking Session 诊断 to 问题闭环.

- [ ] **Step 2: Run the structural test and verify GREEN**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected: `prototype-v2.3.html structure checks passed`.

### Task 3: Manual Static Review

**Files:**
- Read: `prototype-v2.3.html`

- [ ] **Step 1: Check file size and important markers**

Run:

```powershell
Get-Item -LiteralPath prototype-v2.3.html
Select-String -LiteralPath prototype-v2.3.html -Pattern 'data-page="overview"', 'data-page="experience"', 'data-page="capability"', 'data-page="sessions"', 'data-page="issues"'
```

Expected: the file exists and all 5 page markers are present.

- [ ] **Step 2: Report access path**

Tell the user to open `prototype-v2.3.html` from the workspace directly in a browser.

### Task 4: Overview Metric Layer Display Update

**Files:**
- Modify: `tests/prototype-v23-checks.ps1`
- Modify: `prototype-v2.3.html`

- [ ] **Step 1: Add structural checks for overview layers**

Add these required markers to the verification script:

```powershell
'data-overview-layer="user-experience"',
'data-overview-layer="engineering-capability"',
'overview-layer-title'
```

- [ ] **Step 2: Run test to verify it fails before HTML update**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected: failure with missing overview layer marker.

- [ ] **Step 3: Update overview HTML structure**

Change the overview metric area from one mixed grid of 8 cards to two layer sections:

- `data-overview-layer="user-experience"` wraps the 4 user experience cards.
- `data-overview-layer="engineering-capability"` wraps the 4 engineering capability cards.
- Each section has an `.overview-layer-title` block in the upper-left.
- Individual KPI card headings remove the repeated layer name badge.

- [ ] **Step 4: Run test to verify it passes**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected: `prototype-v2.3.html structure checks passed`.

### Task 5: Sync Latest v2.3 Overview and User Experience Changes

**Files:**
- Modify: `tests/prototype-v23-checks.ps1`
- Modify: `prototype-v2.3.html`

- [ ] **Step 1: Add verification markers for latest document changes**

Add ASCII markers for:

```powershell
'data-doc-sync="overview-experience-latest"',
'data-metric="coding-users"',
'data-metric="coding-ai-penetration"',
'data-overview-section="org-comparison"',
'data-overview-section="ops-risk"',
'data-experience-module="subdept-delivery"',
'data-experience-module="ar-detail"',
'data-experience-module="mr-detail"',
'data-experience-module="sdd-experience-health"'
```

- [ ] **Step 2: Run test to verify RED**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected: failure with missing latest document marker.

- [ ] **Step 3: Update the HTML prototype**

Update `prototype-v2.3.html` so it matches the latest v2.3 document:

- Overview AI 渗透指标 adds 编码用户数 and 编码用户AI渗透率 and removes 人均 session 数.
- Overview section names become 部门/组织对比区 and 综合运营风险提醒区.
- Overview metric labels use 目标subagent 平均耗时 and 目标工具/MCP 平均耗时.
- User experience Tab 1 adds 子部门使用AI交付的情况(AR与MR), AR详情列表, and MR详情列表.
- User experience Tab 2 includes coding user indicators.
- User experience Tab 4 includes P50/P90, first token latency, first validation pass rate, adoption/reject/interrupt rates, manual edit rate, and high-risk session list.

- [ ] **Step 4: Run verification**

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected: `prototype-v2.3.html structure checks passed`.
