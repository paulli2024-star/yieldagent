export const assets = [
  {
    symbol: "USDC",
    name: "USD Coin",
    chain: "Sui",
    type: "core-stable",
    price: 1,
    depeg: 0,
    status: "approved"
  },
  {
    symbol: "USDsui",
    name: "USDsui",
    chain: "Sui",
    type: "ecosystem-stable",
    price: 0.9996,
    depeg: 0.0004,
    status: "approved"
  },
  {
    symbol: "USDY",
    name: "Ondo USDY",
    chain: "Sui",
    type: "rwa",
    price: 1.001,
    depeg: 0.001,
    status: "approved"
  },
  {
    symbol: "SUI-PERP",
    name: "SUI Perpetual Hedge",
    chain: "Sui",
    type: "hedge",
    price: 3.82,
    depeg: 0,
    status: "approved"
  },
  {
    symbol: "PT-USDC",
    name: "30D Stable Principal Token",
    chain: "Sui",
    type: "fixed-yield",
    price: 0.9908,
    depeg: 0,
    status: "approved"
  }
];

export const protocols = [
  {
    id: "suilend",
    name: "Suilend",
    chain: "Sui",
    category: "Lending",
    status: "approved",
    riskTier: "A-",
    audited: true
  },
  {
    id: "navi",
    name: "NAVI",
    chain: "Sui",
    category: "Lending",
    status: "approved",
    riskTier: "B+",
    audited: true
  },
  {
    id: "current",
    name: "Current",
    chain: "Sui",
    category: "Stable Incentives",
    status: "approved",
    riskTier: "B+",
    audited: true
  },
  {
    id: "scallop",
    name: "Scallop",
    chain: "Sui",
    category: "Loop Lending",
    status: "approved",
    riskTier: "B",
    audited: true
  },
  {
    id: "bluefin",
    name: "Bluefin",
    chain: "Sui",
    category: "Perps Funding",
    status: "approved",
    riskTier: "B",
    audited: true
  },
  {
    id: "yiled-ladder",
    name: "Yiled Stable Ladder",
    chain: "Sui",
    category: "Fixed Yield",
    status: "approved",
    riskTier: "B+",
    audited: false
  },
  {
    id: "cetus",
    name: "Cetus",
    chain: "Sui",
    category: "Hedged LP",
    status: "watchlist",
    riskTier: "C+",
    audited: true
  },
  {
    id: "pendle",
    name: "Pendle",
    chain: "EVM",
    category: "Fixed Yield",
    status: "expansion",
    riskTier: "A-",
    audited: true
  }
];

