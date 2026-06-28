$ErrorActionPreference = 'Stop'
$prototypePath = Join-Path (Get-Location) 'prototype-v2.3.html'

if (-not (Test-Path -LiteralPath $prototypePath)) {
  throw 'prototype-v2.3.html is missing'
}

$html = Get-Content -LiteralPath $prototypePath -Raw -Encoding UTF8

$required = @(
  'data-page="overview"',
  'data-source-doc="v2.3-2026-06-28"',
  'data-overview-display="layered-left-title"',
  'data-doc-sync="overview-experience-latest"',
  'data-page="experience"',
  'data-page="capability"',
  'data-page="sessions"',
  'data-page="issues"',
  'data-overview-layer="user-experience"',
  'data-overview-layer="engineering-capability"',
  'data-overview-section="org-comparison"',
  'data-overview-section="ops-risk"',
  'data-metric="coding-users"',
  'data-metric="coding-ai-penetration"',
  'data-experience-module="subdept-delivery"',
  'data-experience-module="ar-detail"',
  'data-experience-module="mr-detail"',
  'data-experience-module="sdd-experience-health"',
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
