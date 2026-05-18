import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { assets, notifications, pools, portfolio, protocols, riskOverview, riskRealtime, transactions } from "./data.mjs";
import { buildRebalancePreview, buildRecommendation, enrichPool } from "./recommender.mjs";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const projectRoot = normalize(join(__dirname, "../.."));
const frontendRoot = join(projectRoot, "frontend");
const port = Number(process.env.PORT || 4173);

if (process.argv.includes("--check")) {
  const recommendation = buildRecommendation({ pools, amountUsd: portfolio.totalValueUsd });
  if (!recommendation.selected.length) {
    throw new Error("No recommendation generated.");
  }
  console.log("YiledAgent backend check passed.");
  process.exit(0);
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host}`);

    if (url.pathname.startsWith("/api/")) {
      await routeApi(request, response, url);
      return;
    }

    await serveStatic(response, url.pathname);
  } catch (error) {
    sendJson(response, 500, {
      error: "internal_error",
      message: error.message
    });
  }
});

server.listen(port, () => {
  console.log(`YiledAgent running at http://localhost:${port}`);
});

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

async function serveStatic(response, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = normalize(join(frontendRoot, safePath));

  if (!filePath.startsWith(frontendRoot)) {
    sendText(response, 403, "Forbidden");
    return;
  }

  try {
    const file = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": contentType(filePath),
      "Cache-Control": "no-store"
    });
    response.end(file);
  } catch {
    const file = await readFile(join(frontendRoot, "index.html"));
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    });
    response.end(file);
  }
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
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*"
  });
  response.end(JSON.stringify(body, null, 2));
}

function sendText(response, status, text) {
  response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(text);
}

function contentType(filePath) {
  const extension = extname(filePath);
  const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml"
  };
  return types[extension] || "application/octet-stream";
}
