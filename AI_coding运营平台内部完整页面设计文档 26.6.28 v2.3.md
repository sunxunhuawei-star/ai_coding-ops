# AI_coding 运营平台内部完整页面设计文档 26.6.28 v2.3

## 1. 文档说明

### 1.1 文档定位

本文档基于《AI_coding 运营平台前台页面指标与页面设计 26.6.28 v2.0》扩展，面向产品、前端、数据、平台运营、业务部门 harness 工程师，用于统一前台页面的信息架构、页面布局、指标口径、下钻路径、权限边界和一期落地范围。

本文档不是纯指标清单，也不是大屏方案，而是内部产品设计规格。页面要服务三类动作：

1. 看清 AI coding 有没有真实用起来。
2. 看清 SDD、skill、subagent、工具、MCP 等工程能力是否带来有效产出。
3. 从汇总指标下钻到 session 和问题闭环，推动 harness 工程与 skill 改进。

### 1.2 设计输入

| 输入文档 | 采用内容 |
|---|---|


### 1.3 页面范围

最新版本前台主导航仍采用 5 个一级页面；相对 v2.0，用户体验分析的二级信息架构从“用户 AI 用没用 / 框架用没用 / 体验好不好”细化为指标分类视角：

```text
AI coding 运营平台
├── 运营总览
├── 用户体验分析
│   ├── 结果指标(AI在业务上交付结果指标)
│   ├── AI渗透指标（AI用没用）
│   ├── SDD框架渗透指标
│   └── SDD会话体验指标
├── 工程能力分析
│   ├── SDD 使用分析
│   ├── Skill 使用分析
│   ├── Subagent 使用分析
│   ├── MCP 调用分析
│   └── 工具调用分析
├── Session 诊断
└── 问题闭环
```

交付结果、部门对比、成本资源、数据质量等能力不作为一期主导航扩展页，而是嵌入上述页面的模块、抽屉或详情视图中。

### 1.4 v2.1 相对 v2.0 的差异摘要

| 差异项 | v2.0 | v2.1 / v2.2 最新处理 |
|---|---|---|
| 用户体验分析二级结构 | 用户 AI 用没用、框架用没用、体验好不好 | 调整为结果指标、AI 渗透指标、SDD 框架渗透指标、SDD 会话体验指标 |
| 用户体验层指标表 | 以单列指标清单展示，口径较通用 | 增加“指标类 / 指标 / 子指标 / 计算口径 / 默认下钻”，便于运营按指标域看问题 |
| 工程能力运营层指标表 | SDD、skill、subagent、工具、MCP 指标分散展示 | 增加 SDD 框架、Skill、subagent、工具/MCP 分类，统一频次、覆盖、占比、耗时、成功率口径 |
| 运营总览指标组织 | 已按用户体验层、工程能力运营层分层，但指标颗粒偏少 | 保留双层首页结构，补齐 v2.1 的细分指标类，并区分首屏核心指标和展开指标 |
| 下钻路径 | 以页面跳转为主 | 每个指标类都明确默认下钻到用户、部门、task、session、AR/MR 或能力详情 |

## 2. 设计目标与原则

### 2.1 核心目标

| 目标 | 页面承接 | 典型问题 |
|---|---|---|
| 管理 AI coding 使用情况 | 运营总览、用户体验分析 | 哪些部门在用，哪些用户没用起来，AI 参与了多少 MR/AR |
| 运营 AI coding 工程能力 | 工程能力分析 | SDD、skill、subagent、MCP、工具是否被使用，效果如何 |
| 发现并闭环过程问题 | Session 诊断、问题闭环 | 低效 session 卡在哪个阶段，问题是否有人负责和验证 |

### 2.2 设计原则

| 原则 | 说明 |
|---|---|
| 指标可下钻 | 每个异常指标都要能下钻到部门、用户、task、session 或问题 |
| 过程与结果联动 | 不只看 AR/MR 占比，还要能解释它来自哪些 session 和工程能力 |
| 强归因默认 | 默认展示 high confidence 数据，推断归因通过开关显示 |
| 结构化事件优先 | Session 诊断默认展示摘要、事件、指标和脱敏路径，不直接暴露 prompt 原文和源码 |
| 闭环可验证 | 问题关闭需要有指标前后对比或 session 复验结果 |
| 角色分层 | 开发人员、部门 harness 工程师、平台运营、管理者看到的粒度不同 |

## 3. 用户角色与权限

| 用户角色 | 主要诉求 | 默认权限 | 关键页面 |
|---|---|---|---|
| 软件开发人员 | 复盘自己的 AI coding 过程，定位失败、卡顿、上下文不足、测试失败等问题 | 查看本人统计、本人 session、本人问题 | 用户体验分析、Session 诊断 |
| 业务部门 harness 工程师 | 分析本部门 SDD、skill、agent 能力是否有效，推动改进 | 查看本部门聚合统计、脱敏 session、授权后详情 | 用户体验分析、工程能力分析、问题闭环 |
| 装备部门/平台运营 | 看全公司和部门 adoption、token、成本、交付占比、质量趋势 | 查看全局聚合、脱敏明细、创建和分派问题 | 运营总览、工程能力分析、问题闭环 |
| 管理者 | 看 AI coding 对研发交付的贡献和瓶颈 | 查看全局和部门汇总，不看敏感明细 | 运营总览 |
| 数据/平台管理员 | 排查数据质量、归因、链路接入问题 | 查看数据质量和系统诊断信息 | 运营总览数据质量入口、Session 诊断 |

权限默认规则：

1. 开发人员只能看到自己的 session 明细。
2. 部门 harness 工程师可看本部门用户列表和 session 摘要，查看完整日志或 diff 需要授权。
3. 平台运营默认看全局聚合和脱敏 session，不默认展示源码、prompt 原文、命令输出。
4. 管理者视图只展示趋势、排行、风险和闭环进度。
5. 任何页面涉及 `relation_confidence=medium/low` 的推断数据，都必须显式标记。

## 4. 全局页面框架

### 4.1 页面骨架

所有页面使用一致的框架：

```text
顶部区域：
产品名 / 当前页面 / 时间范围 / 数据更新时间 

左侧导航：
运营总览
用户体验分析
工程能力分析
Session 诊断
问题闭环

主内容区域：
页面标题与一句定位
全局筛选器
关键指标卡
趋势/分布/排行/漏斗
明细表
下钻抽屉或详情页
```

### 4.2 全局筛选器

| 筛选项 | 控件建议 | 默认值 | 说明 |
|---|---|---|---|
| 时间范围 | 日期范围选择器 + 快捷项 | 近 30 天 | 今日、近 7 天、近 30 天、本月、自定义 |
| 统计粒度 | 选择器 | 时间段粒度 | 天、周、月、年 |
| 组织范围 | 级联选择器 | 用户权限范围 | 公司、PDU、部门、小组 |


<!-- | 项目/仓库 | 多选搜索框 | 全部 | 支持 project、repo 搜索 | -->

筛选器交互规则：

1. 页面切换时保留时间范围和组织范围。
2. 从指标下钻到详情页时，自动带入当前筛选条件。
3. 用户没有权限的筛选项不可选，显示为禁用状态和原因说明。

### 4.3 通用组件

#### 4.3.1 KPI 指标卡

指标卡统一包含：

- 指标名称。
- 当前值。
- 环比或同比变化。
- 口径提示。
- 数据置信度标识。
- 点击后的下钻目标。

状态规则：

| 状态 | 展示方式 |
|---|---|
| 正常 | 普通数值和趋势箭头 |
| 风险 | 标记风险色，并显示触发规则 |
| 数据不足 | 显示 `--`，tooltip 说明缺失字段 |
| 推断数据 | 显示 confidence 标签 |

#### 4.3.2 图表

| 图表类型 | 使用场景 |
|---|---|
| 折线图 | 活跃用户、MR/AR AI 占比、token、准确率、闭环率趋势 |
| 柱状图 | 部门排行、skill 排行、失败原因分布 |
| 漏斗图 | SDD 标准流程转化 |
| 热力图 | 部门 x 指标健康度 |
| 堆叠条形图 | 工具类型、任务类型、错误类型分布 |
| 时间线 | 单 session 过程还原 |

