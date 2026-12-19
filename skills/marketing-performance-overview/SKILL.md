---
name: marketing-performance-overview
description: How a brand's marketing is doing across Meta, Google, LinkedIn and organic posts, from Mora, with each channel reported separately. Use for "how are my ads doing", "how is my marketing performing", "is LinkedIn working", or a spend trend for the last few weeks. Not for an account audit or tired ads (ad-account-check), Google search terms (search-terms-review), or organic posts alone (content-performance-audit).
argument-hint: "[channel or date range]"
---

# Marketing Performance Overview

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Don't invent brand facts or numbers while it's disconnected.

Answer the single most common opening question — "how is my marketing doing right now" — with
one canonical shape: organic and paid reported **separately, per channel, never blended**, the
window stated plainly, and one concrete next step tied to the actual numbers returned. This is
not a data dump of two tool results; it is the synthesized read a marketer would want first.

## Preconditions

- Call `list_workspaces` first on any account that might hold more than one workspace —
  every tool below answers for ONE workspace at a time (its active/default one unless
  `workspace_id`/`workspace_name` is passed), so a question about one client's marketing must never
  accidentally answer with another's.
- `get_paid_campaign_performance` needs the separately consented `mora.read.ads` scope. A fresh
  connection only holds `mora.read`. If the first call returns a step-up failure
  (`insufficient_scope`, asking for `mora.read.ads`), that is expected on a new connection, not a
  hard error — tell the user Mora needs them to approve ad reporting on its own consent line, let
  them re-authorize, then retry the same call once.
- If this MCP host exposes named prompts, prefer invoking the `marketing_performance_overview`
  prompt directly (pass a `provider` argument — `"google-ads"`, `"meta-ads"`, or `"linkedin-ads"`
  — only when the user named one channel; omit it for "all my marketing"). The prompt carries the
  same grounding and non-blending rules this skill describes, so following it is equivalent to the
  procedure below. If the host is tools-only (no prompt support),
  run the procedure below directly.

## Do not use this skill for

- Writing ad copy or a campaign plan — route to `paid-ad-copy` or `campaign-plan`.
- A LinkedIn audience/targeting/format decision for a new campaign — route to
  `linkedin-b2b-campaign-plan`.
- Creating, editing, launching or pausing a campaign, or changing a budget: this connection can't do
  any of that. For a campaign Mora made, `propose_campaign_change` can propose stopping it or switching
  one ad off, with evidence; nothing changes until the owner or an admin approves it in Mora. Say so
  plainly if asked.

## Procedure

1. Call `get_brand_profile` first, so the readout is described in terms the account owner
   actually uses for their own business, not generic marketing language.
2. Call `get_post_performance` for the organic half. This is engagement on published posts —
   likes, comments, shares, saves — never money, and never a stand-in for paid delivery.
3. Call `get_paid_campaign_performance` for the paid half:
   - Omit `provider` (or pass `"all"`) when the user asked about "marketing" broadly. Report each
     connected provider's totals **separately** — Google Ads, Meta Ads, and LinkedIn Ads never get
     summed into one spend or one CTR, and `totals_by_currency` is never summed across currencies
     either.
   - Pass `provider: "linkedin-ads"` when the user named LinkedIn specifically.
   - Cite each connected provider's own `ad_account_id` (from the `campaigns` array) rather than
     saying "your ad account" — an account can hold more than one, per provider, over time.
   - Read `delivery` on each campaign (`last_delivery_date`, `last_synced_at`) before deciding
     whether a spend figure is current. A `null` metric means not reported; a stale
     `last_synced_at` means the number itself may be behind, which is a different problem from no
     data existing at all — say which one it is.
   - Read `connection_health` on each provider summary. An unhealthy connection
     (`connection_health.is_healthy: false`) carries a `reconnect_url` — offer that link rather than
     reporting the gap as zero spend or a working-but-quiet account.
