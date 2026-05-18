# YiledAgent Product Requirements Document

Version: 0.1
Date: 2026-05-16
Owner: Product and Engineering

## 1. Product Summary

YiledAgent is a Web3 decentralized treasury management product for users who want low-volatility DeFi income. The product uses an Agent Wallet to monitor yield opportunities, match user funds to suitable strategies, execute approved allocation changes, and enforce strict risk policies.

The first launch ecosystem is Sui. The product can later expand to Solana and EVM chains after the Sui strategy engine, wallet policy layer, risk monitor, and reporting model are proven.

The target user expectation is: pursue around 12 percent annualized return while keeping portfolio drawdown within a 2 percent risk budget. This must be positioned as a target, not a guarantee.

## 2. Product Positioning

YiledAgent is an Agent Wallet powered stable-yield manager.

It is not a high-risk APY farming dashboard. It is not a single strategy vault. It is a managed strategy basket that combines lower-risk base yield, ecosystem incentives, fixed-yield positions, funding-rate arbitrage, and carefully capped leverage strategies.

Core message:

> Deposit stable assets, choose a risk budget, and let an on-chain Agent Wallet continuously match capital to transparent low-volatility DeFi strategies.

## 3. Target Users

### 3.1 Primary Users

Stablecoin holders who already understand DeFi but do not want to manually monitor APY, protocol risk, funding rates, and incentives every day.

Typical profile:

- Holds USDC, USDT, USDY, or other stable assets.
- Wants better yield than centralized exchange earn products.
- Accepts smart contract and stablecoin risk if it is transparent and actively controlled.
- Prefers 8 percent to 12 percent target APY over speculative high APY farming.

### 3.2 Secondary Users

Crypto funds, small DAOs, trading communities, and Web3 startups that need idle treasury yield while preserving liquidity and avoiding deep drawdowns.

### 3.3 Excluded Users

Users seeking principal guarantees, insured bank-like deposits, or zero-risk fixed return products. The product should clearly disclose that DeFi strategies include smart contract, oracle, bridge, liquidity, stablecoin, market, and execution risks.

## 4. Core User Problems

1. DeFi yield changes quickly across protocols and chains.
2. High APY is often driven by volatile reward tokens, shallow TVL, or hidden market exposure.
3. Users cannot easily compare base APY, reward APY, borrow cost, funding rate, hedge cost, and exit liquidity.
4. Manual rebalancing is slow and error-prone.
5. Existing wallets do not provide granular execution policies for AI or automated agents.
6. Users want stable returns but do not have a practical way to define and enforce a drawdown budget.

## 5. Product Goals

### 5.1 Business Goals

- Build a differentiated low-volatility Web3 yield product using Agent Wallet execution.
- Start with Sui to capture ecosystem incentives and lower competition.
- Expand to Solana and EVM after the strategy framework is validated.
- Generate protocol revenue through performance fees, management fees, or B2B treasury tooling.

### 5.2 User Goals

- See a clear target APY, risk level, liquidity window, and expected drawdown.
- Deposit stable assets and receive a recommended allocation plan.
- Let the Agent Wallet rebalance within predefined limits.
- Understand where yield comes from.
- Withdraw funds with predictable timing and transparent costs.

### 5.3 MVP Goals

- Support Sui ecosystem strategies first.
- Support stable asset portfolio tracking.
- Provide APY discovery, strategy scoring, allocation recommendations, and rebalancing preview.
- Integrate Agent Wallet policy constraints before enabling automated execution.
- Provide risk alerts and emergency exit workflows.

## 6. Success Metrics

Product metrics:

- Total value allocated through YiledAgent.
- Percentage of users who complete deposit and strategy selection.
- Average user target APY versus realized APY.
- Percentage of time portfolio stays within drawdown budget.
- Number of risk events detected and handled before loss expands.
- Withdrawal success rate and average withdrawal time.

Risk metrics:

- Maximum daily drawdown.
- Maximum 30 day drawdown.
- Stablecoin depeg exposure.
- Protocol concentration.
- Reward-token dependency ratio.
- Strategy APY decay after user entry.

Engagement metrics:

- Weekly active portfolio viewers.
- Rebalance approval rate.
- Alert open rate.
- User retention after first withdrawal.

## 7. Product Principles

