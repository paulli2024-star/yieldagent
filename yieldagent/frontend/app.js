const state = {
  portfolio: null,
  pools: [],
  risk: null,
  riskRealtime: null,
  recommendation: null,
  transactions: [],
  notifications: [],
  activePage: "dashboard",
  search: "",
  statusFilter: "all",
  locale: localStorage.getItem("yiledagent-locale") || "en"
};

const strategyLabels = {
  en: {
    "stable-lending": "Stable Lending",
    "ecosystem-subsidy": "Sui Subsidy",
    "funding-arbitrage": "Funding Arb",
    "loop-lending": "Loop Lending",
    "rwa-lending": "RWA Yield",
    "hedged-lp": "Hedged LP",
    "fixed-yield": "Fixed Yield"
  },
  zh: {
    "stable-lending": "稳定借贷",
    "ecosystem-subsidy": "Sui 生态补贴",
    "funding-arbitrage": "资金费率套利",
    "loop-lending": "循环贷",
    "rwa-lending": "RWA 收益",
    "hedged-lp": "对冲 LP",
    "fixed-yield": "固定收益"
  }
};

const defaultPrompts = {
  en: "I have 100,000 USDC on Sui. Target 12% APY, max drawdown 2%, avoid unhedged SUI exposure, rebalance only when net APY improves by more than 0.7%.",
  zh: "我在 Sui 上有 100,000 USDC。目标年化 12%，最大回撤 2%，避免未对冲的 SUI 敞口，仅当净 APY 提升超过 0.7% 时再调仓。"
};

const copy = {
  en: {
    filters: "Filters",
    all: "all",
    approved: "approved",
    watchlist: "watchlist",
    routes: "routes",
    available: "available",
    targetApy: "Target 12.00% APY",
    thirtyDays: "30 Days",
    metricLiquidity: "Total Liquidity Monitored",
    metricApy: "Annualized Portfolio APY",
    metricLocked: "Your Liquidity Locked",
    metricEarnings: "Your Total Earnings",
    largestFarmsMeta: "net APY",
    agentSummary: "Agent recommends {apy} expected net APY across {count} routes, using {drawdown} of the drawdown budget. Liquidity profile: {liquidity}.",
    expectedApy: "expected APY",
    modeledDrawdown: "modeled drawdown usage",
    routesSelected: "routes selected",
    baseApy: "Base APY",
    rewards: "Rewards",
    funding: "Funding",
    costs: "Costs",
    riskHealth: "Health Score",
    riskBudget: "Risk Budget",
    securityScore: "Security Score",
    rewardDependency: "Reward Dependency",
    fundingExposure: "Funding Exposure",
    aggregateRisk: "Aggregate Risk",
    actionState: "Action State",
    policyState: "Current policy state across active routes.",
    modeledUsage: "Modeled drawdown usage.",
    noCritical: "0 critical findings. Sim/sign checks on.",
    incentiveShare: "Incentive share after haircut.",
    fundingCap: "Delta-neutral sleeve cap.",
    keepAllocation: "Keep allocation. Cap new subsidy exposure and monitor funding.",
    reduceWithinPolicy: "Agent can reduce risk within policy.",
    liveUpdated: "{mode} · Updated {time}",
    exposureCenter: "Aggregate risk",
    stableLending: "Stable lending",
    suiSubsidy: "Sui subsidy",
    fixedYield: "Fixed yield",
    fundingArb: "Funding arb",
    loopLending: "Loop lending",
    rwaDefense: "RWA defense",
    lastScan: "Last scan {time}",
    score: "Score",
    coverage: "Coverage",
    current: "Current",
    warn: "Warn",
    exit: "Exit",
    apyShort: "APY",
    ddShort: "DD",
    riskShort: "Risk",
    securityShort: "Security",
    addLp: "Add LP",
    withdraw: "Withdraw",
    addLiquidity: "Add Liquidity",
    track: "Track",
    research: "Research",
    low: "Low",
    medium: "Medium",
    high: "High",
    pass: "Pass",
    healthy: "Healthy",
    watch: "Watch",
    info: "Info",
    rejectedFallback: "Lower risk-adjusted APY than selected alternatives.",
    promptPrepared: "Agent prompt prepared for {token}.",
    rebalanceReady: "ready",
    rebalanceNotNeeded: "not needed",
    rebalanceToast: "Rebalance {state}: {delta}% APY delta after policy checks.",
    agentResponse: "Agent response",
    requestParsed: "Request parsed: {prompt}.",
    suggestedPlan: "Suggested {amount} across {count} routes, {apy} expected net APY, {drawdown} modeled drawdown usage.",
    topRoutes: "Top routes: {routes}.",
    promptConverted: "Prompt converted into a policy-bounded allocation plan.",
    balancedFallback: "Balanced stable-yield allocation"
  },
  zh: {
    filters: "筛选",
    all: "全部",
    approved: "已批准",
    watchlist: "观察中",
    routes: "条路径",
    available: "可用",
    targetApy: "目标 12.00% APY",
    thirtyDays: "30 天",
    metricLiquidity: "监控总流动性",
    metricApy: "组合年化 APY",
    metricLocked: "你的锁定资金",
    metricEarnings: "你的累计收益",
    largestFarmsMeta: "净 APY",
    agentSummary: "智能代理建议在 {count} 条路径中配置，预期净 APY 为 {apy}，使用 {drawdown} 的回撤预算。流动性结构：{liquidity}。",
    expectedApy: "预期 APY",
    modeledDrawdown: "模拟回撤占用",
    routesSelected: "条路径已选择",
    baseApy: "基础 APY",
    rewards: "奖励收益",
    funding: "资金费率",
    costs: "成本",
    riskHealth: "健康评分",
    riskBudget: "风险预算",
    securityScore: "安全评分",
    rewardDependency: "奖励依赖度",
    fundingExposure: "资金费率敞口",
    aggregateRisk: "综合风险",
    actionState: "执行状态",
    policyState: "当前活跃路径的策略状态。",
    modeledUsage: "模拟回撤预算占用。",
    noCritical: "0 个严重问题，模拟与签名检查已开启。",
    incentiveShare: "折扣计入后的激励占比。",
    fundingCap: "资金费率中性仓位上限。",
    keepAllocation: "保持当前配置，限制新增补贴仓位并监控资金费率。",
    reduceWithinPolicy: "智能代理可在策略范围内降风险。",
    liveUpdated: "{mode} · 更新时间 {time}",
    exposureCenter: "综合风险",
    stableLending: "稳定借贷",
    suiSubsidy: "Sui 补贴",
    fixedYield: "固定收益",
    fundingArb: "资金费率套利",
    loopLending: "循环贷",
    rwaDefense: "RWA 防御",
    lastScan: "最近扫描 {time}",
    score: "评分",
    coverage: "覆盖率",
    current: "当前",
    warn: "预警",
    exit: "退出",
    apyShort: "APY",
    ddShort: "回撤",
    riskShort: "风险",
    securityShort: "安全",
    addLp: "增加 LP",
    withdraw: "撤出",
    addLiquidity: "添加流动性",
    track: "追踪",
    research: "研究中",
    low: "低",
    medium: "中",
    high: "高",
    pass: "通过",
    healthy: "健康",
    watch: "观察",
    info: "信息",
    rejectedFallback: "风险调整后 APY 低于已选择路径。",
    promptPrepared: "已为 {token} 准备智能代理指令。",
    rebalanceReady: "可执行",
    rebalanceNotNeeded: "暂不需要",
    rebalanceToast: "调仓{state}：策略检查后 APY 差值为 {delta}%。",
    agentResponse: "智能代理回复",
    requestParsed: "需求已解析：{prompt}。",
    suggestedPlan: "建议将 {amount} 分配到 {count} 条路径，预期净 APY {apy}，模拟回撤占用 {drawdown}。",
    topRoutes: "主要路径：{routes}。",
    promptConverted: "指令已转换为受策略约束的配置方案。",
    balancedFallback: "稳健型稳定收益配置"
  }
};

