---
name: ad-account-check
description: "Find what is wasting spend or wearing out in a brand's Meta, Google and LinkedIn ad accounts, from Mora: account health, tired ads, weak creatives and tracking gaps. Use for \"audit my ad account\", \"which ads are tired\", \"why did my CPA go up on this campaign\", or \"is this campaign worth keeping\". Not for a quick \"how are we doing\" across paid and organic (marketing-performance-overview), Google search terms in depth (search-terms-review), or tracking and landing pages (tracking-and-landing-check)."
argument-hint: "[campaign or platform]"
---

# Ad Account Check

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Never give a figure while it's disconnected.

Every tool here needs the separate ad-reporting approval (`mora.read.ads`). If the first call asks for it, tell the person Mora needs that approval to read their ad accounts, and that it only reads.

## Whole account

Call `audit_paid_account` (one `provider`, or each connected one in turn). Report each check's status, finding and evidence as given. List the `manual` checks as things to look at themselves, and present `nextTests` as ideas to test, not verdicts.

## One campaign

1. Find it with `get_paid_campaign_performance`, then read `get_campaign_review` for its 30-day readouts, ads, target and past changes.
2. **Tired ads:** `get_ad_fatigue`. A band is a reason to look, not a verdict: the thresholds aren't validated on Mora's data yet, so say that when you pass one on. `not_reviewed` is not the same as healthy.
3. **Which ads carry it:** `get_creative_performance` for that campaign. On Meta, `get_ad_breakdown_results` sets each ad's opening line and offer beside its results; quote its `state` and don't rank ads further than it does.
4. **An ad Mora made:** `get_ad_iteration_diagnosis` with the ad's `createdBy.commandId` from the review says whether the hook, the landing page or nothing needs changing.
5. **Cost trend:** `get_paid_trend` for that provider. Describe only the change the series shows.
6. **Who changed what:** `get_paid_change_log` lists budget and on/off changes on Meta and Google, each marked as made by Mora or outside it. LinkedIn isn't watched.
7. **Who it reached:** `get_paid_audience_delivery` with the campaign name, when the question is whether the right people saw it.

## Tracking gaps

Before calling a campaign weak on conversions, check it can count them: `get_conversion_setup` (LinkedIn Insight Tag and rules, Meta Pixels and when they last fired, Google conversion actions and which are primary). Zero conversions on a campaign with no working conversion is a tracking problem, not a performance verdict. The tracking-and-landing-check skill covers the site itself.

## Google search terms

For a Google Search campaign, the search-terms-review skill reads the queries that triggered the ads.

## Rules

- Report each platform and currency on its own. Never add spend across currencies or platforms.
- A missing figure is "not reported", never zero.
- Claude can't pause a campaign or change a budget. For a campaign Mora made, `propose_campaign_change` can propose stopping it or switching one ad off, with the evidence; nothing changes until the owner or an admin approves it in Mora. Ask before proposing.

## Evidence and answer shape

- Treat a change on fewer than about 10 conversions, or under 1,000 impressions, as noise and say so. A campaign still in the platform's learning phase isn't failing yet.
- Answer in this order: the conclusion, what it means for spend or results, the next step, then **How I got this** with one line per tool call (tool, window, platform).

## Missing data

Write a gap as one of three markers, never as zero or a blank: **not reported** (the platform gives no figure), **not measured** (Mora hasn't synced that window), or **needs ad-reporting approval**. Write for the brand, not "I": agencies forward these answers to clients.
