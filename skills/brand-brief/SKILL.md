---
name: brand-brief
description: This skill should be used when someone asks what their brand sells, who it is for or how it sounds, wants a brand brief from Mora to hand to a designer, agency or freelancer, or needs real brand facts on hand before writing ads. It reads the workspace's brand profile and product catalogue in Mora and returns a short brief built only from what Mora holds, saying plainly which facts are missing. Not for ad copy (paid-ad-copy) or a campaign plan (campaign-plan).
---

# Brand brief

## Before you start

If `find_ads` isn't available in this chat, this plugin's Mora connector isn't connected yet. Say so and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**, then **Connect** under **Connectors**; in Claude Code, `/mcp`). The mora-setup skill has the full steps. Don't invent brand facts while it's disconnected.

The brief is the deliverable: a short, factual summary the person can paste into an email, a doc or another prompt. Every fact in it comes from Mora.

## Steps

1. On an account with several workspaces, call `list_workspaces` and use the one the person names.
2. Call `get_brand_profile`: the business, what it sells, who it sells to, and its voice. When it returns a `voice_canon`, that comes first and outranks the other fields.
3. Call `list_products` with no search. If the person asked about one product or range, call it again with `search` rather than filtering by eye.
4. Write the brief with these sections, using only what the tools returned:
   - **Business:** name and one line on what it sells.
   - **Audience:** who it sells to, as Mora states it.
   - **Voice:** quoted or closely paraphrased, with any words to use or avoid.
   - **Products:** title, price (`min_price`) and one short line from the description, for each product returned.
5. Keep it tight. No commentary or marketing language of your own. No field names or tool names in it.
   End with one **Source** line: the brand profile and catalogue in Mora, and today's date as the date read.
6. If the person will reuse it for ad copy, offer to run `check_copy` on any line they plan to publish.

## When something is missing

- **Thin or empty brand profile:** say which facts are not in Mora. A missing profile means brand setup isn't finished in Mora, not that the business has no identity. Suggest finishing it in Mora; don't fill the gap with a guess.
- **No products:** read the `note`. It either says no Shopify catalogue is connected, which does not mean the business sells nothing, or that the catalogue is withheld because this connection covers only some workspaces. Write "No products in Mora" in that section and ask the person for the product facts they want included. Never name a product that didn't come back from the tool.
- **New workspace with nothing in it:** say so in one line, offer to work from facts the person types in (labelled as theirs, not Mora's), and point to the mora-setup skill.

## What this skill does not do

It does not read ad results, audiences or past posts; this plugin has no tools for them. It does not save the brief anywhere. To keep it in Mora, use the campaign-plan skill, which saves a brief to a board. A campaign brief already on a board is a different thing: the campaign-plan skill reads and revises it.
