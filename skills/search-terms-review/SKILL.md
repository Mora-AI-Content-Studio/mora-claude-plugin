---
name: search-terms-review
description: Review the Google Ads search terms that triggered a brand's ads, from Mora, and list the ones worth a look as negative keywords. Use for "what are people searching to find our ads", "where is our Google spend going", "find wasted search terms", or "which negatives should we add". Not for Meta or LinkedIn, or for an account-wide audit (ad-account-check).
argument-hint: "[campaign] [days]"
---

# Search Terms Review

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Never give a figure while it's disconnected.

If Mora isn't connected or the ad-reporting approval is missing, the person can paste an export instead (a Google Ads search terms report). Work from it, label the answer **From what you pasted, not from Mora**, and never quote a figure as Mora's.

This reads the Google Ads account connected in Mora and needs the ad-reporting approval (`mora.read.ads`). If the first call asks for it, say Mora needs that approval to read the ad account, and that it only reads.

## Steps

1. Call `get_google_search_terms` with the campaign the person named, or none for the account, and `days` (default 30).
2. Read `term_history` and `attribution_note` before anything else. Term rows cover only part of campaign spend, and Google counts conversions differently per term than per campaign. Say how much of the spend the terms explain, and that `spend_outside_term_history` is not hidden terms.
3. Report the top terms by spend, each with clicks, conversions and spend in the account's currency.
4. List the review candidates: terms over the spend floor with no conversions. Call them **terms to review**, never waste. For each, say why it may not fit (a different intent, a competitor's name, a job search, a free-version search) or why it may be fine (a research search early in buying). Leave out any term with `already_excluded: true`.
5. Compare each campaign's `campaign_conversions` with its `term_conversions`. A large gap means term-level zeros are weak evidence; say so.
6. If spend moved recently, `get_paid_change_log` for Google shows budget and on/off changes in the same window.

## Output

- One line on the window and how much of spend the terms cover.
- Top terms table.
- Terms to review, each with its reason, as candidates for the person to decide on.
- A suggested negative keyword list, marked as a suggestion to check before adding. Give it as a table the person can paste into Google Ads Editor:

  | Keyword | Match type | Campaign | Why | Spend in window |
  | --- | --- | --- | --- | --- |

  Use exact match for one specific query, phrase match for a group sharing a two or three word phrase, and broad match only for a single word that should never trigger an ad. Suggest adding the five to ten costliest first and checking volume after a week.

Claude can't add negative keywords or change a campaign. The person adds them in Google Ads.

## Evidence and answer shape

- Treat a change on fewer than about 10 conversions, or under 1,000 impressions, as noise and say so. A campaign still in the platform's learning phase isn't failing yet.
- Answer in this order: the conclusion, what it means for spend or results, the next step, then **How I got this** with one line per tool call (tool, window, platform).
