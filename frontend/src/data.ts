import type {
  ArDetail,
  DeliveryRow,
  DepartmentRow,
  IssueRow,
  MetricGroup,
  MrDetail,
  RiskCard,
  SessionAnomaly,
  TrendPoint
} from "./types";

export const userExperienceGroups: MetricGroup[] = [
  {
    title: "交付结果指标",
    summary: "AI 是否进入真实业务交付",
    metrics: [
      { label: "AI 入库需求占比", value: "38.6%", detail: "AR linked_mr_AI_RATIO > 0", tone: "info" },
      { label: "AI 主导 AR 占比", value: "16.8%", detail: "AI 贡献达到主导阈值", tone: "warn" },
      { label: "MR AI 实现占比", value: "42.1%", detail: "high confidence 关联 session", tone: "info" }
    ]
  },
  {
    title: "AI 渗透指标",
    summary: "用户是否真的用起来",
    metrics: [
      { label: "活跃用户数", value: "1,284", detail: "周期内启动 session 的用户", tone: "info" },
      { label: "编码用户数", value: "742", detail: "AI 生成 MR 中代码的用户", tone: "info" },
      { label: "编码用户AI渗透率", value: "46.8%", detail: "编码用户 / 提交 MR 用户", tone: "warn" }
    ]
  },
  {
    title: "SDD 框架渗透指标",
    summary: "SDD 是否被持续采用",
    metrics: [
      { label: "SDD 用户数", value: "684", detail: "task_type=sdd", tone: "info" },
      { label: "SDD 用户占比", value: "42.5%", detail: "SDD 用户 / 有资格用户", tone: "warn" }
    ]
  },
  {
    title: "SDD 会话体验指标",
    summary: "效率和人工介入是否健康",
    metrics: [
      { label: "平均 session 时长", value: "42m / 79m", detail: "P50 / P90", tone: "warn" },
      { label: "人工介入次数", value: "2,918", detail: "confirm / interrupt / edit", tone: "risk" }
    ]
  }
];

export const engineeringGroups: MetricGroup[] = [
  {
    title: "SDD 框架",
    summary: "一次生成质量与耗时",
    metrics: [
      { label: "SDD 一次生成时长", value: "31m", detail: "端到端漏斗耗时", tone: "warn" },
      { label: "SDD 一次生成准确率", value: "68%", detail: "首次验证通过率", tone: "risk" }
    ]
  },
  {
    title: "Skill",
    summary: "技能调用规模和稳定性",
    metrics: [
      { label: "skill 调用频次", value: "18.6k", detail: "周期内调用总量", tone: "info" },
      { label: "目标 skill 使用占比", value: "37%", detail: "重点 skill 渗透率", tone: "warn" }
    ]
  },
  {
    title: "Subagent",
    summary: "多 agent 协作覆盖面",
    metrics: [
      { label: "subagent 调用频次", value: "5.4k", detail: "多 agent 协作调用", tone: "info" },
      { label: "目标subagent 平均耗时", value: "16s", detail: "重点 subagent 耗时", tone: "warn" }
    ]
  },
  {
    title: "工具/MCP",
    summary: "工具链调用规模和成功率",
    metrics: [
      { label: "工具/MCP 调用频次", value: "212k", detail: "工具和服务调用总量", tone: "info" },
      { label: "工具/MCP 调用成功率", value: "91.4%", detail: "失败列表可下钻", tone: "risk" }
    ]
  }
];

export const departmentRows: DepartmentRow[] = [
  { name: "基站产品5G", activeUsers: 438, userRatio: "76%", aiArRatio: "44%", adoptionRate: "71%", sddAccuracy: "69%", skillSuccess: "94%", toolSuccess: "92%", openIssues: 8 },
  { name: "基站产品besa", activeUsers: 296, userRatio: "51%", aiArRatio: "31%", adoptionRate: "63%", sddAccuracy: "72%", skillSuccess: "91%", toolSuccess: "89%", openIssues: 14 },
  { name: "基站产品NGR", activeUsers: 354, userRatio: "68%", aiArRatio: "41%", adoptionRate: "69%", sddAccuracy: "74%", skillSuccess: "93%", toolSuccess: "91%", openIssues: 9 },
  { name: "基站平台部", activeUsers: 318, userRatio: "82%", aiArRatio: "48%", adoptionRate: "75%", sddAccuracy: "77%", skillSuccess: "96%", toolSuccess: "90%", openIssues: 11 },
  { name: "研究部", activeUsers: 226, userRatio: "59%", aiArRatio: "36%", adoptionRate: "66%", sddAccuracy: "70%", skillSuccess: "92%", toolSuccess: "88%", openIssues: 7 }
];

export const riskCards: RiskCard[] = [
  { title: "SDD 准确率下降", description: "基站产品5G首次验证通过率 7 日下降 9 个百分点，失败集中在测试验证阶段。", action: "进入 Session 诊断", tone: "risk" },
  { title: "人工介入次数上升", description: "基站产品besa 与研究部高人工介入 session 增多，建议分析原因并进入异常 session 列表。", action: "分析 session 原因", tone: "warn" },
  { title: "问题超期未闭环", description: "工具权限类问题 6 个超期，影响 3 个仓库的验证链路。", action: "查看问题闭环", tone: "warn" }
];