const staticTranslations = {
  "Skip to main content": "跳到主要内容",
  Dashboard: "总览",
  Farms: "收益池",
  Strategy: "策略",
  Risk: "风控",
  Activity: "活动",
  "Review portfolio health, then use the Agent to adjust your stable-yield plan.": "查看组合健康度，并用智能代理调整你的稳健收益方案。",
  "Largest Farms": "主要收益池",
  "Top allocations currently earning yield.": "当前正在产生收益的主要配置。",
  "View Farms": "查看收益池",
  "Agent Summary": "智能代理摘要",
  "Current recommendation snapshot.": "当前推荐方案快照。",
  "View Plan": "查看方案",
  "Manage active allocations and compare approved Sui yield routes.": "管理当前配置，并比较已批准的 Sui 收益路径。",
  "Preview Rebalance": "预览调仓",
  "Your Farms": "你的收益池",
  "Active allocations, target yield, realized earnings, and Agent caps.": "当前配置、目标收益、已实现收益与智能代理上限。",
  "S/N": "序号",
  "Strategy Pools": "策略池",
  "Est. APY": "预估 APY",
  "Amount Allocated": "已配置金额",
  "Your Earnings": "你的收益",
  "Agent Cap": "智能代理上限",
  Action: "操作",
  "Available Farms": "可用收益池",
  "Risk-adjusted opportunities the Agent can recommend, cap, or reject.": "智能代理可推荐、限额或拒绝的风险调整后机会。",
  Filters: "筛选",
  "Search token pair": "搜索代币对",
  "Search strategy or token": "搜索策略或代币",
  "Token Pools": "代币池",
  Slippage: "滑点",
  "Available Liquidity": "可用流动性",
  "Net APY": "净 APY",
  "Inspect the policy-bounded allocation plan before signing any transaction.": "签署交易前，检查受策略约束的配置方案。",
  "Agent Plan": "智能代理方案",
  "Target 12% APY with a 2% drawdown budget": "目标 12% APY，回撤预算 2%",
  "Selected Routes": "已选路径",
  "Where the Agent would allocate next.": "智能代理下一步会配置的位置。",
  "Rejected Routes": "已拒绝路径",
  "High APY routes that fail the current policy.": "未通过当前策略的高 APY 路径。",
  "Live risk and Agent guardrails.": "实时风险与智能代理防护栏。",
  "Exposure Mix": "敞口结构",
  "Current portfolio risk sleeves.": "当前组合风险仓位结构。",
  "Security Assurance Stack": "安全保障栈",
  "BitsLab-style audit, simulation, signature, scanner, and incident controls before Agent execution.": "智能代理执行前的 BitsLab 风格审计、模拟、签名、扫描与事件控制。",
  "Live Risk Strategy Engine": "实时风控策略引擎",
  "Every rule has a current value, threshold, status, and Agent action.": "每条规则都有当前值、阈值、状态和智能代理动作。",
  "Active Alerts": "活跃预警",
  "Events requiring monitoring or user awareness.": "需要监控或提醒用户的事件。",
  "Stress Tests": "压力测试",
  "Projected behavior under adverse scenarios.": "不利场景下的预测表现。",
  "Policy Limits": "策略限制",
  "Live utilization against Agent Wallet guardrails.": "智能钱包防护栏的实时占用。",
  "Recent Agent simulations, alerts, user approvals, and risk reductions.": "最近的智能代理模拟、预警、用户批准和降风险动作。",
  "Treasury Copilot": "资金管理助手",
  "Agent Wallet policy mode": "智能钱包策略模式",
  "Describe your treasury need": "描述你的资管需求",
  "Describe the asset management change you need": "描述你希望调整的资管需求",
  Capital: "资金",
  "Target APY": "目标 APY",
  "Max DD": "最大回撤",
  "T+0 Liquidity": "T+0 流动性",
  "12% / 2% DD": "12% / 2% 回撤",
  "Lower Rewards": "降低奖励依赖",
  Preview: "预览"
};

const attributeTranslations = {
  "YiledAgent dashboard": "YiledAgent 总览",
  "Primary navigation": "主导航",
  "Wallet controls": "钱包控制",
  Notifications: "通知",
  Language: "语言",
  "Add context": "添加上下文",
  "Generate allocation": "生成配置",
  "Portfolio exposure distribution": "组合敞口分布",
  "Quick prompts": "快捷指令",
  "Search strategy or token": "搜索策略或代币",
  "Prioritize T+0 liquidity and keep APY above 9%.": "优先 T+0 流动性，并保持 APY 高于 9%。",
  "Find a 12% APY plan with max drawdown below 2% and no unhedged SUI exposure.": "寻找目标 APY 12%、最大回撤低于 2%、且没有未对冲 SUI 敞口的方案。",
  "Reduce reward dependency and move more capital into fixed yield and RWA routes.": "降低奖励依赖，把更多资金转入固定收益和 RWA 路径。"
};