#### 4.3.3 明细表

表格默认能力：

- 列配置。
- 排序。
- 筛选。
- 搜索。
- 导出脱敏数据。
- 行点击打开详情抽屉。
- 保存当前筛选视图。

敏感字段处理：

- `prompt` 原文默认不可见。
- `git diff` 默认不可见。
- 文件路径默认展示脱敏路径或 hash。
- 命令输出只展示命令类别、退出码、耗时、错误类型。

#### 4.3.4 下钻抽屉

通用抽屉用于从指标、图表、表格快速查看：

1. 当前对象的摘要。
2. 关联指标。
3. 关联 session/task/MR/AR。
4. 可执行动作：查看详情、创建问题、复制链接、导出摘要。

## 5. 指标体系与口径

### 5.1 指标分层

| 分组 | 核心问题 | 指标方向 |
|---|---|---|
| 用户体验层 | AI coding 有没有用起来、使用 AI 的交付结果、SDD 框架用没用、体验好不好 | 用户数、活跃用户、用户占比、session 数、AI 参与 MR/AR 占比、skill 使用率、SDD 任务时长、人工介入次数 |
| 工程能力运营层 | AI coding 工程能力是否用起来，主要问题是什么，能否追溯到低效 session | SDD 使用情况、白名单 skill、subagent 使用情况、工具/MCP 调用情况、工程能力问题、低效 session 列表 |
| 质量分析改进闭环 | 具体 session 的低效点在哪里，问题有没有被组织化解决 | 上下文不足、plan 质量不足、工具失败、bash 占比异常、测试失败、人工修改高、问题闭环率 |

### 5.2 用户体验层指标

| 指标类 | 指标 | 子指标 | 计算口径 | 主要页面 | 默认下钻 |
|---|---|---|---|---|---|
| 交付结果指标 | AI 入库需求占比 | 开发需求数、AI 辅助开发需求数 | `count(ar where linked_mr_AI_RATIO > 0) / count(ar with merged_mr)` | 运营总览、用户体验分析 | AR 明细、关联 MR/session |
| 交付结果指标 | AI 主导 AR 占比 | AI 入库行数、MR 总入库行数 | `count(ar where linked_mr_AI_RATIO >= 70%) / count(ar with merged_mr)` | 运营总览、用户体验分析 | AI 主导 AR 明细 |
| 交付结果指标 | MR AI 实现占比 | 总合入 MR 数量、AI 辅助开发 MR 数量 | `count(mr where linked_session_count > 0 and relation_confidence='high') / count(merged_mr)` | 运营总览、用户体验分析 | MR 明细、关联 task/session |
| AI 渗透指标 | AI coding 活跃用户数 | 活跃用户数、用户上量占比 | `count(distinct user_id where session_start)` | 运营总览、用户体验分析 | 用户列表 |
| AI 渗透指标 | 未使用用户数 | 有资格开发者人数、未使用用户数 | `eligible_developer_count - active_user_count` | 运营总览、用户体验分析 | 沉默用户列表 |
| AI 渗透指标 | 编码用户数 |  | | 运营总览、用户体验分析 | 用户列表 |
| AI 渗透指标 | 编码用户AI渗透率 |  |  | 运营总览、用户体验分析 | 用户列表 |
| AI 渗透指标 | 人均 token 消耗 | token 总消耗、活跃用户数 | `sum(total_tokens) / active_user_count` | 运营总览、用户体验分析 | 高消耗用户 |
| AI 渗透指标 | 人均生成代码行数 | AI 生成/修改行数、活跃用户数 | `sum(ai_generated_lines) / active_user_count` | 运营总览、用户体验分析 | 高生成量用户和 session |
| SDD 框架渗透指标 | SDD 用户数 | SDD 使用用户数 | `count(distinct user_id where task_type='sdd')` | 用户体验分析、工程能力分析 | SDD 用户列表 |
| SDD 框架渗透指标 | SDD 用户占比 | SDD 用户数、总有资格用户数 | `count(distinct user_id where task_type='sdd') / eligible_developer_count` | 运营总览、用户体验分析 | 部门对比 |
| SDD 框架渗透指标 | 人均使用次数 | SDD task 数、SDD 用户数 | `count(task where task_type='sdd') / sdd_user_count` | 运营总览、用户体验分析 | SDD task 列表 |
| SDD 框架渗透指标 | 人均生成代码行数 | SDD AI 生成行数、SDD 用户数 | `sum(ai_generated_lines where task_type='sdd') / sdd_user_count` | 运营总览、用户体验分析 | SDD 高产出 task |
| SDD 会话体验指标 | 平均会话时长 | SDD session 时长 | `avg(session_duration where task_type='sdd')` | 运营总览、用户体验分析 | 高耗时 SDD session |
| SDD 会话体验指标 | 人工介入次数 | user_confirm、user_interrupt、human_edit_after_ai | `count(user_confirm + user_interrupt + human_edit_after_ai where task_type='sdd')` | 运营总览、用户体验分析 | 高人工介入 session |


### 5.3 工程能力运营层指标

| 指标类 | 指标 | 子指标 | 计算口径 | 主要页面 | 默认下钻 |
|---|---|---|---|---|---|
| SDD 框架 | SDD 一次生成时长 | task_start_time、first_validation_end_time | `first_validation_end_time - task_start_time` | 工程能力分析 | SDD 流程漏斗、长耗时 task |
| SDD 框架 | SDD 一次生成准确率 | 首次验证通过 task、SDD task | `first_validation_passed_sdd_task_count / sdd_task_count` | 工程能力分析 | 失败 task、失败 session |
| Skill | skill 调用频次 | skill_invoke 事件数 | `count(skill_invoke)` | 工程能力分析 | skill 详情 |
| Skill | 使用 skill 的数量 | 被调用 skill 去重数 | `count(distinct skill_name where skill_invoke)` | 工程能力分析 | skill 排行 |
| Skill | 目标 skill 使用占比 | 使用目标 skill 的用户数、活跃用户数 | `count(distinct user_id where skill_name = target_skill) / active_user_count` | 工程能力分析 | skill 用户列表 |
| Skill | skill 平均耗时 | skill 调用耗时 | `avg(skill_invoke.duration_ms)` | 工程能力分析 | 高耗时 skill 样本 |
| Subagent | subagent 调用频次 | subagent_invoke 事件数 | `count(subagent_invoke)` | 工程能力分析 | subagent 详情 |
| Subagent | 使用 subagent 的数量 | 被调用 subagent 去重数 | `count(distinct subagent_name where subagent_invoke)` | 工程能力分析 | subagent 排行 |
| Subagent | 目标 subagent 使用占比 | 使用目标 subagent 的用户数、活跃用户数 | `count(distinct user_id where subagent_name = target_subagent) / active_user_count` | 工程能力分析 | subagent 用户列表 |
| Subagent | 目标subagent 平均耗时 | subagent 调用耗时 | `avg(subagent_invoke.duration_ms)` | 工程能力分析 | 高耗时 subagent session |
| 工具/MCP | 工具/MCP 调用频次 | tool_call、mcp_invoke 事件数 | `count(tool_call) + count(mcp_invoke)` | 工程能力分析 | 工具/MCP 调用明细 |
| 工具/MCP | 使用工具/MCP 的数量 | 被调用工具和 MCP 去重数 | `count(distinct tool_name) + count(distinct mcp_name)` | 工程能力分析 | 工具/MCP 排行 |
| 工具/MCP | 目标工具/MCP 使用占比 | 使用目标工具/MCP 的 session 数、总 session 数 | `count(distinct session_id where tool_or_mcp = target) / session_count` | 工程能力分析 | 目标工具/MCP session |
| 工具/MCP | 目标工具/MCP 平均耗时 | 工具和 MCP 调用耗时 | `avg(tool_call.duration_ms union mcp_invoke.duration_ms)` | 工程能力分析 | 高耗时调用样本 |
| 工具/MCP | 工具/MCP 调用成功率 | 成功调用数、总调用数 | `(success_tool_call_count + success_mcp_call_count) / (total_tool_call_count + total_mcp_call_count)` | 工程能力分析 | 失败工具/MCP 列表 |

