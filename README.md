# Mora for Claude

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-0.16.2-green.svg)](./CHANGELOG.md)
[![Skills](https://img.shields.io/badge/skills-16-blueviolet.svg)](#skills)
[![Agents](https://img.shields.io/badge/agents-4-blueviolet.svg)](#agents)
[![Tools](https://img.shields.io/badge/tools-57-0c3a46.svg)](#what-claude-can-do)
[![Setup guide](https://img.shields.io/badge/setup%20guide-help%20center-0c3a46.svg)](https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora)
[![Mora AI MCP connector – tool definition quality and endpoint health on Glama](https://glama.ai/mcp/connectors/io.github.Mora-AI-Content-Studio/mora/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Mora-AI-Content-Studio/mora)

Ask Claude what your competitors are running, why your ads cost more this month, or for new hooks in your own voice. Mora gives Claude your real brand, the results from your Meta, Google and LinkedIn ad accounts, and a shared library of other brands' ads, so the answers come from facts instead of guesses.

## What you can ask

- "Why did our Meta cost per purchase go up this month, compared with last month?"
- "Which Google search terms are costing us money without converting? Give me negatives to review."
- "Which of our ads are tired, and which ones are carrying the campaign?"
- "Is our Meta Pixel firing, and does the landing page for this ad match its offer?"
- "What are Glossier and Rhode running right now, and what do their ads have in common?"
- "Who did our LinkedIn campaign actually reach: seniority, industry, company size?"
- "How big is a LinkedIn audience of marketing directors at US software companies?"
- "Write five Meta headlines for our spring sale in our brand voice, and check them before I pick."
- "How is our marketing doing right now, paid and organic, per channel?"
- "Are we on track with this month's ad budget?"
- "Which of my clients need attention this week?"

Claude answers with your own numbers, one platform and one currency at a time, and says what it couldn't measure.

## What it changes, and what it never does

Claude only reads until you say otherwise. It can save a text brief or an editable Meta ad draft, prepare a LinkedIn or Instagram post, or propose stopping a campaign Mora made, and each needs its own approval in Mora first. It never spends money, changes a budget, edits targeting, or turns a campaign on or off in an ad account.

Connecting uses no Mora credits. Mora has a free plan with no card; Core is $199 a month for 3 brands and 5 teammates ([pricing](https://www.mora-marketer.com/pricing)). After you install, open Mora's plugin page (**Customize** > **Plugins** > **Mora**) and select **Connect** under **Connectors**. Sign in or create a Mora account, choose which workspaces Claude may read, and select **Allow**. Claude reads by default and asks again before it saves anything.

## Install

### From Claude's plugin directory

Mora is listed in Claude's plugin directory. **[Open Mora in the directory](https://claude.ai/customize/plugins/id/a747d7f7-be72-4606-94ca-3ffc6e9e8ffe%40anthropic-plugin-directory?via=directory)** and select **Install**. The plugin adds Mora's connector and its sixteen skills to Claude on the web, Desktop and Cowork, plus four agents in Cowork and Claude Code. Claude Code picks it up from the same account.

In Claude Code on its own:

```bash
claude plugin install mora-mora-ai-content-studio@anthropic-plugin-directory
```

The first time Claude uses Mora, your browser opens Mora's sign-in and approval screen. A new account can create its first workspace there.

### Connector only

**[Add Mora to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mora&connectorUrl=https%3A%2F%2Fapp.mora-marketer.com%2Fapi%2Fmcp%3Fprofile%3Ddirectory)** fills in the name and address. By hand: **Customize** > **Connectors** > **Add custom connector**, name it Mora and paste:

```text
https://app.mora-marketer.com/api/mcp?profile=directory
```

On Team and Enterprise plans an owner adds the connector first.

### Claude Code, from this repository

In Claude Code 2.1.275 or later, one step:

```
/plugin install mora --marketplace Mora-AI-Content-Studio/mora-claude-plugin
```

On older versions:

```bash
claude plugin marketplace add https://github.com/Mora-AI-Content-Studio/mora-claude-plugin
claude plugin install mora
```

Install from the directory or from this repository, not both: each adds a server named `mora`.

## Approve and ask

On Mora's approval screen, tick the workspaces Claude may use. Ad results and each kind of saving are separate approvals. With no workspace yet, choose **Create workspace and continue**.

| Try asking | Needs |
| --- | --- |
| "Find examples of ads for a coffee brand." | Nothing, it reads Mora's shared ad library |
| "What is my brand voice, and what do we sell?" | A brand in Mora |
| "Which posts did best last month?" | Posts in Mora |
| "How is my marketing doing right now?" | Posts, and ad accounts for paid results |
| "Save this test brief as a draft on my board." | A campaign board and draft-save approval |

## Skills

| Skill | Run in Claude Code | What it does |
| --- | --- | --- |
| [Setup](skills/mora-mcp-setup/SKILL.md) | `/mora:mora-mcp-setup` | First connection and what each tool is for |
| [Ad library research](skills/ad-library-research/SKILL.md) | `/mora:ad-library-research` | What a brand or niche is running now, and the hooks and offers it shares |
| [Ad account check](skills/ad-account-check/SKILL.md) | `/mora:ad-account-check` | Account health, tired ads and what is carrying a campaign |
| [Daily check](skills/daily-check/SKILL.md) | `/mora:daily-check` | Yesterday against the week, stopped delivery, possible tracking breaks; safe to schedule |
| [Budget pacing](skills/budget-pacing/SKILL.md) | `/mora:budget-pacing` | Month-to-date spend against budget, and the month-end forecast |
| [Client portfolio](skills/client-portfolio/SKILL.md) | `/mora:client-portfolio` | One row per client workspace, with the ones that need attention |
| [Weekly briefing](skills/weekly-briefing/SKILL.md) | `/mora:weekly-briefing` | The one thing to fix this week, what's working, what to ignore |
| [Search terms review](skills/search-terms-review/SKILL.md) | `/mora:search-terms-review` | Google search terms, and the ones worth a look as negatives |
| [Tracking and landing check](skills/tracking-and-landing-check/SKILL.md) | `/mora:tracking-and-landing-check` | Pixels and tags, conversion setup, and whether a landing page backs the ad |
| [Brand brief](skills/brand-brief/SKILL.md) | `/mora:brand-brief` | A brand and catalogue summary to share |
| [Content performance](skills/content-performance-audit/SKILL.md) | `/mora:content-performance-audit` | What is working and what to do next |
| [Content gaps](skills/content-gap-check/SKILL.md) | `/mora:content-gap-check` | Planned against what went out |
| [Marketing overview](skills/marketing-performance-overview/SKILL.md) | `/mora:marketing-performance-overview` | Organic and paid, per channel, never blended |
| [Paid ad copy](skills/paid-ad-copy/SKILL.md) | `/mora:paid-ad-copy` | Copy, hook variants and a test plan |
| [Campaign plan](skills/campaign-plan/SKILL.md) | `/mora:campaign-plan` | A plan from what you already have |
| [LinkedIn B2B plan](skills/linkedin-b2b-campaign-plan/SKILL.md) | `/mora:linkedin-b2b-campaign-plan` | Audience, sizing, format and measurement |

## What Claude can do

The plugin's connection lists 57 tools: 46 reads, one ad-library lookup that spends a daily allowance (`look_up_brand_ads`), and 10 that need their own approval. Five save drafts or boards, two publish a LinkedIn post you approved in Mora, one schedules an Instagram or LinkedIn picture post you approve in Mora, one proposes a campaign change that waits for an owner's approval in Mora, and one sends feedback to Mora's team.

| Area | Tools |
| --- | --- |
| Brand and workspaces | `get_brand_profile`, `list_workspaces`, `check_copy` |
| Products and audiences | `list_products`, `list_audiences`, `list_content_angles` |
| Posts and plans | `list_posts`, `list_projects`, `get_brief_workspace`, `list_brief_runs`, `get_post_performance`, `get_revenue_attribution` |
| Campaign boards | `create_board`, `list_campaign_ads`, `get_campaign_ad`, `list_campaign_draft_images`, `prepare_campaign_ad` |
| Board documents | `get_board_brief`, `save_board_draft`, `update_board_brief`, `get_board_performance` |
| LinkedIn posts | `prepare_linkedin_post`, `prepare_linkedin_publication`, `submit_approved_linkedin_publication`, `get_linkedin_post_receipt` |
| Picture posts and calendar | `check_social_post`, `prepare_social_post`, `get_social_post_approval`, `list_calendar_posts` |
| Site checks | `check_site_tracking`, `check_landing_page` |
| Paid results | `get_campaign_review`, `get_ad_fatigue`, `get_ad_breakdown_results`, `get_paid_change_log`, `get_ad_iteration_diagnosis`, `propose_campaign_change`, `get_paid_campaign_performance`, `get_workspace_insights`, `get_paid_delivery_status`, `get_paid_trend`, `get_paid_audience_delivery`, `get_creative_performance`, `get_google_search_terms`, `get_conversion_setup`, `audit_paid_account` |
| LinkedIn Ads | `get_linkedin_conversion_tracking`, `get_linkedin_campaign_setup`, `list_linkedin_matched_audiences`, `estimate_linkedin_audience` |
| Ad library | `find_ads`, `look_up_brand_ads`, `summarize_ad_patterns` |
| Helpers | `get_skill`, `search_tools`, `describe`, `send_mora_feedback` |

Prompts: `search_terms_review`, `ad_account_check`, `competitor_ads`, `marketing_performance_overview`, `marketing_diagnosis`, `write_like_what_worked`. Resource: `mora://brand/voice`.

Try asking: “Use my board brief and linked campaign results to suggest three angles for the next test. Show the evidence for each, then save the angle I choose as an editable test brief.” A saved brief is a text document you can reopen and revise in Mora.

### Saving, and what stays in Mora

- `prepare_campaign_ad` saves an editable Meta single-image ad under a kept angle on a planned campaign board. Choose the board, an angle already on it (each ad from `list_campaign_ads` carries its angle), and an eligible image, then open the returned editor link to edit the headline and primary text. The CTA is stored with the draft. It requires `mora.write.ad_drafts`. The receipt identifies a local draft. Provider delivery and campaign budget use their own workflows.
- `save_board_draft` adds a text brief to a board you can edit.
- `update_board_brief` revises a board document or makes it the working brief. An out-of-date version is refused. Changes to the approved product, offer, end date or never-say list go in the structured brief details.
- `prepare_linkedin_post` saves your exact words as an unscheduled draft. You choose **Schedule** or **Post now** in Mora.
- To publish from Claude or Codex, grant `mora.publish.linkedin` for the selected workspace. Ask the assistant to prepare publication of an existing personal LinkedIn text draft. Open the Mora approval link, check the exact words, profile, public visibility and immediate timing, and approve. Return to the assistant to submit the approval ID. Use the delivery receipt to check the result. Future scheduling, media, and organization pages use the native editor.

- `create_board` makes an empty campaign board in a workspace you chose, with an optional first draft brief. It uses `mora.write.drafts`.
- `propose_campaign_change` proposes stopping a campaign Mora made, or switching one of its ads off, with the evidence. Nothing changes in the ad account until the owner or an admin approves it in Mora. It uses `mora.propose.ad_changes`.
- `send_mora_feedback` tells Mora's team that an answer looked wrong. Emails and phone numbers are removed first. It uses `mora.write.feedback`.
- `prepare_social_post` prepares one Instagram or LinkedIn picture post or carousel, from public picture links you give, for a set time. It is scheduled only when the person approves it in Mora. It uses `mora.publish.social`. `check_social_post` checks a post against each network's rules and changes nothing.
- `look_up_brand_ads` fetches a named brand's current ads into Mora's shared library when it holds none, at most three a day.

This plugin does not make pictures or video. New ads are made in Mora's app. No tool spends money in an ad account.

## Data

The plugin itself is Markdown and JSON. It runs no code on your computer. Everything goes through Mora's server at `app.mora-marketer.com`, signed in with your Mora account over OAuth, and only for the workspaces you approve.

| What | Where it goes | When |
| --- | --- | --- |
| Your questions' tool calls (workspace, dates, filters) | Mora's server | Each time Claude calls a Mora tool |
| Draft copy you ask Claude to check | Mora's server (`check_copy`) | When Claude checks a draft against your brand |
| Text you ask Claude to save: briefs, board drafts, LinkedIn drafts, Meta ad drafts | Your Mora workspace | Only after you grant that kind of saving |
| A LinkedIn text post you approved in Mora | LinkedIn, through Mora | Only after you approve the exact post in Mora |
| An Instagram or LinkedIn picture post you approved in Mora | Instagram or LinkedIn, through Mora | Only after you approve it in Mora |
| A proposed campaign change | Mora, for the account owner to approve | Nothing changes in the ad account until they approve it |
| A web address you or your ad points to | Mora fetches that one public page (`check_site_tracking`, `check_landing_page`) | When Claude checks tracking or a landing page |
| Targeting terms (locations, job titles, employers) | LinkedIn, through Mora (`estimate_linkedin_audience`) | When Claude sizes a LinkedIn audience |
| Picture links for a post | Mora fetches each picture from the link (`check_social_post`, `prepare_social_post`) | When Claude checks or prepares a picture post |
| A brand name | Mora reads that brand's public ads from the Meta, Google and LinkedIn ad libraries (`look_up_brand_ads`) | Only for a brand you named that Mora's library lacks, at most three a day |
| A note that an answer looked wrong | Mora's team (`send_mora_feedback`), with emails and phone numbers removed | Only when Claude reports a wrong answer |

What comes back is your own account's data: brand, products, posts, plans and paid results from the ad accounts you connected in Mora. Mora's privacy policy: https://www.mora-marketer.com/legal/privacy-policy

## Agents

In Cowork and Claude Code, the plugin adds four read-only agents that Claude can hand a long job to. Each is told to only read, can't run commands or edit files, and returns a readout; Claude asks you before any saving, and every save needs its own approval in Mora.

| Agent | What it does |
| --- | --- |
| `paid-account-analyst` | Reads Meta, Google and LinkedIn results in Mora and returns a per-platform readout with evidence |
| `ad-library-researcher` | Sweeps Mora's ad library for a brand or niche and returns the hooks, offers and formats it shares |
| `copy-checker` | Checks draft ad copy against your brand voice and banned claims before anything is saved |
| `portfolio-analyst` | Reads every client or brand workspace and returns one row each, with the ones that need attention |

## Works with

| Client | Status |
| --- | --- |
| Claude web | Verified 29 November 2026 |
| Claude Code | Supported, this repository is its plugin |
| Claude Desktop | Expected, not yet verified |
| Codex CLI | 0.171.0 installed the plugin, signed in, listed workspaces and retrieved a skill reference on 29 November 2026 |
| Cursor, VS Code | Not verified |
| Windsurf | Not yet, it needs an API key |

## Codex

The same repository is also a Codex plugin, with the same skills and server.

```bash
codex plugin marketplace add Mora-AI-Content-Studio/mora-claude-plugin
codex plugin add mora@mora
codex mcp login mora --scopes mora.read
```

This requests workspace reads. To save a board draft, run `codex mcp login mora --scopes mora.read,mora.write.drafts` and approve the workspace on Mora's consent screen.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| Workspace access needed | Ask the account owner for a workspace, then **Check again** |
| No Mora tools | Remove the connector, add it again and start a new chat |
| A connector missing after switching Claude accounts | Add it in the account you are using |
| Claude shows **Reconnect** for ad results | Approve the extra permission, or keep using standard reads |

## Questions

**Why don't Mora's numbers match Ads Manager?** Check the same dates and the same level (campaign, ad set or ad). Meta and Google days follow the ad account's time zone, so the last day can be partial. Each platform counts its own conversions, so the same sale can appear on two platforms; Mora never adds them together.

**Can Claude change my campaigns?** No. Claude can propose stopping a campaign Mora made, or switching one of its ads off, with the evidence. Nothing changes until the account owner approves it in Mora.

**My accounts use different currencies.** Each stays in its own currency. Mora never converts or adds money across currencies.

**I run ads for several clients.** Give each client its own workspace in Mora and approve the ones Claude may read. Name the client in your question, or Claude asks which one.

**Is the data current?** Mora syncs each connected ad account. Every answer carries its window and when the account last synced; a window Mora hasn't synced reads as "not measured", never zero.

**Does Claude see other companies' ad accounts?** No. The ad library holds other brands' public ads only: the words, the channel and how long each has run. It holds no one's spend or results.

## More

[Setup guide](https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora) · [Connection page](https://www.mora-marketer.com/developers/mcp) · [Architecture](docs/mcp-architecture.md) · [Typed results](docs/mcp-typed-results.md) · [Contract](docs/mcp-contract.json) · [Server card](https://app.mora-marketer.com/.well-known/mcp/server-card.json) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

This repository (https://github.com/Mora-AI-Content-Studio/mora-claude-plugin) holds the connector settings and skills. The server runs inside Mora and is not published here. MIT licensed.