export const pools = [
  {
    id: "suilend-usdc-core",
    protocolId: "suilend",
    protocol: "Suilend",
    chain: "Sui",
    name: "USDC Core Supply",
    tokenPair: "USDC",
    assets: ["USDC"],
    strategyType: "stable-lending",
    tvlUsd: 84200000,
    availableLiquidityUsd: 24300000,
    apy: 8.45,
    baseApy: 5.72,
    rewardApy: 2.73,
    fundingApy: 0,
    costApy: 0.12,
    slippage: 0.01,
    liquidityWindow: "T+0",
    riskScore: 88,
    confidence: 0.88,
    status: "approved",
    rewardDependency: 0.32,
    drawdownImpact: 0.24,
    agentCap: 28,
    multiplier: "1.0x",
    rationale: "Core stable lending with healthy depth and low reward dependency."
  },
  {
    id: "current-usdsui-boost",
    protocolId: "current",
    protocol: "Current",
    chain: "Sui",
    name: "USDsui Boost Vault",
    tokenPair: "USDsui",
    assets: ["USDsui"],
    strategyType: "ecosystem-subsidy",
    tvlUsd: 53600000,
    availableLiquidityUsd: 15600000,
    apy: 16.8,
    baseApy: 3.1,
    rewardApy: 13.7,
    fundingApy: 0,
    costApy: 0.22,
    slippage: 0.02,
    liquidityWindow: "T+0",
    riskScore: 76,
    confidence: 0.78,
    status: "approved",
    rewardDependency: 0.82,
    drawdownImpact: 0.66,
    agentCap: 22,
    multiplier: "1.0x",
    rationale: "High Sui ecosystem incentive; Agent caps exposure because reward APY can decay."
  },
  {
    id: "navi-usdsui-supply",
    protocolId: "navi",
    protocol: "NAVI",
    chain: "Sui",
    name: "USDsui Supply",
    tokenPair: "USDsui",
    assets: ["USDsui"],
    strategyType: "ecosystem-subsidy",
    tvlUsd: 61800000,
    availableLiquidityUsd: 22400000,
    apy: 14.25,
    baseApy: 3.42,
    rewardApy: 10.83,
    fundingApy: 0,
    costApy: 0.16,
    slippage: 0.01,
    liquidityWindow: "T+0",
    riskScore: 81,
    confidence: 0.82,
    status: "approved",
    rewardDependency: 0.76,
    drawdownImpact: 0.52,
    agentCap: 24,
    multiplier: "1.0x",
    rationale: "Better liquidity than smaller subsidy pools; useful as capped APY enhancer."
  },
  {
    id: "scallop-usdc-loop",
    protocolId: "scallop",
    protocol: "Scallop",
    chain: "Sui",
    name: "USDC Low Leverage Loop",
    tokenPair: "USDC-USDC",
    assets: ["USDC", "USDC"],
    strategyType: "loop-lending",
    tvlUsd: 48600000,
    availableLiquidityUsd: 16800000,
    apy: 15.35,
    baseApy: 6.2,
    rewardApy: 7.65,
    fundingApy: 0,
    costApy: 1.35,
    slippage: 0.03,
    liquidityWindow: "T+0",
    riskScore: 73,
    confidence: 0.74,
    status: "approved",
    rewardDependency: 0.5,
    drawdownImpact: 0.82,
    agentCap: 12,
    multiplier: "1.32x",
    maxLeverage: 1.35,
    rationale: "Low leverage loop can push APY above base lending while staying inside health-factor limits."
  },
  {
    id: "bluefin-sui-funding",
    protocolId: "bluefin",
    protocol: "Bluefin",
    chain: "Sui",
    name: "SUI Delta-Neutral Funding",
    tokenPair: "USDC-SUI PERP",
    assets: ["USDC", "SUI-PERP"],
    strategyType: "funding-arbitrage",
    tvlUsd: 32400000,
    availableLiquidityUsd: 9800000,
    apy: 18.2,
    baseApy: 0,
    rewardApy: 0,
    fundingApy: 18.2,
    costApy: 1.7,
    slippage: 0.04,
    liquidityWindow: "Intraday",
    riskScore: 69,
    confidence: 0.7,
    status: "approved",
    rewardDependency: 0,
    drawdownImpact: 0.95,
    agentCap: 10,
    multiplier: "1.0x",
    hedgeRequired: true,
    rationale: "Funding is attractive, but Agent caps the sleeve and exits when funding turns negative."
  },
  {
    id: "yiled-usdc-30d-ladder",
    protocolId: "yiled-ladder",
    protocol: "Yiled Stable Ladder",
    chain: "Sui",
    name: "30D USDC Ladder",
    tokenPair: "PT-USDC",
    assets: ["PT-USDC", "USDC"],
    strategyType: "fixed-yield",
    tvlUsd: 27400000,
    availableLiquidityUsd: 7200000,
    apy: 13.15,
    baseApy: 11.85,
    rewardApy: 1.3,
    fundingApy: 0,
    costApy: 0.24,
    slippage: 0.05,
    liquidityWindow: "30D",
    riskScore: 79,
    confidence: 0.8,
    status: "approved",
    rewardDependency: 0.1,
    drawdownImpact: 0.42,
    agentCap: 14,
    multiplier: "1.0x",
    rationale: "Short maturity stable ladder helps lock part of the target APY without daily APY chasing."
  },
  {
    id: "navi-usdy-rwa",
    protocolId: "navi",
    protocol: "NAVI",
    chain: "Sui",
    name: "USDY Defensive Yield",
    tokenPair: "USDY",
    assets: ["USDY"],
    strategyType: "rwa-lending",
    tvlUsd: 21600000,
    availableLiquidityUsd: 6400000,
    apy: 5.9,
    baseApy: 5.45,
    rewardApy: 0.45,
    fundingApy: 0,
    costApy: 0.08,
    slippage: 0.02,
    liquidityWindow: "T+1",
    riskScore: 84,
    confidence: 0.84,
    status: "approved",
    rewardDependency: 0.08,
    drawdownImpact: 0.18,
    agentCap: 18,
    multiplier: "1.0x",
    rationale: "Defensive ballast with low volatility; it stabilizes the basket rather than carrying the target alone."
  },
  {
    id: "cetus-usdc-sui-hedged",
    protocolId: "cetus",
    protocol: "Cetus",
    chain: "Sui",
    name: "USDC-SUI Hedged LP",
    tokenPair: "USDC-SUI LP",
    assets: ["USDC", "SUI"],
    strategyType: "hedged-lp",
    tvlUsd: 38600000,
    availableLiquidityUsd: 8900000,
    apy: 23.4,
    baseApy: 8.4,
    rewardApy: 15,
    fundingApy: 0,
    costApy: 4.9,
    slippage: 0.08,
    liquidityWindow: "Intraday",
    riskScore: 56,
    confidence: 0.52,
    status: "watchlist",
    rewardDependency: 0.64,
    drawdownImpact: 1.74,
    agentCap: 3,
    multiplier: "1.0x",
    hedgeRequired: true,
    rationale: "High headline APY, but LP, hedge, and slippage risk keep it out of the default balanced portfolio."
  },
  {
    id: "pendle-usdc-pt",
    protocolId: "pendle",
    protocol: "Pendle",
    chain: "EVM",
    name: "Short-Duration USDC PT",
    tokenPair: "PT-USDC",
    assets: ["PT-USDC", "USDC"],
    strategyType: "fixed-yield",
    tvlUsd: 112700000,
    availableLiquidityUsd: 31200000,
    apy: 11.8,
    baseApy: 11.8,
    rewardApy: 0,
    fundingApy: 0,
    costApy: 0.25,
    slippage: 0.03,
    liquidityWindow: "Maturity",
    riskScore: 82,
    confidence: 0.83,
    status: "expansion",
    rewardDependency: 0,
    drawdownImpact: 0.44,
    agentCap: 0,
    multiplier: "1.0x",
    rationale: "Strong future EVM fixed-yield candidate; not active in Sui-first MVP."
  }
];

export const portfolio = {
  owner: "0x9f4...YLED",
  riskProfile: "Balanced",
  targetApy: 12,
  drawdownBudget: 2,
  currentApy: 12.38,
  realizedApy: 10.76,
  totalValueUsd: 214850,
  principalUsd: 200000,
  yieldEarnedUsd: 14850,
  availableUsd: 41700,
  activeStrategies: 6,
  totalLiquidityMonitoredUsd: 387800000,
  monitoredTokens: 12,
  lastRebalance: "2026-05-16T09:55:00.000Z",
  allocation: [
    { poolId: "suilend-usdc-core", weight: 0.22, valueUsd: 47267, earningsUsd: 2840 },
    { poolId: "current-usdsui-boost", weight: 0.18, valueUsd: 38673, earningsUsd: 3410 },
    { poolId: "navi-usdsui-supply", weight: 0.16, valueUsd: 34376, earningsUsd: 2740 },
    { poolId: "yiled-usdc-30d-ladder", weight: 0.14, valueUsd: 30079, earningsUsd: 2180 },
    { poolId: "bluefin-sui-funding", weight: 0.1, valueUsd: 21485, earningsUsd: 1720 },
    { poolId: "scallop-usdc-loop", weight: 0.08, valueUsd: 17188, earningsUsd: 1180 },
    { poolId: "navi-usdy-rwa", weight: 0.12, valueUsd: 25782, earningsUsd: 780 }
  ],
  navHistory: [
    { date: "05-01", value: 200000 },
    { date: "05-03", value: 201460 },
    { date: "05-05", value: 203120 },
    { date: "05-07", value: 205010 },
    { date: "05-09", value: 207340 },
    { date: "05-11", value: 207020 },
    { date: "05-13", value: 210670 },
    { date: "05-15", value: 213450 },
    { date: "05-16", value: 214850 }
  ]
};