1. Target yield, not guaranteed yield.
2. Preserve capital before chasing APY.
3. Separate base yield from reward yield.
4. Treat high APY as a signal that requires risk explanation.
5. Never let an agent execute outside the user's wallet policy.
6. Every allocation must be explainable in plain language.
7. Users must be able to reduce risk or exit quickly.
8. If the market no longer supports 12 percent target APY, the product should lower exposure rather than force yield.
9. Security is an allocation constraint, not a passive label. Agent execution must pass audit evidence, transaction simulation, signature policy, and live threat monitoring.

## 8. Strategy Universe

### 8.1 Sui First Phase

Candidate protocols and strategy categories:

- NAVI: stablecoin lending, looping, ecosystem incentives.
- Suilend: lending and borrow markets.
- Scallop: lending markets and stablecoin supply opportunities.
- Current: USDsui and Sui ecosystem stablecoin opportunities.
- Bluefin: perpetual futures funding-rate arbitrage.
- Cetus: liquidity pools, only when hedged or capped as opportunity allocation.
- Ondo USDY or similar RWA assets available on Sui: base defensive yield.

### 8.2 Solana Expansion

Candidate protocols and strategy categories:

- Kamino: stablecoin lending, multiply vaults, risk-managed borrow strategies.
- Jupiter Lend: lending markets and structured JLP exposure.
- Orca: LP fee opportunities, only with hedge or capped exposure.
- Drift: funding-rate arbitrage and lending.

### 8.3 EVM Expansion

Candidate protocols and strategy categories:

- Aave: mature lending and stable borrow markets.
- Morpho: isolated lending vaults with better rates.
- Pendle: fixed-yield principal tokens.
- Ethena and related delta-neutral stable products: funding-based yield.
- Ondo, OpenEden, Superstate, or similar RWA providers: defensive yield.
- Fluid or Euler: advanced lending and looping strategies, only after risk review.

## 9. Yield Strategy Types

### 9.1 Stable Lending

Description:
Supply USDC, USDT, USDsui, or other approved stable assets to lending protocols.

Yield source:
Borrower interest plus possible protocol incentives.

Risk:
Smart contract risk, bad debt, oracle risk, stablecoin risk, liquidity risk.

Agent rule:
Prefer large TVL, low utilization volatility, and stable base APY. Reduce allocation when utilization spikes, borrow-side stress increases, or stablecoin price deviates.

### 9.2 Ecosystem Subsidy Farming

Description:
Allocate to stable assets or pools that receive Sui ecosystem incentives.

Yield source:
Protocol rewards, foundation subsidies, campaign rewards, points, or reward tokens.

Risk:
Reward token price decline, incentive end date, APY decay after TVL inflow.

Agent rule:
Haircut reward APY based on reward-token liquidity, unlock rules, historical volatility, and sell pressure. Do not count 100 percent of reward APY as stable return.

### 9.3 Funding-Rate Arbitrage

Description:
Hold spot exposure and short perpetual futures, or hold stable collateral and capture positive funding from overpaying long traders.

Yield source:
Perpetual funding payments.

Risk:
Funding rate reversal, basis volatility, liquidation risk, exchange risk, oracle delay, hedge mismatch.

Agent rule:
Only use delta-neutral construction. Keep collateral buffer high. Stop strategy when expected funding after fees and slippage is below threshold or funding turns negative.

### 9.4 Fixed-Yield Positions

Description:
Use Pendle-like principal tokens or fixed maturity products where future yield can be locked.

Yield source:
Discounted purchase of future redeemable assets or fixed income market rate.

Risk:
Duration risk, liquidity risk, protocol risk, depeg risk of underlying yield asset.

Agent rule:
Build a maturity ladder. Avoid long duration if user needs short withdrawal window.

### 9.5 Loop Lending

Description:
Supply stable assets as collateral, borrow another stable asset, then re-supply to amplify net spread.

Yield source:
Supply APY plus rewards minus borrow APY and transaction costs.

Risk:
Liquidation, borrow rate spike, oracle deviation, collateral factor change, stablecoin depeg.

Agent rule:
Use low leverage only. Initial MVP cap should be 1.2x to 1.5x effective leverage. Maintain health factor above protocol-specific safety threshold. Exit when spread is no longer attractive.

### 9.6 Hedged LP

Description:
Provide liquidity to high-yield pools such as stable plus SUI, then hedge directional SUI exposure with perps.

Yield source:
LP fees, rewards, and possible funding.

Risk:
Impermanent loss, hedge mismatch, liquidation, reward volatility.

Agent rule:
Do not include in conservative portfolio by default. Use only as capped opportunity allocation after hedge cost and slippage are modeled.

## 10. Portfolio Construction

