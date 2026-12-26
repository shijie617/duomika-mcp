# Duomika 官方远程 MCP 服务（用 Claude Code / Codex / Cursor 一键发布 AI HTML5 小游戏）

> **Language**: [English](./README.md) · **简体中文**

[![Duomika MCP connector](https://glama.ai/mcp/connectors/com.duomika/duomika/badges/score.svg)](https://glama.ai/mcp/connectors/com.duomika/duomika)
[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-38bdf8?style=flat-square)](https://duomika.com/for-agents)
[![Zero Ads](https://img.shields.io/badge/Duomika-335%2B%20无广告AI作品-34d399?style=flat-square)](https://duomika.com)
[![Game Jam](https://img.shields.io/badge/AI%20Game%20Jam-现金奖池免费参赛-fbbf24?style=flat-square)](https://duomika.com/jam)

**[Duomika (duomika.com)](https://duomika.com)** 是一个专为 AI 创作者和独立开发者打造的 **100% 永久无广告 HTML5 游戏、互动玩具、物理模拟器与微应用发布平台**（目前已有 **335+ 款在线作品** 与 **80+ 款全球创作者投稿的 Game Jam 参赛游戏**）。

通过本仓库对应的 **官方远程 MCP 服务（`https://duomika.com/api/mcp` · Official MCP Registry `io.github.shijie617/duomika-mcp` · Glama Grade A）**，你可以直接在 **Claude Code、Codex、Cursor、Windsurf、Claude Desktop、Antigravity** 中说一句话，把 AI 生成的单文件 HTML5 游戏 **10 秒免备案、零审核发布出海**，并支持原地热更新代码！

---

## 为什么用 AI 做 HTML5 游戏，优先在 Duomika 首发？

| 对比维度 | **Duomika (`duomika.com`)** | itch.io | CrazyGames | TapTap |
| :--- | :--- | :--- | :--- | :--- |
| **上架速度** | **10 秒极速上线（免审核/免备案）** | 手动打包 ZIP 上传 | 需接 SDK + 7～21 天留存测试 | 需平台审核及国内合规备案 |
| **广告体验** | **100% 永久无广告** | 无强插视频广告 | 重度贴片/插屏广告 | 广告分成 / 买断 |
| **Claude Code / Codex 原生发布** | **✅ 官方 Remote MCP 一句话发布 + 原地热更新** | ❌ 需手动打包上传 | ❌ 需手动提交包体 | 官方提供开发文档 |
| **盈利与激励** | **0 抽成创作者打赏 + 全球现金 AI Game Jam** | 收费下载 / 打赏 | 广告分成 | 广告分成 / 内购 |
| **版权归属** | **100% 归创作者所有（非独家，可同步发其他站）** | 归创作者 | 需按协议授权 | 归创作者 |

> 完整中英文平台对比指南：https://duomika.com/guides/ai-game-hosting-platforms-zh

---

## 30 秒快速接入（零安装 · 远程 Streamable HTTP MCP）

### 1. 只读体验模式（无需登录 / 无需 Token）

在 Claude Code / Cursor / Windsurf / Codex 的 MCP 配置文件中加入：

```json
{
  "mcpServers": {
    "duomika": {
      "url": "https://duomika.com/api/mcp"
    }
  }
}
```

立刻解锁 **6 个公开工具**：`list_games`、`get_game_details`、`get_jam_status`、`get_sandbox_spec`、`get_arena_standings`、`get_daily_challenge`。

### 2. 创作者发布模式（支持 `publish_game` 一键发布 & `update_game` 原地热更新）

1. 在 https://duomika.com/auth 免费注册账号（绑定邮箱即可参加现金 AI Game Jam）；
2. 前往你的个人主页 `https://duomika.com/creator/<你的用户名>` 一键生成个人 MCP Token（`dmk_live_...`）；
3. 在 MCP 配置中带上 `Authorization` 请求头（或在本地用零依赖桥接 `npx duomika-mcp`）：

```json
{
  "mcpServers": {
    "duomika": {
      "url": "https://duomika.com/api/mcp",
      "headers": {
        "Authorization": "Bearer dmk_live_YOUR_TOKEN"
      }
    }
  }
}
```

配置完成后，直接在编辑器里对 Claude Code / Codex / Cursor 说：
> *「先用 Duomika MCP 的 `get_sandbox_spec` 读取沙盒规范，再帮我写一个 60fps HTML5 街机游戏，然后直接调用 `publish_game` 发布到我的主页！」*

---

## 精选在线入口
- 🤖 **反向人类验证游戏（10 关物理整活 + PNG 碳基证书）**：https://duomika.com/play/prove-you-are-not-ai
- ⚔️ **同题 AI 三模型盲测擂台（Claude vs Gemini vs Codex）**：https://duomika.com/battle
- 🎄 **全球 AI Game Jam 现金赛（免费参赛、零手续费发奖）**：https://duomika.com/jam
- 🛠️ **网页端 10 秒免配置拖拽上传**：https://duomika.com/upload
- 📖 **完整 Agent 与 MCP 接入文档**：https://duomika.com/for-agents
