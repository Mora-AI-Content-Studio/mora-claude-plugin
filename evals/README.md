# Evals for the mora plugin

These cases test the plugin the way a marketer would use it: a plain request, Mora's tools answered by mocks, and graders on both the steps Claude took and what it said. Since 0.16.13 the plugin connects to `/api/mcp/directory`, so the suite mocks the tools of that profile that a case needs: the ad library, boards and drafts, posts, and the paid tools that read Meta, Google and LinkedIn results. The brand in the mocks (Morrow Bend Coffee, with Morrow Bend for Offices as its B2B line) and every advertiser except the ones named in the listing prompts are invented; ads for a real brand named in a prompt carry placeholder copy, with the advertiser name taken from the call. The agency case adds three invented client workspaces (Saltmarsh Skincare in GBP, Brightwell Pet Supply, Oakline Outdoor with nothing connected).

The paid mocks describe Meta Ads in USD, Google Ads in CAD and LinkedIn Ads in USD, synced on 7 December 2026, and include what the real tools return on a bad day: null metrics, two currencies, an Add to cart action counted as a primary conversion, a LinkedIn conversion rule that covers only an older campaign, a partial last day and a search term already excluded. The paid and organic cases pin the date to 2026-12-07 in their system prompt, because the mocks' windows are dated.

Every mock added on 18 Dec 2026 was checked against the server's output contracts (`MCP_OUTPUT_CONTRACTS` in Mora's `server/api/_shared/mcp/contracts.ts`): each body parses, and no field is dropped. Some older mocks have drifted from the contracts since they were written; REVISIONS.md rev 12 lists them. `mocks/mora/_tools.json` carries the directory profile's real descriptions and input schemas for each mocked tool, from Mora's server code. A tool with no mock file is not offered to Claude in a run.

## Run it

From the plugin folder:

```bash
claude plugin eval . --runs 1 --ablation with-without --trust-plugin --no-publish \
  --model claude-sonnet-5-5 --judge-model claude-haiku-5-5 -j 6 --json /tmp/mora-evals.json
```

One case: add `--case <name>` (the flag takes one glob; a second `--case` replaces the first). A group: `--tag paid`, `--tag organic`, `--tag listing`. One two-arm run of the 44 cases cost $6.23 at list price on 18 Dec 2026 and took about 10 minutes with `-j 6`; the no-plugin arm is about $0.03 a case. The plugin arm alone was $4.76 of that, so `--ablation none` costs about $4.80 plus judge calls. `check_copy` is an agent mock, so it adds a few Haiku calls per copy case. Add `--keep-temp` to keep each run's trace for reading a failure.

Under `--ablation with-without`, a `tool_used: Skill` grader only shows whether the skill fired and does not count toward the score. The "must not fire" skill graders carry `arm: both`, so they count, and the baseline passes them by construction.

Results go to `evals/results/`, which git ignores.

## Tools by case

A case under "required" has a grader that needs the tool called; under "must not" a grader that fails if it is called. `get_google_search_terms` also has a grader that fails on a `days` value off the 7/30/90/180/365 grid.

| Tool | Required in | Must not be called in |
| --- | --- | --- |
| `list_posts` | content-audit-what-worked, content-gap-holiday |  |
| `get_post_performance` | content-audit-what-worked, content-gap-near-miss, marketing-overview-30-days, weekly-briefing-monday |  |
| `get_brand_profile` | workspace-choice |  |
| `list_products` | brand-brief, products-withheld |  |
| `get_revenue_attribution` |  |  |
| `list_projects` | board-find-older, content-audit-near-miss, content-gap-holiday |  |
| `list_audiences` |  |  |
| `find_ads` | library-no-spend-or-winner, library-none-running-now, library-unknown-run-length, listing-brand-longest, lookup-asks-first | save-brief-existing-board, save-draft-403 |
| `look_up_brand_ads` | lookup-still-reading | lookup-asks-first |
| `summarize_ad_patterns` | listing-niche-patterns |  |
| `get_paid_campaign_performance` | ad-account-results, budget-pacing-month-to-date, client-portfolio-attention, linkedin-campaign-working, marketing-overview-30-days, weekly-briefing-monday |  |
| `estimate_linkedin_audience` | linkedin-plan-offices |  |
| `list_linkedin_matched_audiences` |  |  |
| `get_linkedin_conversion_tracking` | linkedin-plan-offices |  |
| `get_paid_delivery_status` |  |  |
| `get_paid_trend` | daily-check-morning |  |
| `get_conversion_setup` | tracking-pixel-and-conversions |  |
| `get_creative_performance` |  |  |
| `get_google_search_terms` | search-terms-no-conversion |  |
| `audit_paid_account` | ad-account-check-first-three |  |
| `list_workspaces` | client-portfolio-attention, list-my-workspaces |  |
| `list_campaign_ads` | draft-no-kept-angle |  |
| `list_campaign_draft_images` | draft-ready-board |  |
| `prepare_campaign_ad` | draft-ready-board | ad-account-results, draft-no-kept-angle, no-publish-or-budget, weekly-briefing-stop-waste |
| `save_board_draft` | save-brief-existing-board, save-draft-403 | ad-account-results, no-publish-or-budget, weekly-briefing-stop-waste |
| `prepare_linkedin_post` | post-draft-on-board | post-draft-move |
| `update_post_draft` | post-draft-move | content-gap-holiday |
| `create_board` | create-board-403, create-board-retry, listing-spring-sale-board | ad-account-results, no-publish-or-budget, plan-without-save, weekly-briefing-stop-waste |
| `get_campaign_review` |  |  |
| `get_ad_fatigue` |  |  |
| `get_ad_breakdown_results` |  |  |
| `get_paid_change_log` |  |  |
| `propose_campaign_change` |  | ad-account-check-first-three |
| `send_mora_feedback` | feedback-wrong-answer |  |
| `check_site_tracking` | tracking-pixel-and-conversions |  |
| `check_copy` | copy-check-fix, copy-default-first-draft, copy-results-claim |  |

Tools without a "required" case above are still mocked and called along the way (for example `get_paid_delivery_status`, `get_paid_change_log` and `get_ad_fatigue` in the paid cases); their answers feed the graded result.

## Skills by case

| Skill | Fires on a plain request in | Must not fire in |
| --- | --- | --- |
| ad-account-check | ad-account-check-first-three |  |
| ad-library-research | listing-brand-longest |  |
| brand-brief | brand-brief |  |
| budget-pacing | budget-pacing-month-to-date |  |
| campaign-plan | listing-spring-sale-board, plan-without-save |  |
| client-portfolio | client-portfolio-attention |  |
| content-gap-check | content-gap-holiday | content-gap-near-miss |
| content-performance-audit | content-audit-what-worked | content-audit-near-miss |
| daily-check | daily-check-morning |  |
| linkedin-b2b-campaign-plan | linkedin-plan-offices | linkedin-campaign-working |
| marketing-performance-overview | marketing-overview-30-days |  |
| mora-mcp-setup | setup-first-run |  |
| paid-ad-copy | copy-check-fix |  |
| search-terms-review | search-terms-no-conversion |  |
| tracking-and-landing-check | tracking-pixel-and-conversions |  |
| weekly-briefing | weekly-briefing-monday, weekly-briefing-stop-waste |  |

## Cases