export const aiLedArTrend: TrendPoint[] = [
  { date: "06/22", arCount: 42, arRatio: 13.2 },
  { date: "06/23", arCount: 47, arRatio: 14.1 },
  { date: "06/24", arCount: 36, arRatio: 12.8 },
  { date: "06/25", arCount: 58, arRatio: 16.4 },
  { date: "06/26", arCount: 51, arRatio: 15.9 },
  { date: "06/27", arCount: 65, arRatio: 18.2 },
  { date: "06/28", arCount: 61, arRatio: 16.8 }
];

export const deliveryRows: DeliveryRow[] = [
  { subdept: "基站产品5G / 无线接入组", aiRequirementRatio: "44%", aiLedArRatio: "19%", mrAiRatio: "47%", sessions: 128, risk: "健康", tone: "ok" },
  { subdept: "基站产品besa / 协议组", aiRequirementRatio: "29%", aiLedArRatio: "11%", mrAiRatio: "33%", sessions: 64, risk: "偏低", tone: "warn" }
];

export const arDetails: ArDetail[] = [
  { id: "AR-8841", requirement: "基站状态同步 / ran-service", aiRatio: "78%", aiLed: "是", mr: "MR-1928", session: "S-240628-0182", confidence: "high" },
  { id: "AR-8832", requirement: "besa 回调重试 / besa-core", aiRatio: "42%", aiLed: "否", mr: "MR-1907", session: "S-240628-0207", confidence: "high" },
  { id: "AR-8829", requirement: "NGR 告警收敛 / ngr-alarm", aiRatio: "64%", aiLed: "部分", mr: "MR-1886", session: "S-240628-0214", confidence: "high" },
  { id: "AR-8817", requirement: "平台权限策略 / platform-auth", aiRatio: "31%", aiLed: "否", mr: "MR-1863", session: "S-240628-0231", confidence: "medium" },
  { id: "AR-8804", requirement: "研究特性开关 / research-lab", aiRatio: "82%", aiLed: "是", mr: "MR-1842", session: "S-240628-0248", confidence: "high" },
  { id: "AR-8796", requirement: "5G 参数校验 / ran-config", aiRatio: "55%", aiLed: "部分", mr: "MR-1838", session: "S-240628-0260", confidence: "high" },
  { id: "AR-8789", requirement: "besa 性能采样 / besa-metric", aiRatio: "24%", aiLed: "否", mr: "MR-1821", session: "S-240628-0275", confidence: "medium" },
  { id: "AR-8775", requirement: "NGR 回归用例 / ngr-test", aiRatio: "73%", aiLed: "是", mr: "MR-1809", session: "S-240628-0289", confidence: "high" }
];

export const mrDetails: MrDetail[] = [
  { id: "MR-1928", repository: "ran-service", aiRatio: "78%", task: "T-88421", session: "S-240628-0182", status: "merged" },
  { id: "MR-1907", repository: "besa-core", aiRatio: "42%", task: "T-88492", session: "S-240628-0207", status: "review" },
  { id: "MR-1886", repository: "ngr-alarm", aiRatio: "64%", task: "T-88476", session: "S-240628-0214", status: "merged" }
];

export const anomalySessions: SessionAnomaly[] = [
  { id: "S-240628-0182", department: "基站产品5G", duration: "78m", p90Stage: "validation", interventions: 11, problem: "测试验证失败", bottleneck: "validation", tone: "risk" },
  { id: "S-240628-0207", department: "基站平台部", duration: "66m", p90Stage: "tool", interventions: 8, problem: "工具/权限问题", bottleneck: "tool", tone: "warn" },
  { id: "S-240628-0214", department: "研究部", duration: "92m", p90Stage: "plan", interventions: 14, problem: "高人工介入", bottleneck: "plan", tone: "risk" },
  { id: "S-240628-0231", department: "基站产品NGR", duration: "84m", p90Stage: "model", interventions: 6, problem: "首 token 延迟高", bottleneck: "model", tone: "warn" },
  { id: "S-240628-0248", department: "基站产品besa", duration: "57m", p90Stage: "apply", interventions: 9, problem: "补丁应用失败", bottleneck: "apply", tone: "warn" },
  { id: "S-240628-0260", department: "基站平台部", duration: "73m", p90Stage: "mcp", interventions: 5, problem: "MCP 超时", bottleneck: "mcp", tone: "warn" },
  { id: "S-240628-0275", department: "基站产品5G", duration: "69m", p90Stage: "review", interventions: 12, problem: "拒绝率高", bottleneck: "review", tone: "risk" },
  { id: "S-240628-0289", department: "研究部", duration: "88m", p90Stage: "edit", interventions: 16, problem: "人工修改率高", bottleneck: "edit", tone: "risk" },
  { id: "S-240628-0304", department: "基站产品NGR", duration: "61m", p90Stage: "test", interventions: 7, problem: "验证反复失败", bottleneck: "test", tone: "warn" },
  { id: "S-240628-0318", department: "基站产品besa", duration: "95m", p90Stage: "session", interventions: 13, problem: "高耗时会话", bottleneck: "session", tone: "risk" }
];

export const issues: IssueRow[] = [
  { id: "ISS-1024", title: "SDD 首次验证测试样例不足", category: "测试验证失败", source: "session_diagnosis", sourceObject: "S-240628-0182", impactedUsers: 42, severity: "P1", owner: "skill-owner-a", status: "in_progress", due: "2026-07-03" },
  { id: "ISS-1018", title: "npm_test 权限审批等待过长", category: "工具/权限问题", source: "metric_alert", sourceObject: "tool:npm_test", impactedUsers: 31, severity: "P2", owner: "tool-owner-b", status: "fixed", due: "2026-06-30" }
];