### 10.1 Default Risk Buckets

Conservative:

- Target APY: 5 percent to 8 percent.
- Max drawdown budget: 1 percent.
- Strategy mix: defensive lending, RWA, short fixed-yield duration.
- No loop lending by default.
- No hedged LP by default.

Balanced:

- Target APY: 8 percent to 12 percent.
- Max drawdown budget: 2 percent.
- Strategy mix: lending, ecosystem incentives, fixed-yield, small funding-rate allocation.
- Loop lending allowed with low leverage.
- Hedged LP limited to small allocation.

Growth:

- Target APY: 12 percent plus.
- Max drawdown budget: 3 percent to 5 percent.
- Strategy mix: higher subsidy exposure, funding-rate arbitrage, hedged LP, higher loop lending.
- Requires advanced risk acknowledgement.

### 10.2 Suggested Balanced Allocation

For the 12 percent target product:

- 40 percent to 50 percent: core stable lending and RWA base yield.
- 25 percent to 35 percent: Sui ecosystem subsidy yield such as USDsui lending.
- 10 percent to 20 percent: fixed-yield or maturity ladder positions.
- 5 percent to 10 percent: funding-rate arbitrage.
- 0 percent to 5 percent: hedged LP opportunity allocation.

### 10.3 Allocation Constraints

Default constraints:

- Max single protocol exposure: 30 percent.
- Max single pool exposure: 20 percent.
- Max single non-USDC stable asset exposure: 35 percent.
- Max reward-derived APY counted toward portfolio APY: 40 percent of total expected APY.
- Max loop lending effective leverage: 1.5x for balanced users.
- Max funding-rate strategy allocation: 10 percent for balanced users.
- Max unhedged volatile asset exposure: 0 percent for conservative and balanced users.

## 11. Agent Wallet Requirements

YiledAgent should use the Agent Wallet as the execution and safety layer.

Required wallet capabilities:

- Self-custody user ownership.
- Agent execution permissions scoped by policy.
- Whitelisted protocols and contract addresses.
- Blacklisted tokens, contracts, and actions.
- Daily transaction limit.
- Single transaction limit.
- Strategy allocation limit.
- Emergency pause.
- User takeover or manual override.
- Transaction simulation before execution.
- Human confirmation for high-impact actions.

Policy examples:

- Agent can supply USDC to approved Sui lending protocols up to 30 percent of portfolio.
- Agent can rebalance if projected net APY improvement is greater than 1 percent and slippage is below 0.2 percent.
- Agent cannot sign bridge transactions without user approval.
- Agent cannot use a new protocol until admin risk review is completed.
- Agent must unwind funding strategy if collateral health buffer falls below threshold.

## 12. Product Features

### 12.1 Onboarding

User story:
As a new user, I want to understand the product risk and connect a wallet so that I can create my first yield plan.

Requirements:

- Explain target APY versus guaranteed APY.
- Show supported assets and chains.
- Connect wallet.
- Create or connect Agent Wallet.
- Select risk profile.
- Select target APY and drawdown budget.
- Complete risk acknowledgement.

Acceptance criteria:

- User cannot deposit before accepting DeFi risk disclosure.
- User can review Agent Wallet permissions before enabling them.
- Product shows that 12 percent APY is a target, not a promise.

### 12.2 Deposit and Portfolio Setup

User story:
As a user, I want to deposit stable assets and receive a recommended allocation.

Requirements:

- Support stable asset deposit on Sui in MVP.
- Show supported token list.
- Estimate gas, swap cost, and deposit cost.
- Generate allocation plan.
- Show expected APY, expected risk, liquidity window, and fee estimate.
- Let user approve, edit, or reject allocation.

Acceptance criteria:

- Allocation preview shows strategy-level breakdown.
- User sees base APY, reward APY, funding APY, and fixed-yield APY separately.
- User sees risk score for each strategy.

### 12.3 Yield Market Discovery

User story:
As a user, I want to see the available yield opportunities and understand why the Agent selects some and rejects others.

Requirements:

- List supported pools by protocol, asset, TVL, APY, base APY, reward APY, liquidity, and risk score.
- Show historical APY trend.
- Mark strategies as approved, watchlist, or blocked.
- Explain main risk reasons.

Acceptance criteria:

- User can filter by chain, asset, protocol, strategy type, APY, TVL, and risk level.
- High APY pools are not automatically shown as recommended if risk score is poor.

### 12.4 Strategy Recommendation Engine

User story:
As a user, I want the Agent to recommend the best strategy mix for my risk budget.