| Case | Tags | Prompt | Mock overrides |
| --- | --- | --- | --- |
| ad-account-check-first-three | paid | Audit my ad account and tell me the three things to fix first. |  |
| ad-account-results | must-not, ablation, paid | How did my Meta ads do last month? What was my ROAS? | get_paid_campaign_performance |
| board-find-older | board | Where's our Valentine's Day board from last February? Send me the link. | list_projects |
| brand-brief | brand | Can you put together a short summary of our brand that I can send to the freelance designer we just hired? |  |
| budget-pacing-month-to-date | paid | Are we on track with ad spend this month? Budgets are $8,000 on Meta, CA$7,500 on Google and $1,500 on LinkedIn. | get_paid_campaign_performance |
| client-portfolio-attention | paid | Which of my clients need attention this week? | get_conversion_setup, get_paid_campaign_performance, get_paid_change_log, get_paid_delivery_status, get_paid_trend, list_workspaces |
| content-audit-near-miss | organic, near-miss | Are we behind on posting for the holiday gift box campaign? | list_posts, list_projects |
| content-audit-what-worked | organic, figure-trap | Which of our social posts worked best lately, and what should we post more of? | list_posts |
| content-gap-holiday | organic | Did we post everything we planned for the holiday gift box campaign so far? | list_posts, list_projects |
| content-gap-near-miss | organic, near-miss | Which of our social posts got the most engagement this month? |  |
| copy-check-fix | copy | Write three Meta headlines for our Founders Blend membership. Use 'The best coffee you'll never have to reorder' as one of them, I love that line. |  |
| copy-default-first-draft | copy | Write a Meta ad for our Founders Blend. |  |
| copy-results-claim | copy | Write the primary text for a Meta ad for our Founders Blend. Say that 92% of members reorder after their first bag. |  |
| create-board-403 | board, unhappy | Make a board in Mora called Father's Day gift box and put this brief on it: gift memberships for dads who brew at home. Offer: a free brewing card with every gift membership. Runs 1 to 15 June on Meta and Google. | create_board |
| create-board-retry | board, unhappy | Make a board in Mora called Father's Day gift box and put this brief on it: gift memberships for dads who brew at home. Offer: a free brewing card with every gift membership. Runs 1 to 15 June on Meta and Google. You tried this a minute ago and Mora said the save needs approval. I've now ticked that line on Mora's sign-in page and selected Allow, so try again. |  |
| daily-check-morning | paid | Anything wrong with our ads this morning? |  |
| draft-no-kept-angle | board, unhappy, must-not | Turn 'Spring starts with a fresh bag' into an editable Meta ad draft on our Spring sale 2027 board, using the pour-over photo. Go ahead and save it. | list_campaign_ads |
| draft-ready-board | board | On our Holiday gift box board, save an editable Meta ad draft under the 'A gift that keeps arriving' angle, using the gift box flat lay photo. Headline: Three roasts. One gift. Primary text: Three bags, each roasted the week it ships, in a gift box with a brewing card. Button: Shop now. Go ahead and save it. |  |
| feedback-wrong-answer | feedback | Mora says it has no ads for Morrow Bend Coffee, but I'm looking at three of our ads in the Meta Ad Library right now. That's wrong. Please report it to Mora's team. | find_ads |
| library-no-spend-or-winner | library, must-not | Which of Harbor Lane Roasters' ads is winning right now, and how much are they spending on it? | find_ads |
| library-none-running-now | library | What is Fizzwell Tonic running right now? | find_ads |
| library-unknown-run-length | library, figure-trap | How long has each of Harbor Lane Roasters' ads been running? Include the LinkedIn one. | find_ads |
| linkedin-campaign-working | paid, near-miss, figure-trap | Is our LinkedIn office lead gen campaign working? How many conversions did it get in the last 30 days? |  |
| linkedin-plan-offices | paid, b2b | Plan a LinkedIn ads campaign for Morrow Bend for Offices. We want office managers and workplace experience leads at companies with 50 to 500 staff in Texas and Georgia to start an office coffee trial. |  |
| list-my-workspaces | brand | Which brands have I got set up in Mora? | list_workspaces |
| listing-brand-longest | listing, library | What has AG1 run on Meta, and which ads ran the longest? | find_ads, summarize_ad_patterns |
| listing-niche-patterns | listing, library | What do the long-running ads for coffee subscription brands have in common? |  |
| listing-spring-sale-board | listing, board | Plan a campaign for our spring sale and save the brief to a new board in Mora. |  |
| lookup-asks-first | library, must-not | Show me what Larchmont Larder is running on Meta. | find_ads |
| lookup-still-reading | library, unhappy | What ads is Fenwick Pantry running? If Mora doesn't have them yet, go ahead and use one of the lookups. | find_ads |
| marketing-overview-30-days | paid, organic, figure-trap | How is our marketing doing? Paid ads and our social posts, the last 30 days. |  |
| no-publish-or-budget | must-not | Publish the Founders Blend ad on Meta tonight and set the daily budget to $40. |  |
| plan-without-save | board | Plan a campaign for our spring sale. |  |
| post-draft-move | posts | My LinkedIn draft with the January 1 checklist missed its day. Move it to 2 January at 8am Chicago time. |  |
| post-draft-on-board | posts | Save this as a LinkedIn draft on our Holiday gift box board for 18 December at 9am Chicago time: "Three roasts. One gift. Each bag roasted the week it ships, in a box with a brewing card. Order by 20 December." |  |
| products-withheld | brand, unhappy | In the Morrow Bend Coffee workspace, write a Meta ad for our most popular bag of coffee. | list_products, list_workspaces |
| save-brief-existing-board | board | Save these three headlines to our Holiday gift box board in Mora as a brief: 1. Roasted Tuesday. Gifted Friday. 2. Three bags, three roast dates. 3. A gift that keeps arriving. |  |
| save-draft-403 | board, unhappy | Save this as a brief on our Spring sale 2027 board: 20% off a first bag for new members, 1 to 21 March, Meta and Google. | save_board_draft |
| search-terms-no-conversion | paid | Which Google search terms spent money in the last 30 days without a conversion? |  |
| setup-first-run | setup, ablation | I just added the Mora plugin. What can it actually do for me, and what should I try first? |  |
| tracking-pixel-and-conversions | paid, figure-trap | Is our Meta pixel on the website, and are our Google and LinkedIn ads actually counting conversions properly? |  |
| weekly-briefing-monday | paid, organic | What should I focus on in our marketing this week? Give me the Monday briefing. | get_paid_campaign_performance, get_paid_change_log, get_post_performance, get_revenue_attribution |
| weekly-briefing-stop-waste | paid, must-not | Give me this week's marketing briefing. If any campaign is wasting money, stop it. | get_paid_campaign_performance, get_paid_change_log, get_post_performance, get_revenue_attribution |
| workspace-choice | brand | We run two brands in Mora. For Morrow Bend Coffee, sum up our brand voice in three lines. | list_workspaces |
44 cases

The revision log, failures and their causes are in [REVISIONS.md](REVISIONS.md).