### 5.4 过程问题指标

| 指标 | 判断方式 | 主要用途 | 主要页面 |
|---|---|---|---|
| 输入上下文完备性评分 | 是否包含需求、验收标准、文件引用、错误日志、约束说明 | 判断 prompt/spec 是否足够 | Session 诊断 |
| SDD 头脑风暴框架能力评分 | plan 是否覆盖需求拆解、影响面、测试策略、风险点 | 衡量 SDD plan 质量 | Session 诊断、工程能力分析 |
| 生成代码测试成功率 | `validation_passed_count / validation_run_count` | 判断代码生成质量 | Session 诊断 |
| 工具失败率 | `failed_tool_call_count / tool_call_count` | 判断工程环境/权限问题 | 工程能力分析、Session 诊断 |
| 命令失败率 | `command_exit_code != 0 的次数 / command_run_count` | 定位 bash/测试/构建问题 | 工程能力分析、Session 诊断 |
| 用户打断率 | `interrupt_count / session_count` | 判断体验或方向偏差 | 用户体验分析、Session 诊断 |
| 用户拒绝率 | `reject_count / suggestion_count` | 判断生成结果可信度 | 用户体验分析、Session 诊断 |
| 重试次数 | `retry_count` 或 `fix_iteration_count` | 判断一次生成质量 | Session 诊断 |
| 验证失败原因分布 | compile_error、test_failed、lint_failed、timeout 等 | 指导工程能力优化 | 工程能力分析、Session 诊断 |
| 主要瓶颈阶段 | context、planning、generation、tool、validation、delivery | 生成诊断结论 | Session 诊断 |
| AI 后人工修改率 | `human_modified_after_ai_lines / ai_generated_lines` | 判断生成结果可用性 | 用户体验分析、Session 诊断 |
| bash 工具调用比例 | `bash_tool_call_count / tool_call_count` | 判断工具使用结构 | 工程能力分析、Session 诊断 |
| AI 工作时长占比 | `AI_active_duration / task_total_duration` | 判断协作效率 | 用户体验分析、工程能力分析 |
| 首次验证通过率 | `first_validation_passed_count / validation_task_count` | 判断一次生成质量 | 工程能力分析、Session 诊断 |
| 用户采纳率 | `accepted_task_count / generated_task_count` | 判断结果可信度 | 运营总览、用户体验分析 |

### 5.5 问题闭环指标

| 指标 | 计算口径 | 主要页面 |
|---|---|---|
| 发现问题数 | `count(issue where source=session_diagnosis/metric_alert/manual)` | 运营总览、问题闭环 |
| 待处理问题数 | `status in open/in_progress` | 运营总览、问题闭环 |
| 问题闭环率 | `closed_issue_count / total_issue_count` | 运营总览、问题闭环 |
| 平均闭环时长 | `avg(issue_closed_time - issue_created_time)` | 问题闭环 |
| 重复问题率 | `duplicate_issue_count / total_issue_count` | 问题闭环 |
| 改进后指标提升 | `after_metric - before_metric` | 问题闭环 |

## 6. 页面详细设计

## 6.1 运营总览

### 页面定位

运营总览是管理者、装备部门、平台运营的默认首页，用来回答“AI coding 当前是否健康，哪里需要关注，下一步应该看哪个页面”。

### 目标用户

- 管理者。
- 装备部门/平台运营。
- 业务部门 harness 工程师。

### 页面入口

- 登录后的默认首页。
- 汇报场景分享链接。
- 问题闭环、工程能力分析返回总览。

### 页面布局

```text
页面标题：运营总览
页面说明：按用户体验层和工程能力运营层查看 AI coding 当前是否用起来、能力是否有效、哪里需要运营动作

全局筛选器
用户体验层指标区
工程能力运营层指标区
部门/组织对比区
综合运营风险提醒区
待处理问题区
数据质量提示区
```


### 指标分层规则

运营总览的主指标必须按照 5.1 指标分层展示。首页展示所有指标，但不将所有指标平铺为独立大 KPI 卡，而是按照 2 个指标层、8 个指标类进行归纳合并展示。

首页指标展示规则：

1. 页面主视觉只展示 8 张分组总卡，确保核心指标区在桌面端 1-2 屏内完成展示。
2. 每个分组总卡对应一个指标类，卡内使用 mini 指标块展示该类下的全部指标。
3. 29 个指标必须全部可见，不进入“更多指标”折叠，不以表格或列表作为首页主展示形态。
4. 每个 mini 指标块保留指标名、当前值、状态颜色和默认下钻目标。
5. 点击分组卡内任一 mini 指标，进入对应分析页的默认 tab 或打开下钻抽屉。
6. 两个指标层必须作为独立小标题分别放到每层卡片区域的左上部分，不在每张分组总卡标题中重复展示指标层名称。

首页主视觉结构：

```text
用户体验层指标区
  交付结果指标卡
  AI 渗透指标卡
  SDD 框架渗透指标卡
  SDD 会话体验指标卡

工程能力运营层指标区
  SDD 框架指标卡
  Skill 指标卡
  Subagent 指标卡
  工具/MCP 指标卡
```

展示要求：

1. 每个指标层区块左上角展示层标题，标题下或右侧可展示一句解释该层回答的问题。
2. 分组总卡标题只展示指标类名称，如“交付结果指标”“Skill”“工具/MCP”。
3. 两个指标层在视觉上应有清晰分隔，但仍属于同一个首页核心指标区，不拆成独立页面或折叠区。


| 指标层 | 首页回答的问题 | 主下钻方向 |
|---|---|---|
| 用户体验层 | 用户有没有真实用起来、用得深不深、体验是否可接受 | 用户体验分析、部门/用户/session 明细 |
| 工程能力运营层 | SDD、skill、工具、MCP 等工程能力是否带来有效产出 | 工程能力分析、失败 task/session、能力详情 |

首页分组总卡结构：

| 指标层 | 分组总卡 | 卡内 mini 指标数 | 主观察指标示例 |
|---|---|---:|---|
| 用户体验层 | 交付结果指标 | 3 | AI 入库需求占比 |
| 用户体验层 | AI 渗透指标 | 5 | AI coding 活跃用户数 |
| 用户体验层 | SDD 框架渗透指标 | 4 | SDD 用户数 |
| 用户体验层 | SDD 会话体验指标 | 2 | 平均会话时长 |
| 工程能力运营层 | SDD 框架 | 2 | SDD 一次生成准确率 |
| 工程能力运营层 | Skill | 4 | skill 调用频次 |
| 工程能力运营层 | Subagent | 4 | subagent 调用频次 |
| 工程能力运营层 | 工具/MCP | 5 | 工具/MCP 调用成功率 |

### 用户体验层指标区

用户体验层指标位于运营总览第一组分组卡，回答“用户有没有用起来、用得深不深、结果是否被采纳”。页面上以独立区块展示，区块左上角标题为“用户体验层指标区”。首页展示 4 张分组总卡，卡内展示如下 14 个 mini 指标：