4. If LinkedIn Ads is connected and the user's question touches spend, ROI, or whether a campaign is
   "working," call `get_linkedin_conversion_tracking` before treating any recommendation as
   trackable. A live Insight Tag with zero attached conversion rules can show zero conversions for a
   structural reason that has nothing to do with the campaign — say that explicitly rather than
   reading zero conversions as a performance verdict.
5. State the window plainly. `days` snaps to 7, 30, 90, 180 or 365 and the result says so
   (`window.snapped`); read the resolved `since`/`until` back rather than assuming the number you
   asked for. For "vs last month" or "how did it change", pass `compare_to_previous: true`: the
   `comparison` block carries the change in each metric for the equal window just before. Never
   compute a change yourself from two separate calls, and never claim a comparison the tool did not
   return. For a shape over time (daily, weekly or monthly), call `get_paid_trend` and describe only
   the change that series shows. Organic posts have no trend tool, so say that plainly.
6. Report per channel:
   - **Organic** — from `get_post_performance`: what published, what engaged, and its own `note`
     if the result is empty or thin.
   - **Paid, per provider** — from `get_paid_campaign_performance`'s `providers` array: connected
     or not, campaigns synced, campaigns with delivery. For each connected provider with delivery,
     name the campaign(s) driving spend from the `campaigns` array (ranked by spend already).
7. Coverage caveats — state these every time, briefly, not as a footnote buried at the end:
   - A `null` metric means **not reported**, never zero.
   - `roas` and `cpa` are the provider's own figures. Quote `roas_basis` with every ROAS: a Google
     ROAS on `all_conversions` counts store visits, calls and installs and reads far higher than
     purchases alone. `cpa` exists only for Conversions, Leads and Purchases results.
   - Who a campaign actually reached (LinkedIn seniority, industry, job function, company size and
     country; Meta age, gender, country, placement and device) comes from
     `get_paid_audience_delivery`, not from `get_paid_campaign_performance`. `list_audiences` holds
     hand-written personas, not delivery data. `get_linkedin_campaign_setup` is what a LinkedIn
     campaign was built to reach, not what it reached; never conflate the two.
   - Shopify revenue by channel, first-touch or last-touch, comes from `get_revenue_attribution`,
     each currency reported on its own. It is Mora's attribution, not the ad platforms', so name the model.
   - Organic and paid are reported as two separate figures on purpose. Never combine an engagement
     count with a spend or click number into one blended "performance" figure.
8. Close with **one concrete next step**, tied to what the numbers actually showed — not a list of
   generic options. If nothing connected reported delivery, the next step is to say what's missing
   (no ad account connected, or connected with no delivery in the window) and what to check, not to
   invent a recommendation the data can't support.

## Honest emptiness

- No paid account connected for a requested provider: `get_paid_campaign_performance`'s own `note`
  says so — report exactly that, and do not guess at spend or performance.
- A paid account connected but nothing delivered in the window: its `note` says this can mean new,
  paused, or between billing cycles — never report it as "zero spend" or "campaigns aren't
  working."
- Zero published posts with metrics: say organic has no recorded performance yet, and do not
  invent a content-performance narrative to fill the gap.
- A connection holding only `mora.read` (no ads step-up yet): report organic fully, and say the
  paid half needs the account owner to approve ad reporting — don't silently drop the paid section
  without explaining why it's missing.

## Evidence and answer shape

- Treat a change on fewer than about 10 conversions, or under 1,000 impressions, as noise and say so. A campaign still in the platform's learning phase isn't failing yet.
- Answer in this order: the conclusion, what it means for spend or results, the next step, then **How I got this** with one line per tool call (tool, window, platform).

## Missing data

Write a gap as one of three markers, never as zero or a blank: **not reported** (the platform gives no figure), **not measured** (Mora hasn't synced that window), or **needs ad-reporting approval**. Write for the brand, not "I": agencies forward these answers to clients.
