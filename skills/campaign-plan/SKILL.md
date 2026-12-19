---
name: campaign-plan
description: "Plan the next campaign or ad test from a brand's real results in Mora: angles with evidence, a control and a variant, and the metric to watch. Use for \"plan our next campaign\", \"what should we test next\", or a launch plan for a new product."
argument-hint: "[product or goal]"
---

# Campaign Plan

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Don't invent brand facts or numbers while it's disconnected.

Draft a campaign from the selected workspace’s brand, evidence and offer. When the user asks to save it, put the brief on the board they name, or make a new board with `create_board` when they ask for a new one or name one that doesn't exist, and return the saved document link or board link.

## When to use this

Use for a launch plan, content calendar, campaign direction, or a request to decide what to create next.
Do not use it for a single piece of copy, a performance audit, or checking whether an existing plan was
executed. Route those requests to `paid-ad-copy`, `content-performance-audit`, or `content-gap-check`.

**Do not use this skill for:**

- A single piece of copy — route to `paid-ad-copy`.
- "How is my marketing/ads performing right now" — route to `marketing-performance-overview`.
- Whether an existing plan actually got executed — route to `content-gap-check`.
- LinkedIn-specific audience, sizing, or format decisions for a B2B offer — route to
  `linkedin-b2b-campaign-plan`, then fold its output into this plan's paid section.
- For paid campaign setup, scheduling or budget changes, hand off to the relevant editor in Mora.

## Preconditions

- Call `list_workspaces` first on any account that might hold more than one workspace —
  every tool below answers for one workspace at a time.
- If the plan includes a paid component and the user wants it grounded in what has already spent,
  `get_paid_campaign_performance` needs the separately consented `mora.read.ads` scope. A step-up
  failure on first call is expected on a connection that only holds `mora.read` — say Mora needs the
  account owner to approve ad reporting, let them re-authorize, then retry once.

## Procedure

1. Call `get_brand_profile` first. Use it as the factual baseline for the business, voice, audience, and
   offerings.
2. Call `list_projects` and `list_posts` to understand commitments already planned, drafted, scheduled,
   and published. Do not propose a calendar that silently duplicates active work.
3. Call `list_audiences` and `list_content_angles` to choose a target audience and a small set of grounded
   messages. If those results are thin, identify the missing context instead of inventing personas or pain
   language.
4. Call `get_post_performance` when there is published-history data. Use it to prioritize proven themes or
   formats, but do not claim it establishes causation.
5. When the plan has a paid component naming a platform (Google, Meta, or LinkedIn Ads), call
   `get_paid_campaign_performance` with the matching `provider` to ground the paid section in what has
   actually run — real spend and delivery precedent, never an industry-average guess. Cite each
   campaign's own `ad_account_id` and `delivery.last_delivery_date`/`last_synced_at`. A `null` metric
   means not reported, never zero; report its `note` verbatim when a provider is connected but nothing
   delivered, and surface `connection_health.reconnect_url` rather than reporting an unhealthy
   connection's numbers as current. If the paid component targets LinkedIn specifically, route the
   audience/sizing/format decisions to `linkedin-b2b-campaign-plan` and fold its output in here rather
   than reasoning about LinkedIn targeting from this tool alone.
6. Before recommending real budget behind any paid component, check conversion-tracking readiness for
   that platform where this connection can verify it — for LinkedIn, call
   `get_linkedin_conversion_tracking` and read `insightTag.status` and `conversionRules` rather than
   assuming measurement is in place. State each check as verified (cite the field), verified-not-ready,
   or unconfirmed — never silently skip this because the plan is otherwise ready.
7. Call `list_products` only when the campaign needs catalogue facts. Use returned product names, prices,
   and descriptions exactly, or `website_offerings` when the workspace has no store; empty both ways means no
   product facts are on record.
8. Don't hold the plan for inputs. When the objective, time horizon, primary platform, offer or CTA is not
   supplied, write the plan with a stated default or a named placeholder, and ask at most two questions
   (offer and dates) in one message at the end. List every default under **Open inputs**. When the person
   asked for the plan to be saved, save it with the placeholders; the questions go under **Open inputs**.
9. Produce a plan with a specific objective, audience, angle sequence, content inventory, cadence, CTA
   logic, evidence used, and **Open inputs** (each default or placeholder used and what the person decides). Separate recommended organic posts from paid-ad variants; the
   public connection can draft copy but cannot create or manage campaigns.
10. Close with **one concrete next step** the user can act on immediately, tied to what the tools actually
    returned (e.g. the single gap to fill before the plan is buildable, or the first slot to fill given
    what's already scheduled) — not a generic "start posting" line.

## Work the board

Read the current brief with `get_board_brief`. To plan the next test, read the board’s linked campaign results with `get_board_performance` when authorized. Name the reporting window and what the evidence supports. If there is no linked history, start from the product and a customer problem, and label the idea as a hypothesis.

Offer distinct angles grounded in the evidence. For the chosen angle, draft a control and a variant that change one thing, the metric to watch, and the decision the result will inform. On a save request, use `save_board_draft` with `kind: brief` for the proposed test. Return its title, document ID and board link. This creates an editable text document. The person reviews the angle in Mora.

For an explicit revision or promotion, use `update_board_brief` with the version just reviewed. For product, offer, end date or prohibited wording, patch the official fields. On conflict, reread and show what changed.

When the user asks for an editable ad, use `prepare_campaign_ad` on their selected board and an angle the team kept there. Use `list_campaign_draft_images` to find eligible images the workspace already owns and `list_campaign_ads` to identify the board’s kept angles. Show the proposed copy and use the user's selected image. Return the saved ad ID and direct editor link. For an unkept angle, have the user review it in Mora before preparing the ad.

Before saving any brief or ad copy, run `check_copy` on the words and fix what it finds.

## Saving

1. A request to save is the yes: save without asking again. Otherwise show the exact text, the board it goes
   to and the approval it needs, and offer once to save it.
2. A new board: when the person asks for one, or names a board `list_projects` doesn't return, call
   `create_board` first. If a board with a similar name exists, give the new one a distinct name and mention
   the other. Never ask which existing board when they asked for a new one.
3. Call the saving tool once.
4. Report only what the result shows: the saved document or draft, and its link in Mora. Never say it was published or scheduled.
5. If the result says an approval is missing, name that approval and stop. Don't retry.

## Only saving

When the person gives the brief's content and asks only to save it, skip the plan: call `list_workspaces` and
`list_projects` to find the workspace and board (or `create_board` for a new one), save their words as a short
Markdown brief with nothing added, and share the link. Their own brief is saved as written; any copy Claude
writes still goes through `check_copy`. Offer a full plan afterwards.

## Review existing ads

Load `get_skill` with `static-ad-critic` for a picture ad or `video-ad-critic` for a video ad that already exists. For an existing ad, use `list_campaign_ads`, then `get_campaign_ad`. Follow `newer_version_id` to review the current edit. Check `width_px`, `height_px` and `aspect_matches` for each picture. Missing dimensions are unknown. Request picture links only for a requested visual review. `link_status: not_requested` means the caller has metadata only. If a requested link is unavailable, ask for a current export.

This plugin does not make pictures or video. When the person wants new ads made, point them to their board in Mora.

## Quality bar

- Every recommendation must trace to account data, a user-provided goal, or a clearly labeled assumption.
- Do not use a scheduled post as evidence that it was published or performed.
- Do not invent a product, offer, price, audience, metric, landing page, or platform capability.
- Keep the plan useful to a human operator: a concise table or ordered sequence is better than generic
  campaign language.