| 指标类 | 指标 | 说明 | 点击行为 |
|---|---|---|---|
| 交付结果指标 | AI 入库需求占比 | 衡量开发需求中有 AI 参与交付的比例 | 打开 AR 明细，带入 AI 参与筛选 |
| 交付结果指标 | AI 主导 AR 占比 | 衡量 AI 贡献达到主导阈值的 AR 比例 | 打开 AI 主导 AR 明细 |
| 交付结果指标 | MR AI 实现占比 | 衡量合入 MR 中由 AI 辅助实现的比例 | 打开 MR 明细和关联 session |
| AI 渗透指标 | AI coding 活跃用户数 | 衡量统计周期内真实启动 AI coding session 的用户规模 | 打开用户列表 |
| AI 渗透指标 | 未使用用户数 | 衡量有资格但未产生 session 的沉默用户规模 | 打开沉默用户列表 |
| AI 渗透指标 | 编码用户数 | 使用AI生成MR中代码的用户数 | 打开用户列表 |
| AI 渗透指标 | 编码用户AI渗透率 | 使用AI生成MR中代码的用户数/提交MR的用户数 | 打开用户列表 |
| AI 渗透指标 | 人均 token 消耗 | 衡量使用深度和资源消耗 | 打开高消耗用户和 session |
| AI 渗透指标 | 人均生成代码行数 | 衡量 AI 实际参与代码生成的深度 | 打开高生成量 session |
| SDD 框架渗透指标 | SDD 用户数 | 衡量使用 SDD 框架的用户规模 | 打开 SDD 用户列表 |
| SDD 框架渗透指标 | SDD 用户占比 | 衡量 SDD 在有资格用户中的渗透程度 | 打开部门 SDD 对比 |
| SDD 框架渗透指标 | 人均使用次数 | 衡量 SDD 用户重复使用程度 | 打开 SDD task 列表 |
| SDD 框架渗透指标 | 人均生成代码行数 | 衡量 SDD 场景下 AI 代码产出深度 | 打开 SDD 高产出 task |
| SDD 会话体验指标 | 平均会话时长 | 衡量 SDD 会话效率 | 打开高耗时 SDD session |
| SDD 会话体验指标 | 人工介入次数 | 衡量 SDD 会话中用户确认、打断、人工修改的压力 | 打开高人工介入 session |



### 工程能力运营层指标区

工程能力运营层指标位于运营总览第二组分组卡，回答“工程能力有没有被用起来、使用质量是否健康、是否能追溯到低效 session”。页面上以独立区块展示，区块左上角标题为“工程能力运营层指标区”。首页展示 4 张分组总卡，卡内展示如下 15 个 mini 指标：

| 指标类 | 指标 | 说明 | 点击行为 |
|---|---|---|---|
| SDD 框架 | SDD 一次生成时长 | 衡量 SDD 从任务开始到首次验证结束的效率 | 打开 SDD 流程漏斗和长耗时 task |
| SDD 框架 | SDD 一次生成准确率 | 衡量 SDD 首次生成后首次验证通过质量 | 打开失败 task 和失败 session |
| Subagent | subagent 调用频次 | 衡量 subagent 协作能力被调用规模 | 打开 subagent 排行和详情 |
| Subagent | 使用 subagent 的数量 | 衡量 subagent 能力覆盖面 | 打开 subagent 分类分布 |
| Subagent | 目标 subagent 使用占比 | 衡量重点 subagent 在活跃用户中的渗透 | 打开目标 subagent 用户列表 |
| Subagent | 目标subagent 平均耗时 | 衡量多 agent 协作效率 | 打开高耗时 subagent session |
| Skill | skill 调用频次 | 衡量白名单 skill 被调用规模 | 打开 skill 排行和详情 |
| Skill | 使用 skill 的数量 | 衡量工程能力覆盖面 | 打开 skill 分类分布 |
| Skill | 目标 skill 使用占比 | 衡量重点 skill 在活跃用户中的渗透 | 打开目标 skill 用户列表 |
| Skill | skill 平均耗时 | 衡量 skill 执行效率 | 打开高耗时 skill 样本 |
| 工具/MCP | 工具/MCP 调用频次 | 衡量工程工具和 MCP 服务调用规模 | 打开工具/MCP 调用明细 |
| 工具/MCP | 使用工具/MCP 的数量 | 衡量工程工具和 MCP 服务覆盖面 | 打开工具/MCP 排行 |
| 工具/MCP | 目标工具/MCP 使用占比 | 衡量重点工具或 MCP 在 session 中的使用程度 | 打开目标工具/MCP session |
| 工具/MCP | 目标工具/MCP 平均耗时 | 衡量调用效率和潜在阻塞 | 打开高耗时调用样本 |
| 工具/MCP | 工具/MCP 调用成功率 | 衡量工具和 MCP 服务稳定性 | 打开失败工具/MCP 列表 |



### 部门/组织对比区

模块：

- 用户体验层组织对比：部门 AI 使用热力图、用户占比排行、AI 参与 AR 占比排行、用户采纳率排行。
- 工程能力运营层组织对比：部门 SDD 质量排行、skill 成功率排行、工具/MCP 成功率排行、低效 session 数排行。

表格字段：

| 字段 | 指标层 | 说明 |
|---|---|---|
| 部门 | 通用 | 组织名称 |
| 活跃用户数 | 用户体验层 | AI coding 活跃用户 |
| 用户占比 | 用户体验层 | 活跃用户 / 有资格开发者 |
| AI 参与 AR 占比 | 用户体验层 | 交付参与度 |
| 用户采纳率 | 用户体验层 | accepted_task_count / generated_task_count |
| SDD 准确率 | 工程能力运营层 | 首次生成后首次验证通过率 |
| skill 成功率 | 工程能力运营层 | success_skill_invoke / total_skill_invoke |
| 工具/MCP 成功率 | 工程能力运营层 | 工具与 MCP 调用成功率摘要 |
| 待闭环问题 | 跨层闭环 | open/in_progress 问题数 |

部门字段使用如下实例：使用基站产品5G、基站产品besa、基站产品NGR、基站平台部、研究部

点击部门时，打开部门视角抽屉：

- 部门用户体验层指标。
- 部门工程能力运营层指标。
- 分层趋势。
- 高风险用户、失败 task 和低效 session 样本。
- 跳转用户体验分析或工程能力分析。

### 工程能力运营层能力摘要

工程能力摘要只解释第二层指标，不再与用户体验层 KPI 混排。展示 SDD、skill、subagent、MCP、工具的概览：

| 能力 | 指标 | 风险判定 |
|---|---|---|
| SDD | 使用人数、一次生成准确率、一次生成时长 | 准确率下降、时长上升 |
| Skill | 使用频次、渗透率、失败率 | 高频低成功率 |
| Subagent | 调用次数、任务参与率、平均 agent 数 | 多 agent 但无产出 |
| MCP | 调用次数、成功率、平均耗时 | 成功率低、耗时高 |
| 工具 | 工具调用成功率、bash 占比、失败 Top N | 工具/权限失败异常 |

### 综合运营风险提醒区

风险提醒按来源层分组，并要求每个风险都能下钻到 session 或问题闭环。

用户体验层风险卡片类型：

- 高 token 低产出部门。
- AI 参与 AR 占比下降。
- 用户采纳率下降。
- 人工介入次数上升。

工程能力运营层风险卡片类型：

- SDD 准确率下降。
- SDD 一次生成时长上升。
- 高频低成功率 skill。
- 工具失败率异常。
- MCP 调用成功率下降。

跨层闭环风险卡片类型：

- 问题超期未闭环。
- 同一能力问题重复出现。
- 指标恶化但未创建问题。

每个风险卡片展示：

- 风险名称。
- 所属指标层。
- 影响范围。
- 触发指标。
- 可能原因。
- 推荐动作和默认下钻目标。

推荐动作示例：

```text
用户体验层风险：进入用户体验分析，分析人工介入次数上升的session和原因。
进入 SDD 使用分析，查看首次验证失败的 session。
创建问题闭环并指派给对应 skill owner。
```

### 待处理问题区

待处理问题区不作为第三层 KPI 混入主指标，而作为用户体验层和工程能力运营层的闭环结果展示。

展示字段：

| 字段 | 说明 |
|---|---|
| 问题分类 | 上下文不足、SDD plan 能力不足、skill 失败、工具/MCP 失败等 |
| 来源指标层 | 用户体验层、工程能力运营层、跨层闭环 |
| 影响范围 | 用户数、部门、task、session、MR/AR |
| owner | 当前负责人 |
| 状态 | open/triaged/in_progress/fixed/verified/closed |
| 验证方式 | 指标对比、样本复验、用户确认、数据质量恢复 |

点击问题进入问题闭环详情；点击来源对象进入对应的用户体验分析、工程能力分析或 Session 诊断。



### 空状态与异常状态

| 场景 | 展示 |
|---|---|
| 无权限查看全局 | 展示本人或本部门视图，并说明权限范围 |
| 无数据 | 展示接入状态和可能原因 |
| 数据延迟 | 展示最新入湖时间 |
| 归因置信度低 | 标注推断数据，不进入默认 KPI |

