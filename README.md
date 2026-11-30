<p>
  <a href="https://www.mora-marketer.com/developers/mcp">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/header-dark.svg">
      <source media="(prefers-color-scheme: light)" srcset="./assets/header-light.svg">
      <img alt="Mora for Claude. Your real brand, results and ads, inside your agent." src="./assets/header-light.svg" width="600">
    </picture>
  </a>
</p>

# Mora for Claude

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-0.15.1-green.svg)](./CHANGELOG.md)
[![Skills](https://img.shields.io/badge/skills-8-blueviolet.svg)](#skills)
[![Tools](https://img.shields.io/badge/tools-46-0c3a46.svg)](#what-claude-can-do)
[![Setup guide](https://img.shields.io/badge/setup%20guide-help%20center-0c3a46.svg)](https://www.mora-marketer.com/help/connections/connect-claude)

Claude or Codex reads your real brand, posts and ad results from [Mora](https://www.mora-marketer.com), so it writes and plans from facts. You can also approve one exact LinkedIn text post for delivery. Connecting is free.

## Install

### Claude on the web or Desktop

**[Add Mora to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mora&connectorUrl=https%3A%2F%2Fapp.mora-marketer.com%2Fapi%2Fmcp)** fills in the name and address. By hand: **Customize** > **Connectors** > **Add custom connector**, name it Mora and paste:

```text
https://app.mora-marketer.com/api/mcp
```

On Team and Enterprise plans an owner adds the connector first.

### Claude Code

```bash
claude plugin marketplace add https://github.com/Mora-AI-Content-Studio/mora-claude-plugin
claude plugin install mora
```

### Codex

```bash
codex plugin marketplace add Mora-AI-Content-Studio/mora-claude-plugin
codex plugin add mora@mora
codex mcp login mora --scopes mora.read
```

This command requests workspace reads. To save a board draft, run `codex mcp login mora --scopes mora.read,mora.write.drafts` and approve the workspace on Mora’s consent screen.

### Or paste this to Claude Code

```text
Set up Mora for me. Run `claude plugin marketplace add https://github.com/Mora-AI-Content-Studio/mora-claude-plugin`,
then `claude plugin install mora`. If Mora's tools are not listed, ask me to restart. Then call list_workspaces,
wait while I approve Mora in my browser, and tell me which workspaces you can see.
```

## Approve and ask

On Mora's approval screen, tick the workspaces Claude may use. Ad results and each kind of saving are separate approvals. With no workspace yet, choose **Create workspace and continue**.

| Try asking | Needs |
| --- | --- |
| "Find examples of ads for a coffee brand." | Nothing, it reads Mora's shared ad library |
| "What is my brand voice, and what do we sell?" | A brand in Mora |
| "Which posts did best last month?" | Posts in Mora |
| "How is my marketing doing right now?" | Posts, and ad accounts for paid results |
| "Save this storyboard as a draft on my board." | A campaign board and draft-save approval |

## Skills

| Skill | Run in Claude Code | What it does |
| --- | --- | --- |
| [Setup](skills/mora-mcp-setup/SKILL.md) | `/mora:mora-mcp-setup` | First connection and what each tool is for |
| [Brand brief](skills/brand-brief/SKILL.md) | `/mora:brand-brief` | A brand and catalogue summary to share |
| [Content performance](skills/content-performance-audit/SKILL.md) | `/mora:content-performance-audit` | What is working and what to do next |
| [Content gaps](skills/content-gap-check/SKILL.md) | `/mora:content-gap-check` | Planned against what went out |
| [Marketing overview](skills/marketing-performance-overview/SKILL.md) | `/mora:marketing-performance-overview` | Organic and paid, per channel, never blended |
| [Paid ad copy](skills/paid-ad-copy/SKILL.md) | `/mora:paid-ad-copy` | Copy, hook variants and a test plan |
| [Campaign plan](skills/campaign-plan/SKILL.md) | `/mora:campaign-plan` | A plan from what you already have |
| [LinkedIn B2B plan](skills/linkedin-b2b-campaign-plan/SKILL.md) | `/mora:linkedin-b2b-campaign-plan` | Audience, sizing, format and measurement |

## What Claude can do

The server lists 46 tools, including 40 reads, four draft and brief tools, and two for approved LinkedIn publishing.

| Area | Tools |
| --- | --- |
| Brand and workspaces | `get_brand_profile`, `list_workspaces`, `check_copy` |
| Products and audiences | `list_products`, `list_audiences`, `list_content_angles` |
| Posts and plans | `list_posts`, `list_projects`, `get_brief_workspace`, `list_brief_runs`, `get_post_performance`, `get_revenue_attribution` |
| Campaign boards | `list_campaign_ads`, `get_campaign_ad`, `list_campaign_draft_images`, `prepare_campaign_ad`, `list_ad_templates`, `plan_campaign` |
| Board documents | `get_board_brief`, `save_board_draft`, `update_board_brief`, `get_board_performance` |
| LinkedIn posts | `prepare_linkedin_post`, `prepare_linkedin_publication`, `submit_approved_linkedin_publication`, `get_linkedin_post_receipt` |
| Site checks | `check_site_tracking`, `check_landing_page` |
| Paid results | `get_paid_campaign_performance`, `get_workspace_insights`, `get_paid_delivery_status`, `get_paid_trend`, `get_paid_audience_delivery`, `get_creative_performance`, `get_google_search_terms`, `get_conversion_setup`, `audit_paid_account` |
| LinkedIn Ads | `get_linkedin_conversion_tracking`, `get_linkedin_campaign_setup`, `list_linkedin_matched_audiences`, `estimate_linkedin_audience` |
| Ad library | `find_ads`, `summarize_ad_patterns` |
| Helpers | `get_skill`, `search_tools`, `describe` |

Prompts: `product_hunt_launch_week`, `first_maker_comment`, `write_like_what_worked`, `marketing_performance_overview`, `marketing_diagnosis`. Resource: `mora://brand/voice`.

Try asking: “Use my board brief and linked campaign results to suggest three angles for the next test. Show the evidence for each, then save the angle I choose as an editable test brief.” For a video concept, ask for a shot-by-shot storyboard on the same board. A saved brief or storyboard is a text document you can reopen and revise in Mora.

### Saving, and what stays in Mora

- `prepare_campaign_ad` saves an editable Meta single-image ad under a kept angle on a planned campaign board. Choose the board, angle and eligible image, then open the returned editor link to edit the headline and primary text. The CTA is stored with the draft. It requires `mora.write.ad_drafts`. The receipt identifies a local draft. Provider delivery and campaign budget use their own workflows.
- `save_board_draft` adds a text brief or storyboard to a board you can edit.
- `update_board_brief` revises a board document or makes it the working brief. An out-of-date version is refused. Changes to the approved product, offer, end date or never-say list go in the structured brief details.
- `prepare_linkedin_post` saves your exact words as an unscheduled draft. You choose **Schedule** or **Post now** in Mora.
- To publish from Claude or Codex, grant `mora.publish.linkedin` for the selected workspace. Ask the assistant to prepare publication of an existing personal LinkedIn text draft. Open the Mora approval link, check the exact words, profile, public visibility and immediate timing, and approve. Return to the assistant to submit the approval ID. Use the delivery receipt to check the result. Future scheduling, media, and organization pages use the native editor.

`plan_campaign` prices a make; you press **Make** in Mora.

## Works with

| Client | Status |
| --- | --- |
| Claude web | Verified 29 November 2026 |
| Claude Code | Supported, this repository is its plugin |
| Claude Desktop | Expected, not yet verified |
| Codex CLI | 0.171.0 installed the plugin, signed in, listed workspaces and retrieved a skill reference on 29 November 2026 |
| Cursor, VS Code | Not verified |
| Windsurf | Not yet, it needs an API key |

## If something goes wrong

| What you see | What to do |
| --- | --- |
| Workspace access needed | Ask the account owner for a workspace, then **Check again** |
| No Mora tools | Remove the connector, add it again and start a new chat |
| A connector missing after switching Claude accounts | Add it in the account you are using |
| Claude shows **Reconnect** for ad results | Approve the extra permission, or keep using standard reads |

## More

[Setup guide](https://www.mora-marketer.com/help/connections/connect-claude) · [Connection page](https://www.mora-marketer.com/developers/mcp) · [Architecture](docs/mcp-architecture.md) · [Typed results](docs/mcp-typed-results.md) · [Contract](docs/mcp-contract.json) · [Server card](https://app.mora-marketer.com/.well-known/mcp/server-card.json) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

This repository (https://github.com/Mora-AI-Content-Studio/mora-claude-plugin) holds the connector settings and skills. The server runs inside Mora and is not published here. MIT licensed.
