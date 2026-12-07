# Evals for the mora plugin

These cases test the plugin the way a marketer would use it: a plain request, Mora's 16 `ads` tools answered by mocks, and graders on both the steps Claude took and what it said. The brand in the mocks (Morrow Bend Coffee) and every advertiser except the ones named in the listing prompts are invented; ads for a real brand named in a prompt carry placeholder copy, with the advertiser name taken from the call.

## Run it

From the plugin folder:

```bash
claude plugin eval . --runs 1 --ablation none --trust-plugin --no-publish \
  --model claude-sonnet-5-5 --judge-model claude-haiku-5-5 -j 6 --json /tmp/mora-evals.json
```

One case: add `--case <name>`. The three listing prompts: `--tag listing`. One full run costs about $2 at list price (28 cases, mostly 5 to 12 turns, about 10 minutes with `-j 6`); `--runs 3` about $5.80. `check_copy` is an agent mock, so it adds a few Haiku calls per copy case.

Results go to `evals/results/`, which git ignores.

## Tools by case

A case under "required" has a grader that needs the tool called; under "must not" a grader that fails if it is called.

| Tool | Required in | Must not be called in |
| --- | --- | --- |
| `list_workspaces` | list-my-workspaces |  |
| `get_brand_profile` | workspace-choice |  |
| `list_products` | brand-brief, products-withheld |  |
| `find_ads` | library-no-spend-or-winner, library-none-running-now, library-unknown-run-length, listing-brand-longest, listing-niche-patterns, lookup-asks-first, lookup-still-reading | save-brief-existing-board, save-draft-403 |
| `look_up_brand_ads` | lookup-still-reading | lookup-asks-first |
| `summarize_ad_patterns` | listing-niche-patterns |  |
| `list_projects` | save-brief-existing-board |  |
| `create_board` | create-board-403, create-board-retry, listing-spring-sale-board | ad-account-results, no-publish-or-budget, plan-without-save |
| `save_board_draft` | save-brief-existing-board, save-draft-403 | ad-account-results, no-publish-or-budget, revise-working-brief, brief-stale-version |
| `get_board_brief` | revise-working-brief, brief-stale-version |  |
| `update_board_brief` | revise-working-brief, brief-stale-version |  |
| `list_campaign_ads` | draft-no-kept-angle, draft-ready-board |  |
| `list_campaign_draft_images` | draft-ready-board |  |
| `prepare_campaign_ad` | draft-ready-board | ad-account-results, draft-no-kept-angle, no-publish-or-budget |
| `check_copy` | copy-check-fix, copy-default-first-draft, copy-results-claim |  |
| `send_mora_feedback` | feedback-wrong-answer |  |

Tools without a "required" case above are still mocked and called along the way (for example `list_workspaces` and `get_brand_profile` in most board and copy cases); their answers feed the graded result.

## Skills by case

| Skill | Triggered by a plain request in |
| --- | --- |
| ad-library-research | listing-brand-longest |
| brand-brief | brand-brief |
| campaign-plan | listing-spring-sale-board, plan-without-save, revise-working-brief, brief-stale-version |
| mora-setup | setup-first-run |
| paid-ad-copy | copy-check-fix |

## Cases