const poolNames = {
  zh: {
    "suilend-usdc-core": "USDC 核心供给",
    "current-usdsui-boost": "USDsui 激励金库",
    "navi-usdsui-supply": "USDsui 供给",
    "scallop-usdc-loop": "USDC 低杠杆循环贷",
    "bluefin-sui-funding": "SUI 中性资金费率",
    "yiled-usdc-30d-ladder": "30 天 USDC 阶梯",
    "navi-usdy-rwa": "USDY 防御型收益",
    "cetus-usdc-sui-hedged": "USDC-SUI 对冲 LP",
    "pendle-usdc-pt": "短久期 USDC PT"
  }
};

const exposureLabels = {
  "Stable lending": "stableLending",
  "Sui subsidy": "suiSubsidy",
  "Fixed yield": "fixedYield",
  "Funding arb": "fundingArb",
  "Loop lending": "loopLending",
  "RWA defense": "rwaDefense"
};

const securityCopy = {
  zh: {
    "audit-gate": {
      name: "审计准入",
      category: "协议准入",
      signal: "7 条已批准路径具备可验证审计证据；1 条内部阶梯策略在公开上线前需要外部复审。",
      action: "允许当前配置。任何新路径若没有关闭严重问题并公布包地址，则禁止进入。"
    },
    "move-review": {
      name: "Move / Sui 审查",
      category: "合约保障",
      signal: "活跃 Sui 路径已映射共享对象、升级权限、特权能力和预言机依赖。",
      action: "拒绝升级权限未知或预言机对象未验证的路径。"
    },
    "continuous-scanner": {
      name: "持续扫描",
      category: "运行监控",
      signal: "最近扫描窗口内未发现异常提现、预言机陈旧、包升级或漏洞利用信号。",
      action: "若 1 小时内 TVL 下跌超过 12%，扫描频率提升至 60 秒。"
    },
    "transaction-simulation": {
      name: "交易模拟",
      category: "执行安全",
      signal: "最新调仓预览显示 0 个策略违规、0 个未知包调用，模拟退出滑点为 0.07%。",
      action: "如果净到账、滑点或对象转移偏离已批准策略，则阻止签名。"
    },
    "signature-firewall": {
      name: "签名防火墙",
      category: "智能钱包",
      signal: "会话限额、协议白名单、拒绝列表、杠杆上限和临时权限过期机制均已开启。",
      action: "新增协议、提高杠杆、跨链动作或宽泛权限必须用户显式批准。"
    },
    "threat-intel": {
      name: "威胁情报",
      category: "外部信号",
      signal: "一个针对 Sui 稳定币活动的钓鱼域名已在 UI 层阻断；对活跃路径无影响。",
      action: "对复制链接展示警告，并阻止来自未验证前端来源的钱包请求。"
    },
    "incident-response": {
      name: "事件响应",
      category: "应急预案",
      signal: "每个活跃协议都已配置紧急暂停、提现模拟和路径隔离预案。",
      action: "若出现 Level 3 信号，暂停新增存入并准备用户批准的撤出交易包。"
    },
    "infra-pen-test": {
      name: "基础设施渗透测试",
      category: "平台安全",
      signal: "MVP API 和看板在处理生产资金前，需要完成第三方渗透测试。",
      action: "在 API 鉴权、限流、签名隔离和管理后台测试通过前，保持模拟模式。"
    }
  }
};

const ruleCopy = {
  zh: {
    "drawdown-guard": {
      name: "回撤保护",
      category: "组合",
      description: "将组合总回撤控制在 2% 预算内。",
      action: "无需动作。回撤达到 1.40% 时自动降风险。"
    },
    "stablecoin-peg": {
      name: "稳定币锚定保护",
      category: "资产",
      description: "监控 USDC、USDsui 和 USDY 相对目标价格的偏离。",
      action: "若 USDsui 偏离超过 0.40%，停止新增敞口。"
    },
    "reward-decay": {
      name: "奖励衰减保护",
      category: "APY",
      description: "防止 12% 目标过度依赖激励排放。",
      action: "限制新增补贴配置；下一笔存入优先固定收益。"
    },
    "funding-reversal": {
      name: "资金费率反转保护",
      category: "市场",
      description: "当净资金费率压缩或转负时退出中性资金费率策略。",
      action: "保持资金费率仓位上限 10%，每 15 分钟复查。"
    },
    "loop-health": {
      name: "循环贷健康因子",
      category: "清算",
      description: "控制借款利率上升、预言机波动和清算敞口。",
      action: "循环杠杆保持低于 1.35x；健康因子低于 1.80x 时去杠杆。"
    },
    "exit-liquidity": {
      name: "退出流动性保护",
      category: "流动性",
      description: "调仓前估算退出滑点和流动性窗口。",
      action: "提现优先通过 T+0 池，避免提前退出固定收益。"
    },
    "protocol-concentration": {
      name: "协议集中度保护",
      category: "交易对手",
      description: "避免单一协议主导组合风险。",
      action: "在 Current 和固定收益仓位降低前，不再新增 NAVI 敞口。"
    },
    "incident-monitor": {
      name: "协议事件监控",
      category: "安全",
      description: "追踪漏洞、预言机、提现、治理和异常池事件。",
      action: "若已批准协议出现事件，触发紧急暂停和提现模拟。"
    },
    "signature-policy": {
      name: "签名策略保护",
      category: "安全",
      description: "模拟每笔交易，并检查钱包权限是否匹配用户批准意图。",
      action: "阻止任何带有未知包调用、宽泛权限或策略漂移的智能代理交易。"
    }
  }
};

const alertCopy = {
  zh: {
    "alert-security-01": {
      title: "安全扫描已完成",
      detail: "审计准入、交易模拟、签名防火墙和威胁情报检查显示 0 个严重问题。"
    },
    "alert-reward-01": {
      title: "奖励依赖接近策略观察区间",
      detail: "当前奖励依赖为 34%。新增存款应优先固定收益或 RWA，直到补贴占比低于 32%。"
    },
    "alert-protocol-01": {
      title: "协议敞口接近集中度上限",
      detail: "最大协议路径为 27%，预警阈值为 30%。"
    },
    "alert-funding-01": {
      title: "资金费率仓位保持正收益",
      detail: "Bluefin 净资金费率在过去一小时保持在年化 12% 以上。"
    }
  }
};