export const riskOverview = {
  healthScore: 86,
  drawdownUsed: 0.82,
  drawdownBudget: 2,
  protocolConcentration: 27,
  rewardDependency: 34,
  stablecoinDepegExposure: 34,
  liquidationExposure: 8,
  fundingExposure: 10,
  status: "healthy",
  alerts: [
    {
      id: "reward-haircut",
      severity: "medium",
      title: "Reward APY is capped in the model",
      detail: "USDsui subsidy APY is attractive, but Agent counts only 82 percent for the balanced profile."
    },
    {
      id: "funding-window",
      severity: "low",
      title: "Funding sleeve is inside policy",
      detail: "Bluefin delta-neutral funding remains capped at 10 percent with intraday exit checks."
    }
  ],
  limits: [
    { name: "Max single protocol", current: 27, limit: 30, unit: "%" },
    { name: "Max subsidy sleeve", current: 34, limit: 38, unit: "%" },
    { name: "Max funding strategy", current: 10, limit: 12, unit: "%" },
    { name: "Max loop leverage", current: 1.32, limit: 1.5, unit: "x" },
    { name: "Max drawdown budget", current: 0.82, limit: 2, unit: "%" }
  ]
};

export const riskRealtime = {
  lastUpdated: "2026-05-16T10:18:30+08:00",
  refreshIntervalSec: 15,
  mode: "Live policy monitor",
  aggregateRisk: 28,
  actionState: "No emergency action",
  securityScore: 91,
  securityPosture: "Verified and monitored",
  securityLastScan: "2026-05-16T10:17:45+08:00",
  securitySummary: "No critical findings open. Agent execution is simulation-first with signature firewall checks enabled.",
  recommendedAction: "Keep current allocation. Cap new USDsui subsidy exposure and continue monitoring funding persistence.",
  trend: [
    { time: "09:00", healthScore: 82, drawdown: 0.74, rewardDependency: 36, depegBps: 6, fundingApy: 11.8 },
    { time: "09:15", healthScore: 83, drawdown: 0.78, rewardDependency: 35, depegBps: 5, fundingApy: 13.4 },
    { time: "09:30", healthScore: 84, drawdown: 0.8, rewardDependency: 35, depegBps: 4, fundingApy: 14.7 },
    { time: "09:45", healthScore: 85, drawdown: 0.81, rewardDependency: 34, depegBps: 4, fundingApy: 15.9 },
    { time: "10:00", healthScore: 86, drawdown: 0.82, rewardDependency: 34, depegBps: 4, fundingApy: 16.4 },
    { time: "10:15", healthScore: 86, drawdown: 0.82, rewardDependency: 34, depegBps: 4, fundingApy: 16.2 }
  ],
  exposureBreakdown: [
    { label: "Stable lending", value: 22, color: "#3478f6" },
    { label: "Sui subsidy", value: 34, color: "#18b787" },
    { label: "Fixed yield", value: 14, color: "#755fe2" },
    { label: "Funding arb", value: 10, color: "#111214" },
    { label: "Loop lending", value: 8, color: "#f4a62a" },
    { label: "RWA defense", value: 12, color: "#6d727a" }
  ],
  securityAssurance: [
    {
      id: "audit-gate",
      name: "Audit Gate",
      category: "Protocol Admission",
      status: "healthy",
      score: 94,
      coverage: 92,
      signal: "7 approved routes have verified audit evidence; 1 internal ladder route requires external review before public launch.",
      action: "Allow current allocation. Block any new route without closed critical findings and published package addresses."
    },
    {
      id: "move-review",
      name: "Move / Sui Review",
      category: "Contract Assurance",
      status: "healthy",
      score: 89,
      coverage: 86,
      signal: "Shared objects, upgrade authority, privileged capabilities, and oracle dependencies are mapped for active Sui routes.",
      action: "Reject routes with unknown package upgrade authority or unverified oracle objects."
    },
    {
      id: "continuous-scanner",
      name: "Continuous Scanner",
      category: "Runtime Monitoring",
      status: "healthy",
      score: 91,
      coverage: 88,
      signal: "No abnormal withdrawal spike, oracle staleness, package upgrade, or exploit signal detected in the last scan window.",
      action: "Increase scan frequency to 60 seconds if TVL drops more than 12 percent within one hour."
    },
    {
      id: "transaction-simulation",
      name: "Transaction Simulation",
      category: "Execution Safety",
      status: "healthy",
      score: 96,
      coverage: 100,
      signal: "Latest rebalance preview has 0 policy violations, 0 unknown package calls, and modeled exit slippage of 0.07 percent.",
      action: "Block signing if net received value, slippage, or object transfer differs from the approved policy."
    },
    {
      id: "signature-firewall",
      name: "Signature Firewall",
      category: "Agent Wallet",
      status: "healthy",
      score: 93,
      coverage: 100,
      signal: "Session limits, protocol whitelist, deny-list, leverage cap, and temporary permission expiry are active.",
      action: "Require explicit user approval for new protocols, leverage increases, cross-chain actions, or broad permissions."
    },
    {
      id: "threat-intel",
      name: "Threat Intelligence",
      category: "External Signals",
      status: "watch",
      score: 84,
      coverage: 78,
      signal: "One phishing domain targeting a Sui stablecoin campaign is blocked at the UI layer; no impact to active routes.",
      action: "Show warning on copied links and block wallet prompts from unverified front-end origins."
    },
    {
      id: "incident-response",
      name: "Incident Response",
      category: "Emergency Playbook",
      status: "healthy",
      score: 90,
      coverage: 95,
      signal: "Emergency pause, withdrawal simulation, and route quarantine runbooks are configured for every active protocol.",
      action: "If a Level 3 signal appears, pause new deposits and prepare a user-approved unwind bundle."
    },
    {
      id: "infra-pen-test",
      name: "Infrastructure Pen Test",
      category: "Platform Security",
      status: "watch",
      score: 82,
      coverage: 72,
      signal: "MVP API and dashboard are ready for third-party penetration test before handling production funds.",
      action: "Keep product in simulation mode until API auth, rate limit, signer isolation, and admin console tests pass."
    }
  ],
  strategyRules: [
    {
      id: "drawdown-guard",
      name: "Drawdown Guard",
      category: "Portfolio",
      current: 0.82,
      unit: "%",
      safe: 1.2,
      warn: 1.4,
      exit: 2,
      status: "healthy",
      action: "No action. Auto-risk-reduce at 1.40 percent.",
      description: "Keeps total portfolio drawdown inside the 2 percent budget."
    },
    {
      id: "stablecoin-peg",
      name: "Stablecoin Peg Guard",
      category: "Asset",
      current: 0.04,
      unit: "%",
      safe: 0.2,
      warn: 0.4,
      exit: 1,
      status: "healthy",
      action: "No new exposure if USDsui deviation exceeds 0.40 percent.",
      description: "Monitors USDC, USDsui, and USDY price deviation against target value."
    },
    {
      id: "reward-decay",
      name: "Reward Decay Guard",
      category: "APY",
      current: 34,
      unit: "%",
      safe: 35,
      warn: 40,
      exit: 50,
      status: "watch",
      action: "Cap additional subsidy allocation; prefer fixed yield on next deposit.",
      description: "Prevents the 12 percent target from relying too heavily on incentive emissions."
    },
    {
      id: "funding-reversal",
      name: "Funding Reversal Guard",
      category: "Market",
      current: 16.2,
      unit: "%",
      safe: 8,
      warn: 4,
      exit: 0,
      status: "healthy",
      inverted: true,
      action: "Keep funding sleeve capped at 10 percent and re-check every 15 minutes.",
      description: "Exits delta-neutral funding when net funding compresses or turns negative."
    },
    {
      id: "loop-health",
      name: "Loop Health Factor",
      category: "Liquidation",
      current: 2.15,
      unit: "x",
      safe: 2,
      warn: 1.8,
      exit: 1.5,
      status: "healthy",
      inverted: true,
      action: "Maintain loop leverage below 1.35x; deleverage if health factor falls below 1.80x.",
      description: "Controls borrow-rate spikes, oracle moves, and liquidation exposure."
    },
    {
      id: "exit-liquidity",
      name: "Exit Liquidity Guard",
      category: "Liquidity",
      current: 0.07,
      unit: "%",
      safe: 0.2,
      warn: 0.3,
      exit: 0.8,
      status: "healthy",
      action: "Route withdrawals through T+0 pools first; avoid early fixed-yield exits.",
      description: "Estimates exit slippage and liquidity windows before rebalancing."
    },
    {
      id: "protocol-concentration",
      name: "Protocol Concentration Guard",
      category: "Counterparty",
      current: 27,
      unit: "%",
      safe: 25,
      warn: 30,
      exit: 35,
      status: "watch",
      action: "Do not add NAVI exposure until Current and fixed-yield sleeves rebalance lower.",
      description: "Keeps a single protocol from dominating portfolio risk."
    },
    {
      id: "incident-monitor",
      name: "Protocol Incident Monitor",
      category: "Security",
      current: 0,
      unit: "open",
      safe: 0,
      warn: 1,
      exit: 1,
      status: "healthy",
      action: "Emergency pause and withdrawal simulation if an approved protocol incident appears.",
      description: "Tracks exploit, oracle, withdrawal, governance, and abnormal pool events."
    },
    {
      id: "signature-policy",
      name: "Signature Policy Guard",
      category: "Security",
      current: 0,
      unit: "violations",
      safe: 0,
      warn: 1,
      exit: 1,
      status: "healthy",
      action: "Block any Agent transaction with unknown package calls, broad permissions, or policy drift.",
      description: "Simulates each transaction and checks whether wallet permissions match the user's approved intent."
    }
  ],
  activeAlerts: [
    {
      id: "alert-security-01",
      time: "10:17",
      severity: "info",
      title: "Security scan completed",
      detail: "Audit gate, transaction simulation, signature firewall, and threat intelligence checks show 0 critical findings."
    },
    {
      id: "alert-reward-01",
      time: "10:12",
      severity: "watch",
      title: "Reward dependency close to policy watch band",
      detail: "Current reward dependency is 34 percent. New deposits should prefer fixed yield or RWA until subsidy share falls below 32 percent."
    },
    {
      id: "alert-protocol-01",
      time: "09:58",
      severity: "watch",
      title: "Protocol exposure near concentration cap",
      detail: "Largest protocol route is 27 percent versus a 30 percent warning threshold."
    },
    {
      id: "alert-funding-01",
      time: "09:42",
      severity: "info",
      title: "Funding sleeve remains positive",
      detail: "Bluefin net funding stayed above 12 percent annualized for the last hour."
    }
  ],
  stressTests: [
    {
      scenario: "USDsui depeg to 0.992",
      projectedDrawdown: 1.26,
      action: "Stop new USDsui deposits, shift 8 percent to USDC core supply.",
      status: "pass"
    },
    {
      scenario: "Subsidy APY cut by 50 percent",
      projectedApy: 9.72,
      action: "Rebalance into 30D ladder and funding sleeve if funding remains positive.",
      status: "watch"
    },
    {
      scenario: "Funding turns -4 percent",
      projectedDrawdown: 0.96,
      action: "Close SUI delta-neutral funding sleeve within intraday window.",
      status: "pass"
    },
    {
      scenario: "Loop borrow rate +6 percent",
      projectedDrawdown: 1.08,
      action: "Deleverage Scallop loop from 1.32x to 1.12x.",
      status: "pass"
    }
  ]
};

