# YiledAgent Backend

This folder contains the local backend service that powers yield discovery, portfolio recommendations, risk monitoring, and Agent Wallet transaction previews.

## Current Implementation

- `src/server.mjs`: No-dependency HTTP server and API routes.
- `src/data.mjs`: Seed assets, protocols, pools, portfolio, risk, notifications, and transactions.
- `src/recommender.mjs`: Risk-adjusted APY scoring, allocation planning, and rebalance preview logic.

## Recommended Backend Stack

- Node.js or NestJS with TypeScript.
- PostgreSQL for product data.
- Redis for queues, cached yield snapshots, and job state.
- Sui SDK for on-chain reads and transaction construction.
- Optional Python service later for portfolio optimization and risk modeling.

## Service Boundaries

- Yield Data Service: protocol adapters, APY snapshots, TVL, reward data.
- Risk Service: risk scoring, depeg detection, liquidation checks, alert generation.
- Recommendation Service: portfolio allocation, APY scoring, risk constraints.
- Transaction Builder: transaction preview, simulation, unsigned transaction payloads.
- Portfolio Service: positions, NAV, realized yield, allocation history.
- Notification Service: in-app risk and rebalance alerts.
- Admin Service: protocol registry, pool status, risk thresholds, global pause.

## Initial API Surface

```text
GET  /api/assets
GET  /api/protocols
GET  /api/pools
GET  /api/portfolio
POST /api/portfolio/deposit-preview
POST /api/portfolio/withdraw-preview
POST /api/recommendations
POST /api/rebalance/preview
POST /api/rebalance/execute
GET  /api/risk/portfolio
GET  /api/transactions
```

Additional implemented endpoints:

```text
GET  /api/notifications
POST /api/rebalance/execute
```

## Run

```bash
cd YiledAgent
npm run dev
```

Health check:

```bash
npm run check
```

## Initial Data Entities

- User
- Wallet
- AgentPolicy
- Asset
- Protocol
- Pool
- YieldSnapshot
- StrategyTemplate
- AllocationPlan
- Position
- NavSnapshot
- RebalanceJob
- TransactionRequest
- RiskEvent
- Notification
