---
name: campaign-plan
description: This skill should be used when someone asks Claude to plan a campaign, a sale, a new product's first ads or the next ad test for their brand and keep the plan in Mora, or asks to make a Mora board or save a brief to one, including when that save asks for a permission. It plans from the brand, its products and ads other brands run in Mora's ad library, writes the brief with angles and sample copy for Meta, Google and LinkedIn, checks the words against the brand's voice, and saves the brief to a new or existing Mora board. It also reads the brief already on a board and, when asked, revises it or makes a saved draft the working brief. Where the board has a kept angle and an image the workspace confirmed as its own, it can also save one editable Meta ad draft. It does not read ad account results.
---

# Campaign plan

## Before you start

If `find_ads` isn't available in this chat, this plugin's Mora connector isn't connected yet. Say so and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**, then **Connect** under **Connectors**; in Claude Code, `/mcp`). The mora-setup skill has the full steps. Don't invent brand facts while it's disconnected.

## Only saving

When the person gives the brief's content and asks only to save it, skip Gather and Write: call `list_workspaces` and `list_projects` to find the workspace and board, save their words as a short Markdown brief with nothing added, and share the link. Saving adds a new document and leaves the brief already on the board as it is; the person is asking to change that brief only if they say so (see Save the brief to a board, step 4). Their own brief is saved as written and is not run through the copy check, which is for copy Claude writes; any copy Claude writes is always checked before it is saved. Offer a full plan afterwards.

## Gather

1. Call `list_workspaces`. On an account with several, use the one the person names. Keep its `workspace_id`: saving needs it.
2. Call `get_brand_profile`. If it is thin, say which facts are missing and ask for them.
3. Call `list_products` when the plan needs product names, prices or links. If it is empty, read its `note` and ask the person for the product facts. Never invent one.
4. Call `list_projects` to see boards already planned, so the plan doesn't repeat one. When the plan goes onto a board that exists, call `get_board_brief` with its `board_id` first and plan from the working brief and saved documents it returns: keep what is settled there (product, offer, end date, words never to say) and say where the plan differs.
5. Call `find_ads`, then `summarize_ad_patterns` with the same filters, for the category or the competitors named. If the library has nothing for a named brand, offer the lookup in ad-library-research. If it has nothing for the niche, plan from the brand alone and label the angles untested.
6. Read what Mora holds first. Don't hold the plan for inputs: write it with the offer and dates as named placeholders when the person did not give them, and ask at most two questions (offer and dates) in one message at the end. Name every other assumption under **Open inputs**. When the person asked for the plan to be saved, save it with the placeholders; the questions go under **Open inputs**.

## Write the plan

- **Objective, audience, offer and dates.**
- **Two to four angles.** For each: the idea, the brand or product fact behind it, and library ads with a similar angle, quoted with brand, channel and run length. A run length is what the advertiser did, not proof it worked. Readings exist only for some ads; say how many were read.
- **Per channel:** sample Meta, Google and LinkedIn copy for each angle. Leave out a channel the person doesn't use and say why.
- **The first test:** a control and a variant that change one thing. This plugin cannot read results; the person compares them in their ad account.
- **Open inputs:** each default or placeholder you used (offer, dates, channels, call to action) and what the person must decide.
- **Source:** one line: the brand profile, products and ad library in Mora, and today's date as the date read.

Write for a marketer: no field names or tool names in the answer unless the person asks.

Run `check_copy` on every line of copy and fix each banned term, em dash and phrasing finding. A `results_claim` finding stays open until the person confirms the figure is approved proof.

## Save the brief to a board

1. A request to save is the yes: save without asking again. Otherwise show the brief and the board and offer once to save it. Either way, say people with board access will see it, and that saving needs the **Create boards and save draft briefs and storyboards** line on Mora's sign-in page, which starts unticked.
   When the person asked for a new board and a board with a similar name exists, make the new one with a distinct name and mention the other.