export const transactions = [
  {
    id: "tx-9428",
    time: "2026-05-16T09:55:00.000Z",
    type: "Agent Rebalance",
    status: "Simulated",
    amountUsd: 18600,
    description: "Shifted 4 percent from subsidy vault to 30D ladder and funding sleeve."
  },
  {
    id: "tx-9381",
    time: "2026-05-16T08:35:00.000Z",
    type: "Risk Check",
    status: "Passed",
    amountUsd: 214850,
    description: "Drawdown usage 0.82 percent, reward dependency 34 percent, policy healthy."
  },
  {
    id: "tx-9274",
    time: "2026-05-15T10:12:00.000Z",
    type: "Risk Reduce",
    status: "Executed",
    amountUsd: 7200,
    description: "Reduced loop lending after borrow spread compressed below 3.5 percent."
  },
  {
    id: "tx-9142",
    time: "2026-05-14T05:50:00.000Z",
    type: "Deposit",
    status: "Executed",
    amountUsd: 50000,
    description: "Allocated new USDC deposit into balanced 12 percent target strategy."
  }
];

export const notifications = [
  {
    id: "note-1",
    level: "action",
    title: "Prompt allocation ready",
    body: "Agent recommends 12.38 percent expected APY with 0.82 percent drawdown usage.",
    createdAt: "2026-05-16T10:02:00.000Z"
  },
  {
    id: "note-2",
    level: "risk",
    title: "USDsui incentives monitored",
    body: "Agent will reduce subsidy allocation if net APY falls below 10 percent or peg deviation exceeds 0.4 percent.",
    createdAt: "2026-05-16T07:30:00.000Z"
  }
];
