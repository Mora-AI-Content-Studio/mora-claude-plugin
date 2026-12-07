---
name: mora-setup
description: This skill should be used when someone asks how to connect Claude to Mora AI, why Mora's ad library, brand or board tools are missing, what the Mora AI plugin can do, or what to try first. It covers sign-in, which lines to tick so Claude can save a board, a brief or a Meta ad draft, a first answer from the ad library, and what to do when the workspace has no brand, products or boards yet. It also says plainly what this plugin does not do, such as reading ad account results, which is the separate Mora for Paid Ads plugin.
---

# Connect Mora

Mora turns ads that other brands run into a campaign of on-brand ad drafts for Meta, Google and LinkedIn. With this plugin, Claude can search Mora's shared ad library (Meta, Google, LinkedIn and TikTok), read the person's brand and products in Mora, plan a campaign, save the brief to a board, read and revise a board's brief, and save an editable Meta ad draft where the board is ready for one. No ad account is needed.

## If Mora isn't connected yet

When `find_ads` is not available in the chat, this plugin's connector is not connected. (`list_workspaces` alone does not prove it: the separate Mora for Paid Ads plugin has that tool too.) Say so in one line and give the step for their app:

- **Claude on the web, Desktop or Cowork:** open **Customize** > **Plugins** > **Mora** and select **Connect** under **Connectors**. Install the plugin from Claude's plugin directory first if it isn't there.
- **Claude Code:** run `/mcp`, select the Mora server and authenticate.

Never describe a brand's ads, products or voice from memory while Mora is disconnected. General help is fine when labelled as not from Mora.

## Walk the person through Mora's sign-in

Mora's sign-in opens in the browser. No API key or token is ever pasted.

1. Sign in, or create a free account. A new account selects **Create workspace and continue**.
2. **Choose workspaces:** with one workspace, Mora uses it without asking. With several, tick each brand Claude may use and select **Continue**. Claude cannot see a workspace left unticked.
3. **Review access:** reading the brand, products, boards and the ad library is always included. Every saving line starts unticked, so tick what the person's job needs:
   - To save a campaign plan or brief to a board (for example "Plan a campaign for our spring sale and save the brief to a new board in Mora"): tick **Create boards and save draft briefs and storyboards**.
   - To have Claude revise a brief that is already on a board, or make a saved draft the working brief: tick **Edit board documents and set the campaign brief**. It is separate from the saving line, and a person who only saves new briefs does not need it. Reading a board's brief needs nothing extra.
   - To save an editable Meta ad draft: also tick **Save editable Meta ad drafts**. It sits on its own below the other lines, **Allow all** does not tick it, and changing the workspace choice clears it.
   - To let Claude tell Mora's team when an answer looks wrong: tick **Report answers that look wrong**.
   - **Also read ad reporting** is ticked by default. This plugin does not read ad accounts, so the person may untick it.
   - With a workspace marked **View only** selected, the saving lines are not offered: saving needs an owner, admin or editor.
4. Select **Allow**.

## When a save asks for permission

If `create_board`, `save_board_draft`, `update_board_brief`, `prepare_campaign_ad` or `send_mora_feedback` answers with a 403 or a refusal that asks for a permission or approval, that is not a failure. Name the line to tick, not the error code or scope name: **Edit board documents and set the campaign brief** for `update_board_brief`. The person reconnects Mora (disconnect and connect it again in Claude; in Claude Code, `/mcp`) and, on Mora's sign-in page, ticks the line for this job and every other saving line they still want (for example the board line, the brief-editing line and the ad-drafts line), and with several workspaces the workspaces too. Every saving line starts unticked again, and the new approval replaces the old one. If the app opens Mora's sign-in by itself, they tick the same lines there. They select **Allow**, and then Claude retries the same call once with the same inputs. A Viewer of a chosen workspace is not offered the saving lines: saving needs an owner, admin or editor of that workspace.

If a save says the workspace or board is unavailable to this connection, the workspace was not ticked at sign-in. The person reconnects Mora (remove and connect again) and ticks it.

## First answer

When the person asks what the plugin does, say in the first lines that it needs no ad account: the library, the brand, boards and copy all work without one. Say that the library shows how long each ad ran, which is what the advertiser did, not a sign the ad worked.

1. Call `list_workspaces`. With more than one, ask which brand to use and keep to it. Every save needs its `workspace_id`.
2. Answer something useful straight away from the ad library, which needs nothing set up: `find_ads` for a brand or niche the person named, or `summarize_ad_patterns` for what a category runs. If a named brand has no ads in the library, offer the lookup in ad-library-research, which uses a daily allowance and waits for the person's yes.
3. Then say in one line each what the workspace holds:
   - `get_brand_profile`: thin or empty means brand setup isn't finished in Mora.
   - `list_products`: empty means no Shopify catalogue is connected or, when its `note` says so, that the catalogue is withheld because this connection covers only some workspaces. Ask the person for product facts; never invent one.
   - `list_projects`: no boards yet is normal. A board can be made from Claude.
4. Offer three next questions that fit:
   - Nothing set up: "What has [brand] run on Meta, and which ads ran the longest?" or "What do the long-running ads for [niche] brands have in common?"
   - A brand in Mora: "Give me our brand brief." or "Write five Meta headlines for [product] in our voice."
   - Ready to plan: "Plan a campaign for our spring sale and save the brief to a new board in Mora." Say before it runs that saving needs the **Create boards and save draft briefs and storyboards** line.

The other skills: ad-library-research, brand-brief, campaign-plan and paid-ad-copy. The server also offers the prompt `competitor_ads`.

## What this plugin does not do

- It does not read ad account results, spend, delivery, audiences or tracking. Mora has a separate plugin for that, Mora for Paid Ads (`mora-paid-ads`).
- It does not make pictures or video, publish, schedule, change a campaign or spend money. Ads are made and published in Mora.
- It does not read or post organic social posts.
- It cannot add an angle to a board. A board made from Claude has no kept angle, so an editable ad draft waits until a person keeps one on the board in Mora.

## Troubleshooting

- **Tools missing:** follow "If Mora isn't connected yet". The address is `https://app.mora-marketer.com/api/mcp?profile=ads`.
- **Everything empty:** the account may be new, or they signed in to a different Mora account. Ask which one.
- **A tool error:** read the message back; it says what to do.
- **An answer looks wrong:** with the person's agreement, call `send_mora_feedback` with the tool name, what was expected and what came back. It needs the **Report answers that look wrong** line.
- **Removing access:** remove the connector in Claude. For a full reset, email support@mora-marketer.com.

Setup guide: https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora
