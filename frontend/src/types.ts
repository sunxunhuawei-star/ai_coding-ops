export type PageId = "overview" | "experience" | "capability" | "sessions" | "issues";
export type ExperienceTab = "result" | "ai-adoption" | "sdd-adoption" | "sdd-experience";
export type CapabilityTab = "sdd" | "skill" | "subagent" | "mcp" | "tool";
export type Tone = "info" | "ok" | "warn" | "risk" | "neutral";

export interface Metric {
  label: string;
  value: string;
  detail: string;
  tone: Tone;
}

export interface MetricGroup {
  title: string;
  summary: string;
  metrics: Metric[];
}

export interface DepartmentRow {
  name: string;
  activeUsers: number;
  userRatio: string;
  aiArRatio: string;
  adoptionRate: string;
  sddAccuracy: string;
  skillSuccess: string;
  toolSuccess: string;
  openIssues: number;
}

export interface RiskCard {
  title: string;
  description: string;
  action: string;
  tone: Tone;
}

export interface TrendPoint {
  date: string;
  arCount: number;
  arRatio: number;
}

export interface DeliveryRow {
  subdept: string;
  aiRequirementRatio: string;
  aiLedArRatio: string;
  mrAiRatio: string;
  sessions: number;
  risk: string;
  tone: Tone;
}

export interface ArDetail {
  id: string;
  requirement: string;
  aiRatio: string;
  aiLed: string;
  mr: string;
  session: string;
  confidence: string;
}

export interface MrDetail {
  id: string;
  repository: string;
  aiRatio: string;
  task: string;
  session: string;
  status: string;
}

export interface SessionAnomaly {
  id: string;
  department: string;
  duration: string;
  p90Stage: string;
  interventions: number;
  problem: string;
  bottleneck: string;
  tone: Tone;
}

export interface IssueRow {
  id: string;
  title: string;
  category: string;
  source: string;
  sourceObject: string;
  impactedUsers: number;
  severity: string;
  owner: string;
  status: string;
  due: string;
}

export interface DrawerPayload {
  title: string;
  body: string;
}