const stressCopy = {
  zh: {
    "USDsui depeg to 0.992": {
      scenario: "USDsui 脱锚至 0.992",
      action: "停止新增 USDsui 存入，将 8% 转入 USDC 核心供给。"
    },
    "Subsidy APY cut by 50 percent": {
      scenario: "补贴 APY 下调 50%",
      action: "若资金费率仍为正，调入 30 天阶梯和资金费率仓位。"
    },
    "Funding turns -4 percent": {
      scenario: "资金费率转为 -4%",
      action: "在日内窗口关闭 SUI 中性资金费率仓位。"
    },
    "Loop borrow rate +6 percent": {
      scenario: "循环贷借款利率上升 6%",
      action: "将 Scallop 循环贷杠杆从 1.32x 降至 1.12x。"
    }
  }
};

const limitNames = {
  zh: {
    "Max single protocol": "单一协议上限",
    "Max subsidy sleeve": "补贴仓位上限",
    "Max funding strategy": "资金费率策略上限",
    "Max loop leverage": "循环贷杠杆上限",
    "Max drawdown budget": "最大回撤预算"
  }
};

function t(key, params = {}) {
  const template = copy[state.locale]?.[key] || copy.en[key] || key;
  return Object.entries(params).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), template);
}

function isZh() {
  return state.locale === "zh";
}

function strategyLabel(type) {
  return strategyLabels[state.locale]?.[type] || strategyLabels.en[type] || type;
}

function poolName(pool) {
  return poolNames[state.locale]?.[pool.id] || pool.name;
}

function translateExact(text) {
  if (!isZh()) return text;
  return staticTranslations[text] || text;
}

function translateAttr(text) {
  if (!isZh()) return text;
  return attributeTranslations[text] || text;
}

document.addEventListener("DOMContentLoaded", () => {
  const initialPage = window.location.hash?.replace("#", "");
  if (initialPage) state.activePage = initialPage;
  const urlLocale = new URLSearchParams(window.location.search).get("lang");
  if (["en", "zh"].includes(urlLocale)) {
    state.locale = urlLocale;
    localStorage.setItem("yiledagent-locale", urlLocale);
  }
  document.documentElement.lang = state.locale === "zh" ? "zh-CN" : "en";
  bindControls();
  syncPromptLocale(state.locale === "zh" ? "en" : "zh");
  applyLocale();
  loadApp();
});

async function loadApp() {
  const [portfolio, pools, risk, riskRealtime, transactions, notifications] = await Promise.all([
    api("/api/portfolio"),
    api("/api/pools?riskProfile=Balanced"),
    api("/api/risk/portfolio"),
    api("/api/risk/realtime"),
    api("/api/transactions"),
    api("/api/notifications")
  ]);

  state.portfolio = portfolio;
  state.pools = pools;
  state.risk = risk;
  state.riskRealtime = riskRealtime;
  state.transactions = transactions;
  state.notifications = notifications;
  state.recommendation = await post("/api/recommendations", {
    amountUsd: portfolio.totalValueUsd,
    riskProfile: portfolio.riskProfile,
    targetApy: portfolio.targetApy
  });

  render();
  window.clearInterval(loadApp.riskTimer);
  loadApp.riskTimer = window.setInterval(refreshRiskRealtime, riskRealtime.refreshIntervalSec * 1000);
}

function bindControls() {
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.addEventListener("click", () => setPage(button.dataset.page));
  });

  document.getElementById("rebalanceButton").addEventListener("click", previewRebalance);
  document.getElementById("dockRebalanceButton").addEventListener("click", previewRebalance);

  document.getElementById("poolSearch").addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderAvailableTable();
  });

  document.querySelector(".filter-button").addEventListener("click", (event) => {
    state.statusFilter = state.statusFilter === "all" ? "approved" : state.statusFilter === "approved" ? "watchlist" : "all";
    event.currentTarget.textContent = state.statusFilter === "all" ? t("filters") : t(state.statusFilter);
    renderAvailableTable();
  });

  document.querySelectorAll(".quick-prompts button").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById("agentPrompt").value = button.dataset.prompt;
      submitPrompt();
    });
  });

  document.getElementById("submitPromptButton").addEventListener("click", submitPrompt);

  document.querySelectorAll("[data-locale-option]").forEach((button) => {
    button.addEventListener("click", () => setLocale(button.dataset.localeOption));
  });
}

function render() {
  setPage(state.activePage, { silent: true });
  renderMetrics();
  renderDashboardFarms();
  renderActiveTable();
  renderAvailableTable();
  renderAgentPlan();
  renderRouteLists();
  renderRisk();
  renderActivity();
  renderAgentSnapshot();
  applyLocale();
}

function setPage(page, options = {}) {
  state.activePage = page || "dashboard";

  document.querySelectorAll("[data-page-panel]").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.pagePanel === state.activePage);
  });

  document.querySelectorAll(".nav-link[data-page]").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === state.activePage);
  });

  if (!options.silent) {
    window.history.replaceState(null, "", `#${state.activePage}`);
    document.getElementById("main").scrollTop = 0;
  }
}

function setLocale(locale) {
  if (!["en", "zh"].includes(locale) || locale === state.locale) return;
  const previousLocale = state.locale;
  state.locale = locale;
  localStorage.setItem("yiledagent-locale", locale);
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  syncPromptLocale(previousLocale);
  if (state.portfolio) {
    render();
  } else {
    applyLocale();
  }
}

