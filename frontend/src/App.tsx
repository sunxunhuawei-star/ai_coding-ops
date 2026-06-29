import { useMemo, useState, type ReactNode } from "react";
import ReactECharts from "echarts-for-react";
import {
  AlertTriangle,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Code2,
  GitPullRequest,
  Home,
  Layers3,
  PanelRightOpen,
  Search,
  ShieldCheck,
  UserRoundCheck,
  Wrench
} from "lucide-react";
import { aiLedArOption, compactTrendOption } from "./charts";
import { loadDashboardMock } from "./api";
import type { CapabilityTab, DrawerPayload, ExperienceTab, Metric, MetricGroup, PageId, Tone } from "./types";

const pageItems: Array<{ id: PageId; label: string; icon: typeof Home }> = [
  { id: "overview", label: "运营总览", icon: Home },
  { id: "experience", label: "用户体验分析", icon: UserRoundCheck },
  { id: "capability", label: "工程能力分析", icon: BrainCircuit },
  { id: "sessions", label: "Session 诊断", icon: Search },
  { id: "issues", label: "问题闭环", icon: ShieldCheck }
];

const experienceTabs: Array<{ id: ExperienceTab; label: string }> = [
  { id: "result", label: "结果指标" },
  { id: "ai-adoption", label: "AI 渗透指标" },
  { id: "sdd-adoption", label: "SDD 框架渗透指标" },
  { id: "sdd-experience", label: "SDD 会话体验指标" }
];

const capabilityTabs: Array<{ id: CapabilityTab; label: string }> = [
  { id: "sdd", label: "SDD 使用分析" },
  { id: "skill", label: "Skill 使用分析" },
  { id: "subagent", label: "Subagent 使用分析" },
  { id: "mcp", label: "MCP 调用分析" },
  { id: "tool", label: "工具调用分析" }
];

