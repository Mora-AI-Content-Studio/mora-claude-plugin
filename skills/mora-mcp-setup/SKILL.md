---
name: mora-mcp-setup
description: Connect Mora to Claude and explain what it can do. Use when someone asks how to set up or sign in to Mora, why Mora's tools are missing, what the Mora plugin does, or whether it can read their brand, ads or results.
argument-hint: "[question about connecting]"
---

# Connect Mora

Mora is an ad and content platform for brands, agencies and founders who run their own Meta, Google and LinkedIn ads. Connected, Claude can read the person's own Mora workspace (brand, products, audiences, posts, paid results and Mora's shared ad library) and write from facts instead of guesses. It never reads anyone else's account.

## If Mora isn't connected yet

When no Mora tools are available (`list_workspaces` is missing), the connector isn't connected. Say so in one line, then give the step for their app:

- **Claude on the web, Desktop or Cowork:** open **Customize** > **Plugins** > **Mora**. Under **Connectors** on that page, select **Connect**. If the plugin isn't installed, add Mora AI's marketplace: **Customize** > **Plugins** > **Add** > **Add marketplace**, paste `mora-marketer/plugins`, then add **Mora** (Claude's plugin directory also lists Mora, with older skills until Claude reviews the new version). (Someone who added Mora by hand as a custom connector finds it under **Customize** > **Connectors** instead.)
- **Claude Code:** run `/mcp`, select the Mora server and authenticate. If the plugin isn't installed: `/plugin marketplace add mora-marketer/plugins`, then `/plugin install mora@mora-ai`.

The first connection opens Mora's sign-in in the browser. Someone with no account creates one there for free and picks **Create workspace and continue**. They tick the workspaces Claude may read and select **Allow**. No API key or token is ever pasted. Then check what's connected: `list_workspaces`, and for the chosen workspace `get_paid_delivery_status`. Say which ad accounts are connected and synced, and run one first report for what is there: the daily-check skill when an ad account is connected, otherwise the brand-brief skill. Then offer three questions from [references/first-prompts.md](references/first-prompts.md) that fit what is connected.

Never invent a brand fact, product or number while Mora isn't connected. Offer general help clearly labelled as not from their account.

## Permissions

The first approval covers reading. Each of these asks again, only when needed: ad reporting (`mora.read.ads`), saving drafts and boards, editing a brief, preparing a Meta ad draft, publishing one approved LinkedIn post, scheduling an approved picture post, and proposing a campaign change. Claude can't spend money, change a budget, or turn a campaign on or off.

## Use it

1. On an account with more than one workspace, call `list_workspaces` and use the one the person names. Pass its exact name as `expect_workspace_name` on every save. A `WORKSPACE_MISMATCH` answer means the save would have landed in another brand and nothing was saved: confirm the workspace with the person, then retry.
2. Before writing anything for the business, call `get_brand_profile` and follow its voice. Run `check_copy` on the words, and `check_social_post` on a Facebook, Instagram or LinkedIn post, which applies the rules Mora uses when it sends. Fix what either finds.
3. Pick tools by task. `search_tools` ranks them for the request and `describe` gives one tool's full schema. [references/tools.md](references/tools.md) is the quick guide.

## Save so the person can find it

Every save is explicit, and every save ends with the person knowing where to look:

- A post: `prepare_linkedin_post` with the board's `board_id` (from `list_projects`) and a `planned_for` time puts the draft in that board's Posts block and on the calendar that day, still a draft.
- A change to a draft that already exists (another day, another board, new words): `update_post_draft` with the `updated_at` from `list_posts`. Find the board with `list_projects` `search` or `post_id`.
- A brief, a storyboard or a note: `save_board_draft` on the board.
- An editable Meta ad: `prepare_campaign_ad`, from a picture the workspace already owns.

Each result carries a `where` line and a link. The save is done when you have told the person that line and given the link. A person approves every post and ad in Mora and presses schedule there; report a draft as a draft. This connection makes no pictures or video; ads are made in Mora's app.

## Empty answers

An empty or thin result means the data isn't in this workspace yet, not that the business has nothing to say. Each tool says so in its response. Ask the person or say what's missing. Never fill the gap with something plausible.

## Named prompts

The server offers `ad_account_check`, `search_terms_review`, `competitor_ads`, `marketing_performance_overview`, `marketing_diagnosis` and `write_like_what_worked`. The client decides how they appear (a slash command or a prompt menu).

## Troubleshooting

- **Tools missing:** follow "If Mora isn't connected yet". The address is `https://app.mora-marketer.com/api/mcp/directory` (the address of Mora AI - Ads and Posts in Claude's connector directory).
- **Everything empty:** the account may be new, or they signed in to a different Mora account. Ask which one they meant.
- **A tool error:** read the message back; it says what to do, such as signing in again.
- **Removing access:** remove the connector in Claude. For a full reset, email support@mora-marketer.com.

Setup guide: https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora
