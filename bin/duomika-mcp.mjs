#!/usr/bin/env node
/**
 * Duomika Official MCP Server — Zero-Dependency Stdio-to-Streamable-HTTP Bridge (v1.2.0)
 *
 * Works with any stdio-based MCP client (Claude Desktop, Cursor, Windsurf, Cline, Zed, etc.)
 * without requiring third-party npm packages (Node.js >= 18 built-in fetch).
 *
 * Environment variables:
 *   DUOMIKA_MCP_URL    Optional override (default: https://duomika.com/api/mcp)
 *   DUOMIKA_MCP_TOKEN  Optional personal creator Bearer token (dmk_live_...) for publish_game / update_game
 */

import readline from "node:readline";

const ENDPOINT = process.env.DUOMIKA_MCP_URL || "https://duomika.com/api/mcp";
const TOKEN = (process.env.DUOMIKA_MCP_TOKEN || "").trim();

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeJson(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    writeJson({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: invalid JSON on stdin" },
    });
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    "User-Agent": "duomika-mcp-stdio/1.2.0",
  };
  if (TOKEN) {
    headers["Authorization"] = TOKEN.startsWith("Bearer ") ? TOKEN : `Bearer ${TOKEN}`;
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
    });

    // Notifications (202/204) produce no response on stdout per JSON-RPC 2.0
    if (res.status === 202 || res.status === 204) return;

    const text = await res.text();
    if (!text.trim()) return;

    const parsed = JSON.parse(text);
    writeJson(parsed);
  } catch (err) {
    if (msg.id !== undefined) {
      writeJson({
        jsonrpc: "2.0",
        id: msg.id,
        error: {
          code: -32603,
          message: `Bridge transport error: ${err instanceof Error ? err.message : String(err)}`,
        },
      });
    }
  }
}

// Preserve ordered processing so responses match client expectations cleanly
let queue = Promise.resolve();
rl.on("line", (line) => {
  queue = queue.then(() => handleLine(line));
});
