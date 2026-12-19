# Mora for Claude

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-0.16.14-green.svg)](./CHANGELOG.md)
[![Skills](https://img.shields.io/badge/skills-16-blueviolet.svg)](#skills)
[![Mora AI MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/io.github.Mora-AI-Content-Studio/mora/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Mora-AI-Content-Studio/mora)

Mora gives Claude your real brand, your posts, the results from your Meta, Google and LinkedIn ad accounts, and a
shared library of other brands' ads, so answers come from facts instead of guesses. Claude can also draft ads and posts
and schedule Instagram, Facebook Page and LinkedIn picture posts, each one only after you approve it in Mora.

You sign in with a Mora account (the free plan works, no card). No API key. MIT licensed.

## What you can ask

| Ask                                                                           | Skill                                                            |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| "Why did our Meta cost per purchase go up this month?"                        | [Ad account check](skills/ad-account-check/SKILL.md)             |
| "Which Google search terms cost us money without converting?"                 | [Search terms review](skills/search-terms-review/SKILL.md)       |
| "What are Glossier and Rhode running right now, and what do their ads share?" | [Ad library research](skills/ad-library-research/SKILL.md)       |
| "Which posts did best last month, and what should we post next?"              | [Content performance](skills/content-performance-audit/SKILL.md) |
| "Write five Meta headlines for our spring sale in our voice."                 | [Paid ad copy](skills/paid-ad-copy/SKILL.md)                     |
| "Which of my clients need attention this week?"                               | [Client portfolio](skills/client-portfolio/SKILL.md)             |

Claude answers with your own numbers, one platform and one currency at a time, and says what it couldn't measure.

## Install

**Claude Code.** Add Mora AI's plugin marketplace, then install Mora:

```
/plugin marketplace add mora-marketer/plugins
/plugin install mora@mora-ai
```

The first time Claude uses Mora, your browser opens Mora's sign-in. Tick the workspaces Claude may read and select
**Allow**. Claude Code doesn't update plugins from marketplaces outside Anthropic's own by itself: run
`/plugin marketplace update mora-ai`, or turn on auto-update for `mora-ai` under `/plugin` > **Marketplaces**.

**Claude on the web, Desktop and Cowork.** Open **Customize** > **Plugins** > **Add** > **Add marketplace**, paste
`mora-marketer/plugins`, add **Mora**, then select **Connect** under **Connectors**. Mora is also in
[Claude's plugin directory](https://claude.ai/customize/plugins/id/a747d7f7-be72-4606-94ca-3ffc6e9e8ffe%40anthropic-plugin-directory?via=directory),
which reaches the same tools with older skills until Claude reviews the new version. Keep one copy, not both.

**Only the connector**, without the skills: in Claude, add
[Mora AI - Ads and Posts](https://claude.ai/directory/mora-ai-ads-and-posts) from the connector directory. It is the
same connection this plugin uses, so having both signs you in once. Elsewhere, add a custom connector named Mora with
`https://app.mora-marketer.com/api/mcp`. Codex: [docs/tools-and-data.md](docs/tools-and-data.md#codex).

**Cursor.** This repository is also a Cursor plugin, with the connector, skills and agents. In Cursor, open
**Customize**, choose **From GitHub Repository** and paste `https://github.com/mora-marketer/mora-claude-plugin`,
then install **mora**. Cursor signs in to the connector with the client ID in `mcp.json`
(`https://www.mora-marketer.com/oauth/cursor-client.json`, which Mora's server reads). To add only the connector, use
**Add Mora to Cursor** on [mora-marketer.com/developers/mcp](https://www.mora-marketer.com/developers/mcp#install).

**GitHub Copilot, Gemini CLI and other agents.** Install the skills with the
[skills installer](https://github.com/vercel-labs/skills), then add the connector above as a remote MCP server named
`mora` in your agent:

```bash
npx skills add https://github.com/mora-marketer/mora-claude-plugin/tree/main
```

Add `--skill weekly-briefing` (or any name in the table below) for one skill, and `-a cursor` to choose the agent.
Every Mora AI plugin and its install lines: [mora-marketer/plugins](https://github.com/mora-marketer/plugins).

The same marketplace has [Mora AI for Paid Ads](https://github.com/mora-marketer/mora-paid-ads-claude-plugin)
(only paid ads: the reports, and proposing a stop for approval; Mora already includes them, so pick one) and
[Open Ad Audit](https://github.com/mora-marketer/open-ad-audit) (a free audit of any brand's ads, no account).

## Skills

Each skill is a workflow Claude follows with Mora's tools. Open one to read exactly what it does; in Claude Code, run
it by name.

| Skill                                                                    | Run in Claude Code                     | What it does                                                               |
| ------------------------------------------------------------------------ | -------------------------------------- | -------------------------------------------------------------------------- |
| [Setup](skills/mora-mcp-setup/SKILL.md)                                  | `/mora:mora-mcp-setup`                 | First connection, a first report and what to ask                           |
| [Ad library research](skills/ad-library-research/SKILL.md)               | `/mora:ad-library-research`            | What a brand or niche runs now, its hooks and offers, and a board of picks |
| [Ad account check](skills/ad-account-check/SKILL.md)                     | `/mora:ad-account-check`               | Account health, tired ads and what carries a campaign                      |
| [Daily check](skills/daily-check/SKILL.md)                               | `/mora:daily-check`                    | Yesterday against the week, stopped delivery, possible tracking breaks     |
| [Budget pacing](skills/budget-pacing/SKILL.md)                           | `/mora:budget-pacing`                  | Month-to-date spend against budget, and the month-end forecast             |
| [Weekly briefing](skills/weekly-briefing/SKILL.md)                       | `/mora:weekly-briefing`                | The one thing to fix this week, what's working, what to ignore             |
| [Client portfolio](skills/client-portfolio/SKILL.md)                     | `/mora:client-portfolio`               | One row per client workspace, with the ones that need attention            |
| [Search terms review](skills/search-terms-review/SKILL.md)               | `/mora:search-terms-review`            | Google search terms, and the ones worth a look as negatives                |
| [Tracking and landing check](skills/tracking-and-landing-check/SKILL.md) | `/mora:tracking-and-landing-check`     | Pixels and tags, conversion setup, and whether a landing page backs the ad |
| [Marketing overview](skills/marketing-performance-overview/SKILL.md)     | `/mora:marketing-performance-overview` | Organic and paid, per channel, never blended                               |
| [Content performance](skills/content-performance-audit/SKILL.md)         | `/mora:content-performance-audit`      | Which posts worked and what to post next                                   |
| [Content gaps](skills/content-gap-check/SKILL.md)                        | `/mora:content-gap-check`              | What was planned against what went out                                     |
| [Brand brief](skills/brand-brief/SKILL.md)                               | `/mora:brand-brief`                    | A brand and catalogue summary to share                                     |
| [Paid ad copy](skills/paid-ad-copy/SKILL.md)                             | `/mora:paid-ad-copy`                   | Copy, hook variants and a test plan, checked against your brand            |
| [Campaign plan](skills/campaign-plan/SKILL.md)                           | `/mora:campaign-plan`                  | A plan from what you already have, saved to a board when you ask           |
| [LinkedIn B2B plan](skills/linkedin-b2b-campaign-plan/SKILL.md)          | `/mora:linkedin-b2b-campaign-plan`     | Audience, sizing, format and measurement                                   |

In Cowork and Claude Code the plugin also adds four read-only agents for long jobs. The full list of Mora's tools, what
each kind of saving does, and the agents: [docs/tools-and-data.md](docs/tools-and-data.md).

## What Claude can change

Claude only reads until you say otherwise. Saving a brief or an editable Meta ad draft, preparing a LinkedIn post,
scheduling an Instagram, Facebook Page or LinkedIn picture post, and proposing to stop a campaign Mora made each need their own
approval in Mora. Claude never spends money, changes a budget or targeting, or turns a campaign on or off. It doesn't
make pictures or video; those are made in Mora's app. Connecting uses no Mora credits.

## What it sends

The plugin is Markdown and JSON and runs no code on your computer. Claude sends each request to Mora's server at
`app.mora-marketer.com`, signed in over OAuth, for the workspaces you approve. Every place data goes is listed in
[docs/tools-and-data.md](docs/tools-and-data.md#data). Mora's privacy policy:
https://www.mora-marketer.com/legal/privacy-policy

## More

[Setup guide](https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora) ·
[Connection page](https://www.mora-marketer.com/developers/mcp) · [Tools and data](docs/tools-and-data.md) ·
[Architecture](docs/mcp-architecture.md) · [Typed results](docs/mcp-typed-results.md) ·
[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

This repository (https://github.com/mora-marketer/mora-claude-plugin) holds the connector settings and skills. The server runs inside Mora and is not published here.
Support: support@mora-marketer.com.
