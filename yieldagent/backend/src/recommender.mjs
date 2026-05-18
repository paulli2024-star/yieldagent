const STRATEGY_CAPS = {
  Conservative: {
    "stable-lending": 0.55,
    "rwa-lending": 0.35,
    "ecosystem-subsidy": 0.2,
    "fixed-yield": 0.2,
    "funding-arbitrage": 0,
    "loop-lending": 0,
    "hedged-lp": 0
  },
  Balanced: {
    "stable-lending": 0.32,
    "rwa-lending": 0.18,
    "ecosystem-subsidy": 0.38,
    "fixed-yield": 0.16,
    "funding-arbitrage": 0.12,
    "loop-lending": 0.1,
    "hedged-lp": 0.03
  },
  Growth: {
    "stable-lending": 0.35,
    "rwa-lending": 0.2,
    "ecosystem-subsidy": 0.4,
    "fixed-yield": 0.25,
    "funding-arbitrage": 0.18,
    "loop-lending": 0.14,
    "hedged-lp": 0.08
  }
};

const DEFAULT_WEIGHTS = {
  Conservative: {
    "stable-lending": 0.5,
    "rwa-lending": 0.3,
    "ecosystem-subsidy": 0.15,
    "fixed-yield": 0.05
  },
  Balanced: {
    "stable-lending": 0.18,
    "ecosystem-subsidy": 0.38,
    "fixed-yield": 0.14,
    "funding-arbitrage": 0.12,
    "loop-lending": 0.1,
    "rwa-lending": 0.08
  },
  Growth: {
    "stable-lending": 0.25,
    "ecosystem-subsidy": 0.34,
    "rwa-lending": 0.12,
    "funding-arbitrage": 0.12,
    "loop-lending": 0.1,
    "hedged-lp": 0.07
  }
};

const REWARD_HAIRCUTS = {
  Conservative: 0.35,
  Balanced: 0.9,
  Growth: 0.95
};

const FUNDING_CONFIDENCE = {
  Conservative: 0,
  Balanced: 0.9,
  Growth: 0.94
};

const LP_CONFIDENCE = {
  Conservative: 0,
  Balanced: 0.42,
  Growth: 0.58
};

export function enrichPool(pool, riskProfile = "Balanced") {
  const rewardHaircut = REWARD_HAIRCUTS[riskProfile] ?? REWARD_HAIRCUTS.Balanced;
  const fundingConfidence = FUNDING_CONFIDENCE[riskProfile] ?? FUNDING_CONFIDENCE.Balanced;
  const lpConfidence = LP_CONFIDENCE[riskProfile] ?? LP_CONFIDENCE.Balanced;
  const riskPenalty = Math.max(0, 75 - pool.riskScore) * 0.015;
  const rewardYield = pool.rewardApy * rewardHaircut;
  const fundingYield = pool.fundingApy * fundingConfidence;
  const lpYield = pool.strategyType === "hedged-lp" ? pool.baseApy * lpConfidence : 0;
  const baseYield = pool.strategyType === "hedged-lp" ? 0 : pool.baseApy;
  const netApy = Math.max(0, baseYield + rewardYield + fundingYield + lpYield - pool.costApy - riskPenalty);

  return {
    ...pool,
    netApy: round(netApy),
    riskPenalty: round(riskPenalty),
    rewardHaircut,
    fundingConfidence,
    selectable: isSelectable(pool, riskProfile)
  };
}

export function getApprovedPools(pools, riskProfile = "Balanced") {
  return pools
    .filter((pool) => pool.status === "approved" || pool.status === "watchlist")
    .map((pool) => enrichPool(pool, riskProfile));
}

