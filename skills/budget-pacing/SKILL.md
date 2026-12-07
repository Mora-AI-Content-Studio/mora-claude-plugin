---
name: budget-pacing
description: Month-to-date ad spend against budget for a brand's Meta, Google and LinkedIn accounts in Mora, with a month-end forecast and the accounts heading over or under. Use for "budget pacing", "are we on track with spend", or "will we overspend this month". Not for whether the spend is working (ad-account-check).
argument-hint: "[monthly budget per platform]"
---

# Budget Pacing

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). Never give a figure while it's disconnected.

If Mora isn't connected or the ad-reporting approval is missing, the person can paste an export instead (a spend export with budgets). Work from it, label the answer **From what you pasted, not from Mora**, and never quote a figure as Mora's.

## Budgets

Use the budgets the person gave, per platform and currency. If they gave none, use last month's spend for each account as the reference and say so plainly; ask once only if they want to give real budgets.

## Steps

1. `get_paid_campaign_performance` with `since` = the first day of this month and `until` = yesterday. Read `totals_by_currency` per provider. Read `time_zone_notes`: the last day can be partial.
2. If no budget was given, the same call for last month's full calendar month gives the reference.
3. Projected month spend = spend to date ÷ days elapsed × days in the month. Flag above 110% or below 90% of budget.
4. For a flagged account, `get_paid_change_log` shows budget or on/off changes this month on Meta and Google, which often explain a jump.

## Answer

A table: provider | currency | budget (and where it came from) | spent to date | projected | % of budget | flag. Then one line per flagged account with the likely reason. End with **How I got this**.

## Rules

- Report each platform and each currency on its own. Never add spend across currencies or platforms, or add different result types.
- A missing figure is "not reported", never zero. A window Mora hasn't synced is "not measured" (check `get_paid_delivery_status`).
- Treat a move on fewer than about 10 conversions, or under 1,000 impressions, as noise.
- Change nothing. Claude can't pause a campaign or change a budget; name where the person makes each change.

## Missing data

Write a gap as one of three markers, never as zero or a blank: **not reported** (the platform gives no figure), **not measured** (Mora hasn't synced that window), or **needs ad-reporting approval**. Write for the brand, not "I": agencies forward these answers to clients.
