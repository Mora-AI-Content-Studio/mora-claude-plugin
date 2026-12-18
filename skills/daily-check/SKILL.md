---
name: daily-check
description: "A morning check of a brand's Meta, Google and LinkedIn ad accounts in Mora: yesterday against the 7-day average, spend that stopped converting, delivery that stopped, and accounts that need reconnecting. Safe to run as a scheduled morning task. Use for \"daily check\", \"morning check\", or \"anything wrong with my ads today\". Not for a full audit (ad-account-check)."
argument-hint: "[platform or workspace]"
---

# Daily Check

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). Never give a figure while it's disconnected.

This runs without asking questions, so it works as a scheduled task. If several workspaces exist and none is named, check each one and say so at the top. If the ad-reporting approval (`mora.read.ads`) is missing, say that in one line and stop.

## Steps

1. `get_paid_delivery_status` for each connected provider. An account that isn't healthy or hasn't synced in two days goes first in the answer, with its reconnect link if it carries one.
2. `get_paid_trend` with `granularity: "daily"` and `days: 7`, per provider. Compare yesterday with the average of the six days before it: spend, clicks, leads and purchases. Yesterday can be a partial day in the account's time zone; say so when it is.
3. Flag, in this order:
   - Spend that kept going while leads or purchases fell to zero for the last three days, on a provider that normally converts. Call it a possible tracking break, and suggest the tracking-and-landing-check skill.
   - A provider that spent the day before and nothing yesterday.
   - Spend more than 50% above or below the 6-day average.
4. Only for a flagged provider, `get_paid_campaign_performance` with `days: 7` to name the campaign behind it.

## Answer

Open with **All clear** or **Needs a look (N)**. Then a short table (provider, currency, yesterday's spend, 6-day average, results yesterday, flag) and at most three bullets. End with **How I got this**, one line per call.

If the person isn't running this on a schedule yet, offer once: Claude can run this skill every weekday morning as a scheduled task, and it asks nothing mid-run.

## Rules

- Report each platform and each currency on its own. Never add spend across currencies or platforms, or add different result types.
- A missing figure is "not reported", never zero. A window Mora hasn't synced is "not measured" (check `get_paid_delivery_status`).
- Treat a move on fewer than about 10 conversions, or under 1,000 impressions, as noise.
- Change nothing. Claude can't pause a campaign or change a budget; name where the person makes each change.

## Missing data

Write a gap as one of three markers, never as zero or a blank: **not reported** (the platform gives no figure), **not measured** (Mora hasn't synced that window), or **needs ad-reporting approval**. Write for the brand, not "I": agencies forward these answers to clients.
