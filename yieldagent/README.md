# YiledAgent

YiledAgent is a Web3 decentralized treasury and yield-agent product concept built around an Agent Wallet execution layer. The first ecosystem focus is Sui, with later expansion to Solana and EVM.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Paul19801212/yieldagent&root-directory=yieldagent&project-name=yieldagent)

## One-Line Positioning

YiledAgent is a Web3 stable-yield asset management protocol powered by Agent Wallet execution, helping users dynamically allocate Sui-first DeFi strategies within a defined drawdown budget.

## Directory Structure

- `PRD/`: Product requirements, strategy design, risk rules, user flows, and MVP scope.
- `frontend/`: Browser app for the YiledAgent MVP dashboard.
- `backend/`: Local API service, sample data, risk scoring, and recommendation logic.
- `api/`: Vercel Serverless Function entry for `/api/*`.

## Core Product Thesis

YiledAgent targets users who want low-volatility DeFi yield with a target APY around 12 percent and a controlled drawdown budget around 2 percent. The product should not present the 12 percent APY as guaranteed. Instead, it should use transparent strategy baskets, Agent Wallet policies, dynamic allocation, and automatic risk reduction to pursue a target return while keeping losses bounded.

For the updated Chinese product design and token model, see:

- `PRD/YiledAgent-中文PRD.md`
- `PRD/YIE-Token-Whitepaper.md`

## Run the MVP

```bash
cd YiledAgent
npm run dev
```

Then open:

```text
http://localhost:4173
```

The current implementation is a no-dependency Node.js app. It serves the frontend and exposes local API endpoints under `/api/*`.

## Deploy to Vercel

If this project is stored in a GitHub repository with the `yieldagent/` folder at the repo root, click the deploy button above. Vercel should use:

- Root Directory: `yieldagent`
- Build Command: empty
- Output Directory: empty

The Vercel deployment serves static frontend files from `frontend/` and API requests from `api/[...path].js`.

## Implemented MVP Scope

- Portfolio overview with APY, NAV, drawdown budget, and available liquidity.
- Sui-first yield marketplace with approved, watchlisted, and expansion strategies.
- Recommendation engine with base APY, reward APY, funding APY, costs, and risk penalty.
- Agent Wallet policy view with execution limits.
- Risk dashboard with concentration, reward dependency, leverage, and funding sleeve limits.
- Rebalance preview endpoint and simulated execution response.