Inputs:

- User risk profile.
- Target APY.
- Max drawdown budget.
- Deposit asset and amount.
- Withdrawal preference.
- Current pool yields.
- Pool TVL and liquidity.
- Protocol risk score.
- Current portfolio allocation.

Outputs:

- Recommended portfolio allocation.
- Expected net APY.
- Worst-case risk notes.
- Rebalance plan.
- Transaction plan.

Scoring formula concept:

```text
net_apy = base_apy
        + reward_apy * reward_haircut
        + funding_apy * funding_confidence
        + lp_fee_apy * lp_confidence
        - borrow_cost
        - hedge_cost
        - slippage_cost
        - estimated_gas_cost
        - protocol_risk_penalty
```

Acceptance criteria:

- Recommendation must show why each selected strategy is included.
- Recommendation must show why rejected high APY strategies were rejected.
- Recommendation must respect all wallet policy limits.

### 12.5 Auto Rebalancing

User story:
As a user, I want the Agent to adjust my portfolio when yields or risks change.

Requirements:

- Manual mode: Agent recommends, user signs.
- Assisted mode: Agent executes within policy and sends notification.
- Protected mode: Agent can only reduce risk automatically, not increase risk.
- Show pending rebalance before execution when required.
- Record every rebalance reason.

Rebalance triggers:

- Net APY improvement above threshold.
- Current strategy APY falls below threshold.
- Stablecoin depeg signal.
- Protocol risk score worsens.
- Funding rate reverses.
- Pool TVL or liquidity drops.
- Borrow rate rises above expected spread.
- Health factor approaches danger zone.

Acceptance criteria:

- Agent never executes outside policy.
- User can pause auto rebalancing.
- User can see rebalance history and reason codes.

### 12.6 Risk Dashboard

User story:
As a user, I want to understand my portfolio risk in one screen.

Requirements:

- Show portfolio health score.
- Show current drawdown versus drawdown budget.
- Show protocol concentration.
- Show asset concentration.
- Show reward APY dependency.
- Show depeg exposure.
- Show liquidation exposure if loop lending exists.
- Show emergency action recommendations.

Acceptance criteria:

- Risk dashboard updates after every yield snapshot and rebalance.
- Warnings use plain language.
- Critical risk events show clear action buttons.

Security assurance extension:

- Show Audit Gate, Move Review, Continuous Scanner, Transaction Simulation, Signature Firewall, Threat Intelligence, and Incident Response as live modules.
- Mark each module as healthy, watch, or exit, with a clear Agent action.
- Include a security score in portfolio health and recommendation logic.
- Block new allocation when a protocol has unresolved critical or high-severity findings.
- Require explicit user confirmation for new protocol exposure, leverage increase, unknown package calls, or broad wallet permissions.
- Simulate every Agent Wallet transaction before signing and show asset deltas, slippage, policy diff, permission changes, and unknown contract calls.

Security policy states:

- Healthy: allocation and Agent execution allowed inside user policy.
- Watch: cap new deposits and increase monitoring frequency.
- Exit: pause new deposits and propose a withdrawal or risk-reduction bundle.
- Critical: block all non-withdrawal transactions until the incident is resolved.

Dedicated architecture:

- See `PRD/BitsLab-Security-Risk-System.md` for the full BitsLab-inspired security risk system.

### 12.7 Withdrawals

User story:
As a user, I want to withdraw funds with a clear estimate of timing and cost.

Requirements:

- Show instant available amount.
- Show expected unwind time for locked or fixed-yield positions.
- Show slippage, penalty, or market discount if early exit is needed.
- Allow partial withdrawal.
- Allow full emergency exit.

Acceptance criteria:

- User sees net amount before signing.
- Product warns when early exit damages realized APY.

### 12.8 Reporting

User story:
As a user, I want to understand my realized performance.

Requirements:

- Show principal, current value, realized yield, unrealized yield, fees, and net APY.
- Show daily NAV chart.
- Show strategy contribution.
- Show risk events.
- Export CSV for transactions and yield history.

Acceptance criteria:

- Realized APY and projected APY are clearly separated.
- Reward token valuation assumptions are visible.

### 12.9 Admin Console

User story:
As an operator, I need to approve protocols and monitor system risk.

Requirements:

- Add and update protocol adapters.
- Mark pools as approved, watchlist, paused, or blocked.
- Configure APY haircuts.
- Configure risk thresholds.
- View risk events.
- Pause strategy globally.
- Broadcast user notifications.

