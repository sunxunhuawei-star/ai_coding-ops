$ErrorActionPreference = 'Stop'

$root = Get-Location
$frontend = Join-Path $root 'frontend'
$packagePath = Join-Path $frontend 'package.json'
$appPath = Join-Path $frontend 'src\App.tsx'
$stylesPath = Join-Path $frontend 'src\styles.css'

if (-not (Test-Path -LiteralPath $frontend)) {
  throw 'frontend directory is missing'
}

foreach ($path in @(
  $packagePath,
  (Join-Path $frontend 'index.html'),
  (Join-Path $frontend 'vite.config.ts'),
  (Join-Path $frontend 'tsconfig.json'),
  (Join-Path $frontend 'src\main.tsx'),
  $appPath,
  $stylesPath
)) {
  if (-not (Test-Path -LiteralPath $path)) {
    throw "Missing frontend file: $path"
  }
}

$package = Get-Content -LiteralPath $packagePath -Raw -Encoding UTF8
$app = Get-Content -LiteralPath $appPath -Raw -Encoding UTF8
$styles = Get-Content -LiteralPath $stylesPath -Raw -Encoding UTF8

$requiredPackageMarkers = @(
  '"react"',
  '"react-dom"',
  '"vite"',
  '"typescript"',
  '"echarts"',
  '"echarts-for-react"',
  '"lucide-react"',
  '"build": "tsc -b && vite build"'
)

foreach ($item in $requiredPackageMarkers) {
  if ($package -notlike "*$item*") {
    throw "Missing package marker: $item"
  }
}

$requiredAppMarkers = @(
  'data-app="ai-coding-ops-v23"',
  'data-page="overview"',
  'data-page="experience"',
  'data-page="capability"',
  'data-page="sessions"',
  'data-page="issues"',
  'data-filter="time-granularity"',
  'data-chart="ai-led-ar-daily-bars-ratio-line"',
  'data-ar-detail-count="8"',
  'data-session-list="10-anomaly-sessions"',
  'human-intervention-session-analysis',
  'ReactECharts',
  'showPage',
  'openDrawer'
)

foreach ($item in $requiredAppMarkers) {
  if ($app -notlike "*$item*") {
    throw "Missing App marker: $item"
  }
}

$requiredStyleMarkers = @(
  '.app-shell',
  '.sidebar',
  '.metric-card',
  '.chart-panel',
  '.drawer',
  '.compact-metrics'
)

foreach ($item in $requiredStyleMarkers) {
  if ($styles -notlike "*$item*") {
    throw "Missing style marker: $item"
  }
}

Write-Host 'frontend structure checks passed'