2. **New board:** call `create_board` with `workspace_id`, a `name` the person would recognise, and `brief_title` plus `brief_markdown` together. **Existing board:** call `save_board_draft` with that `board_id`, `kind: brief`, a `title` and the `markdown`.
3. Share the `board_url`. `create_board` and `save_board_draft` each add a new document and never change one that is there.
4. **Changing a brief that is already on a board:** when the person asks to change it (tighten a section, fix a line, make a draft the working brief), do not save a second copy. Call `get_board_brief` with the `board_id` (and a `document_id` to read a saved draft), then call `update_board_brief` with `action: revise` for new text, or `action: promote` to make a document the working brief. A revision sends the whole new text with the `saved_at` of the document just read as `base_saved_at`; keep every part the person did not ask to change. A promotion also sends the current working brief as `expected_current_brief`. To change the working brief's product, offer, end date or never-say list, use `action: set_fields` only when the person gave the new value, copying `fields` from what was read. A request to change it is the yes: change it without asking again. Otherwise show the new text and offer once. Then say which document changed and give the `board_url`. This needs its own line, which is separate from the saving line (see the permission step below).
5. **A change refused as out of date** means someone edited the document or the working brief since it was read. Nothing was saved. Read it again with `get_board_brief`, then apply the person's change to the newer text and try once more. When the newer text conflicts with what the person asked for, show both and ask which to keep. Never say the change was saved until a result says so.
6. **A 403 or a refusal asking for permission or approval** is not a failure: the line was not ticked. Don't quote the error code or scope name; name the line: **Create boards and save draft briefs and storyboards** for a new save, **Edit board documents and set the campaign brief** for a change to a brief already on a board. The person reconnects Mora and, on Mora's sign-in page, ticks that line, any other saving line they still want (such as **Save editable Meta ad drafts**) and, with several workspaces, the workspaces, then selects **Allow**. Every saving line starts unticked, and the new approval replaces the old one. If the app opens Mora's sign-in by itself, they tick the same lines there. Then retry the same call once with the same inputs. A Viewer of a chosen workspace is not offered the saving lines on Mora's sign-in page: saving needs an owner, admin or editor of that workspace, so the person asks a workspace admin for editing access or chooses another workspace. A refusal that says the person cannot change briefs in this workspace needs the same. A retried `create_board` with the same name on the same day returns the same board.
7. **The workspace or board is unavailable to this connection:** the workspace was not ticked at sign-in. The person reconnects Mora and ticks it. Don't retry until they have.

## An editable Meta draft, where the board is ready

Only when the person asks for one:

1. Call `list_campaign_ads` on the board and read `angles`. A board made from Claude has none; then say a person must keep an angle on the board in Mora first, and stop.
2. Call `list_campaign_draft_images` with the `workspace_id`. If no image is listed, call it again with that `next_cursor` as `cursor`; if still none, say a workspace owner or admin must confirm a square or 4:5 JPEG or PNG as the brand's own in Mora.
3. Let the person choose the angle and image and confirm the headline, primary text and a Meta call to action (such as Learn more or Shop now).
4. Call `prepare_campaign_ad` with `workspace_id`, `board_id`, `angle_id`, `media_id`, `headline`, `body`, `cta` and a new `request_key`. Share the `editor_url`. After a timeout, retry once with the same key and inputs.
5. A 403 asking for permission means **Save editable Meta ad drafts** was not ticked for this workspace. It is chosen on its own, and **Allow all** does not tick it. The person reconnects Mora and ticks it on Mora's sign-in page, together with **Create boards and save draft briefs and storyboards** if they still want briefs saved (the new approval replaces the old one), and selects **Allow**; then retry with the same key and inputs. A refusal that says the role cannot save drafts needs editing access from a workspace admin.

The draft is a Meta single-image ad. Google and LinkedIn copy stays in the brief.

## What this skill does not do

It does not read ad account results (that is the separate Mora for Paid Ads plugin), make pictures or video, publish, or change a campaign or budget. Claude writes the words here; the picture is made in Mora, from the board.