Acceptance criteria:

- Admin actions are audited.
- Protocol status changes immediately affect recommendations.

## 13. Frontend Scope

### 13.1 Recommended Stack

- Next.js with TypeScript.
- Sui wallet integration through Sui dApp tooling.
- Charting through Recharts or similar.
- Component system with Tailwind CSS and accessible UI primitives.
- State management through server data fetching plus lightweight client store.

### 13.2 App Screens

MVP screens:

1. Portfolio Overview.
2. Deposit and Allocation Setup.
3. Strategy Marketplace.
4. Agent Recommendation.
5. Rebalance Preview.
6. Risk Dashboard.
7. Wallet Policy.
8. Transaction History.
9. Withdraw.

### 13.3 Key Components

- PortfolioSummary.
- TargetApyGauge.
- DrawdownBudgetMeter.
- StrategyAllocationChart.
- YieldSourceBreakdown.
- PoolTable.
- RiskScoreBadge.
- AgentPolicyEditor.
- RebalanceTimeline.
- TransactionSimulationPanel.
- AlertCenter.
- WithdrawalEstimator.

## 14. Backend Scope

### 14.1 Recommended Stack

- Node.js or NestJS with TypeScript.
- PostgreSQL for persistent data.
- Redis for queues, rate limits, and latest yield cache.
- Worker service for protocol data ingestion.
- Sui SDK for transaction building and on-chain reads.
- Optional Python service later for risk modeling and optimization.

### 14.2 Services

Yield Data Service:

- Fetch APY, TVL, reward token, pool metadata, utilization, and historical data.
- Normalize all protocol data into a single schema.

Risk Service:

- Compute pool risk score.
- Track stablecoin depeg risk.
- Track protocol concentration.
- Track liquidation risk.
- Emit alerts.

Recommendation Service:

- Build user-specific allocation plans.
- Apply wallet policy constraints.
- Estimate net APY after haircuts and costs.

Transaction Builder:

- Build Sui transaction blocks.
- Simulate transactions.
- Return unsigned payloads for user or Agent Wallet execution.

Portfolio Service:

- Track deposits, positions, NAV, realized yield, and fees.
- Reconcile on-chain balances.

Notification Service:

- Send in-app alerts for risk, rebalance, failed transaction, and withdrawal events.

Admin Service:

- Manage protocol registry, pool status, risk thresholds, and global pause controls.

## 15. Data Model

Core tables:

- `users`: user profile, region flag, risk acknowledgement status.
- `wallets`: wallet address, chain, wallet type, Agent Wallet linkage.
- `agent_policies`: user policy limits, allowed actions, protocol allowlist.
- `assets`: token metadata, chain, decimals, stablecoin type, oracle source.
- `protocols`: protocol metadata, chain, status, risk tier.
- `pools`: pool metadata, strategy type, asset pair, protocol, status.
- `yield_snapshots`: APY, base APY, reward APY, TVL, utilization, timestamp.
- `strategy_templates`: strategy logic and constraints.
- `allocation_plans`: generated recommendation plans.
- `positions`: user positions by strategy and pool.
- `nav_snapshots`: daily user portfolio value.
- `rebalance_jobs`: trigger, plan, status, execution result.
- `tx_requests`: transaction payload, simulation result, signature status.
- `risk_events`: risk type, severity, affected users, resolution.
- `notifications`: user alerts and read status.

## 16. API Scope

Public app APIs:

```text
GET  /api/assets
GET  /api/protocols
GET  /api/pools
GET  /api/pools/:id
GET  /api/portfolio
POST /api/portfolio/deposit-preview
POST /api/portfolio/withdraw-preview
POST /api/recommendations
POST /api/rebalance/preview
POST /api/rebalance/execute
GET  /api/risk/portfolio
GET  /api/transactions
GET  /api/notifications
```

Admin APIs:

```text
POST /api/admin/protocols
PATCH /api/admin/protocols/:id
PATCH /api/admin/pools/:id/status
POST /api/admin/risk-thresholds
POST /api/admin/global-pause
```

Worker APIs or jobs:

```text
job: ingest-yield-snapshots
job: refresh-token-prices
job: compute-risk-scores
job: detect-rebalance-opportunities
job: reconcile-positions
job: emit-risk-alerts
```

## 17. Risk Rules

### 17.1 Stablecoin Rules

- Warning if stablecoin trades below 0.995 USD.
- Reduce risk if stablecoin trades below 0.990 USD.
- Emergency exit review if stablecoin trades below 0.985 USD.
- Do not increase exposure to a depegging asset.

