# v2.3 HTML Prototype Design

## Scope

Build a self-contained static HTML prototype from `AI_coding运营平台内部完整页面设计文档 26.6.28 v2.3.md`.

## Prototype Pages

The prototype covers the P0 flow in the v2.3 document:

- 运营总览
- 用户体验分析
- 工程能力分析
- Session 诊断
- 问题闭环

工程能力分析 includes complete SDD 使用分析 and Skill 使用分析 sections. Subagent, MCP, and 工具调用 tabs are visible as lighter P1 previews.

## Overview Metric Layer Update

The overview page shows the 29 home metrics as 8 grouped KPI cards, split into 2 visible metric layers:

- 用户体验层指标区: 4 grouped cards for 交付结果指标, AI 渗透指标, SDD 框架渗透指标, and SDD 会话体验指标.
- 工程能力运营层指标区: 4 grouped cards for SDD 框架, Skill, Subagent, and 工具/MCP.

Each layer has its own small heading in the upper-left of that layer's card area. Grouped card titles only show the metric class name, so the layer name is not repeated inside every card.

## Latest v2.3 Sync

The prototype is synced to the latest overview and user experience analysis definitions in the v2.3 document. Overview uses the updated 部门/组织对比区 and 综合运营风险提醒区 naming, includes 编码用户数 and 编码用户AI渗透率, and uses the updated 目标subagent/目标工具 MCP耗时 labels. 用户体验分析 includes sub-department AR/MR delivery, AR detail, MR detail, coding user adoption metrics, and the expanded SDD session experience health metrics.

## Interaction Model

The file uses in-page navigation with JavaScript. Primary interactions demonstrate:

- Switch between the 5 main pages.
- Switch tabs inside 用户体验分析 and 工程能力分析.
- Click metrics, risks, sessions, and issues to open a right-side drill-down drawer.
- Follow the P0 chain: 运营总览 KPI -> Session 诊断 -> 创建问题闭环.

## Visual Direction

The UI is an internal operations console, not a marketing page. It uses a restrained professional layout: fixed sidebar, compact top filters, dense KPI groups, tables, trend blocks, status tags, and drawer details. The palette avoids a single-hue look by combining neutral surfaces with blue, teal, amber, green, and red semantic accents.

## Deliverables

- `prototype-v2.3.html`: static clickable prototype.
- `tests/prototype-v23-checks.ps1`: structural checks for required pages, tabs, metrics, and interactions.

## Constraints

- No package install.
- No build step.
- No external network assets.
- The file should open directly in a browser.

## Verification

Run:

```powershell
powershell -ExecutionPolicy Bypass -File tests\prototype-v23-checks.ps1
```

Expected result after implementation:

```text
prototype-v2.3.html structure checks passed
```
