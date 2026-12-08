# Mora AI - Ad Library

[![Mora AI MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/io.github.Mora-AI-Content-Studio/mora/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Mora-AI-Content-Studio/mora)

See what ads other brands run on Meta, Google and LinkedIn, then plan your own from what works.

Claude searches Mora's library of other brands' ads and reads each one in words: its text, how long it ran and, where Mora has read it, its hook, angle and offer. Then it writes copy in your brand's voice from your products in Mora, plans a campaign and saves the brief to a board in Mora, where the pictures are made.

No ad account and no API key needed. You sign in with a free Mora account. MIT licensed.

## What you can ask

| Ask | Skill |
| --- | --- |
| "What has AG1 run on Meta, and which ads ran the longest?" | Ad library research |
| "What do the long-running ads for coffee subscription brands have in common?" | Ad library research |
| "Sum up my brand: what we sell, who it's for, how we sound." | Brand brief |
| "Plan a campaign for our spring sale and save the brief to a new board in Mora." | Campaign plan |
| "Write three Meta ads for our best seller in our voice." | Paid ad copy |

The library holds no spend or results for other brands' ads, so Claude reports how long an ad ran, not how well it did.

## Install

In Claude, **[open Mora in the plugin directory](https://claude.ai/customize/plugins/id/a747d7f7-be72-4606-94ca-3ffc6e9e8ffe%40anthropic-plugin-directory?via=directory)** and select **Install**, then **Connect** on the plugin's page.

In Claude Code:

```text
/plugin install mora --marketplace Mora-AI-Content-Studio/mora-claude-plugin
```

Then run `/mcp` and sign in. Saving a board or revising a brief each has its own line on Mora's sign-in screen, unticked until you tick it. Codex, the connector on its own, and what each line allows: [docs/tools-and-data.md](docs/tools-and-data.md).

## What it sends and fetches

The plugin is Markdown and JSON and runs no code on your computer. Claude sends each request (workspace, search words, filters, draft copy to check) to Mora's server at `app.mora-marketer.com`, signed in over OAuth, for the workspaces you approve. Boards, briefs and Meta ad drafts are saved to your Mora workspace only when you ask. When you name a brand the library lacks, Mora reads that brand's public ads from the Meta, Google and LinkedIn ad libraries, after Claude asks you. If you ask Claude to report a wrong answer, it sends Mora's team a note with emails and phone numbers removed.

It never reads or changes an ad account, makes pictures or video, publishes or schedules anything, or spends money. For your own ad account results, use the `mora-paid-ads` plugin.

## More

[Setup guide](https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora) · [Tools and data](docs/tools-and-data.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md). Support: support@mora-marketer.com.
