---
name: client-portfolio
description: One row per client or brand across every Mora workspace an agency or business has, with the ones that need attention this week. Use for "which of my clients need attention", "check all my clients", or "which brands will overspend this month". Not for one brand in depth (weekly-briefing or ad-account-check).
argument-hint: "[week or month to date]"
---

# Client Portfolio

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). Never give a figure while it's disconnected.

In Cowork and Claude Code, hand this to the portfolio-analyst agent. In chat, follow the steps below.

## Steps

1. `list_workspaces`. Read the ones the person named, otherwise all of them, and say how many.
2. For each workspace: `get_paid_delivery_status`. A disconnected or unsynced account goes under **Not read** with the reason.
3. Then `get_paid_campaign_performance` with `days: 7` and `compare_to_previous: true` (or month to date for pacing).
4. Flag: spend up or down more than 30%, cost per result more than 50% worse than the week before, or spend continuing while results fell to zero (often tracking: `get_conversion_setup`).
5. Only for flagged workspaces, `get_paid_change_log` or `get_paid_trend` to say why.

## Answer

1. One line: workspaces read, window, how many flagged.
2. Table: client | platform | currency | spend | change | key result | flag.
3. Two or three sentences per flagged client, with the figures.
4. **Not read:** workspaces with the reason.
5. **How I got this:** one line per kind of call.

## Rules

- Never put one client's figures in another's row. Each currency and platform on its own.
- Under about 10 conversions is noise. Missing figures are "not reported" or "not measured", never zero.
- Change nothing.
