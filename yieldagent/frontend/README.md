# YiledAgent Frontend

This folder contains the YiledAgent MVP web application.

## Current Implementation

- `index.html`: App shell and product screens.
- `styles.css`: Responsive dashboard UI and design tokens.
- `app.js`: API calls, rendering, recommendation controls, filters, and rebalance preview.

The current MVP intentionally uses plain HTML, CSS, and JavaScript so the product can run without installing dependencies. It can later be migrated to Next.js when wallet integration and routing are ready.

## Recommended Future Frontend Stack

- Next.js with TypeScript.
- Tailwind CSS and accessible component primitives.
- Sui wallet integration for MVP.
- Charting with Recharts or a similar library.
- Data fetching through server actions or a typed API client.

## MVP Screens

1. Portfolio Overview.
2. Deposit and Allocation Setup.
3. Strategy Marketplace.
4. Agent Recommendation.
5. Rebalance Preview.
6. Risk Dashboard.
7. Wallet Policy.
8. Transaction History.
9. Withdraw.

## Core Components

- `PortfolioSummary`
- `TargetApyGauge`
- `DrawdownBudgetMeter`
- `StrategyAllocationChart`
- `YieldSourceBreakdown`
- `PoolTable`
- `RiskScoreBadge`
- `AgentPolicyEditor`
- `RebalanceTimeline`
- `TransactionSimulationPanel`
- `AlertCenter`
- `WithdrawalEstimator`

## UX Notes

- The first screen should be the usable portfolio app, not a marketing landing page.
- Always separate target APY from realized APY.
- Always show base yield, rewards, funding, fees, and risk assumptions separately.
- High APY should be accompanied by clear risk labels.

## Run

Start the backend server from the project root:

```bash
cd YiledAgent
npm run dev
```

The frontend is served at `http://localhost:4173`.
