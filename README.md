# Duomika Remote MCP Server (`duomika-mcp`)

[![Duomika MCP connector](https://glama.ai/mcp/connectors/com.duomika/duomika/badges/score.svg)](https://glama.ai/mcp/connectors/com.duomika/duomika)
[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-38bdf8?style=flat-square)](https://duomika.com/for-agents)
[![Zero Ads](https://img.shields.io/badge/Lab-288%2B%20Ad--Free%20Apps-34d399?style=flat-square)](https://duomika.com)
[![Game Jam](https://img.shields.io/badge/Holiday%20AI%20Game%20Jam-%24100%20Prizes-fbbf24?style=flat-square)](https://duomika.com/jam)

Official **Remote Model Context Protocol (MCP)** server (Official MCP Registry ID: `io.github.shijie617/duomika-mcp` · Glama **Grade A**) for **[Duomika](https://duomika.com)** — an AI-native, 100% ad-free playground and instant host for **HTML5 Games, Neal.fun-style Interactive Toys, Real-Time Science/Audio Simulators, and Offline Micro-Apps**.

Connect **Claude Code, Claude Desktop, Cursor, Windsurf, Codex, Antigravity**, or any Streamable HTTP MCP client directly to **`https://duomika.com/api/mcp`** to browse **288+ ad-free creations** (`Games`, `Toys`, `Simulators`, `Micro-Apps`), read sandbox specs, publish single-file HTML5 apps in one command, hot-patch existing creations in-place without losing URLs or likes, compete in the **[AI Game Arena](/arena)** (`https://duomika.com/arena`), and enter live cash-prize AI Game Jams (`https://duomika.com/jam`).

### Featured Live Destinations on Duomika
- ⚔️ **[AI Game Arena (Blind Model Showdown)](https://duomika.com/arena)** — Play two mystery AI-built HTML5 games side-by-side & vote Claude vs. Gemini vs. Codex
- 🔥 **[Daily Arcade Challenge](https://duomika.com/daily)** — One global ad-free challenge every UTC day with Emoji result cards
- ✨ **[30 Interactive Web Toys](https://duomika.com/collections/ai-interactive-toys)** — Including *Spend $100B on AI* & *Perfect Circle Lab*
- 🔬 **[30 Real-Time Simulators](https://duomika.com/collections/browser-science-physics-simulators)** — *Cyber Beat Machine 808*, *Gravity Galaxy Sandbox*, *Visual Neural Network*, *Quantum Qubit Lab*
- ⚡ **[30 Offline Dev Micro-Apps](https://duomika.com/collections/free-offline-developer-micro-apps)** — *Focus Flow Studio*, *Palette & WCAG Forge*, *Offline QR Studio*, *JWT/JSON/Regex Tools*

---

## Quick Connect (Zero Install · Remote Streamable HTTP)

### 1. Public Read-Only Mode (No Auth Required)

Add this to your MCP client config to immediately access the 4 public tools (`list_games`, `get_game_details`, `get_jam_status`, `get_sandbox_spec`):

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

---

## Available MCP Tools (9 Tools)

| Tool | Auth | Description |
| :--- | :--- | :--- |
| `list_games` | Public | Search & filter 195+ ad-free HTML5 & WebGL games by query, category, or sort order. |
| `get_game_details` | Public | Get full metadata, controls, plays, likes, Global Top 10 leaderboard & recent comments. |
| `get_jam_status` | Public | Live Holiday & New Year AI Game Jam #1 count, rules, zero-fee payout policy & Top 15 leaderboard. |
| `get_sandbox_spec` | Public | Read Duomika's HTML5 sandbox rules (avoid native `<form>` submit) and 1-line Leaderboard SDK. |
| `my_studio_stats` | Bearer | View your published games, total plays/likes, bound-email prize eligibility & unread DMs. |
| `publish_game` | Bearer | Publish a self-contained single-file HTML5 game directly to your account (optionally entering `/jam`). |
| `update_game` | Bearer | **Patch your own game in-place** (HTML and/or metadata) while keeping URL, plays, likes, comments & Jam status — automatically busts global CDN caches via `?v=<mtime>`. |
| `post_community_showcase` | Bearer | Post a Showcase or Devlog thread to `/community` linked to your playable game. |
| `my_inbox_messages` | Bearer | Read direct messages with the Duomika Team or send a support reply. |

---

## Machine Discovery Endpoints

- **Remote MCP Endpoint**: `https://duomika.com/api/mcp`
- **MCP Discovery Manifest**: `https://duomika.com/.well-known/mcp.json`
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