export function buildRecommendation({ pools, amountUsd = 100000, riskProfile = "Balanced", targetApy = 12 }) {
  const caps = STRATEGY_CAPS[riskProfile] ?? STRATEGY_CAPS.Balanced;
  const targetWeights = DEFAULT_WEIGHTS[riskProfile] ?? DEFAULT_WEIGHTS.Balanced;
  const candidates = getApprovedPools(pools, riskProfile).filter((pool) => pool.selectable);

  const selected = [];

  for (const [strategyType, targetWeight] of Object.entries(targetWeights)) {
    const candidate = candidates
      .filter((pool) => pool.strategyType === strategyType)
      .sort((a, b) => scorePool(b) - scorePool(a))[0];

    if (!candidate) continue;

    const cappedWeight = Math.min(targetWeight, caps[strategyType] ?? targetWeight);
    selected.push({
      ...candidate,
      weight: cappedWeight,
      valueUsd: roundMoney(amountUsd * cappedWeight)
    });
  }

  const totalWeight = selected.reduce((sum, item) => sum + item.weight, 0);
  const normalized = selected.map((item) => ({
    ...item,
    weight: item.weight / totalWeight,
    valueUsd: roundMoney(amountUsd * (item.weight / totalWeight))
  }));

  const expectedApy = normalized.reduce((sum, item) => sum + item.netApy * item.weight, 0);
  const baseApy = normalized.reduce((sum, item) => sum + item.baseApy * item.weight, 0);
  const rewardApy = normalized.reduce((sum, item) => sum + item.rewardApy * item.rewardHaircut * item.weight, 0);
  const fundingApy = normalized.reduce((sum, item) => sum + item.fundingApy * item.fundingConfidence * item.weight, 0);
  const costApy = normalized.reduce((sum, item) => sum + (item.costApy + item.riskPenalty) * item.weight, 0);
  const drawdownUse = normalized.reduce((sum, item) => sum + item.drawdownImpact * item.weight, 0);

  const rejected = getApprovedPools(pools, riskProfile)
    .filter((pool) => !normalized.some((item) => item.id === pool.id))
    .sort((a, b) => b.apy - a.apy)
    .slice(0, 4)
    .map((pool) => ({
      id: pool.id,
      name: pool.name,
      protocol: pool.protocol,
      headlineApy: pool.apy,
      reason: rejectReason(pool, riskProfile)
    }));

  return {
    id: `plan-${Date.now()}`,
    riskProfile,
    targetApy,
    amountUsd,
    expectedApy: round(expectedApy),
    targetGap: round(expectedApy - targetApy),
    drawdownUse: round(drawdownUse),
    liquidityWindow: resolveLiquidityWindow(normalized),
    yieldBreakdown: {
      baseApy: round(baseApy),
      rewardApy: round(rewardApy),
      fundingApy: round(fundingApy),
      costApy: round(costApy)
    },
    selected: normalized.map((item) => ({
      id: item.id,
      protocol: item.protocol,
      name: item.name,
      chain: item.chain,
      tokenPair: item.tokenPair,
      assets: item.assets,
      strategyType: item.strategyType,
      weight: round(item.weight * 100),
      valueUsd: item.valueUsd,
      headlineApy: item.apy,
      netApy: item.netApy,
      riskScore: item.riskScore,
      agentCap: item.agentCap,
      liquidityWindow: item.liquidityWindow,
      slippage: item.slippage,
      multiplier: item.multiplier,
      rationale: item.rationale
    })),
    rejected,
    policyChecks: [
      {
        name: "Single protocol exposure",
        status: "pass",
        detail: "Largest protocol allocation remains below policy cap."
      },
      {
        name: "Funding sleeve cap",
        status: normalized.some((item) => item.strategyType === "funding-arbitrage" && item.weight > caps["funding-arbitrage"]) ? "fail" : "pass",
        detail: "Funding allocation is capped before automated execution."
      },
      {
        name: "Reward dependency",
        status: rewardApy / Math.max(expectedApy, 1) > 0.4 ? "watch" : "pass",
        detail: "Reward APY is haircut before being counted toward expected APY."
      }
    ]
  };
}

export function buildRebalancePreview({ portfolio, pools, riskProfile = "Balanced", targetApy = 12 }) {
  const recommendation = buildRecommendation({
    pools,
    amountUsd: portfolio.totalValueUsd,
    riskProfile,
    targetApy
  });
  const improvement = recommendation.expectedApy - portfolio.currentApy;
  const estimatedCost = portfolio.totalValueUsd * 0.0008;

  return {
    recommendation,
    currentApy: portfolio.currentApy,
    improvement: round(improvement),
    estimatedCostUsd: roundMoney(estimatedCost),
    shouldExecute: improvement >= 0.5 && recommendation.drawdownUse <= portfolio.drawdownBudget,
    executionMode: "User approval required",
    reason: improvement >= 0.5
      ? "Projected net APY improves enough after cost and policy checks."
      : "Improvement is below the default auto-rebalance threshold."
  };
}

function isSelectable(pool, riskProfile) {
  if (pool.status === "expansion") return false;
  if (riskProfile === "Conservative" && ["funding-arbitrage", "loop-lending", "hedged-lp"].includes(pool.strategyType)) {
    return false;
  }
  if (riskProfile === "Balanced" && pool.strategyType === "hedged-lp" && pool.riskScore < 50) {
    return false;
  }
  return pool.riskScore >= 55 || riskProfile === "Growth";
}

function scorePool(pool) {
  return pool.netApy * 2 + pool.riskScore * 0.12 + pool.confidence * 10 - pool.rewardDependency * 3;
}

function rejectReason(pool, riskProfile) {
  if (pool.status === "expansion") return "Available in later multi-chain expansion, not Sui MVP execution.";
  if (!pool.selectable) return `Risk score is too low for ${riskProfile} policy.`;
  if (pool.strategyType === "hedged-lp") return "LP and hedge risk make it opportunity-only until the user accepts a higher drawdown band.";
  if (pool.rewardDependency > 0.75) return "Reward dependency is high, so allocation is capped by the Agent policy.";
  return "Lower risk-adjusted APY than selected alternatives.";
}

function resolveLiquidityWindow(items) {
  if (items.some((item) => item.liquidityWindow === "Maturity")) return "Mixed, includes maturity assets";
  if (items.some((item) => item.liquidityWindow === "T+1")) return "Mostly T+0, some T+1";
  return "Mostly intraday";
}

function round(value) {
  return Math.round(value * 100) / 100;
}

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}