function applyLocale() {
  document.querySelectorAll("[data-locale-option]").forEach((button) => {
    button.classList.toggle("active", button.dataset.localeOption === state.locale);
  });

  const filterButton = document.querySelector(".filter-button");
  if (filterButton) {
    filterButton.textContent = state.statusFilter === "all" ? t("filters") : t(state.statusFilter);
  }

  document.querySelectorAll(".quick-prompts button").forEach((button) => {
    const originalPrompt = button.dataset.promptEn || button.dataset.prompt;
    button.dataset.promptEn = originalPrompt;
    button.dataset.prompt = translateAttr(originalPrompt);
  });

  document.querySelectorAll("[placeholder]").forEach((element) => {
    const original = element.dataset.placeholderEn || element.getAttribute("placeholder");
    element.dataset.placeholderEn = original;
    element.setAttribute("placeholder", translateAttr(original));
  });

  document.querySelectorAll("[aria-label]").forEach((element) => {
    const original = element.dataset.ariaLabelEn || element.getAttribute("aria-label");
    element.dataset.ariaLabelEn = original;
    element.setAttribute("aria-label", translateAttr(original));
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (parent.closest("textarea, input")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach((node) => {
    const original = node.__enText || node.nodeValue.trim();
    node.__enText = original;
    const leading = node.nodeValue.match(/^\s*/)?.[0] || "";
    const trailing = node.nodeValue.match(/\s*$/)?.[0] || "";
    node.nodeValue = `${leading}${translateExact(original)}${trailing}`;
  });
}

function syncPromptLocale(previousLocale) {
  const prompt = document.getElementById("agentPrompt");
  if (!prompt) return;
  if (!prompt.value.trim() || prompt.value.trim() === defaultPrompts[previousLocale]) {
    prompt.value = defaultPrompts[state.locale];
  }
}

function renderMetrics() {
  const { portfolio } = state;
  const metrics = [
    {
      label: t("metricLiquidity"),
      value: compactMoney(portfolio.totalLiquidityMonitoredUsd),
      detail: `${portfolio.monitoredTokens} ${t("routes")}`
    },
    {
      label: t("metricApy"),
      value: pct(portfolio.currentApy),
      detail: t("targetApy")
    },
    {
      label: t("metricLocked"),
      value: money(portfolio.totalValueUsd),
      detail: `${money(portfolio.availableUsd)} ${t("available")}`
    },
    {
      label: t("metricEarnings"),
      value: money(portfolio.yieldEarnedUsd),
      detail: t("thirtyDays"),
      pill: true
    }
  ];

  document.getElementById("metricGrid").innerHTML = metrics
    .map(
      (item) => `
        <article class="metric-card">
          <p>${item.label}</p>
          <div class="metric-value">
            <span>${item.value}</span>
            ${item.pill ? `<small class="metric-pill">${item.detail}</small>` : `<small>${item.detail}</small>`}
          </div>
        </article>
      `
    )
    .join("");
}

function renderDashboardFarms() {
  const poolMap = new Map(state.pools.map((pool) => [pool.id, pool]));
  const positions = state.portfolio.allocation.slice(0, 3);

  document.getElementById("dashboardFarmList").innerHTML = positions
    .map((position) => {
      const pool = poolMap.get(position.poolId);
      return routeRow({
        title: pool.tokenPair,
        subtitle: `${pool.protocol} · ${strategyLabel(pool.strategyType)}`,
        value: money(position.valueUsd),
        meta: `${pct(pool.netApy)} ${t("largestFarmsMeta")}`,
        assets: pool.assets
      });
    })
    .join("");
}

function renderActiveTable() {
  const poolMap = new Map(state.pools.map((pool) => [pool.id, pool]));

  document.getElementById("activeTable").innerHTML = state.portfolio.allocation
    .map((position, index) => {
      const pool = poolMap.get(position.poolId);
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${poolCell(pool)}</td>
          <td>${riskBadge(pool.riskScore)}</td>
          <td>${pct(pool.netApy)}</td>
          <td>${money(position.valueUsd)}</td>
          <td>${money(position.earningsUsd)}</td>
          <td>${pool.agentCap}%</td>
          <td>
            <div class="action-group">
              <button class="action-button add" type="button" data-action="add" data-pool="${pool.id}">${t("addLp")}</button>
              <button class="action-button withdraw" type="button" data-action="withdraw" data-pool="${pool.id}">${t("withdraw")}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  bindTableActions();
}

function renderAvailableTable() {
  const query = state.search;
  const filtered = state.pools.filter((pool) => {
    if (state.statusFilter !== "all" && pool.status !== state.statusFilter) return false;
    if (!query) return true;
    return `${pool.name} ${pool.protocol} ${pool.tokenPair} ${pool.strategyType}`
      .toLowerCase()
      .includes(query);
  });

  document.getElementById("availableTable").innerHTML = filtered
    .map(
      (pool, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>${poolCell(pool)}</td>
          <td>${pct(pool.slippage)}</td>
          <td>${pct(pool.apy)}</td>
          <td>${money(pool.availableLiquidityUsd)}</td>
          <td>${pct(pool.netApy)}</td>
          <td>${pool.agentCap ? `${pool.agentCap}%` : t("research")}</td>
          <td>
            <button class="action-button add" type="button" data-action="add" data-pool="${pool.id}">
              ${pool.status === "expansion" ? t("track") : t("addLiquidity")}
            </button>
          </td>
        </tr>
      `
    )
    .join("");

  bindTableActions();
}

function renderAgentPlan() {
  const plan = state.recommendation;
  const summary = t("agentSummary", {
    apy: pct(plan.expectedApy),
    count: plan.selected.length,
    drawdown: pct(plan.drawdownUse),
    liquidity: translateLiquidity(plan.liquidityWindow)
  });
  document.getElementById("agentSummary").textContent = summary;

  const items = [
    [t("baseApy"), pct(plan.yieldBreakdown.baseApy)],
    [t("rewards"), pct(plan.yieldBreakdown.rewardApy)],
    [t("funding"), pct(plan.yieldBreakdown.fundingApy)],
    [t("costs"), pct(plan.yieldBreakdown.costApy)]
  ];

  const html = items
    .map(
      ([label, value]) => `
        <article class="breakdown-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </article>
      `
    )
    .join("");

  document.getElementById("agentBreakdown").innerHTML = html;
  document.getElementById("dashboardAgentSummary").innerHTML = `
    <strong>${pct(plan.expectedApy)} ${t("expectedApy")}</strong>
    <p>${pct(plan.drawdownUse)} ${t("modeledDrawdown")}. ${plan.selected.length} ${t("routesSelected")}.</p>
    <div class="mini-breakdown">${html}</div>
  `;
}

function renderRouteLists() {
  const plan = state.recommendation;
  document.getElementById("selectedRouteList").innerHTML = plan.selected
    .map((item) =>
      routeRow({
        title: item.tokenPair || item.name,
        subtitle: `${item.protocol} · ${strategyLabel(item.strategyType)} · ${pct(item.weight)}`,
        value: pct(item.netApy),
        meta: money(item.valueUsd),
        assets: item.assets
      })
    )
    .join("");

  document.getElementById("rejectedRouteList").innerHTML = plan.rejected
    .map(
      (item) => `
        <article class="route-row">
          <div>
            <strong>${item.protocol} ${translatePoolName(item)}</strong>
            <p>${translateRejectReason(item)}</p>
          </div>
          <span>${pct(item.headlineApy)}</span>
        </article>
      `
    )
    .join("");
}

function renderRisk() {
  const { risk } = state;
  const live = state.riskRealtime;
  const cards = [
    [t("riskHealth"), `${risk.healthScore}/100`, t("policyState")],
    [t("riskBudget"), `${pct(risk.drawdownUsed)} / ${pct(risk.drawdownBudget)}`, t("modeledUsage")],
    [t("securityScore"), `${live.securityScore}/100`, t("noCritical")],
    [t("rewardDependency"), isZh() ? `${pct(risk.rewardDependency)} APY` : `${pct(risk.rewardDependency)} of APY`, t("incentiveShare")],
    [t("fundingExposure"), pct(risk.fundingExposure), t("fundingCap")],
    [t("aggregateRisk"), `${live.aggregateRisk}/100`, t("keepAllocation")],
    [t("actionState"), translateActionState(live.actionState), t("reduceWithinPolicy")]
  ];

  document.getElementById("riskGrid").innerHTML = cards
    .map(
      ([label, value, detail]) => `
        <article class="insight-card">
          <p class="eyebrow">${label}</p>
          <h3>${value}</h3>
          <p>${detail}</p>
        </article>
      `
    )
    .join("");

  document.getElementById("riskLiveBadge").innerHTML = `
    <span></span>
    ${t("liveUpdated", { mode: translateLiveMode(live.mode), time: formatTime(live.lastUpdated) })}
  `;

  renderExposureChart();
  renderSecurityAssurance();
  renderRiskRules();
  renderRiskAlerts();
  renderStressTests();

  document.getElementById("limitList").innerHTML = risk.limits
    .map((limit) => {
      const utilization = Math.min(100, (limit.current / limit.limit) * 100);
      return `
        <div class="limit-row">
          <div>
            <strong>${translateLimitName(limit.name)}</strong>
            <span>${limit.current}${limit.unit} / ${limit.limit}${limit.unit}</span>
          </div>
          <div class="meter"><span style="width: ${utilization}%"></span></div>
        </div>
      `;
    })
    .join("");
}

async function refreshRiskRealtime() {
  state.riskRealtime = await api("/api/risk/realtime");
  if (state.activePage === "risk") {
    renderRisk();
  }
  renderAgentSnapshot();
}

function renderActivity() {
  const items = [...state.transactions, ...state.notifications]
    .sort((a, b) => new Date(b.time || b.createdAt) - new Date(a.time || a.createdAt));

  document.getElementById("activityList").innerHTML = items
    .map((item) => {
      const title = item.type || item.title;
      const detail = item.description || item.body;
      const status = item.status || item.level;
      return `
        <article class="activity-item">
          <div>
            <strong>${translateActivityTitle(item, title)}</strong>
            <p>${translateActivityDetail(item, detail)}</p>
          </div>
          <span>${translateActivityStatus(status)}</span>
        </article>
      `;
    })
    .join("");
}

function renderExposureChart() {
  const data = state.riskRealtime.exposureBreakdown;
  let offset = 0;
  const radius = 15.9155;
  const segments = data.map((item) => {
    const segment = `<circle r="${radius}" cx="18" cy="18" fill="transparent" stroke="${item.color}" stroke-width="6" stroke-dasharray="${item.value} ${100 - item.value}" stroke-dashoffset="${-offset}" />`;
    offset += item.value;
    return segment;
  });

  document.getElementById("exposureChart").innerHTML = `
    <div class="donut-wrap">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle r="${radius}" cx="18" cy="18" fill="transparent" stroke="#ececef" stroke-width="6" />
        ${segments.join("")}
      </svg>
      <div>
        <strong>${state.riskRealtime.aggregateRisk}/100</strong>
        <span>${t("exposureCenter")}</span>
      </div>
    </div>
    <div class="exposure-list">
      ${data.map((item) => `
        <div>
          <span><i style="background:${item.color}"></i>${translateExposureLabel(item.label)}</span>
          <strong>${item.value}%</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function renderSecurityAssurance() {
  const live = state.riskRealtime;
  document.getElementById("securityPosture").innerHTML = `
    <span>${translateSecurityPosture(live.securityPosture)}</span>
    <strong>${live.securityScore}/100</strong>
    <small>${t("lastScan", { time: formatTime(live.securityLastScan) })}</small>
  `;

  document.getElementById("securityAssuranceGrid").innerHTML = live.securityAssurance
    .map((item) => {
      const translated = translateSecurityItem(item);
      return `
      <article class="security-card ${item.status}">
        <div class="security-card-head">
          <div>
            <span>${translated.category}</span>
            <strong>${translated.name}</strong>
          </div>
          ${statusBadge(item.status)}
        </div>
        <div class="security-score-line">
          <span>${t("score")} ${item.score}/100</span>
          <span>${t("coverage")} ${item.coverage}%</span>
        </div>
        <div class="security-meter" aria-hidden="true">
          <span style="width:${item.coverage}%"></span>
        </div>
        <p>${translated.signal}</p>
        <div class="security-action">${translated.action}</div>
      </article>
    `;
    })
    .join("");
}

function renderRiskRules() {
  document.getElementById("riskRuleGrid").innerHTML = state.riskRealtime.strategyRules
    .map((rule) => {
      const width = riskRulePercent(rule);
      const translated = translateRule(rule);
      return `
        <article class="risk-rule-card ${rule.status}">
          <div class="rule-head">
            <div>
              <span>${translated.category}</span>
              <strong>${translated.name}</strong>
            </div>
            ${statusBadge(rule.status)}
          </div>
          <p>${translated.description}</p>
          <div class="rule-meter">
            <div class="rule-meter-fill" style="width:${width}%"></div>
            <i class="warn" style="left:${riskThresholdPercent(rule, "warn")}%"></i>
            <i class="exit" style="left:${riskThresholdPercent(rule, "exit")}%"></i>
          </div>
          <div class="rule-values">
            <span>${t("current")} ${formatRuleValue(rule.current, rule.unit)}</span>
            <span>${t("warn")} ${formatRuleValue(rule.warn, rule.unit)}</span>
            <span>${t("exit")} ${formatRuleValue(rule.exit, rule.unit)}</span>
          </div>
          <div class="rule-action">${translated.action}</div>
        </article>
      `;
    })
    .join("");
}

function renderRiskAlerts() {
  document.getElementById("riskAlertList").innerHTML = state.riskRealtime.activeAlerts
    .map((alert) => {
      const translated = translateAlert(alert);
      return `
      <article class="risk-alert ${alert.severity}">
        <span>${alert.time}</span>
        <div>
          <strong>${translated.title}</strong>
          <p>${translated.detail}</p>
        </div>
      </article>
    `;
    })
    .join("");
}

function renderStressTests() {
  document.getElementById("stressTestList").innerHTML = state.riskRealtime.stressTests
    .map((test) => {
      const translated = translateStress(test);
      return `
      <article class="stress-item ${test.status}">
        <div>
          <strong>${translated.scenario}</strong>
          <p>${translated.action}</p>
        </div>
        ${statusBadge(test.status)}
      </article>
    `;
    })
    .join("");
}

function renderAgentSnapshot() {
  const plan = state.recommendation;
  const live = state.riskRealtime;
  document.getElementById("agentSnapshot").innerHTML = `
    <span>${t("apyShort")} <strong>${pct(plan.expectedApy)}</strong></span>
    <span>${t("ddShort")} <strong>${pct(plan.drawdownUse)}</strong></span>
    <span>${t("riskShort")} <strong>${live ? live.aggregateRisk : 0}/100</strong></span>
    <span>${t("securityShort")} <strong>${live ? live.securityScore : 0}/100</strong></span>
  `;
}

function bindTableActions() {
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.onclick = () => {
      const pool = state.pools.find((item) => item.id === button.dataset.pool);
      const actionPrompt = isZh()
        ? `准备${button.dataset.action === "withdraw" ? "从" : "配置到"} ${pool.protocol} 的 ${pool.tokenPair}。保持目标 APY 接近 12%，最大回撤低于 2%。`
        : `Prepare to ${button.dataset.action === "withdraw" ? "withdraw from" : "allocate to"} ${pool.tokenPair} on ${pool.protocol}. Keep target APY near 12% and max drawdown under 2%.`;
      document.getElementById("agentPrompt").value = actionPrompt;
      focusAgent();
      showToast(t("promptPrepared", { token: pool.tokenPair }));
    };
  });
}

async function previewRebalance() {
  const preview = await post("/api/rebalance/preview", {
    riskProfile: state.portfolio?.riskProfile || "Balanced",
    targetApy: state.portfolio?.targetApy || 12
  });

  const action = preview.shouldExecute ? t("rebalanceReady") : t("rebalanceNotNeeded");
  showToast(t("rebalanceToast", { state: action, delta: preview.improvement.toFixed(2) }));
}

async function submitPrompt() {
  const prompt = document.getElementById("agentPrompt").value.trim();
  const amountUsd = Number(document.getElementById("promptCapital").value || 100000);
  const targetApy = Number(document.getElementById("promptApy").value || 12);
  const maxDrawdown = Number(document.getElementById("promptDrawdown").value || 2);

  const plan = await post("/api/recommendations", {
    amountUsd,
    targetApy,
    riskProfile: maxDrawdown <= 1 ? "Conservative" : maxDrawdown > 3 ? "Growth" : "Balanced"
  });

  const topRoutes = plan.selected
    .slice(0, 3)
    .map((item) => `${item.protocol} ${item.tokenPair || item.name} ${pct(item.weight)}`)
    .join(", ");

  const result = document.getElementById("promptResult");
  result.classList.add("active");
  result.innerHTML = `
    <strong>${t("agentResponse")}</strong>
    <p>${t("requestParsed", { prompt: escapeHtml(prompt || t("balancedFallback")) })}</p>
    <p>${t("suggestedPlan", { amount: money(amountUsd), count: plan.selected.length, apy: pct(plan.expectedApy), drawdown: pct(plan.drawdownUse) })}</p>
    <p>${t("topRoutes", { routes: topRoutes })}</p>
  `;

  state.recommendation = plan;
  renderAgentPlan();
  renderRouteLists();
  renderAgentSnapshot();
  setPage("strategy");
  showToast(t("promptConverted"));
}

function focusAgent() {
  document.getElementById("agentPrompt").focus();
  document.querySelector(".agent-composer").classList.add("pulse");
  window.setTimeout(() => document.querySelector(".agent-composer").classList.remove("pulse"), 600);
}

function translatePoolName(item) {
  return poolNames[state.locale]?.[item.id] || item.name;
}

function translateLiquidity(value) {
  if (!isZh()) return value;
  const map = {
    "T+0": "T+0",
    "T+1": "T+1",
    "30D": "30 天",
    Intraday: "日内",
    Maturity: "到期",
    "Mostly intraday": "大部分为日内流动性",
    "Mostly T+0, some T+1": "主要 T+0，少量 T+1",
    "Mixed, includes maturity assets": "混合流动性，包含到期资产"
  };
  return map[value] || value;
}

function translateRejectReason(item) {
  if (!isZh()) return item.reason;
  if (item.reason.includes("multi-chain expansion")) return "将在后续多链扩展中开放，当前不进入 Sui MVP 执行。";
  if (item.reason.includes("Risk score is too low")) return "风险评分低于当前策略要求。";
  if (item.reason.includes("LP and hedge risk")) return "LP 与对冲风险较高，除非用户接受更高回撤区间，否则仅作为机会型配置。";
  if (item.reason.includes("Reward dependency is high")) return "奖励依赖较高，因此智能代理策略会限制配置比例。";
  return t("rejectedFallback");
}

function translateLiveMode(value) {
  if (!isZh()) return value;
  return value === "Live policy monitor" ? "实时策略监控" : value;
}

function translateActionState(value) {
  if (!isZh()) return value;
  return value === "No emergency action" ? "无紧急动作" : value;
}

function translateSecurityPosture(value) {
  if (!isZh()) return value;
  return value === "Verified and monitored" ? "已验证并持续监控" : value;
}

function translateExposureLabel(label) {
  const key = exposureLabels[label];
  return key ? t(key) : label;
}

function translateSecurityItem(item) {
  return securityCopy[state.locale]?.[item.id] || item;
}

function translateRule(rule) {
  return ruleCopy[state.locale]?.[rule.id] || rule;
}

function translateAlert(alert) {
  return alertCopy[state.locale]?.[alert.id] || alert;
}

function translateStress(test) {
  return stressCopy[state.locale]?.[test.scenario] || test;
}

function translateLimitName(name) {
  return limitNames[state.locale]?.[name] || name;
}

function translateActivityTitle(item, fallback) {
  if (!isZh()) return fallback;
  const map = {
    "Agent Rebalance": "智能代理调仓",
    "Risk Check": "风险检查",
    "Risk Reduce": "降风险",
    Deposit: "存入",
    "Prompt allocation ready": "指令配置已就绪",
    "USDsui incentives monitored": "USDsui 激励监控中"
  };
  return map[fallback] || fallback;
}

function translateActivityDetail(item, fallback) {
  if (!isZh()) return fallback;
  const map = {
    "Shifted 4 percent from subsidy vault to 30D ladder and funding sleeve.": "已将 4% 从补贴金库转入 30 天阶梯和资金费率仓位。",
    "Drawdown usage 0.82 percent, reward dependency 34 percent, policy healthy.": "回撤占用 0.82%，奖励依赖 34%，策略健康。",
    "Reduced loop lending after borrow spread compressed below 3.5 percent.": "借贷利差压缩至 3.5% 以下后，已降低循环贷仓位。",
    "Allocated new USDC deposit into balanced 12 percent target strategy.": "新增 USDC 存款已配置到目标 12% 的稳健策略。",
    "Agent recommends 12.38 percent expected APY with 0.82 percent drawdown usage.": "智能代理推荐预期 APY 12.38%，回撤占用 0.82%。",
    "Agent will reduce subsidy allocation if net APY falls below 10 percent or peg deviation exceeds 0.4 percent.": "若净 APY 低于 10% 或锚定偏离超过 0.4%，智能代理将降低补贴配置。"
  };
  return map[fallback] || fallback;
}

function translateActivityStatus(status) {
  if (!isZh()) return status;
  const map = {
    Simulated: "已模拟",
    Passed: "已通过",
    Executed: "已执行",
    action: "动作",
    risk: "风险"
  };
  return map[status] || status;
}

function routeRow({ title, subtitle, value, meta, assets }) {
  return `
    <article class="route-row">
      <div class="route-main">
        ${assets ? tokenStack(assets) : ""}
        <div>
          <strong>${title}</strong>
          <p>${subtitle}</p>
        </div>
      </div>
      <div class="route-value">
        <strong>${value}</strong>
        <span>${meta}</span>
      </div>
    </article>
  `;
}

function poolCell(pool) {
  return `
    <div class="pool-cell">
      ${tokenStack(pool.assets)}
      <div class="pool-name">
        <strong>${pool.tokenPair}</strong>
        <span>${pool.protocol} · ${strategyLabel(pool.strategyType)} · ${translateLiquidity(pool.liquidityWindow)}</span>
      </div>
    </div>
  `;
}

function tokenStack(assets) {
  const visible = assets.slice(0, 2);
  const one = visible.length === 1 ? " one" : "";
  return `
    <span class="token-stack${one}" aria-hidden="true">
      ${visible.map((asset) => `<span class="token token-${tokenClass(asset)}">${tokenLabel(asset)}</span>`).join("")}
    </span>
  `;
}

function riskBadge(score) {
  const label = score >= 82 ? t("low") : score >= 68 ? t("medium") : t("high");
  const className = score >= 82 ? "risk-low" : score >= 68 ? "risk-medium" : "risk-high";
  return `<span class="risk-badge ${className}">${label}</span>`;
}

function statusBadge(status) {
  const label = status === "pass" ? t("pass") : status === "healthy" ? t("healthy") : status === "watch" ? t("watch") : status === "info" ? t("info") : t("exit");
  const className = status === "pass" || status === "healthy" ? "status-healthy" : status === "watch" ? "status-watch" : status === "info" ? "status-info" : "status-exit";
  return `<span class="status-badge ${className}">${label}</span>`;
}

function riskRulePercent(rule) {
  if (rule.inverted) {
    const max = Math.max(rule.current, rule.safe, rule.warn, rule.exit);
    return Math.max(0, Math.min(100, (rule.current / max) * 100));
  }
  const max = Math.max(rule.exit, rule.warn, rule.safe, rule.current);
  return Math.max(0, Math.min(100, (rule.current / max) * 100));
}

function riskThresholdPercent(rule, key) {
  const max = Math.max(rule.exit, rule.warn, rule.safe, rule.current);
  return Math.max(0, Math.min(100, (rule[key] / max) * 100));
}

function formatRuleValue(value, unit) {
  if (unit === "open") return isZh() ? `${value} 个未处理` : `${value} ${unit}`;
  if (unit === "violations") return isZh() ? `${value} 个违规` : `${value} ${unit}`;
  return `${value}${unit}`;
}

function formatTime(value) {
  const date = new Date(value);
  return date.toLocaleTimeString(isZh() ? "zh-CN" : "en-US", { hour: "2-digit", minute: "2-digit" });
}

async function api(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`API failed: ${path}`);
  return response.json();
}

async function post(path, body) {
  const response = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!response.ok) throw new Error(`API failed: ${path}`);
  return response.json();
}

function money(value) {
  return new Intl.NumberFormat(isZh() ? "zh-CN" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function compactMoney(value) {
  return new Intl.NumberFormat(isZh() ? "zh-CN" : "en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}

function pct(value) {
  return `${Number(value).toFixed(2)}%`;
}

function tokenClass(asset) {
  return asset.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function tokenLabel(asset) {
  if (asset === "SUI-PERP") return "PERP";
  if (asset === "PT-USDC") return "PT";
  return asset.replace("USD", "$").slice(0, 4);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("active");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("active"), 3600);
}
