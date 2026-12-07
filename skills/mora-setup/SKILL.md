---
name: mora-setup
description: This skill should be used when someone asks how to connect Claude to Mora, why Mora's tools are missing, what the Mora plugin can do, or what to try first. It covers sign-in, the workspace and saving approvals, a first answer from the ad library, and what to do when the workspace has no brand, products or boards yet. It also says plainly what this plugin does not do, such as reading ad account results.
---

# Connect Mora

Mora turns ads that brands run now into a campaign of on-brand ad drafts for Meta, Google and LinkedIn. With this plugin, Claude can search Mora's shared ad library (Meta, Google, LinkedIn and TikTok), read the person's brand and products in Mora, plan a campaign, save the brief to a board, and save an editable Meta ad draft where the board is ready for one. No ad account is needed.

## If Mora isn't connected yet

When no Mora tools are available (`list_workspaces` is missing), say so in one line and give the step for their app:

- **Claude on the web, Desktop or Cowork:** open **Customize** > **Plugins** > **Mora** and select **Connect** under **Connectors**. Install the plugin from Claude's plugin directory first if it isn't there.
- **Claude Code:** run `/mcp`, select the Mora server and authenticate.

Mora's sign-in opens in the browser. Someone with no account creates one for free and picks **Create workspace and continue**, ticks the workspaces Claude may use and selects **Allow**. No API key or token is ever pasted.

Never describe a brand's ads, products or voice from memory while Mora is disconnected. General help is fine when labelled as not from Mora.

## What the approval covers

The sign-in asks once for reading, for saving boards and briefs, for saving editable Meta ad drafts, and for sending Mora's team a note when an answer looks wrong. Saving works only in the workspaces the person ticked. If a save answers with a permission or workspace error, tell the person to reconnect Mora and tick the workspace and the saving permission, then stop.

## First answer

1. Call `list_workspaces`. With more than one, ask which brand to use and keep to it.
2. Answer something useful straight away from the ad library, which needs nothing set up: `find_ads` for a brand or niche the person named, or `summarize_ad_patterns` for what a category runs. If a named brand has no ads in the library, offer the lookup in ad-library-research, which uses a daily allowance and waits for the person's yes.
3. Then say in one line each what the workspace holds:
   - `get_brand_profile`: thin or empty means brand setup isn't finished in Mora.
   - `list_products`: empty means no Shopify catalogue is connected or, when its `note` says so, that the catalogue is withheld because this connection covers only some workspaces. Ask the person for product facts; never invent one.
   - `list_projects`: no boards yet is normal. A board can be made from Claude.
4. Offer three next questions that fit:
   - Nothing set up: "What ads is [brand] running right now, and which have run longest?" or "What do the long-running ads for [niche] brands have in common?"
   - A brand in Mora: "Give me our brand brief." or "Write five Meta headlines for [product] in our voice."
   - Ready to plan: "Plan a campaign for our spring sale and save the brief to a new board in Mora."

The other skills: ad-library-research, brand-brief, campaign-plan and paid-ad-copy. The server also offers the prompt `competitor_ads`.

## What this plugin does not do

- It does not read ad account results, spend, delivery, audiences or tracking. Mora has a separate plugin for that, `mora-paid-ads`.
- It does not make pictures or video, publish, schedule, change a campaign or spend money. Ads are made and published in Mora.
- It does not read or post organic social posts.
- It cannot add an angle to a board. A board made from Claude has no kept angle, so an editable ad draft waits until a person keeps one in Mora.

## Troubleshooting

- **Tools missing:** follow "If Mora isn't connected yet". The address is `https://app.mora-marketer.com/api/mcp?profile=ads`.
- **Everything empty:** the account may be new, or they signed in to a different Mora account. Ask which one.
- **A tool error:** read the message back; it says what to do.
- **An answer looks wrong:** with the person's agreement, call `send_mora_feedback` with what was expected and what came back.
- **Removing access:** remove the connector in Claude. For a full reset, email support@mora-marketer.com.

Setup guide: https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora
