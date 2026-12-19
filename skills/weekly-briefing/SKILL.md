---
name: weekly-briefing
description: "A weekly briefing on a brand's marketing in Mora: the one thing to fix this week, what's working, and what to ignore, across Meta, Google and LinkedIn ads and organic posts, against the week before. Use for \"weekly briefing\", \"what should I focus on this week\", or \"marketing summary for Monday\". Not for a deep dive into one campaign (ad-account-check)."
argument-hint: "[focus]"
---

# Weekly Briefing

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). Never give a figure while it's disconnected.

## Steps

1. Paid: `get_paid_campaign_performance` with `days: 7` and `compare_to_previous: true`. Use only the `comparison` it returns for week-on-week changes.
2. Organic: `get_post_performance` with `timeframe_days: 7`. Organic and paid stay separate figures.
3. If a Shopify store is connected, `get_revenue_attribution` with `days: 7`, and name the attribution model.
4. Look for what a single-channel report misses:
   - results rising on a platform while revenue or leads in Mora stay flat, which points at tracking and outranks everything else (`get_conversion_setup`)
   - a platform's share of spend rising faster than its share of results
   - an ad carrying a campaign that is starting to tire (`get_ad_fatigue` for the biggest campaign)

## Answer

1. **The one priority this week:** the single change with the most effect, its evidence, and where the person makes it.
2. **What's working:** two or three things to keep.
3. **What to ignore:** moves that look alarming but are noise (under about 10 conversions) or explained.
4. **How I got this:** one line per call.

## Rules

- Report each platform and each currency on its own. Never add spend across currencies or platforms, or add different result types.
- A missing figure is "not reported", never zero. A window Mora hasn't synced is "not measured" (check `get_paid_delivery_status`).
- Treat a move on fewer than about 10 conversions, or under 1,000 impressions, as noise.
- Change nothing. Claude can't pause a campaign or change a budget; name where the person makes each change.

## Missing data

Write a gap as one of three markers, never as zero or a blank: **not reported** (the platform gives no figure), **not measured** (Mora hasn't synced that window), or **needs ad-reporting approval**. Write for the brand, not "I": agencies forward these answers to clients.
