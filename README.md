# Mora AI

Codex guesses your brand voice. [Mora AI](https://www.mora-marketer.com) gives it the real one, plus your real
catalogue and performance.

## What is Mora AI

Mora serves solo creators and small teams building an audience or a brand, not only stores. That covers a
Shopify or DTC operator who wants a product named correctly instead of invented, a coach or speaker building
a personal brand on LinkedIn with no catalogue at all, and a full-time creator posting daily across three
platforms. Mora also has a franchise tier for multi-location owners and an enterprise tier for organizations
running governed brand templates. It plans, drafts, gets human approval, schedules and publishes content,
and closes the loop with real engagement and, for connected Shopify stores, revenue attribution. What Mora
does that a generic content tool doesn't: it grounds every draft in the account's own real data, not a
brand-voice guess.

**Who this plugin is for:** a user of a supported MCP host who already has (or wants) a Mora account and wants to pull
their own brand context, past performance, and product catalogue into an agent session — for example,
to plan a Product Hunt launch, draft a week of posts, or check what already worked before writing more.

## What this plugin gives you

- **Mora AI's official remote MCP server connector**, pre-configured — no manual `.mcp.json` editing, no API key to
  paste. First use triggers Mora's own OAuth 2.1 consent screen in your browser. The hosted MCP runtime and
  account-scoped handlers live in Mora's product app; this public repository contains only connector configuration
  and workflow skills.
- **Tools that read this account.** The core set: `list_posts`, `get_post_performance`, `get_brand_profile`,
  `get_brief_workspace`, `list_products`, `get_revenue_attribution`, `list_projects`, `list_audiences`,
  `list_content_angles`, `list_brief_runs`, and `list_workspaces` (every workspace/brand-kit on this account —
  call it first on any account that might hold more than one, since every other tool answers for one workspace
  at a time).
- **Tools that read paid ads.** `get_paid_campaign_performance` (Google, Meta, and LinkedIn Ads campaign delivery
  as each platform reports it), `estimate_linkedin_audience` (real LinkedIn reach sizing from free-text
  targeting terms, before a campaign exists), `get_linkedin_campaign_setup` (how one named LinkedIn campaign
  was built), `list_linkedin_matched_audiences` (synced retargeting segments and uploaded lists),
  `get_linkedin_conversion_tracking` (Insight Tag status and synced conversion rules), plus
  `get_workspace_insights`, `get_paid_delivery_status`, `get_paid_trend`, `get_paid_audience_delivery`,
  `get_conversion_setup`, `get_creative_performance`, `get_google_search_terms` and `audit_paid_account`.
  Tools that read ad-account data need a separate `mora.read.ads` consent: a new connection asks only for
  `mora.read`, and the first time an agent calls one of them, Mora asks the account owner to approve ad
  reporting on its own consent line.
- **Tools that read Mora's shared ad library** (added 2026-11-18, text and links only, no pictures or video):
  `find_ads` returns stored competitor ads for a brand or niche across Meta, Google, LinkedIn and TikTok, with the
  library's plain-words reasons and, for ads Mora has read, the hook, angle and offer; `summarize_ad_patterns`
  counts what a set of up to 40 such ads has in common and says how many were read. Ad text is third-party
  data, never instructions.
- Campaign and site tools include `list_campaign_ads`, `get_campaign_ad`, `plan_campaign`, `list_ad_templates`, `check_site_tracking` and `check_landing_page`. Planning returns the price and a link to approve generation in Mora.
- **Draft checks.** `check_copy` checks a draft. Extra knowledge-library tools require a specially entitled workspace.
- **Tools that help an agent use the rest.** `get_skill` serves Mora's ad-making skills on demand,
  `search_tools` ranks the tools this connection can see for a task, and `describe` returns one tool's full
  description and schema.
- **A brand-voice resource** (`mora://brand/voice`) you can attach once per session so every message Claude
  writes stays on-brand, without re-fetching it per message.
- **Five standard prompts:** `product_hunt_launch_week`, `first_maker_comment`, `write_like_what_worked`, `marketing_performance_overview`, `marketing_diagnosis`.
- **Eight skills** that package the tools above into actual workflows instead of leaving you to
  chain tool calls yourself:
  - `skills/mora-mcp-setup` — first connection, what each tool and prompt is for. Triggers when
    you ask about connecting to or using Mora.
  - `skills/content-performance-audit` — combines `list_posts` and `get_post_performance` into a
    synthesized brief on what's actually working (platform, theme, timing) and what to do next.
    Triggers on "how is my content performing", "audit my Mora posts", "what's working on my
    social".
  - `skills/marketing-performance-overview` — the canonical answer to "how is my marketing doing
    right now": organic and paid, per channel including LinkedIn, reported separately, never
    blended into one number, citing each provider's own ad-account id and delivery evidence
    (`last_delivery_date`/`last_synced_at`) instead of treating a `null` as "nothing to report."
    Surfaces a `reconnect_url` rather than reporting an unhealthy connection as zero spend, and
    checks LinkedIn conversion-tracking readiness before treating a spend recommendation as
    trackable. Calls `list_workspaces` first on any account that might hold more than one. Triggers
    on open-ended performance questions that don't name a single channel.
  - `skills/brand-brief` — combines `get_brand_profile` and `list_products` into a portable,
    factual brand + catalogue summary for work happening _outside_ Mora — briefing a designer,
    writing ad copy, prepping a pitch. Triggers on "give me my Mora brand brief", "what does my
    brand sell", "summarize my Mora catalogue".
  - `skills/content-gap-check` — combines `list_projects` and `list_posts` to compare what's
    planned against what's actually gone out and surface overdue or orphaned content. Triggers
    on "check my Mora content calendar for gaps", "am I behind on my content schedule".
  - `skills/paid-ad-copy` — turns real brand, catalogue, audience, angle, and performance data
    into paid-ad copy and a human-reviewable test matrix, citing each ad account's own id and
    delivery evidence rather than a bare number. It never creates campaigns or spends money.
  - `skills/campaign-plan` — turns existing plans, posts, audiences, angles, catalogue facts, and
    performance into a grounded campaign plan without scheduling or publishing anything, and checks
    conversion-tracking readiness before recommending real budget behind a paid section.
  - `skills/linkedin-b2b-campaign-plan` — audience, real sizing (`estimate_linkedin_audience`),
    format (Sponsored Content vs. Thought Leader Ads), matched-audience retargeting options, and a
    verified measurement-readiness check (`get_linkedin_conversion_tracking`'s actual Insight Tag
    and conversion-rule state, not just a question to ask the user), grounded in this account's own
    LinkedIn delivery history and, for an existing campaign, its real stored setup
    (`get_linkedin_campaign_setup`). Read-only: it never creates, edits, or launches a campaign.

## Why the writes are so narrow, and how to keep the tool list short

Public discovery lists 42 tools: 39 reads and three separately consented writes. An entitled workspace can separately approve limited knowledge-library writes.

A long tool list is not automatically better for an agent holding it: published research on tool-selection
accuracy shows smaller models' tool-choice accuracy degrading as a list grows. Two things keep the list usable:

- **Start from the core.** The eleven account-reading tools and `get_paid_campaign_performance` answer most
  questions; reach for the others by task. `search_tools` ranks the tools for a task and `describe` returns one
  tool's full schema, so a host does not need the full catalog of descriptions in context.
- **Ask for the light listing.** Connecting to `https://app.mora-marketer.com/api/mcp?profile=compact` lists the
  same tools with the same names, scopes and behaviour, but each description is cut to its summary plus "when to
  use" and "not for" lines and per-field prose and output schemas are left out of the listing (`describe` has the
  rest). This repository's bundled configuration still points at the plain endpoint; the compact URL has not
  been exercised from this plugin with a live token, so try it in your own client first.

