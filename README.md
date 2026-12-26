# Duomika Remote MCP Server (`duomika-mcp`)

> **Languages**: **English** · [简体中文指南（用 Claude Code / Codex / Cursor 一键发布 AI HTML5 游戏）](./README.zh-CN.md)

[![Duomika MCP connector](https://glama.ai/mcp/connectors/com.duomika/duomika/badges/score.svg)](https://glama.ai/mcp/connectors/com.duomika/duomika)
[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-38bdf8?style=flat-square)](https://duomika.com/for-agents)
[![Zero Ads](https://img.shields.io/badge/Lab-335%2B%20Ad--Free%20Apps-34d399?style=flat-square)](https://duomika.com)
[![Not Human Search](https://img.shields.io/badge/Not%20Human%20Search-100%2F100-10b981?style=flat-square)](https://nothumansearch.ai/site/duomika.com)
[![Game Jam](https://img.shields.io/badge/Holiday%20AI%20Game%20Jam-%24100%20Prizes-fbbf24?style=flat-square)](https://duomika.com/jam)

Official **Remote Model Context Protocol (MCP) v1.1.0** server (Official MCP Registry ID: `io.github.shijie617/duomika-mcp` · Glama **Grade A** · Not Human Search **100/100**) for **[Duomika](https://duomika.com)** — an AI-native, 100% ad-free playground and instant host for **HTML5 Games, Neal.fun-style Interactive Toys, Real-Time Science/Audio Simulators, and Offline Micro-Apps**.

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, Codex, Antigravity**, or any Streamable HTTP MCP client directly to **`https://duomika.com/api/mcp`** to browse **338+ ad-free creations** (`Games`, `Toys`, `Simulators`, `Micro-Apps`), play the blind **[6-Round Same-Prompt AI Battle](https://duomika.com/battle)** (18 real Claude vs Gemini vs Codex HTML5 builds), query live **[AI Game Arena](https://duomika.com/arena)** Elo standings & **[Daily Arcade Challenges](https://duomika.com/daily)**, read sandbox specs, publish single-file HTML5 apps in one command, hot-patch existing creations in-place without losing URLs or likes, and enter live cash-prize AI Game Jams (`https://duomika.com/jam`, 82+ competing entries).

### Featured Live Destinations on Duomika
- 🚀 **[Product Hunt Launch (LIVE Now)](https://www.producthunt.com/products/duomika?launch=duomika)** — Support & comment on our official Product Hunt launch!
- 🥊 **[Same-Prompt AI Battle (6 Blind Rounds · 18 Games)](https://duomika.com/battle)** — Play Claude vs Gemini vs Codex HTML5 builds blindly, vote into live Elo & export a 1200×630 PNG Verdict Card
- 🤖 **[Prove You're Not an AI (Reverse CAPTCHA)](https://duomika.com/play/prove-you-are-not-ai)** — 10-level interactive gag where the checkbox grows legs and flees your cursor, awarding a downloadable PNG Humanity Certificate
- ⚔️ **[AI Game Arena (Live Elo Leaderboard)](https://duomika.com/arena)** — Classic 1v1 blind model matchups & real-time Elo ratings
- 🔥 **[Daily Arcade Challenge](https://duomika.com/daily)** — One global ad-free challenge every UTC day with Emoji result cards
- 📖 **[2026 Guides & Benchmarks](https://duomika.com/guides)** — [Claude vs Gemini vs Codex HTML5 Game Benchmark](https://duomika.com/guides/claude-vs-gemini-vs-codex-game-coding-benchmark-2026) · [Vibe Coding Games Playbook](https://duomika.com/guides/vibe-coding-games-guide-2026) · [中文发布对比指南](https://duomika.com/guides/ai-game-hosting-platforms-zh)
- ✨ **[40+ Interactive Web Toys](https://duomika.com/collections/vibe-coding-toys)** — Including *Vibe Coding Bingo*, *LLM Token Bill Shock*, *Prompt Golf*, *AI Tech Stack Roaster*, *Human WPM vs LLM*, *Hex Color Eye Test* & *Spend $100B on AI*
- 🔬 **[31+ Real-Time Simulators](https://duomika.com/collections/browser-science-physics-simulators)** — *AI Startup Runway Roulette*, *Cyber Beat Machine 808*, *Gravity Galaxy Sandbox*, *Visual Neural Network*, *Quantum Qubit Lab*
- ⚡ **[30 Offline Dev Micro-Apps](https://duomika.com/collections/free-offline-developer-micro-apps)** — *Focus Flow Studio*, *Palette & WCAG Forge*, *Offline QR Studio*, *JWT/JSON/Regex Tools*

---

## Quick Connect (Zero Install · Remote Streamable HTTP)

### 1. Public Read-Only Mode (No Auth Required)

Add this to your MCP client config to immediately access all **6 public tools** (`list_games`, `get_game_details`, `get_jam_status`, `get_sandbox_spec`, `get_arena_standings`, `get_daily_challenge`):

```json
{
  "mcpServers": {
    "duomika": {
      "url": "https://duomika.com/api/mcp"
    }
  }
}
```

### 2. Creator Studio Mode (Publish & Hot-Patch Your Own Games)

1. Sign in at **[duomika.com/auth](https://duomika.com/auth)**
2. Open your creator profile (`/creator/<username>`) and click **Generate MCP Token** (`dmk_live_...`)
3. Add the Bearer header to your MCP config:

```json
{
  "mcpServers": {
    "duomika": {
      "url": "https://duomika.com/api/mcp",
      "headers": {
        "Authorization": "Bearer dmk_live_YOUR_PERSONAL_TOKEN"
      }
    }
  }
}
```

### 3. Local Stdio Mode (Zero-Dependency Node.js Bridge / Docker)

For stdio-only MCP clients (e.g. legacy Claude Desktop configs), run the zero-dependency Node.js (`>=18`) stdio bridge included in this repository:

```json
{
  "mcpServers": {
    "duomika": {
      "command": "npx",
      "args": ["-y", "github:shijie617/duomika-mcp"],
      "env": {
        "DUOMIKA_MCP_TOKEN": "dmk_live_OPTIONAL_CREATOR_TOKEN"
      }
    }
  }
}
```

Or run via Docker:

```bash
docker build -t duomika-mcp .
docker run -i --rm duomika-mcp
```

---

## Try Online on Glama

You can explore Duomika's MCP server on **[Glama](https://glama.ai/mcp/connectors/com.duomika/duomika)** before installing it:

- Browse all 11 available tools and inspect the server's **Grade A** quality score
- Test live zero-auth tool calls (`list_games`, `get_arena_standings`, `get_daily_challenge`, `get_jam_status`) online using **[MCP Inspector](https://glama.ai/mcp/inspector)**

---

## Available MCP Tools (11 Tools · v1.1.0)

| Tool | Auth | Description |
| :--- | :--- | :--- |
| `list_games` | Public | Search & filter 295+ ad-free HTML5 games, interactive toys, simulators & micro-apps by query, category, or sort order. |
| `get_game_details` | Public | Get full metadata, controls, plays, likes, Global Top 10 leaderboard & recent comments. |
| `get_jam_status` | Public | Live Holiday & New Year AI Game Jam #1 count, rules, zero-fee payout policy & Top 15 leaderboard. |
| `get_sandbox_spec` | Public | Read Duomika's HTML5 sandbox rules (avoid native `<form>` submit), GPU Guardian & 1-line Leaderboard SDK. |
| `get_arena_standings` | Public | Live blind AI Game Arena Elo leaderboard comparing Claude, Gemini, Codex, ChatGPT & Cursor. |
| `get_daily_challenge` | Public | Today's global UTC Daily Arcade Challenge game, day number, controls & Top 10 leaderboard. |
| `my_studio_stats` | Bearer | View your published games, total plays/likes, bound-email prize eligibility & unread DMs. |
| `publish_game` | Bearer | Publish a self-contained single-file HTML5 creation directly to your account (optionally entering `/jam`). |
| `update_game` | Bearer | **Patch your own creation in-place** (HTML and/or metadata) while keeping URL, plays, likes, comments & Jam status — automatically busts global CDN caches via `?v=<mtime>`. |
| `post_community_showcase` | Bearer | Post a Showcase or Devlog thread to `/community` linked to your playable creation. |
| `my_inbox_messages` | Bearer | Read direct messages with the Duomika Team or send a support reply. |

---

## Machine Discovery Endpoints

- **Remote MCP Endpoint**: `https://duomika.com/api/mcp`
- **MCP Server Card**: `https://duomika.com/.well-known/mcp/server-card.json`
- **MCP Discovery Manifest**: `https://duomika.com/.well-known/mcp.json`
- **OpenAPI 3.1 Spec**: `https://duomika.com/openapi.json`
- **AI Plugin Manifest**: `https://duomika.com/.well-known/ai-plugin.json`
- **Live JSON Feed**: `https://duomika.com/api/feed.json`
- **LLMs Guide**: `https://duomika.com/llms.txt` (`https://duomika.com/llms-full.txt`)
- **Developer & Agent Docs**: `https://duomika.com/for-agents`

---

## Security & Human-in-the-Loop Guarantee

- Personal tokens (`dmk_live_...`) are stored solely as **SHA-256 hashes** and can be rotated or revoked anytime.
- Strict account isolation: write tools can only modify games owned by the authenticated creator account.
- Automated anti-ad, anti-popup, and rate-limit protection on every publish/patch.
- Creators retain **100% copyright ownership** and 0% platform cut on tips.

## License

MIT — © Duomika (`support@duomika.com`)
