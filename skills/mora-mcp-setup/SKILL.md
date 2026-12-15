---
name: mora-mcp-setup
description: Connect Mora to Claude and explain what it can do. Use when someone asks how to set up or sign in to Mora, why Mora's tools are missing, what the Mora plugin does, or whether it can read their brand, ads or results.
argument-hint: "[question about connecting]"
---

# Connect Mora

Mora is an ad and content platform for brands, agencies and founders who run their own Meta, Google and LinkedIn ads. Connected, Claude can read the person's own Mora workspace (brand, products, audiences, posts, paid results and Mora's shared ad library) and write from facts instead of guesses. It never reads anyone else's account.

## If Mora isn't connected yet

When no Mora tools are available (`list_workspaces` is missing), the connector isn't connected. Say so in one line, then give the step for their app:

- **Claude on the web, Desktop or Cowork:** open **Customize** > **Plugins** > **Mora**. Under **Connectors** on that page, select **Connect**. If the plugin isn't installed, add it from Claude's plugin directory (one click, every current tool, older skills), or for the newest skills add Mora AI's marketplace: **Customize** > **Plugins** > **Add** > **Add marketplace**, paste `Mora-AI-Content-Studio/mora-plugins`, then add **Mora**. (Someone who added Mora by hand as a custom connector finds it under **Customize** > **Connectors** instead.)
- **Claude Code:** run `/mcp`, select the Mora server and authenticate. If the plugin isn't installed: `/plugin marketplace add Mora-AI-Content-Studio/mora-plugins`, then `/plugin install mora@mora-ai`.

The first connection opens Mora's sign-in in the browser. Someone with no account creates one there for free and picks **Create workspace and continue**. They tick the workspaces Claude may read and select **Allow**. No API key or token is ever pasted. Then check what's connected: `list_workspaces`, and for the chosen workspace `get_paid_delivery_status`. Say which ad accounts are connected and synced, and run one first report for what is there: the daily-check skill when an ad account is connected, otherwise the brand-brief skill. Then offer three questions from [references/first-prompts.md](references/first-prompts.md) that fit what is connected.

Never invent a brand fact, product or number while Mora isn't connected. Offer general help clearly labelled as not from their account.

## Permissions

The first approval covers reading. Each of these asks again, only when needed: ad reporting (`mora.read.ads`), saving drafts and boards, editing a brief, preparing a Meta ad draft, publishing one approved LinkedIn post, scheduling an approved picture post, and proposing a campaign change. Claude can't spend money, change a budget, or turn a campaign on or off.

## Use it

1. On an account with more than one workspace, call `list_workspaces` and use the one the person names.
2. Before writing anything for the business, call `get_brand_profile` and follow its voice. Run `check_copy` on the draft and fix what it finds.
3. Pick tools by task. `search_tools` ranks them for the request and `describe` gives one tool's full schema. [references/tools.md](references/tools.md) is the quick guide.

Saving is always explicit: `save_board_draft` adds a text brief to a board, `prepare_campaign_ad` saves an editable Meta draft from a picture the workspace already owns, and posts go through an approval link in Mora. Never report a draft as published. This connection does not make pictures or video; ads are made in Mora's app.

## Empty answers

An empty or thin result means the data isn't in this workspace yet, not that the business has nothing to say. Each tool says so in its response. Ask the person or say what's missing. Never fill the gap with something plausible.

## Named prompts

The server offers `ad_account_check`, `search_terms_review`, `competitor_ads`, `marketing_performance_overview`, `marketing_diagnosis` and `write_like_what_worked`. The client decides how they appear (a slash command or a prompt menu).

## Troubleshooting

- **Tools missing:** follow "If Mora isn't connected yet". The address is `https://app.mora-marketer.com/api/mcp?profile=directory`.
- **Everything empty:** the account may be new, or they signed in to a different Mora account. Ask which one they meant.
- **A tool error:** read the message back; it says what to do, such as signing in again.
- **Removing access:** remove the connector in Claude. For a full reset, email support@mora-marketer.com.

Setup guide: https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora
