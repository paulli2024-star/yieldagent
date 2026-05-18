# YiledAgent Security Risk System Inspired by BitsLab

Version: 0.1
Date: 2026-05-16
Owner: Product, Security, Risk Engineering

## 1. Purpose

This document translates BitsLab-style Web3 security capabilities into the YiledAgent product architecture. The goal is to make security a live part of yield management: every strategy route should pass pre-launch review, continuous monitoring, transaction simulation, and Agent Wallet execution controls before user funds can move.

This is a product and engineering design proposal, not a statement of an active partnership. YiledAgent can later integrate external audit vendors, threat intelligence providers, scanners, and incident response partners through the same control framework.

## 2. BitsLab Capability Map

Public BitsLab material positions the group around AI-driven blockchain security, smart contract audits, formal verification, penetration testing, vulnerability scanning, threat intelligence, ecosystem security programs, and user-side protection through BitsLab Safe.

YiledAgent should abstract those capabilities into six product layers:

1. Protocol onboarding security review.
2. Contract and Move module audit evidence.
3. Continuous vulnerability and abnormal-event monitoring.
4. Transaction simulation before Agent execution.
5. Signature and wallet permission firewall.
6. Emergency response and route quarantine.

## 3. Security Principles

1. Security is an allocation constraint, not a passive label.
2. No route can be recommended unless its security posture is known.
3. High APY cannot override an unresolved critical or high severity finding.
4. Agent execution must be simulation-first and policy-bound.
5. Users must see why a strategy is approved, capped, rejected, or paused.
6. The system must be able to reduce exposure faster than it increases exposure.

## 4. Security Control Layers

### 4.1 Protocol Onboarding Gate

Each candidate protocol receives a Security Admission Score before it can appear in Available Farms.

Required checks:

- Verified protocol identity, official package addresses, and admin-controlled objects.
- Audit history, bug bounty status, and unresolved findings.
- Contract upgrade policy and timelock controls.
- Oracle source, price freshness, and manipulation resistance.
- Withdrawal path, emergency pause behavior, and liquidity depth.
- Incident history, exploit response time, and governance quality.

MVP rule:

- Approved route requires Security Admission Score above 80.
- Watchlist route is allowed for monitoring but not automatic allocation.
- Any unresolved critical finding blocks Agent allocation.

### 4.2 Move and Smart Contract Assurance

Sui-first launch requires Move-specific review because object ownership, capabilities, package upgrades, and shared-object access patterns are central to security.

Checks:

- Package immutability or upgrade authority review.
- Shared object access control.
- Capability leakage and privileged function exposure.
- Oracle and pricing object dependency map.
- Flash-loan or callback reentrancy surfaces.
- Reward accounting, rounding, and precision risks.

Product output:

- Each pool shows `Audit Gate`, `Move Review`, and `Upgrade Risk`.
- Agent rejects routes with unknown package upgrade authority.

### 4.3 Continuous Scanner and Threat Intelligence

YiledAgent should maintain a real-time watchlist for approved protocols.

Signals:

- New exploit reports, official incident posts, and abnormal withdrawals.
- Sudden TVL contraction, pool utilization spike, or oracle staleness.
- New contract deployment or package upgrade by a monitored protocol.
- Abnormal reward emission changes or admin parameter changes.
- Phishing domains and malicious front-end clones targeting supported protocols.

Agent actions:

- Info: notify user and keep monitoring.
- Watch: cap new deposits and increase scan frequency.
- Exit: pause new allocation and simulate withdrawal path.
- Critical: block all non-withdrawal transactions and show emergency route.

### 4.4 Transaction Simulation Layer

Before signing or auto-executing an Agent Wallet transaction, the system should simulate the full transaction bundle.

Required simulation outputs:

- Asset deltas before and after transaction.
- Slippage, fees, and expected received amount.
- New protocol exposure and concentration impact.
- Allowance, approval, or capability changes.
- Unknown package calls or risky object transfers.
- Policy diff: which user-defined constraints are affected.

Blocking rules:

- Unknown package call in a strategy transaction.
- Net received value below policy threshold.
- New exposure exceeds protocol, asset, or strategy cap.
- Transaction grants broad or permanent permission without explicit user approval.

### 4.5 Signature Firewall

The Prompt Agent should not directly translate user prompts into transactions. It should translate prompts into policy intent, then the Signature Firewall checks each concrete transaction against the approved policy.

Controls:

- User intent parser: target APY, max drawdown, liquidity needs, excluded assets.
- Policy compiler: caps, deny list, approve list, rebalance thresholds.
- Human confirmation for new protocol, new asset, leverage, or cross-chain execution.
- Session limits: daily rebalance cap, max transaction value, max route count.
- Permission hygiene: revoke unused approvals and expire temporary permissions.

### 4.6 Emergency Response

YiledAgent needs a predefined incident playbook.

Incident levels:

- Level 1: degraded APY or soft alert.
- Level 2: watchlist security signal.
- Level 3: protocol-specific risk requiring exposure reduction.
- Level 4: active exploit or confirmed critical vulnerability.

Emergency actions:

- Freeze new deposits into affected routes.
- Recalculate portfolio without affected protocol.
- Simulate safest withdrawal route before execution.
- Notify users with expected loss, exit time, and liquidity constraints.
- Produce incident report after resolution.

## 5. Data Model Additions

Suggested fields for protocols:

```json
{
  "securityScore": 91,
  "auditStatus": "verified",
  "auditProviders": ["External audit", "Internal review"],
  "moveReviewStatus": "passed",
  "upgradeRisk": "timelocked",
  "criticalFindingsOpen": 0,
  "highFindingsOpen": 0,
  "lastSecurityScan": "2026-05-16T10:15:00+08:00"
}
```

Suggested fields for transactions:

```json
{
  "simulationStatus": "passed",
  "signatureRisk": "low",
  "unknownPackageCalls": 0,
  "policyViolations": 0,
  "permissionChanges": ["temporary-capability"],
  "safeToSign": true
}
```

## 6. Product Surfaces

Dashboard:

- Portfolio security score.
- Latest scan status.
- Current blocked routes.

Farms:

- Audit Gate, Security Score, Upgrade Risk, and Scan Status per route.
- Watchlist route explanation.

Strategy:

- Security-adjusted APY.
- Rejected route reasons including audit and signature risks.

Risk:

- Security Assurance Stack with live modules.
- Security alerts next to market risk alerts.
- Transaction simulation and signature firewall status.

Agent Dock:

- Prompt reply must include yield, risk, security, and execution constraints.
- For high-risk requests, Agent should propose a safer alternative instead of forcing the target APY.

## 7. MVP Implementation Scope

In the current local MVP:

- Add mock live security data to `/api/risk/realtime`.
- Render a Security Assurance Stack in the Risk page.
- Add audit gate, transaction simulation, signature firewall, and threat intelligence states.
- Document the full security design for future backend implementation.

Next production phase:

- Integrate real audit metadata, on-chain package registry, transaction simulator, wallet policy engine, and security alert feeds.
- Add backend jobs for protocol package monitoring, price oracle checks, and exploit intelligence ingestion.
- Require user confirmation for any transaction that changes protocol, asset, leverage, or permission scope.