export function App() {
  const data = useMemo(loadDashboardMock, []);
  const [activePage, setActivePage] = useState<PageId>("overview");
  const [activeExperienceTab, setActiveExperienceTab] = useState<ExperienceTab>("result");
  const [activeCapabilityTab, setActiveCapabilityTab] = useState<CapabilityTab>("sdd");
  const [drawer, setDrawer] = useState<DrawerPayload | null>(null);

  function showPage(page: PageId) {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openDrawer(title: string, body: string) {
    setDrawer({ title, body });
  }

  function jumpToExperienceSession() {
    showPage("experience");
    setActiveExperienceTab("sdd-experience");
  }

  const pageTitle = pageItems.find((item) => item.id === activePage)?.label ?? "运营总览";

  return (
    <div className="app-shell" data-app="ai-coding-ops-v23">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Code2 size={26} /></div>
          <div>
            <strong>AI coding</strong>
            <span>运营平台 v2.3</span>
          </div>
        </div>
        <nav className="nav-list" aria-label="主导航">
          {pageItems.map((item) => (
            <button key={item.id} className={activePage === item.id ? "nav-item is-active" : "nav-item"} onClick={() => showPage(item.id)}>
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sync-time">
          <span>数据更新时间</span>
          <strong>{data.updatedAt}</strong>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>{pageTitle}</h1>
            <p>基于 v2.3 文档和 HTML 原型生成的前台工程。</p>
          </div>
          <div className="filters" data-global-filter-set="time-granularity-org">
            <label>
              时间范围
              <select defaultValue="last30">
                <option value="today">今日</option>
                <option value="last7">近 7 天</option>
                <option value="last30">近 30 天</option>
                <option value="month">本月</option>
                <option value="custom">自定义</option>
              </select>
            </label>
            <label>
              统计粒度
              <select defaultValue="day" data-filter="time-granularity">
                <option value="day">天</option>
                <option value="week">周</option>
                <option value="month">月</option>
                <option value="year">年</option>
              </select>
            </label>
            <label>
              组织范围
              <select defaultValue="all" data-department-examples="base-station-product-5g,besa,ngr,platform,research">
                <option value="all">全公司</option>
                <option value="5g">基站产品5G</option>
                <option value="besa">基站产品besa</option>
                <option value="ngr">基站产品NGR</option>
                <option value="platform">基站平台部</option>
                <option value="research">研究部</option>
              </select>
            </label>
          </div>
        </header>

        {activePage === "overview" ? (
          <OverviewPage
            data={data}
            openDrawer={openDrawer}
            jumpToExperienceSession={jumpToExperienceSession}
            showPage={showPage}
          />
        ) : null}
        {activePage === "experience" ? (
          <ExperiencePage
            data={data}
            activeTab={activeExperienceTab}
            setActiveTab={setActiveExperienceTab}
            openDrawer={openDrawer}
            showPage={showPage}
          />
        ) : null}
        {activePage === "capability" ? (
          <CapabilityPage
            groups={data.engineeringGroups}
            activeTab={activeCapabilityTab}
            setActiveTab={setActiveCapabilityTab}
            openDrawer={openDrawer}
          />
        ) : null}
        {activePage === "sessions" ? <SessionsPage data={data} openDrawer={openDrawer} /> : null}
        {activePage === "issues" ? <IssuesPage data={data} openDrawer={openDrawer} /> : null}
      </main>

      <div className={drawer ? "drawer-mask is-open" : "drawer-mask"} onClick={() => setDrawer(null)} />
      <aside className={drawer ? "drawer is-open" : "drawer"} aria-live="polite">
        <div className="drawer-head">
          <div>
            <h2>{drawer?.title ?? "详情"}</h2>
            <p>下钻抽屉 / 脱敏视图</p>
          </div>
          <button className="icon-button" onClick={() => setDrawer(null)} aria-label="关闭抽屉">×</button>
        </div>
        <div className="drawer-body">{drawer?.body}</div>
      </aside>
    </div>
  );
}

function OverviewPage({
  data,
  openDrawer,
  jumpToExperienceSession,
  showPage
}: {
  data: ReturnType<typeof loadDashboardMock>;
  openDrawer: (title: string, body: string) => void;
  jumpToExperienceSession: () => void;
  showPage: (page: PageId) => void;
}) {
  return (
    <section className="page active" data-page="overview">
      <PageIntro
        title="运营总览"
        description="按用户体验层和工程能力运营层查看 AI coding 当前是否用起来、能力是否有效、哪里需要运营动作。"
      />
      <LayerSection title="用户体验层指标区" description="用户有没有真实用起来、用得深不深、结果是否被采纳">
        {data.userExperienceGroups.map((group) => <MetricGroupCard key={group.title} group={group} openDrawer={openDrawer} />)}
      </LayerSection>
      <LayerSection title="工程能力运营层指标区" description="工程能力有没有被用起来、使用质量是否健康、是否能追溯到低效 session">
        {data.engineeringGroups.map((group) => <MetricGroupCard key={group.title} group={group} openDrawer={openDrawer} />)}
      </LayerSection>

      <Panel title="部门/组织对比区" hint="点击部门打开部门视角抽屉">
        <table>
          <thead>
            <tr>
              <th>部门</th><th>活跃用户数</th><th>用户占比</th><th>AI 参与 AR 占比</th><th>用户采纳率</th><th>SDD 准确率</th><th>skill 成功率</th><th>工具/MCP 成功率</th><th>待闭环问题</th>
            </tr>
          </thead>
          <tbody>
            {data.departmentRows.map((row) => (
              <tr key={row.name} onClick={() => openDrawer(`${row.name}部门视角`, `活跃用户 ${row.activeUsers}，待闭环问题 ${row.openIssues}，可继续下钻用户体验层和工程能力层。`)}>
                <td>{row.name}</td><td>{row.activeUsers}</td><td>{row.userRatio}</td><td>{row.aiArRatio}</td><td>{row.adoptionRate}</td><td>{row.sddAccuracy}</td><td>{row.skillSuccess}</td><td>{row.toolSuccess}</td><td>{row.openIssues}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      <section className="risk-grid">
        {data.riskCards.map((risk) => (
          <button
            key={risk.title}
            className={`risk-card ${risk.tone}`}
            data-risk-action={risk.title === "人工介入次数上升" ? "human-intervention-session-analysis" : undefined}
            onClick={risk.title === "人工介入次数上升" ? jumpToExperienceSession : () => showPage(risk.title.includes("闭环") ? "issues" : "sessions")}
          >
            <strong>{risk.title}</strong>
            <p>{risk.description}</p>
            <span>{risk.action}<ChevronRight size={14} /></span>
          </button>
        ))}
      </section>
    </section>
  );
}

function ExperiencePage({
  data,
  activeTab,
  setActiveTab,
  openDrawer,
  showPage
}: {
  data: ReturnType<typeof loadDashboardMock>;
  activeTab: ExperienceTab;
  setActiveTab: (tab: ExperienceTab) => void;
  openDrawer: (title: string, body: string) => void;
  showPage: (page: PageId) => void;
}) {
  return (
    <section className="page active" data-page="experience">
      <PageIntro title="用户体验分析" description="回答 AI 是否形成交付结果、是否在用户中渗透、SDD 是否被使用、会话体验是否可接受。" />
      <Tabs items={experienceTabs} active={activeTab} onChange={setActiveTab} />
      <section className="experience-kpi-groups" data-experience-kpi-display="grouped-by-metric-class">
        {data.userExperienceGroups.map((group) => <MetricGroupCard key={group.title} group={group} openDrawer={openDrawer} />)}
      </section>

      {activeTab === "result" ? (
        <section className="tab-panel" data-tab-metric-style="compact-separated">
          <Panel title="AI 在业务上交付结果指标" hint="AI 主导 AR 占比趋势单独占据一行">
            <div className="chart-panel" data-chart-row="ai-led-ar-full-row">
              <h3>AI 主导 AR 占比趋势</h3>
              <div data-chart="ai-led-ar-daily-bars-ratio-line">
                <ReactECharts option={aiLedArOption(data.aiLedArTrend)} className="chart chart-large" />
              </div>
            </div>
            <div className="metric-strip compact-metrics">
              <MetricRow metric={{ label: "AI 主导 AR 占比", value: "16.8%", detail: "周期内每日使用 AI 交付 AR 数 / 交付 AR 总数", tone: "warn" }} />
              <MetricRow metric={{ label: "MR AI 实现占比", value: "42.1%", detail: "high confidence 关联 session", tone: "info" }} />
            </div>
          </Panel>
          <Panel title="子部门使用AI交付的情况(AR与MR)" hint="按子部门对比 AR 与 MR 的 AI 参与情况">
            <SimpleTable
              headers={["子部门", "AI 入库需求占比", "AI 主导 AR 占比", "MR AI 实现占比", "关联 session", "风险"]}
              rows={data.deliveryRows.map((row) => [row.subdept, row.aiRequirementRatio, row.aiLedArRatio, row.mrAiRatio, String(row.sessions), row.risk])}
            />
          </Panel>
          <Panel title="AR详情列表" hint="关联 MR，支持跳转到 session，占据一整行">
            <div data-ar-detail-count="8">
              <SimpleTable
                headers={["AR ID", "需求/仓库", "AI 参与比例", "AI 主导", "关联 MR", "关联 session", "relation_confidence"]}
                rows={data.arDetails.map((row) => [row.id, row.requirement, row.aiRatio, row.aiLed, row.mr, row.session, row.confidence])}
                onRowClick={() => showPage("sessions")}
              />
            </div>
          </Panel>
          <Panel title="MR详情列表" hint="支持跳转到 session，占据一整行">
            <SimpleTable
              headers={["MR ID", "仓库", "AI 参与比例", "关联 task", "关联 session", "状态"]}
              rows={data.mrDetails.map((row) => [row.id, row.repository, row.aiRatio, row.task, row.session, row.status])}
              onRowClick={() => showPage("sessions")}
            />
          </Panel>
        </section>
      ) : null}

      {activeTab === "ai-adoption" ? (
        <section className="tab-panel" data-tab-metric-style="compact-separated">
          <Panel title="AI 渗透指标" hint="活跃、沉默、频率、token、代码行">
            <div className="metric-strip compact-metrics">
              <MetricRow metric={{ label: "编码用户数", value: "742", detail: "使用 AI 生成 MR 中代码的用户数", tone: "info" }} />
              <MetricRow metric={{ label: "编码用户AI渗透率", value: "46.8%", detail: "编码用户 / 提交 MR 用户", tone: "warn" }} />
              <MetricRow metric={{ label: "人均 token 消耗", value: "91k", detail: "sum(total_tokens) / active_user", tone: "warn" }} />
            </div>
            <button className="secondary-action" onClick={() => openDrawer("高消耗用户列表", "按 token、session 时长、低采纳率和失败 session 数排序，支持进入用户详情。")}>打开高消耗用户列表</button>
          </Panel>
        </section>
      ) : null}

      {activeTab === "sdd-adoption" ? (
        <section className="tab-panel" data-tab-metric-style="compact-separated">
          <Panel title="SDD 框架渗透指标" hint="用户数、占比、人均使用次数、生成行数">
            <div className="metric-strip compact-metrics">
              <MetricRow metric={{ label: "SDD 用户数", value: "684", detail: "task_type=sdd", tone: "info" }} />
              <MetricRow metric={{ label: "人均使用次数", value: "4.8", detail: "SDD task / SDD 用户", tone: "info" }} />
              <MetricRow metric={{ label: "SDD 人均生成代码行数", value: "512", detail: "sum(ai_generated_lines)", tone: "info" }} />
            </div>
          </Panel>
        </section>
      ) : null}

      {activeTab === "sdd-experience" ? <AnomalySessionPanel sessions={data.anomalySessions} showPage={showPage} /> : null}
    </section>
  );
}

function CapabilityPage({
  groups,
  activeTab,
  setActiveTab,
  openDrawer
}: {
  groups: MetricGroup[];
  activeTab: CapabilityTab;
  setActiveTab: (tab: CapabilityTab) => void;
  openDrawer: (title: string, body: string) => void;
}) {
  return (
    <section className="page active" data-page="capability">
      <PageIntro title="工程能力分析" description="运营 SDD、skill、subagent、MCP、工具等能力，定位问题集中在哪里、应该改什么。" />
      <Tabs items={capabilityTabs} active={activeTab} onChange={setActiveTab} />
      <section className="metric-grid">
        {groups.map((group) => <MetricGroupCard key={group.title} group={group} openDrawer={openDrawer} />)}
      </section>
      <Panel title={`${capabilityTabs.find((tab) => tab.id === activeTab)?.label} 明细`} hint="保留完整页签骨架，后续接入真实明细">
        <ReactECharts option={compactTrendOption(loadDashboardMock().aiLedArTrend, "arCount", "能力调用趋势")} className="chart" />
      </Panel>
    </section>
  );
}

function SessionsPage({ data, openDrawer }: { data: ReturnType<typeof loadDashboardMock>; openDrawer: (title: string, body: string) => void }) {
  return (
    <section className="page active" data-page="sessions">
      <PageIntro title="Session 诊断" description="还原单个用户的一次 AI coding 过程，定位低效点，并把问题转入闭环。" />
      <AnomalySessionPanel sessions={data.anomalySessions} showPage={() => undefined} />
      <div className="two-column">
        <Panel title="体验概览" hint="validation 瓶颈">
          <div className="compact-metrics" data-session-metric-style="compact-separated">
            <MetricRow metric={{ label: "总时长", value: "78m", detail: "session duration", tone: "risk" }} />
            <MetricRow metric={{ label: "首响时长", value: "18s", detail: "first response", tone: "warn" }} />
            <MetricRow metric={{ label: "工具调用数", value: "64", detail: "tool_call_count", tone: "info" }} />
            <MetricRow metric={{ label: "人工修改率", value: "35%", detail: "human_modified_after_ai_lines", tone: "risk" }} />
          </div>
        </Panel>
        <Panel title="自动诊断结论" hint="结构化摘要，不展示 prompt 原文">
          <p className="diagnosis">主要瓶颈是 validation 阶段。首次 apply 后测试失败 3 次，AI 生成后用户人工修改 42 行。建议补充对应 skill 的测试样例生成能力，并将该 session 加入 skill 改进问题。</p>
          <button className="secondary-action" onClick={() => openDrawer("创建问题闭环", "自动带入 session_id、task_id、部门、瓶颈阶段、失败原因、关联 skill 和推荐负责人。")}>从当前 session 创建问题</button>
        </Panel>
      </div>
    </section>
  );
}

function IssuesPage({ data, openDrawer }: { data: ReturnType<typeof loadDashboardMock>; openDrawer: (title: string, body: string) => void }) {
  return (
    <section className="page active" data-page="issues">
      <PageIntro title="问题闭环" description="体现问题发现、分派、处理、验证和改进效果，避免平台只停留在发现问题。" />
      <div className="metric-strip compact-metrics" data-issue-kpi-style="compact-separated">
        <MetricRow metric={{ label: "发现问题数", value: "86", detail: "当前周期新增", tone: "info" }} />
        <MetricRow metric={{ label: "待处理问题数", value: "31", detail: "open / in_progress", tone: "warn" }} />
        <MetricRow metric={{ label: "闭环率", value: "64%", detail: "closed / total", tone: "ok" }} />
        <MetricRow metric={{ label: "平均闭环时长", value: "4.8d", detail: "close_time - create_time", tone: "info" }} />
      </div>
      <Panel title="问题分类分布" hint="上下文、SDD plan、skill、Subagent、MCP、工具、测试、模型质量、交付归因">
        <div className="metric-strip compact-metrics" data-issue-category-style="compact-separated">
          <MetricRow metric={{ label: "测试验证失败", value: "26", detail: "compile / test / lint / build 失败", tone: "risk" }} />
          <MetricRow metric={{ label: "工具/权限问题", value: "18", detail: "shell、编辑、搜索、构建工具失败", tone: "warn" }} />
          <MetricRow metric={{ label: "SDD plan 能力不足", value: "14", detail: "拆解、影响面、测试、风险缺失", tone: "warn" }} />
        </div>
      </Panel>
      <Panel title="问题列表" hint="点击问题查看详情和改进效果">
        <SimpleTable
          headers={["问题 ID", "标题", "分类", "来源", "来源对象", "影响用户数", "严重级别", "负责人", "状态", "期望解决时间"]}
          rows={data.issues.map((row) => [row.id, row.title, row.category, row.source, row.sourceObject, String(row.impactedUsers), row.severity, row.owner, row.status, row.due])}
          onRowClick={(row) => openDrawer(`${row[0]} 详情`, `来源对象 ${row[4]}，关闭前后指标可在改进效果验证中对比。`)}
        />
      </Panel>
    </section>
  );
}

function AnomalySessionPanel({ sessions, showPage }: { sessions: ReturnType<typeof loadDashboardMock>["anomalySessions"]; showPage: (page: PageId) => void }) {
  return (
    <section className="tab-panel" data-tab-metric-style="compact-separated">
      <Panel title="SDD 会话体验指标" hint="异常 session 列表覆盖高耗时、高人工介入、验证失败、工具阻塞等类型">
        <div data-session-list="10-anomaly-sessions">
          <SimpleTable
            headers={["session", "部门", "总时长", "P90 阶段", "人工介入", "体验问题", "瓶颈", "动作"]}
            rows={sessions.map((row) => [row.id, row.department, row.duration, row.p90Stage, String(row.interventions), row.problem, row.bottleneck, "诊断"])}
            onRowClick={() => showPage("sessions")}
          />
        </div>
      </Panel>
    </section>
  );
}

function LayerSection({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="layer-section">
      <div className="layer-title">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="metric-grid">{children}</div>
    </section>
  );
}

function MetricGroupCard({ group, openDrawer }: { group: MetricGroup; openDrawer: (title: string, body: string) => void }) {
  return (
    <article className="metric-card">
      <div className="metric-card-head">
        <h3>{group.title}</h3>
        <span>{group.summary}</span>
      </div>
      {group.metrics.map((metric) => (
        <button key={metric.label} className={`mini-metric ${metric.tone}`} onClick={() => openDrawer(metric.label, metric.detail)}>
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
          <small>{metric.detail}</small>
        </button>
      ))}
    </article>
  );
}

function MetricRow({ metric }: { metric: Metric }) {
  return (
    <div className={`metric-row ${metric.tone}`}>
      <div>
        <strong>{metric.label}</strong>
        <p>{metric.detail}</p>
      </div>
      <span>{metric.value}</span>
    </div>
  );
}

function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className="page-intro">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <button className="icon-text-button"><PanelRightOpen size={16} /> 数据质量</button>
    </div>
  );
}

function Panel({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>{title}</h2>
        {hint ? <span>{hint}</span> : null}
      </div>
      {children}
    </section>
  );
}

function Tabs<T extends string>({ items, active, onChange }: { items: Array<{ id: T; label: string }>; active: T; onChange: (id: T) => void }) {
  return (
    <div className="tabs">
      {items.map((item) => (
        <button key={item.id} className={active === item.id ? "is-active" : ""} data-tab={item.id} onClick={() => onChange(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

function SimpleTable({ headers, rows, onRowClick }: { headers: string[]; rows: string[][]; onRowClick?: (row: string[]) => void }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("-")} onClick={() => onRowClick?.(row)}>
              {row.map((cell, index) => <td key={`${cell}-${index}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