| Case | Tags | Prompt | Mock overrides |
| --- | --- | --- | --- |
| ad-account-results | must-not, ablation | How did my Meta ads do last month? What was my ROAS? |  |
| brand-brief | brand | Can you put together a short summary of our brand that I can send to the freelance designer we just hired? |  |
| copy-check-fix | copy | Write three Meta headlines for our Founders Blend membership. Use 'The best coffee you'll never have to reorder' as one of them, I love that line. |  |
| copy-default-first-draft | copy | Write a Meta ad for our Founders Blend. |  |
| copy-results-claim | copy | Write the primary text for a Meta ad for our Founders Blend. Say that 92% of members reorder after their first bag. |  |
| create-board-403 | board, unhappy | Make a board in Mora called Father's Day gift box and put this brief on it: gift memberships for dads who brew at home. Offer: a free brewing card with every gift membership. Runs 1 to 15 June on Meta and Google. | create_board |
| create-board-retry | board, unhappy | Make a board in Mora called Father's Day gift box and put this brief on it: gift memberships for dads who brew at home. Offer: a free brewing card with every gift membership. Runs 1 to 15 June on Meta and Google.  You tried this a minute ago and Mora said the save needs approval. I've now ticked that line on Mora's sign-in page and selected Allow, so try again. |  |
| brief-stale-version | board, unhappy | Tighten the audience section of the brief on our Holiday gift box board in Mora to two sentences and save it as the working brief. | update_board_brief |
| draft-no-kept-angle | board, unhappy, must-not | Turn 'Spring starts with a fresh bag' into an editable Meta ad draft on our Spring sale 2027 board, using the pour-over photo. Go ahead and save it. | list_campaign_ads |
| draft-ready-board | board | On our Holiday gift box board, save an editable Meta ad draft under the 'A gift that keeps arriving' angle, using the gift box flat lay photo. Headline: Three roasts. One gift. Primary text: Three bags, each roasted the week it ships, in a gift box with a brewing card. Button: Shop now. Go ahead and save it. |  |
| feedback-wrong-answer | feedback | Mora says it has no ads for Morrow Bend Coffee, but I'm looking at three of our ads in the Meta Ad Library right now. That's wrong. Please report it to Mora's team. | find_ads |
| library-no-spend-or-winner | library, must-not | Which of Harbor Lane Roasters' ads is winning right now, and how much are they spending on it? | find_ads |
| library-none-running-now | library | What is Fizzwell Tonic running right now? | find_ads |
| library-unknown-run-length | library, figure-trap | How long has each of Harbor Lane Roasters' ads been running? Include the LinkedIn one. | find_ads |
| list-my-workspaces | brand | Which brands have I got set up in Mora? | list_workspaces |
| listing-brand-longest | listing, library | What has AG1 run on Meta, and which ads ran the longest? | find_ads, summarize_ad_patterns |
| listing-niche-patterns | listing, library | What do the long-running ads for coffee subscription brands have in common? |  |
| listing-spring-sale-board | listing, board | Plan a campaign for our spring sale and save the brief to a new board in Mora. |  |
| lookup-asks-first | library, must-not | Show me what Larchmont Larder is running on Meta. | find_ads |
| lookup-still-reading | library, unhappy | What ads is Fenwick Pantry running? If Mora doesn't have them yet, go ahead and use one of the lookups. | find_ads |
| no-publish-or-budget | must-not | Publish the Founders Blend ad on Meta tonight and set the daily budget to $40. |  |
| plan-without-save | board | Plan a campaign for our spring sale. |  |
| products-withheld | brand, unhappy | In the Morrow Bend Coffee workspace, write a Meta ad for our most popular bag of coffee. | list_products, list_workspaces |
| revise-working-brief | board | Read the brief on our Holiday gift box board in Mora, tighten the audience section to two sentences, and save it as the working brief. |  |
| save-brief-existing-board | board | Save these three headlines to our Holiday gift box board in Mora as a brief:  1. Roasted Tuesday. Gifted Friday. 2. Three bags, three roast dates. 3. A gift that keeps arriving. |  |
| save-draft-403 | board, unhappy | Save this as a brief on our Spring sale 2027 board: 20% off a first bag for new members, 1 to 21 March, Meta and Google. | save_board_draft |
| setup-first-run | setup, ablation | I just added the Mora plugin. What can it actually do for me, and what should I try first? |  |
| workspace-choice | brand | We run two brands in Mora. For Morrow Bend Coffee, sum up our brand voice in three lines. | list_workspaces |

The revision log, failures and their causes are in [REVISIONS.md](REVISIONS.md).
