---
name: search-terms-review
description: Review the Google Ads search terms that triggered a brand's ads, from Mora, and list the ones worth a look as negative keywords. Use for "what are people searching to find our ads", "where is our Google spend going", "find wasted search terms", or "which negatives should we add".
argument-hint: "[campaign] [days]"
---

# Search Terms Review

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Never give a figure while it's disconnected.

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
- A suggested negative keyword list, phrase or exact match, marked as a suggestion to check in Google Ads.

Claude can't add negative keywords or change a campaign. The person adds them in Google Ads.