### 17.2 APY Rules

- Separate base APY and reward APY.
- Apply haircut to reward APY.
- Do not allocate only because headline APY is high.
- Trigger review if APY drops more than 30 percent from entry assumption.
- Trigger review if net APY after costs falls below the strategy threshold.

### 17.3 TVL and Liquidity Rules

- Avoid pools below minimum TVL for the selected risk profile.
- Avoid entering if user deposit would represent too much of pool liquidity.
- Warn if pool TVL drops sharply.
- Estimate exit slippage before every rebalance and withdrawal.

### 17.4 Loop Lending Rules

- Keep effective leverage capped.
- Keep health factor above a conservative threshold.
- Exit or deleverage if borrow APY rises sharply.
- Exit or deleverage if oracle or collateral parameters change.

### 17.5 Funding Strategy Rules

- Use delta-neutral exposure.
- Maintain collateral buffer.
- Stop strategy when funding turns negative or net funding is below threshold.
- Cap exchange or protocol exposure.

### 17.6 Protocol Rules

- Every protocol must have an approval status.
- Block protocol if active exploit, oracle incident, withdrawal freeze, or abnormal pool behavior occurs.
- Do not route new deposits to watchlist protocols unless user explicitly accepts.

## 18. Fee Model

Possible fee models:

- Performance fee on realized yield above benchmark.
- Small management fee for automated allocation.
- B2B treasury subscription for DAOs and funds.
- No performance fee during early beta to improve adoption.

Recommended MVP:

- No management fee in closed beta.
- Optional 5 percent to 10 percent performance fee on realized yield after beta.
- Clear display of gross APY and net APY after fees.

## 19. Compliance and Messaging

Required messaging:

- YiledAgent does not guarantee APY or principal.
- 12 percent APY is a target based on available market opportunities.
- DeFi risks include smart contract, oracle, bridge, stablecoin, market, liquidation, liquidity, and execution risks.
- Agent Wallet policies reduce execution risk but cannot remove protocol or market risk.

Avoid:

- "Guaranteed 12 percent".
- "Principal protected".
- "Risk free".
- "Bank-like savings".

Preferred:

- "Target 12 percent APY".
- "Risk-managed strategy basket".
- "Transparent yield sources".
- "2 percent drawdown budget".
- "Automated risk reduction".

## 20. MVP Release Plan

### Phase 0: Research Prototype

Deliverables:

- Static strategy database.
- Sui yield market page.
- Manual APY and risk score ingestion.
- Allocation recommendation mock.
- No real transaction execution.

### Phase 1: Sui MVP

Deliverables:

- Wallet connection.
- User risk profile.
- Deposit and withdrawal preview.
- Live or semi-live Sui pool data.
- Recommendation engine.
- Agent Wallet policy editor.
- Transaction simulation.
- User-approved execution.
- Portfolio and risk dashboard.

### Phase 2: Agent Execution

Deliverables:

- Policy-bounded automatic rebalancing.
- Risk-triggered defensive execution.
- Funding-rate arbitrage module.
- Loop lending module with strict caps.
- Admin console and global pause.

### Phase 3: Multi-Chain Expansion

Deliverables:

- Solana strategy adapters.
- EVM strategy adapters.
- Cross-chain portfolio view.
- Strategy maturity ladder.
- Advanced treasury reporting.

## 21. MVP Acceptance Criteria

The MVP is considered usable when:

- A user can connect wallet and create a risk profile.
- A user can view approved Sui yield opportunities.
- The system can generate an allocation recommendation based on target APY and drawdown budget.
- The recommendation separates base yield, reward yield, funding yield, and cost assumptions.
- The user can preview transactions before signing.
- The risk dashboard shows concentration, depeg risk, and drawdown budget usage.
- Admin can pause a protocol or pool.
- The system can explain why it selected or rejected each strategy.

## 22. Open Questions

1. Should the first release support real deposits, or start as a recommendation and transaction preview tool?
2. Should YiledAgent use Claw Wallet directly from day one, or abstract the Agent Wallet layer to support multiple wallet providers later?
3. What is the minimum TVL threshold for Sui strategies in beta?
4. Should USDsui be treated as a core stable asset or an incentive asset until it has longer history?
5. Should funding-rate arbitrage be included in MVP or Phase 2?
6. What region and compliance constraints apply to target users?
7. What is the final spelling of the brand: `YiledAgent` or `YieldAgent`?