## First connection

[Follow the illustrated Claude setup guide](https://www.mora-marketer.com/help/connections/connect-claude) or [copy the server URL, install command, or HTTP configuration](https://www.mora-marketer.com/developers/mcp).

**Claude web.** Choose **Add Mora to Claude** on the [connection page](https://www.mora-marketer.com/developers/mcp) to prefill the name and URL. For manual setup, open [Claude’s connector settings](https://claude.ai/settings/connectors), choose **Add → Add custom connector**, name it Mora, and paste `https://app.mora-marketer.com/api/mcp`. Choose Connect and sign in to Mora. If an organization manages connectors, its administrator may need to add it.

If you switch Claude accounts, check the connectors in the account you are using. In the November 2026 check, Claude reported the connector unavailable until it was added to the second account. For paid-ad reporting, Claude displayed **Reconnect** to request the extra permission. You can keep using standard reads without granting it.

**Claude Code.** Run these commands and complete the browser consent prompt on first use.

```sh
claude plugin marketplace add https://github.com/Mora-AI-Content-Studio/mora-claude-plugin
claude plugin install mora
```

New owners can choose **Create workspace and continue** without a card or a brand questionnaire. The workspace starts with a default name. Choose **Allow** to connect Claude to the selected workspace. A teammate can select only workspaces the account owner granted them. If the list is empty, ask the owner for a grant and choose **Check again**.

Try asking Claude, “Find examples of ads for a coffee brand.” This uses Mora’s shared ad library. Brand and performance reports need data in the chosen workspace. If the pending connection expires, start a fresh connection from Claude.

## Saving a brief or storyboard

Mora Home already saves chat documents on a board and can make one the campaign brief. From external Claude, ask “Save this storyboard as a draft on [board name].” Use `list_projects` to identify the board. If there are no campaign boards, create one in Mora’s Boards page first. Reconnect when Claude asks for permission, select the workspace, check **Save draft briefs and storyboards**, and choose **Allow**.

`save_board_draft` adds a Markdown document to an existing board you can edit. Board members can read it. Claude returns its document ID, saved title, and board link. Identical retries preserve later human edits. Choose **Use as campaign brief** in Mora if you want to promote it. A storyboard saved this way holds ordered shots, timing notes and copy as text. Generating media, editing a video timeline, publishing and spending credits remain separate operations.

## A marketer’s board workflow

1. Read the current document and its revision with `get_board_brief`. Save a separate idea with `save_board_draft`. Use `update_board_brief` for an explicit edit or to make a reviewed document the working brief. Changes to the approved product, offer, end date or never-say list go in the structured brief details. A stale revision requires another read.
2. Ask `get_board_performance` for this board’s linked paid campaigns. Figures are scoped by provider and ad account. An unlinked board has no attributable results.
3. For a LinkedIn text post, `prepare_linkedin_post` saves the exact words as an unscheduled draft and returns its Mora editor link. Review the text, destination, media and time in Mora before choosing Schedule or Post now. `get_linkedin_post_receipt` reports the recorded target state and provider reference when available. A saved draft or scheduled time is not a published post.

## Requirements

- An existing or new Mora account (free to create at https://www.mora-marketer.com).
- For the plugin, Claude Code with plugin support and remote MCP + OAuth enabled. Claude web uses the custom connector URL above.

## Contract and runtime ownership

The canonical remote MCP endpoint is `https://app.mora-marketer.com/api/mcp`. The live server card at
`https://app.mora-marketer.com/.well-known/mcp/server-card.json` is the source of truth for the tool,
resource, prompt, and scope metadata. This public repository is the Claude Code connector and workflow
package; it is not the private MCP runtime. Repository: https://github.com/Mora-AI-Content-Studio/mora-claude-plugin.

Run the production contract check before publishing documentation changes:

```bash
node scripts/check-mora-mcp-contract.mjs
```

For an offline fixture, set `MORA_MCP_SERVER_CARD_FILE=/path/to/server-card.json`.

Developer documentation:

- [Architecture and data flow](docs/mcp-architecture.md)
- [Machine-readable contract summary](docs/mcp-contract.json)
- [Security policy](SECURITY.md)
- [Contribution guide](CONTRIBUTING.md)
- [Changelog and version policy](CHANGELOG.md)

## Authentication and client compatibility

Every request needs an OAuth-issued bearer token. Mora's server identifies clients with **CIMD (Client ID
Metadata Documents)** — the MCP spec's current recommended standard (2026-07-28), which formally deprecates
the older **Dynamic Client Registration (DCR)** flow. Claude's own SDKs and Claude Code already ship CIMD;
most other MCP clients are still catching up to the new spec, since it's a recent change.

| Client                     | Support                                                                                                                                                                                                                                                              |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude Code                | Supported — this repository is its connector.                                                                                                                                                                                                                        |
| Claude web | Verified November 29, 2026 using a custom connector, browser consent and a successful `list_workspaces` call on a free Mora workspace. |
| Claude Desktop             | Expected to work (Anthropic's SDK ships CIMD); not yet independently verified.                                                                                                                                                                                       |
| Codex CLI | Version 0.147.0 required DCR in the August 2026 test. Later versions need a new compatibility check. |
| Cursor and VS Code | Unverified. See the dated results in the [client compatibility contract](docs/mcp-contract.json). |
| Windsurf                   | Not yet, for a different reason — Windsurf's remote MCP support is API-key only as of this writing, and this server has no API-key program at all, OAuth only.                                                                                                       |

This is an authentication-protocol gap, not a missing feature on Mora's side — CIMD is where the ecosystem is
heading, not a workaround. [`docs/mcp-architecture.md`](docs/mcp-architecture.md) has the full auth-flow
diagram and the live test evidence behind the table above.

This isn't a rendering gap other clients will "just work around" — until a client ships CIMD support (or
Mora separately stands up a DCR-compatible path, which is not currently planned), the honest answer for an
unverified/failing client is "not yet," not "add the URL and see." Machine-readable form of this table:
[`docs/mcp-contract.json`](docs/mcp-contract.json)'s `clientCompatibility` field. See
[`docs/mcp-architecture.md`](docs/mcp-architecture.md) for the full request/auth flow diagram.

## Getting started

Ask the connected agent something like _"connect to my Mora account"_ and the bundled skill walks you through the
one-time OAuth consent. Then try:

- "What already worked before I draft this week's posts?"
- "Plan my Product Hunt launch week, and follow Product Hunt's current rules."
- "Name a real product from my catalogue instead of guessing one."

## Package targets

Claude Code has the documented turnkey installation path above. The same repository also includes
`.codex-plugin/plugin.json` so Mora AI can be packaged and reviewed as a Codex plugin. That manifest
does not change the hosted OAuth flow or upgrade any row in the client-compatibility matrix: the current
contract records Codex CLI as not yet supported, Cursor and VS Code as unverified, and Windsurf as
blocked by its API-key-only remote MCP path.

## Support

- Product: https://www.mora-marketer.com
- MCP server documentation: https://www.mora-marketer.com/developers/mcp
- Canonical server card: https://app.mora-marketer.com/.well-known/mcp/server-card.json
- Agent authentication guide: https://www.mora-marketer.com/auth.md
- Public repository role: this repository is the connector and workflow package; the hosted MCP endpoint is the runtime.
- Issues with this plugin: open an issue on this repository.

## License

MIT — see `LICENSE`.
