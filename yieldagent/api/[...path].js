import { assets, notifications, pools, portfolio, protocols, riskOverview, riskRealtime, transactions } from "../backend/src/data.mjs";
import { buildRebalancePreview, buildRecommendation, enrichPool } from "../backend/src/recommender.mjs";

export default async function handler(request, response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.statusCode = 204;
    response.end();
    return;
  }

  try {
    const url = new URL(request.url, `https://${request.headers.host || "yieldagent.vercel.app"}`);
    await routeApi(request, response, url);
  } catch (error) {
    sendJson(response, 500, {
      error: "internal_error",
      message: error.message
    });
  }
}

async function routeApi(request, response, url) {
  if (request.method === "GET" && url.pathname === "/api/assets") {
    sendJson(response, 200, assets);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/protocols") {
    sendJson(response, 200, protocols);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/pools") {
    const riskProfile = url.searchParams.get("riskProfile") || "Balanced";
    sendJson(response, 200, pools.map((pool) => enrichPool(pool, riskProfile)));
    return;
  }

  if (request.method === "GET" && url.pathname.startsWith("/api/pools/")) {
    const id = url.pathname.split("/").pop();
    const pool = pools.find((item) => item.id === id);
    if (!pool) {
      sendJson(response, 404, { error: "not_found" });
      return;
    }
    sendJson(response, 200, enrichPool(pool));
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/portfolio") {
    sendJson(response, 200, portfolio);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/risk/portfolio") {
    sendJson(response, 200, riskOverview);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/risk/realtime") {
    sendJson(response, 200, riskRealtime);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/transactions") {
    sendJson(response, 200, transactions);
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/notifications") {
    sendJson(response, 200, notifications);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/recommendations") {
    const body = await readBody(request);
    const recommendation = buildRecommendation({
      pools,
      amountUsd: Number(body.amountUsd || portfolio.totalValueUsd),
      riskProfile: body.riskProfile || portfolio.riskProfile,
      targetApy: Number(body.targetApy || portfolio.targetApy)
    });
    sendJson(response, 200, recommendation);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/rebalance/preview") {
    const body = await readBody(request);
    const preview = buildRebalancePreview({
      portfolio,
      pools,
      riskProfile: body.riskProfile || portfolio.riskProfile,
      targetApy: Number(body.targetApy || portfolio.targetApy)
    });
    sendJson(response, 200, preview);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/portfolio/deposit-preview") {
    const body = await readBody(request);
    const amountUsd = Number(body.amountUsd || 0);
    sendJson(response, 200, {
      amountUsd,
      token: body.token || "USDC",
      estimatedGasUsd: 0.18,
      estimatedSlippageUsd: Math.round(amountUsd * 0.0003 * 100) / 100,
      recommendedPlan: buildRecommendation({
        pools,
        amountUsd,
        riskProfile: body.riskProfile || "Balanced",
        targetApy: Number(body.targetApy || 12)
      })
    });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/portfolio/withdraw-preview") {
    const body = await readBody(request);
    const amountUsd = Number(body.amountUsd || portfolio.availableUsd);
    sendJson(response, 200, {
      amountUsd,
      instantAvailableUsd: Math.min(amountUsd, portfolio.availableUsd),
      delayedUsd: Math.max(0, amountUsd - portfolio.availableUsd),
      estimatedCostUsd: Math.round(amountUsd * 0.0009 * 100) / 100,
      liquidityWindow: amountUsd > portfolio.availableUsd ? "Partially T+1" : "Intraday"
    });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/rebalance/execute") {
    sendJson(response, 202, {
      status: "queued",
      mode: "simulation",
      message: "Execution is simulated in this MVP. Agent Wallet signing is the next integration step."
    });
    return;
  }

  sendJson(response, 404, { error: "not_found" });
}

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify(body, null, 2));
}
