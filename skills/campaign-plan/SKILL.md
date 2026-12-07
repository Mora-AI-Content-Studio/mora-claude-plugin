---
name: campaign-plan
description: This skill should be used when someone asks Claude to plan a campaign, a sale, a new product's first ads or the next ad test for their brand, and to keep the plan in Mora. It plans from the brand, its products and ads other brands run now in Mora's ad library, writes the brief with angles and sample copy for Meta, Google and LinkedIn, checks the words against the brand's voice, and saves the brief to a new or existing Mora board. Where the board has a kept angle and an image the workspace confirmed as its own, it can also save one editable Meta ad draft. It does not read ad account results.
---

# Campaign plan

## Before you start

If `find_ads` isn't available in this chat, this plugin's Mora connector isn't connected yet. Say so and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**, then **Connect** under **Connectors**; in Claude Code, `/mcp`). The mora-setup skill has the full steps. Don't invent brand facts while it's disconnected.

## Gather

1. Call `list_workspaces`. On an account with several, use the one the person names. Keep its `workspace_id`: saving needs it.
2. Call `get_brand_profile`. If it is thin, say which facts are missing and ask for them.
3. Call `list_products` when the plan needs product names, prices or links. If it is empty, read its `note` and ask the person for the product facts. Never invent one.
4. Call `list_projects` to see boards already planned, so the plan doesn't repeat one.
5. Call `find_ads` and `summarize_ad_patterns` for the category or the competitors named. If the library has nothing for a named brand, offer the lookup in ad-library-research. If it has nothing for the niche, plan from the brand alone and label the angles untested.
6. Ask for what is missing: objective, offer, dates, channels and call to action. State any assumption you still make.

## Write the plan

- **Objective, audience, offer and dates.**
- **Two to four angles.** For each: the idea, the brand or product fact behind it, and library ads with a similar angle, quoted with brand, channel and run length. A run length is what the advertiser did, not proof it worked. Readings exist only for some ads; say how many were read.
- **Per channel:** sample Meta, Google and LinkedIn copy for each angle. Leave out a channel the person doesn't use and say why.
- **The first test:** a control and a variant that change one thing. This plugin cannot read results; the person compares them in their ad account.
- **Open decisions** the person must make.

Run `check_copy` on every line of copy and fix each banned term, em dash and phrasing finding. A `results_claim` finding stays open until the person confirms the figure is approved proof.

## Save the brief to a board

1. Show the brief and the board. Say people with board access will see it, and that saving needs the **Create boards and save draft briefs and storyboards** line on Mora's sign-in page, which starts unticked. Ask once.
2. **New board:** call `create_board` with `workspace_id`, a `name` the person would recognise, and `brief_title` plus `brief_markdown` together. **Existing board:** call `save_board_draft` with that `board_id`, `kind: brief`, a `title` and the `markdown`.
3. Share the `board_url`. Each save is a new document; this plugin cannot revise a saved brief or make it the working brief. The person does that in Mora.
4. **A 403 asking for permission** is not a failure: the line was not ticked. Mora's sign-in opens again with every saving line unticked, and the new approval replaces the old one. The person ticks **Create boards and save draft briefs and storyboards**, any other saving line they still want (such as **Save editable Meta ad drafts**) and, with several workspaces, the workspaces, then selects **Allow**. Then retry the same call once with the same inputs. A retried `create_board` with the same name on the same day returns the same board.
5. **The workspace or board is unavailable to this connection:** the workspace was not ticked at sign-in. The person reconnects Mora and ticks it. Don't retry until they have.

## An editable Meta draft, where the board is ready

Only when the person asks for one:

1. Call `list_campaign_ads` on the board and read `angles`. A board made from Claude has none; then say a person must keep an angle on the board in Mora first, and stop.
2. Call `list_campaign_draft_images` with the `workspace_id`. If no image is listed, pass `next_cursor` as `cursor`; if still none, say a workspace owner or admin must confirm a square or 4:5 JPEG or PNG as the brand's own in Mora.
3. Let the person choose the angle and image and confirm the headline, primary text and a Meta call to action (such as Learn more or Shop now).
4. Call `prepare_campaign_ad` with `workspace_id`, `board_id`, `angle_id`, `media_id`, `headline`, `body`, `cta` and a new `request_key`. Share the `editor_url`. After a timeout, retry once with the same key and inputs.
5. A 403 asking for permission means **Save editable Meta ad drafts** was not ticked for this workspace. It is chosen on its own, and **Allow all** does not tick it. The person ticks it on Mora's sign-in page, together with **Create boards and save draft briefs and storyboards** if they still want briefs saved (the new approval replaces the old one), and selects **Allow**; then retry with the same key and inputs. A refusal that says the role cannot save drafts needs editing access from a workspace admin.

The draft is a Meta single-image ad. Google and LinkedIn copy stays in the brief.

## What this skill does not do

It does not read ad account results (that is the separate `mora-paid-ads` plugin), make pictures or video, publish, or change a campaign or budget.