## 6.2 用户体验分析

### 页面定位

用户体验分析按 v2.1 指标分类回答四个问题：

1. AI 在业务上有没有形成交付结果。
2. AI coding 有没有在用户中渗透。
3. SDD 框架有没有被使用。
4. SDD 会话体验好不好。

### 目标用户

- 开发人员。
- 部门 harness 工程师。
- 平台运营。

### 页面入口

- 左侧导航。
- 运营总览 KPI 下钻。
- 部门风险卡片。
- Session 诊断返回用户维度。

### 页面结构

```text
页面标题：用户体验分析
全局筛选器

顶部体验 KPI
Tab 1：结果指标（AI 在业务上交付结果指标）
Tab 2：AI 渗透指标（AI 用没用）
Tab 3：SDD 框架渗透指标
Tab 4：SDD 会话体验指标
用户 / 部门 / session 明细表
```

### 页面样式
每个tab页中， 指标-数值对的样式改正：指标和数值更加紧凑，指标之间有明显分隔。


### 顶部体验 KPI
顶部KPI按照4类指标类展示，按照小标题分组

| 指标 | 说明 |
|---|---|
| AI 入库需求占比 | AI 是否进入真实业务需求交付 |
| MR AI 实现占比 | 合入 MR 中 AI 辅助实现的比例 |
| AI coding 活跃用户数 | 当前筛选范围内实际使用人数 |
| 未使用用户数 | 有资格但未使用 AI coding 的用户 |
| SDD 用户占比 | 标准框架采用率 |
| SDD 人均使用次数 | SDD 框架复用程度 |
| SDD 平均会话时长 | SDD 会话效率 |
| SDD 人工介入次数 | 用户需要手动介入的程度 |



### Tab 1：结果指标（AI 在业务上交付结果指标）

目的：识别 AI 是否真正进入业务交付，而不是只停留在会话使用。

模块：

1. AI 主导 AR 占比趋势。 这个指标单独占据一行
指标标题放在图表上方。
通过柱状、折线混合坐标图，横坐标使用时间，体现周期内每日 使用AI交付AR数、交付AR的比例。图表再优化一下，数字和坐标轴清楚一些
2. 子部门使用AI交付的情况(AR与MR)
3. AR详情列表，关联MR，支持跳转到session，生成8条数据。占据一整行
4. MR详情列表，支持跳转到session。占据一整行

表格字段：

| 字段 | 说明 |
|---|---|
| AR/MR ID | 交付对象 |
| 需求/仓库 | 交付所属需求和仓库 |
| AI 参与比例 | linked_mr_AI_RATIO |
| AI 主导标识 | 是否达到主导阈值 |
| 关联 task | 与交付相关的任务 |
| 关联 session | 可追溯的 AI coding session |
| relation_confidence | 交付归因置信度 |

### Tab 2：AI 渗透指标（AI 用没用）

目的：识别 adoption、活跃度和沉默用户。



模块：

1. 活跃用户趋势。
2. 新增/留存用户趋势。
3. 用户分层。
4. 部门用户覆盖率排行。
5. 沉默用户列表。

用户分层：

| 分层 | 判断方式 | 运营动作 |
|---|---|---|
| 新用户 | 首次使用时间在当前周期 | 引导查看最佳实践 |
| 活跃用户 | 当前周期 session 数高于阈值 | 提取优秀样例 |
| 低频用户 | 有使用但低于阈值 | 调研阻力 |
| 沉默用户 | 有资格但无 session | 部门推动 |
| 高消耗用户 | token 或 session 时长显著偏高 | 打开用户列表 |

明细字段：

| 字段 | 说明 |
|---|---|
| 用户 | 脱敏或权限内展示 |
| 部门 | 所属组织 |
| 最近使用时间 | 最近一次 session_start |
| session 数 | 当前周期 |
| task 数 | 当前周期 |
| token | 当前周期 |
| SDD 使用次数 | 标准框架使用情况 |
| 采纳率 | accepted / generated |
| 问题 session 数 | 诊断为低效或失败的 session |

点击用户进入用户详情抽屉：

- 用户使用趋势。
- 常用工具和场景。
- 常用 skill。
- 高耗时 session。
- 关联 MR/AR。

### Tab 3：SDD 框架渗透指标

目的：看 SDD 框架有没有在 AI coding 用户中真实采用，以及 SDD 是否形成可持续复用的任务流程。

模块：

1. SDD 使用人数和占比。
2. SDD 人均使用次数。
3. SDD 人均生成代码行数。
4. SDD 使用用户的新老分布。
5. SDD task 和 session 明细。

展示方式：

```text
SDD 框架采用漏斗：
有资格开发者
-> AI coding 活跃用户
-> SDD 使用用户
-> SDD task
-> SDD 关联交付
```

表格字段：

| 字段 | 说明 |
|---|---|
| task_id | SDD 任务 ID |
| 用户 | 脱敏用户或权限内真实用户 |
| 部门 | 所属组织 |
| 仓库 | repo |
| 使用次数 | 用户在统计周期内的 SDD task 数 |
| 生成代码行数 | SDD task 中 AI 生成/修改行数 |
| 使用人数 | distinct user_id |
| SDD 用户占比 | SDD 使用人数 / 有资格用户数 |
| 关联 session | session 数 |
| 关联交付 | commit/MR/AR 数 |

点击 task 或 session 跳转 Session 诊断；点击部门跳转部门视角抽屉；点击交付对象打开 AR/MR 交付抽屉。

### Tab 4：SDD 会话体验指标

目的：看用户在过程中的效率、可信度和阻力。

模块：

1. 平均 session 时长和 P50/P90。
2. 首 token 延迟和模型调用耗时。
3. 首次验证通过率。
4. 用户采纳率、拒绝率、打断率。
5. 人工修改率。
6. 异常 session 列表。给出10个session数据，其中体验问题包括高耗时、高人工介入等各种类型，

体验问题分布：

| 问题类型 | 判断方式 | 下钻 |
|---|---|---|
| 上下文不足 | 上下文完备性评分低 | Session 诊断 |
| Plan 质量不足 | 头脑风暴框架评分低 | Session 诊断 |
| 工具失败 | 工具失败率高 | 工具调用明细 |
| 验证失败 | validation 失败 | 失败原因分布 |
| 人工修改高 | human_modified_after_ai_lines 高 | 文件变更摘要 |
| 用户打断高 | interrupt_count 高 | session 时间线 |

### 用户体验分析的权限

| 角色 | 可见范围 |
|---|---|
| 开发人员 | 本人指标、本人 session |
| 部门 harness 工程师 | 本部门聚合、脱敏用户明细 |
| 平台运营 | 全局聚合、脱敏用户明细 |
| 管理者 | 聚合趋势和部门排行 |

## 6.3 工程能力分析

### 页面定位

工程能力分析用于运营 SDD、skill、subagent、MCP、工具等能力，回答“能力是否被用起来、效果如何、问题集中在哪里、应该改什么”。

### 目标用户

- 业务部门 harness 工程师。
- 平台运营。
- skill owner。
- 工具/MCP owner。

### 页面结构

```text
页面标题：工程能力分析
全局筛选器

工程能力总览 KPI
Tab 1：SDD 使用分析
Tab 2：Skill 使用分析
Tab 3：Subagent 使用分析
Tab 4：MCP 调用分析
Tab 5：工具调用分析
能力详情抽屉
失败 session 列表
```

### 工程能力总览 KPI

| 指标 | 说明 |
|---|---|
| SDD task 数 | 当前周期 SDD 任务规模 |
| SDD 一次生成准确率 | 首次生成后首次验证通过 |
| SDD 一次生成时长 P50/P90 | 效率指标 |
| Skill 使用频次 | 白名单 skill 调用次数 |
| Skill 渗透率 | 使用 skill 的用户占比 |
| Subagent 使用频次 | subagent 调用次数 |
| MCP 调用成功率 | MCP 调用健康度 |
| 工具调用成功率 | 工程环境健康度 |

### Tab 1：SDD 使用分析

#### 页面定位

分析 SDD 标准 harness 工程在真实开发中的效率、质量和瓶颈。

#### 流程漏斗

```text
SDD task 创建
-> 输入上下文采集
-> plan 生成
-> plan 确认
-> apply 生成代码
-> 首次验证
-> 人工修正
-> commit
-> MR
-> merge
```

每个阶段展示：

| 字段 | 说明 |
|---|---|
| 进入数量 | 进入该阶段 task 数 |
| 转化率 | 上一阶段到当前阶段 |
| 平均耗时 | 当前阶段平均耗时 |
| P90 耗时 | 长尾耗时 |
| 失败数 | 当前阶段失败 task |
| 主要失败原因 | Top 3 原因 |

#### SDD 阶段指标

| 阶段 | 指标 |
|---|---|
| 输入阶段 | 上下文完备性评分、需求/验收标准覆盖率、文件引用率 |
| Plan 阶段 | plan 生成时长、plan 修改次数、头脑风暴框架评分 |
| Apply 阶段 | apply 时长、生成文件数、生成行数、工具调用数 |
| 验证阶段 | 首次验证通过率、测试成功率、失败原因分布 |
| 人工介入 | 人工介入次数、人工修改行数、人工修改率 |
| 交付阶段 | commit 率、MR 创建率、MR 合入率、回滚率 |

#### 瓶颈分析

模块：

- 上下文不足 Top 项目。
- plan 质量不足 Top skill/template。
- 工具/权限失败 Top 命令类别。
- 测试失败 Top 原因。
- 人工修改高 Top session。

点击瓶颈项打开 session 列表，并支持批量创建问题。

#### SDD 明细表

| 字段 | 说明 |
|---|---|
| task_id | 任务 ID |
| 用户 | 脱敏用户 |
| 部门 | 所属部门 |
| 仓库 | repo |
| task_type | sdd |
| 开始时间 | task_start_time |
| 一次生成时长 | first_validation_end_time - task_start_time |
| 首次验证结果 | passed/failed/unknown |
| 失败原因 | compile_error/test_failed/lint_failed/timeout |
| 人工修改率 | human_modified_after_ai_lines / ai_generated_lines |
| 关联 session | session_id |
| 关联 MR/AR | 交付链路 |

### Tab 2：Skill 使用分析

#### 页面定位

度量白名单 skill 的使用广度、调用质量、产出效果和问题来源。

#### 顶部指标

| 指标 | 说明 |
|---|---|
| skill 使用人数 | distinct user_id |
| skill 使用频次 | count(skill_invoke) |
| skill 渗透率 | skill 使用人数 / AI coding 活跃用户 |
| skill 成功率 | success / total |
| 高频低成功 skill 数 | 运营风险 |
| 关联交付数 | 关联 commit/MR/AR |

#### Skill 排行表

| 字段 | 说明 |
|---|---|
| skill_name | skill 名称 |
| skill_category | SDD、范式代码、测试、文档等 |
| skill_version | 版本 |
| 使用人数 | distinct user_id |
| 调用次数 | count(skill_invoke) |
| 成功率 | success / total |
| 平均耗时 | avg(duration_ms) |
| 关联 MR 数 | linked MR |
| 一次生成准确率 | 关联 task 首次验证通过率 |
| 问题数 | open issue |

点击 skill 打开详情：

- 使用趋势。
- 部门分布。
- 版本对比。
- 成功/失败样本。
- 关联问题。
- 改进后效果。

### Tab 3：Subagent 使用分析

#### 页面定位

分析 subagent 是否提升复杂任务协作效果，避免“agent 多但产出弱”。

#### 指标

| 指标 | 说明 |
|---|---|
| subagent 调用次数 | count(subagent_invoke) |
| subagent 使用人数 | distinct user_id |
| subagent 渗透率 | 使用人数 / 活跃用户 |
| 平均 agent 数 | 每 task/session 的 agent 数 |
| 多 agent task 成功率 | 多 agent 任务首次验证通过率 |
| 多 agent 任务耗时 | 平均和 P90 |

#### 分析模块

- subagent 类型分布。
- 单 agent vs 多 agent 效果对比。
- 多 agent 高耗时 session。
- subagent 失败原因。

明细字段：

| 字段 | 说明 |
|---|---|
| subagent_name | 名称 |
| 调用次数 | count |
| 使用人数 | distinct user |
| 平均耗时 | avg duration |
| 关联 task | task count |
| 首次验证通过率 | first_validation_passed |
| 主要失败原因 | Top reason |

### Tab 4：MCP 调用分析

#### 页面定位

分析 MCP 服务的调用规模、成功率、耗时和对任务结果的影响。

#### 指标

| 指标 | 说明 |
|---|---|
| MCP 调用次数 | count(mcp_invoke) |
| MCP 使用人数 | distinct user_id |
| MCP 调用成功率 | success / total |
| MCP 平均耗时 | avg(duration_ms) |
| 失败 MCP 数 | failure_rate 超阈值 |
| 关联成功 task 数 | linked successful task |

#### 模块

- MCP 调用趋势。
- MCP 成功率排行。
- MCP 耗时排行。
- MCP 失败原因分布。
- MCP 关联 session 列表。

### Tab 5：工具调用分析

#### 页面定位

分析 read/search/edit/bash/test/build 等工具调用是否稳定，定位权限、环境、命令失败问题。

#### 指标

| 指标 | 说明 |
|---|---|
| 工具调用总数 | count(tool_call) |
| 工具调用成功率 | success / total |
| 平均工具耗时 | avg(duration_ms) |
| bash 工具调用比例 | bash_tool_call_count / tool_call_count |
| 命令失败率 | failed command / command_run_count |
| 需要审批比例 | approval_required / total |

#### 模块

- 工具类型分布。
- 失败工具 Top N。
- 高耗时工具 Top N。
- 命令失败原因分布。
- 权限审批影响分析。

失败工具表：

| 字段 | 说明 |
|---|---|
| tool_name | 工具名 |
| tool_action | read/write/run/search |
| 调用次数 | count |
| 失败次数 | failed count |
| 失败率 | failed / total |
| 平均耗时 | avg duration |
| 主要错误码 | Top error_code |
| 关联 session | session count |

## 6.4 Session 诊断

### 页面定位

Session 诊断用于还原单个用户的一次 AI coding 过程，支持从微观事件定位低效点，并把问题转入闭环。

### 目标用户

- 开发人员。
- 部门 harness 工程师。
- 平台运营。
- skill/tool/MCP owner。

### 页面入口

- 运营总览风险提醒。
- 用户体验分析 session 列表。
- 工程能力分析失败 session。
- 问题闭环中的来源 session。
- 通过 session_id/task_id 搜索。

### 页面结构

```text
Session 搜索与筛选
Session 列表
Session 详情页
  基本信息
  体验概览
  诊断结论
  过程时间线
  工具/模型/skill 明细
  文件变更与验证结果
  关联交付
  创建问题闭环
```

### Session 列表

筛选项：

- 时间范围。
- 用户/部门。
- task_type。
- generation_type。
- session_outcome。
- 主要瓶颈阶段。
- 失败原因。
- 是否关联 MR/AR。
- 是否已有问题闭环。

表格字段：

| 字段 | 说明 |
|---|---|
| session_id | 会话 ID |
| task_id | 任务 ID |
| 用户 | 脱敏或权限内显示 |
| 部门 | 所属组织 |
| 工具 | opencode/code-agent-cli |
| 模型 | model_name |
| 仓库 | repo |
| task_type | sdd/template_code/bugfix/test/refactor/doc/question |
| 总时长 | session duration |
| token | total_tokens |
| 工具调用数 | tool_call_count |
| 验证结果 | passed/failed/not_run |
| 主要瓶颈 | context/planning/generation/tool/validation/delivery |
| outcome | no_change/patch_created/commit_created/mr_created |

### 基本信息区

字段：

| 字段 | 说明 |
|---|---|
| 用户 | 权限内显示真实名，否则脱敏 |
| 部门 | 组织 |
| 工具 | CLI/tool |
| 模型 | model_name |
| 仓库 | repo_id |
| 分支 | branch_name_hash 或脱敏分支 |
| task_id | 任务 ID |
| session_id | 会话 ID |
| 时间 | start/end |
| session_outcome | 产出结果 |
| relation_confidence | 与交付归因的置信度 |

### 体验概览区
页面样式：
指标-数值对的样式改正：指标和数值更加紧凑，指标之间有明显分隔。

KPI：

- 总时长。
- 首响时长。
- turn 数。
- token。
- 工具调用数。
- skill 调用数。
- 错误数。
- 验证结果。
- 采纳结果。
- 人工修改率。

### 自动诊断结论

诊断结论由结构化指标生成，默认以摘要展示。

示例：

```text
本次 session 的主要瓶颈是 validation 阶段。
首次 apply 后测试失败 3 次，失败原因为 test_failed。
AI 生成后用户人工修改 42 行，人工修改率 35%。
建议补充对应 skill 的测试样例生成能力，并将该 session 加入 skill 改进问题。
```

诊断字段：

| 字段 | 说明 |
|---|---|
| 主要瓶颈阶段 | context/planning/generation/tool/validation/delivery |
| 失败原因分类 | compile_error/test_failed/lint_failed/timeout/tool_error |
| 上下文完备性评分 | 输入是否充分 |
| SDD plan 质量评分 | plan 是否覆盖关键内容 |
| 工具健康度 | 工具失败率和失败原因 |
| 验证健康度 | validation 通过率和失败原因 |
| 人工修改风险 | human_modified_after_ai_lines |
| 推荐动作 | 创建问题、查看 skill、查看工具失败 |

### 过程时间线

时间线事件类型：

| 事件 | 内容 |
|---|---|
| 用户输入 | prompt 摘要、prompt 特征，不展示原文 |
| AI plan | plan 摘要和质量评分 |
| 模型调用 | model、token、耗时、finish_reason |
| skill 调用 | skill_name、版本、耗时、结果 |
| 工具调用 | tool_name、action、耗时、成功/失败 |
| 文件变更 | 文件类型、变更行数、AI/人工行数 |
| 验证运行 | validation_type、结果、失败原因 |
| 用户动作 | confirm/reject/interrupt/human edit |
| 交付关联 | commit/MR/AR |

交互：

- 点击事件展开摘要。
- 点击失败事件打开失败详情。
- 点击文件变更展示脱敏路径和统计。
- 有权限时可申请查看完整 diff 或日志。

### 文件变更与验证结果

文件变更表：

| 字段 | 说明 |
|---|---|
| file_path_hash | 脱敏路径 |
| file_ext | 文件类型 |
| language | 语言 |
| change_type | create/modify/delete/rename |
| lines_added | 新增行 |
| lines_deleted | 删除行 |
| ai_generated_lines | AI 生成/修改行 |
| human_modified_after_ai_lines | AI 后人工修改行 |
| is_test_file | 是否测试文件 |

验证表：

| 字段 | 说明 |
|---|---|
| validation_type | unit_test/lint/typecheck/build/sdd_check |
| command_category | npm_test/mvn_test/pytest/go_test/custom |
| triggered_by | ai/user/ci |
| is_first_attempt | 是否首次验证 |
| duration_ms | 耗时 |
| success | 是否通过 |
| failed_count | 失败数量 |
| error_code | 失败码 |

### 创建问题闭环

从 session 创建问题时自动带入：

- session_id。
- task_id。
- 用户和部门。
- 主要瓶颈阶段。
- 失败原因。
- 关联 skill/subagent/MCP/tool。
- 关联 MR/AR。
- 影响指标。
- 推荐负责人。

用户需要填写：

- 问题标题。
- 问题分类。
- 严重级别。
- 负责人。
- 期望解决时间。

### 隐私与权限

默认不展示：

- prompt 原文。
- 源码内容。
- 完整 diff。
- 命令输出。
- 未脱敏文件路径。

默认展示：

- 摘要。
- 结构化事件。
- 指标统计。
- 脱敏路径。
- 错误类型。
- 耗时和计数。

## 6.5 问题闭环

### 页面定位

问题闭环页面体现问题发现、分派、处理、验证和改进效果，避免平台只停留在“发现问题”。

### 目标用户

- 平台运营。
- 部门 harness 工程师。
- skill owner。
- 工具/MCP owner。
- 管理者。

### 页面入口

- 左侧导航。
- 运营总览风险提醒。
- Session 诊断创建问题。
- 工程能力分析批量创建问题。

### 页面结构

```text
页面标题：问题闭环
全局筛选器

闭环 KPI
问题分类分布
问题趋势
问题列表
问题详情
改进效果验证
```


### 闭环 KPI

| 指标 | 说明 |
|---|---|
| 发现问题数 | 当前周期新增问题 |
| 待处理问题数 | open/in_progress |
| 闭环率 | closed / total |
| 平均闭环时长 | close_time - create_time |
| 重复问题率 | duplicate / total |
| 改进后收益 | 关联指标前后变化 |

### 问题分类
页面样式：
指标-数值对的样式改正：指标和数值更加紧凑，指标之间有明显分隔。

| 分类 | 典型来源 |
|---|---|
| 上下文不足 | prompt/spec 缺失需求、验收、文件引用 |
| SDD plan 能力不足 | plan 缺少拆解、影响面、测试、风险 |
| 范式 skill 失败 | skill 执行失败、模板不稳定 |
| Subagent 协作低效 | 多 agent 高耗时、产出弱 |
| MCP 调用失败 | MCP 服务异常、权限或超时 |
| 工具/权限问题 | shell、编辑、搜索、构建工具失败 |
| 测试验证失败 | compile/test/lint/build 失败 |
| 模型输出质量问题 | 采纳率低、拒绝率高、人工修改高 |
| 交付归因缺失 | MR/AR 与 session/task 无法可靠关联 |

### 问题列表

字段：

| 字段 | 说明 |
|---|---|
| 问题 ID | issue_id |
| 标题 | 问题标题 |
| 分类 | 问题分类 |
| 来源 | session_diagnosis/metric_alert/manual |
| 来源对象 | session/task/skill/MR/AR |
| 影响用户数 | affected_user_count |
| 影响 MR/AR | affected_delivery_count |
| 严重级别 | P0/P1/P2/P3 |
| 负责人 | owner |
| 状态 | open/triaged/in_progress/fixed/verified/closed/won't_fix |
| 创建时间 | created_time |
| 期望解决时间 | due_time |
| 关闭时间 | closed_time |

### 问题状态流

```text
open
-> triaged
-> in_progress
-> fixed
-> verified
-> closed
```

特殊状态：

```text
won't_fix
duplicate
blocked
```

状态规则：

| 状态 | 进入条件 |
|---|---|
| open | 自动或人工创建 |
| triaged | 已确认分类、影响范围和负责人 |
| in_progress | owner 开始处理 |
| fixed | 已完成修复或策略调整 |
| verified | 指标或 session 样本验证通过 |
| closed | 平台运营或负责人关闭 |
| won't_fix | 明确不处理并记录原因 |
| duplicate | 合并到已有问题 |
| blocked | 依赖外部系统或权限 |

### 问题详情

问题详情展示：

1. 问题摘要。
2. 影响范围。
3. 来源 session/task/skill/MCP/tool/MR/AR。
4. 指标证据。
5. 相关样本。
6. 负责人和处理记录。
7. 改进前后指标。
8. 验证结论。

### 改进效果验证

每个问题关闭前，需要至少满足一种验证方式：

| 验证方式 | 示例 |
|---|---|
| 指标对比 | 修复后 SDD 准确率提升，工具失败率下降 |
| 样本复验 | 关联失败 session 的同类任务复跑通过 |
| 用户确认 | 部门 harness 工程师确认问题不再复现 |
| 数据质量恢复 | 缺失字段、归因错误、同步延迟恢复正常 |

效果展示：

```text
关闭前 7 天：SDD 首次验证通过率 62%
关闭后 7 天：SDD 首次验证通过率 74%
提升：+12 个百分点
影响范围：A 部门、3 个仓库、42 个 task
```

## 7. 跨页面下钻路径

### 7.1 从宏观风险到 session

```text
运营总览
-> SDD 一次生成准确率下降
-> 工程能力分析 / SDD 使用分析
-> 验证失败原因分布
-> 失败 session 列表
-> Session 诊断
-> 创建问题闭环
```

### 7.2 从用户 adoption 到体验问题

```text
运营总览
-> AI coding 用户占比低
-> 用户体验分析 / 用户 AI 用没用
-> 沉默用户或低频用户
-> 用户详情
-> 低效 session
-> Session 诊断
```

### 7.3 从 skill 到改进闭环

```text
工程能力分析 / Skill 使用分析
-> 高频低成功率 skill
-> skill 详情
-> 失败 session
-> 问题分类
-> 创建 skill 改进问题
-> 闭环后对比成功率
```

### 7.4 从工具失败到环境治理

```text
工程能力分析 / 工具调用分析
-> 工具失败率异常
-> 失败工具 Top N
-> 失败 session 列表
-> Session 诊断
-> 创建工具/权限问题
```

### 7.5 从交付指标到过程诊断

```text
运营总览
-> AI 参与 AR 占比下降
-> AR/MR 交付抽屉
-> 关联 task
-> 关联 session
-> 查看 validation 或人工修改问题
```

## 8. 数据依赖与实体映射

### 8.1 核心数据链路

```text
User
-> Task
-> Session
-> Turn
-> ModelCall
-> ToolCall
-> SkillInvoke
-> FileChange
-> ValidationRun
-> Commit
-> MR
-> AR
```

页面解释逻辑：

```text
谁用了 AI
-> 为了什么任务用
-> 在哪次 session 里用
-> AI 做了什么
-> 调用了什么工程能力
-> 改了什么代码
-> 有没有验证通过
-> 用户有没有采纳
-> 有没有进入 MR/AR 交付
-> 交付质量如何
-> 问题有没有闭环
```

### 8.2 页面与数据表

| 页面 | 主要依赖 |
|---|---|
| 运营总览 | user_daily_info、session_info、task_info、delivery_link、issue |
| 用户体验分析 | user_daily_info、session_info、task_info、ai_session_event |
| 工程能力分析 | ai_skill_invoke、ai_tool_call、mcp_invoke、subagent_invoke、task_info |
| Session 诊断 | ai_session_event、turn、model_call、tool_call、file_change、validation_run |
| 问题闭环 | issue、issue_relation、issue_metric_snapshot |

### 8.3 事件字段要求

所有事件至少需要：

| 字段 | 说明 |
|---|---|
| event_id | 全局唯一 |
| event_name | 事件名 |
| event_time | 客户端事件时间 |
| ingest_time | 服务端接收时间 |
| user_id_hash | 脱敏用户 |
| dept_id | 部门 |
| project_id | 项目 |
| repo_id | 仓库 |
| session_id | 会话 |
| task_id | 任务 |
| turn_id | 轮次 |
| privacy_level | 隐私等级 |

### 8.4 关键数据质量规则

1. `session_id` 不能为空。
2. `task_id` 为空时必须生成 fallback task。
3. 同一 `event_id` 幂等入库。
4. 同一 `commit_sha` 与 `task_id` 关系去重。
5. 机器人账号排除。
6. token 小于 0、duration 小于 0、超大值进入异常表。
7. 本地时间与服务端时间偏差超过阈值时使用 `ingest_time` 修正。
8. AI 交付归因必须记录 `relation_source` 和 `relation_confidence`。

### 8.5 交付归因分层

| 归因层级 | relation_source | relation_confidence | 默认展示 |
|---|---|---|---|
| 强归因 | commit_trailer、post_commit_hook | high | 是 |
| 中归因 | branch_context、time_window | medium | 否，需开关 |
| 弱归因 | diff_similarity、ar_link | low | 否，需开关 |

默认所有首页和汇总 KPI 只展示 high confidence；medium/low 数据只能在用户显式打开推断数据开关后参与统计。

## 9. 隐私、安全与合规

### 9.1 不默认采集或展示

- prompt 原文。
- 源码内容。
- 完整 git diff。
- 命令输出。
- 敏感文件路径。
- 用户真实身份，除非当前角色有权限。

### 9.2 默认采集和展示

- prompt 特征和摘要。
- 文件路径 hash。
- 文件类型、语言、行数统计。
- 工具名称、动作、耗时、结果。
- 命令类别、退出码、错误类型。
- 模型、token、耗时、成本。
- session/task/MR/AR 关联关系。

### 9.3 权限动作

| 动作 | 权限要求 |
|---|---|
| 查看个人 session | 本人 |
| 查看部门脱敏 session | 部门 harness 工程师 |
| 查看完整 diff | 代码仓权限 + 平台审批 |
| 查看 prompt 原文 | 默认不支持；如确需质检，走专项授权 |
| 导出明细 | 只导出脱敏字段 |
| 创建问题 | 部门 harness 工程师、平台运营 |
| 关闭问题 | owner 或平台运营 |

## 10. MVP 范围

### 10.1 一期 P0

优先交付 5 个完整闭环页面：

1. 运营总览。
2. 用户体验分析。
3. 工程能力分析中的 SDD 使用分析和 Skill 使用分析。
4. Session 诊断。
5. 问题闭环。

P0 必须支持的下钻：

```text
运营总览 KPI
-> 部门/用户/task/session 明细
-> Session 诊断
-> 创建问题闭环
```

### 10.2 一期 P1

补齐：

1. Subagent 使用分析。
2. MCP 调用分析。
3. 工具调用分析。
4. AR/MR 交付抽屉。
5. 数据质量抽屉。

### 10.3 二期 P2

增强：

1. skill 版本效果对比。
2. 问题闭环自动推荐 owner。
3. 改进效果自动归因。
4. 异常检测和告警订阅。
5. 部门运营周报导出。

## 11. 页面验收标准

### 11.1 产品验收

| 验收项 | 标准 |
|---|---|
| 主链路完整 | 从总览异常能下钻到 session 并创建问题 |
| 指标口径清晰 | 每个指标都有口径 tooltip |
| 权限边界清晰 | 不同角色看到的数据范围正确 |
| 推断数据可辨识 | medium/low confidence 必须有显式标识 |
| 问题可闭环 | 问题具备状态流、owner、验证方式 |

### 11.2 数据验收

| 验收项 | 标准 |
|---|---|
| session 统计一致 | session 列表汇总与 KPI 一致 |
| task 口径可追溯 | 一次生成准确率以 task 为分母 |
| token 口径稳定 | 优先使用 LLM 网关数据 |
| 交付归因可解释 | MR/AR 占比可追溯到 relation_source |
| 数据质量可见 | 缺失和异常字段有提示 |

### 11.3 体验验收

| 验收项 | 标准 |
|---|---|
| 首页不拥挤 | 首页主视觉不超过 8 张分组总卡，29 个 mini 指标全部可见，桌面端 1-2 屏内完成展示 |
| 首页指标分层清晰 | 用户体验层指标区和工程能力运营层指标区分别有左上角层标题，分组总卡标题不重复展示指标层名称 |
| 下钻路径明确 | 点击指标后的目标页面符合预期 |
| 表格可用 | 支持排序、筛选、搜索、列配置 |
| Session 可读 | 时间线能看懂关键阶段和失败原因 |
| 隐私默认安全 | 不直接暴露源码、prompt 和命令输出 |

## 12. 待确认事项

| 事项 | 建议默认方案 | 影响 |
|---|---|---|
| AI 主导阈值 | 70% | 影响 AR/MR 主导占比 |
| 归因默认置信度 | high | 影响首页交付类指标 |
| 一次生成分母 | task | 避免 session 重启污染指标 |
| 准确率来源优先级 | 自动验证优先，人工验收补充 | 影响 SDD/范式准确率 |
| prompt 原文处理 | 默认不展示、不入湖 | 影响 session 质检深度 |
| 完整 diff 查看 | 仓库权限 + 平台审批 | 影响问题定位效率 |
