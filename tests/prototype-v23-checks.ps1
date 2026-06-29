$ErrorActionPreference = 'Stop'
$prototypePath = Join-Path (Get-Location) 'prototype-v2.3.html'

if (-not (Test-Path -LiteralPath $prototypePath)) {
  throw 'prototype-v2.3.html is missing'
}

$html = Get-Content -LiteralPath $prototypePath -Raw -Encoding UTF8

$required = @(
  'data-page="overview"',
  'data-source-doc="v2.3-2026-06-28"',
  'data-global-filter-set="time-granularity-org"',
  'data-filter="time-granularity"',
  'data-overview-display="layered-left-title"',
  'data-doc-sync="overview-experience-latest"',
  'data-experience-kpi-display="grouped-by-metric-class"',
  'data-tab-metric-style="compact-separated"',
  'data-page="experience"',
  'data-page="capability"',
  'data-page="sessions"',
  'data-page="issues"',
  'data-overview-layer="user-experience"',
  'data-overview-layer="engineering-capability"',
  'data-overview-section="org-comparison"',
  'data-overview-section="ops-risk"',
  'data-risk-action="human-intervention-session-analysis"',
  'data-metric="coding-users"',
  'data-metric="coding-ai-penetration"',
  'data-experience-module="subdept-delivery"',
  'data-experience-module="ar-detail"',
  'data-experience-module="mr-detail"',
  'data-experience-module="sdd-experience-health"',
  'data-department-examples="base-station-product-5g,besa,ngr,platform,research"',
  'data-chart="ai-led-ar-daily-bars-ratio-line"',
  'data-chart-axis="clear-values"',
  'data-chart-row="ai-led-ar-full-row"',
  'data-detail-layout="ar-full-row"',
  'data-ar-detail-count="8"',
  'data-detail-layout="mr-full-row"',
  'data-session-list="10-anomaly-sessions"',
  'data-session-metric-style="compact-separated"',
  'data-issue-kpi-style="compact-separated"',
  'data-issue-category-style="compact-separated"',
  'overview-layer-title',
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
