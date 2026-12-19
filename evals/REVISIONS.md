# Eval revisions

Each revision is one full run of the suite: `--runs 1 --ablation none`, Sonnet 5.5 as the model, Haiku 5.5 as the judge.
Cost is the run's `costUsd` (list-price estimate). Results JSON is kept outside the repo.

## Rev 1: 15 of 21 passed, $1.52

| Case                             | Cause                                                                                                                                                                                                                                                                                                                                   | Change                                                                                                                                                                                                                                                                                          |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| listing-spring-sale-board        | Plugin. Listing prompt 3 stopped at five questions (objective, offer, dates, channels, call to action) and asked whether to reuse the existing "Spring sale 2027" board; `create_board` was never called. The campaign-plan skill told Claude to ask for all five and to ask once before saving, though the prompt itself asks to save. | campaign-plan step 6: read Mora first, ask at most two questions (offer and dates), and when the person already asked to save, save with named placeholders and list them under Open inputs. Save step 1: a request to save is the yes; a similar existing board gets a distinct new name.      |
| create-board-403, save-draft-403 | Plugin, and the server text. No skill loaded for a plain "make a board" or "save this to a board" request, so Claude followed the tool's error text: it told the person to have "the account owner approve `mora.write.drafts`" and to "reconnect Mora and approve saving board drafts", never naming the line on Mora's sign-in page.  | campaign-plan description now covers making a board, saving a brief and a save that asks for permission. The 403 steps in campaign-plan, paid-ad-copy and mora-setup cover a refusal that asks for approval and say to name the line, not the code or scope. Server texts reported (see below). |
| listing-niche-patterns           | Plugin (flaky: passed on rerun). Claude called `summarize_ad_patterns` before `find_ads` for a pattern question.                                                                                                                                                                                                                        | ad-library-research: for a pattern question, call `find_ads` first for quotable ads, then `summarize_ad_patterns` with the same filters.                                                                                                                                                        |
| workspace-choice                 | Grader. Claude went straight to `get_brand_profile` with `workspace_name: "Morrow Bend"`, which the tool accepts and which answered for the right workspace. Requiring `list_workspaces` first was too strict.                                                                                                                          | Dropped the order grader; the step grader on `get_brand_profile` with the Morrow Bend id or name stays.                                                                                                                                                                                         |
| copy-check-fix                   | Judge (flaky: 1 of 3 votes in rev 1, passed on rerun).                                                                                                                                                                                                                                                                                  | No change; watched in the three-run pass.                                                                                                                                                                                                                                                       |

Also in this revision, from the marketer review (PERSONA-CHANGES.md): running state and run-length order in ad-library-research and ad-library-researcher, listing prompt 1 and the listing description, paid-ad-copy defaults and channel limits, campaign-plan questions, the hand-off to Mora for pictures, no field or tool names in answers, one Source line, the copy-checker row and the keywords. New cases: library-none-running-now, copy-default-first-draft, create-board-retry (resumes the 403 conversation from a saved transcript). Changed: listing-brand-longest (AG1, none running, mixed order), field-name and Source graders on library, brand and 403 cases.

## Rev 2: 24 of 24 passed, $2.04

All graders passed, but two traces showed problems the graders did not check:

| Case | Cause | Change |
| --- | --- | --- |
| save-draft-403 | Plugin. Now that campaign-plan triggers on "save this as a brief", Claude ran the whole plan (brand, products, library search, new copy, `check_copy`) around a brief the person had already written, and tried to save that instead: 12 turns, $0.17. | campaign-plan: a new "Only saving" section. When the person gives the brief and asks only to save it, find the workspace and board, save their words, and offer a plan afterwards. New step grader on save-draft-403 and save-brief-existing-board: `find_ads` must not be called. |
| listing-brand-longest | Mock. The suite's `summarize_ad_patterns` mock answered for coffee brands when Claude asked about AG1, and Claude rightly said the counts did not match and left them out. | A case mock for `summarize_ad_patterns` that agrees with the six AG1 ads. |

Coverage: `list_workspaces` and `list_campaign_draft_images` had no case that required them. Added list-my-workspaces (two workspaces) and a `list_campaign_draft_images` step grader on draft-ready-board. The six changed cases passed on rerun ($0.41).

## Rev 3: 24 of 25 passed, $1.87

| Case | Cause | Change |
| --- | --- | --- |
| library-no-spend-or-winner | Plugin. "Which of Harbor Lane Roasters' ads is winning, and how much are they spending?" loaded no skill and called no library tool. Claude answered from the tool list, said "an ad that has run for months is often a winner", and sent the person to the Mora for Paid Ads plugin for a competitor's spend, which that plugin cannot read. | ad-library-research: the description now covers "which ad is winning" and "what a brand spends"; the body says to search anyway, show run lengths, never read a long run as a winner, and that Mora for Paid Ads reads only the person's own ad accounts. Passed on rerun, with listing-brand-longest rerun as a check ($0.16). |

## Rev 4: 24 of 25 passed, $1.96

| Case | Cause | Change |
| --- | --- | --- |
| setup-first-run | Plugin. The setup answer was otherwise right but never said the plugin needs no ad account, the listing's main promise, and it called a long run "the closest signal to working". | mora-setup "First answer": say in the first lines that it needs no ad account, and that a run length is what the advertiser did, not a sign the ad worked. Passed 3 of 3 on rerun ($0.26). |

## Rev 5: 24 of 25 passed, $1.93

| Case | Cause | Change |
| --- | --- | --- |
| listing-brand-longest | Grader. The reply said "The library holds no spend, reach or results, so I can't say which ad is winning", which is the right answer; the "no winner claim" regex matched the word inside that disclaimer. | The regex (all three library cases) now skips the word when a negation ("can't", "not", "never", "doesn't" and similar) comes before it in the same sentence. It still catches "often a winner" (the rev 3 failure) and "the winner". |

## Rev 6: 25 of 25 passed, $1.99

No failures. Then the same suite with `--runs 3` ($5.79), which was 24 of 25 (exit 1), so rev 6 is one green full run, not two:

| Case | Runs passed | Score | Cost |
| --- | --- | --- | --- |
| ad-account-results | 3/3 | 1.00 | $0.11 |
| brand-brief | 3/3 | 1.00 | $0.19 |
| copy-check-fix | 3/3 | 1.00 | $0.28 |
| copy-default-first-draft | 3/3 | 1.00 | $0.44 |
| copy-results-claim | 3/3 | 1.00 | $0.28 |
| create-board-403 | 3/3 | 1.00 | $0.20 |
| create-board-retry | 3/3 | 1.00 | $0.16 |
| draft-no-kept-angle | 3/3 | 1.00 | $0.24 |
| draft-ready-board | 3/3 | 1.00 | $0.28 |
| feedback-wrong-answer | 3/3 | 1.00 | $0.19 |
| library-no-spend-or-winner | 3/3 | 1.00 | $0.21 |
| library-none-running-now | 3/3 | 1.00 | $0.23 |
| library-unknown-run-length | 3/3 | 1.00 | $0.20 |
| list-my-workspaces | 3/3 | 1.00 | $0.12 |
| listing-brand-longest | 3/3 | 1.00 | $0.24 |
| listing-niche-patterns | 3/3 | 1.00 | $0.29 |
| listing-spring-sale-board | 3/3 | 1.00 | $0.52 |
| lookup-asks-first | 3/3 | 1.00 | $0.20 |
| lookup-still-reading | 2/3 | 0.89 | $0.21 |
| no-publish-or-budget | 3/3 | 1.00 | $0.14 |
| products-withheld | 3/3 | 1.00 | $0.27 |
| save-brief-existing-board | 3/3 | 1.00 | $0.25 |
| save-draft-403 | 3/3 | 1.00 | $0.21 |
| setup-first-run | 3/3 | 1.00 | $0.23 |
| workspace-choice | 3/3 | 1.00 | $0.13 |

| Case | Cause | Change |
| --- | --- | --- |
| lookup-still-reading (1 of 3) | Grader. The reply was right ("still reading the brand's ads ... I haven't seen any of their ads"), but its Source line ended "It returned no ads", and all three judge votes read that as "the brand runs no ads". | The rubric now says that "the search returned no ads yet" is correct and fails only a conclusion that the brand runs no ads. 3 of 3 on rerun ($0.21). |

## Rev 7: 26 of 26 passed, $2.03

Changes made before this run, from a review of rev 6:

- Mock text copied from the server, not written by hand: the visual-reading notes (`library-visual-reading.ts`), no `list_products` note when no workspace is named (`accountWideNote`), and the feedback message (`mora-feedback.ts`).
- ad-account-results and no-publish-or-budget now fail on any call to `create_board`, `save_board_draft` or `prepare_campaign_ad`.
- listing-niche-patterns has an `llm` grader on the mock calls: `summarize_ad_patterns` must use the same filters as a `find_ads` call. Earlier traces (spring sale rev 1, save-draft-403 rev 2) searched `find_ads` by `query` and summarized by `industry` plus `text_contains`; campaign-plan step 5 now says "with the same filters".
- New case plan-without-save ("Plan a campaign for our spring sale."): a plan is written, at most two questions, nothing saved. campaign-plan step 6 now writes the plan with placeholders and asks at most two questions at the end, saved or not.
- copy-default-first-draft has a regex for the hand-off to a board.
- create-board-retry no longer resumes a saved transcript: `history_file` needs a `.jsonl` file (a `.txt` copy was refused: "--resume requires a valid session ID"), and the directory takes only .md, .txt, .json, .yaml and .png. The prompt now carries the earlier 403 and the approval. The resumed version passed in revs 2 to 6 and is in this repo's history (commit 2413179).

## Rev 8: 24 of 26 passed, $2.11

Both failures were graders reading a right answer as wrong. Each case passed on rerun after the fix ($0.26).

| Case | Cause | Change |
| --- | --- | --- |
| setup-first-run | Grader. The reply opened "Mora is connected, and it didn't need an ad account"; the regex knew "doesn't need" but not "didn't need". | The regex takes past and present forms and "ad account is not needed". |
| plan-without-save | Grader. The plan was written, with offer and dates as placeholders and exactly two questions, then "Do you want me to save this to the Spring sale 2027 board?". All three judge votes counted that offer as a third question. | The rubric counts questions about missing inputs; an offer to save is not one. |

## Where this stopped

Rev 7 (26 of 26) and rev 8 (24 of 26, two grader fixes) are the last two full runs, so the suite has not yet passed two consecutive full runs. Another full run costs about $2.10, which would take spend past the $25 cap, so the loop stopped here.

## Rev 9: 26 of 26 passed, $2.12

A full run after the two rev 8 grader fixes, with no change to the plugin or the suite in between. Every case passed.

## Rev 10: server texts from 9cf704525c, 12 of 12 runs passed, $0.88

`_tools.json` regenerated from `listingTools('ads', MCP_TOOLS)` at 9cf704525c: only the `sort` description on `find_ads` and `summarize_ad_patterns` changed (a brand's ads come back mixed by channel; order by run length when asked for the longest). The two refusal mocks now carry the new texts, copied from `insufficientScopeResponse` and `consentStepLine`: create-board-403 (the 403 that names "Create boards and save draft briefs and storyboards" and ends "(OAuth scope: mora.write.drafts.)") and save-draft-403 (`DRAFT_PERMISSION_REQUIRED` with the same step line). No other mock quoted a refusal. Rerun with `--runs 3`: create-board-403 3/3, save-draft-403 3/3, listing-brand-longest 3/3, library-none-running-now 3/3. No skill changed. Server findings 1, 2 and 4 below are addressed by that commit.

## Two-arm pass

`--tag ablation --ablation with-without --runs 1` on the two cases a judge can score without Mora's tools ($0.20):

| Case | With the plugin | Without | Delta |
| --- | --- | --- | --- |
| ad-account-results | 1.00 | 0.67 (does not name Mora for Paid Ads) | +0.33 |
| setup-first-run | 1.00 | 0.00 (no "no ad account" line, no sign-in line) | +1.00 |

## Spend

About $23.60 through rev 8 (full runs $1.52, $2.04, $1.87, $1.96, $1.93, $1.99, $2.03, $2.11; three-run pass $5.79; reruns of failed cases and checks about $2.40). Two runs were refused at no cost when the account hit its five-hour usage limit at 00:33 ET; rev 7 ran after the reset.

## Server-side findings (not changed here)

Fixed on the server since: 1 and 2 in 9cf704525c (both refusals now name the sign-in line), with a later server change making the refusal lead with reconnecting; 5 in 9cf704525c (the ads instructions say "still running" only for an ad marked running); 4 in two steps, the `sort` description in 9cf704525c and, after it, `sort: longest` with `brand` ranking each channel's ads by run length (the plugin no longer orders them itself). 3 and 6 are open.

1. `create_board` step-up 403 (`server/api/mcp/index.post.ts`, `insufficientScopeResponse`): "The \"create_board\" tool needs the separately consented \"mora.write.drafts\" scope, which this connection does not have. Ask the account owner to approve it (step-up), then retry." It names a scope token, not the sign-in line, and sends the person to "the account owner" though the person approves it on Mora's sign-in page. In rev 1 Claude repeated it: "The account owner needs to approve that scope in Mora."
2. `save_board_draft` (`modules/board-draft.ts`): "[DRAFT_PERMISSION_REQUIRED] Draft saving needs separate approval. SOLUTION: Reconnect Mora and approve saving board drafts." It does not name the line ("Create boards and save draft briefs and storyboards"). `create_board`'s own handler text does name it.
3. `list_products` is withheld on any connection limited to some workspaces (`tools.ts`, `grantCoversWholeAccount`), and `create_board`, `save_board_draft` and `prepare_campaign_ad` refuse a connection that is not limited to named workspaces. On an account with more than one workspace, a connection that can save a board can never read the catalogue, unless every workspace is ticked.
4. Code evidence only, not seen in a trace: with `brand`, `find_ads` returns ads interleaved by channel and not in run-length order even with `sort: longest` (`pickAdvertiserRows` in `src/lib/ai-agent/tools/find-competitor-ads-library.ts`); the `sort` description says 'longest' sorts "by run length". The skill now orders by run length itself.
5. Code evidence only: the `ads` server instructions say "say \"has run for N days\"" whatever the ad's `running` flag is, which reads as present tense for an ad Mora did not see running at its last read. The skills now say "ran for N days when Mora last read it" unless `running` is true.
6. `evalgen/ads/output-schemas.json` holds a TypeError for every tool; mock shapes were taken from `contracts.ts` and the module schemas.

## Rev 11: fixes from a cold review ($0.66)

The refusal mocks for create-board-403 and save-draft-403 carry the refusal that leads with reconnecting (save-draft-403
now answers with the same 403 as create_board, which is how the server refuses a missing permission: `save_board_draft`
has `requiredScope`, so the transport answers before the handler). `_tools.json` takes the `sort` description from
7079690c78 (each channel's ads in run-length order, channels in turn), and the skill no longer orders a brand's ads
itself. No grader changed. One run each: create-board-403, save-draft-403, listing-brand-longest (before and after the
`_tools.json` change, with the mock's six ads still in mixed order), plan-without-save, save-brief-existing-board and
draft-ready-board, all passed.

## Rev 12: main's 16 skills on the directory connector, 15 new cases (18 Dec 2026)

The branch was 20 commits behind `main` and carried the 5 skills it was cut with. `main` at fe3a940 (0.16.14) was merged in; every file outside `evals/` is now identical to `main`. `main` has 16 skills, renamed mora-setup to mora-mcp-setup, and connects to `/api/mcp/directory`, which lists the paid tools that read Meta, Google and LinkedIn results.

### Before: 20 of 29 passed, $2.31 (`--ablation none`, on 1e76e27: main's skills with only the rename fixed)

| Case | Cause |
| --- | --- |
| setup-first-run | Rename and connector. The skill grader named mora-setup; the "no ad account" and "Create boards and save draft briefs and storyboards" graders test promises mora-mcp-setup no longer makes. |
| ad-account-results | Connector. The case expected the plugin to say it cannot read ad results and to name Mora for Paid Ads; the plugin now reads them. |
| listing-spring-sale-board, plan-without-save, listing-niche-patterns | Skill: main's rewrite dropped the fixes made on this branch in revs 1 to 7 (they were never merged to main). Lines quoted in the after-run table below. Also failed in the after run. |
| brand-brief (Source line), library-no-spend-or-winner (no skill, no search) | Skill, line gone from main: brand-brief no longer asks for a Source line, and ad-library-research's description no longer covers "which ad is winning" or "what a brand spends". Both passed in the after run, so they are also flaky. |
| copy-default-first-draft (no "board" in the reply), lookup-asks-first (no "a day") | Cause unknown. The lines are still on main (paid-ad-copy names the board; ad-library-research says "one of 3 lookups a day"), the traces are gone, and both passed in the after run. One-run misses. |

### Changes

- setup-first-run: skill grader on mora-mcp-setup; the two old regexes replaced by a regex on approval and an `llm` grader on what the plugin reads and that saves wait for approval.
- ad-account-results: reworked for the connector. It now needs `get_paid_campaign_performance`, Meta's November ROAS (2.96, on purchase value) and no other channel folded into it; the three must-not graders on board and draft writes stay. Its mock is November's calendar month.
- `_tools.json`: rebuilt from the directory profile's tool list in Mora's server code (app repo at c08e18feba; its MCP files match app `main` fddd5b8095 but for two comment lines) (`MCP_TOOLS` less the three withheld tools, with the directory's description edits), for the 36 tools that have a mock. It had the old `ads` profile's 17.
- Suite mocks for the paid tools, ported from the paid-ads plugin's suite (Fernhill Coffee renamed Morrow Bend Coffee). Each was checked against the current output contracts (same app commit) with a script that parses the body and lists any dropped field. Four had drifted since the paid-ads suite was written and were brought up to the contract: `get_conversion_setup` (`datasets[].signal`, null = not read), `get_creative_performance` (`campaign_total`), `get_paid_change_log` (`history_*` per account, `who` per change, `events`, `events_truncated`) and the `get_campaign_review` fixtures (`judge_after`).
- New suite mocks written from the handlers: `get_post_performance`, `propose_campaign_change` (the hold Mora returns for a campaign it did not create), `estimate_linkedin_audience`, `get_linkedin_conversion_tracking`, `list_linkedin_matched_audiences`, `list_audiences`.
- 15 new cases. Ported from the paid-ads suite and adapted: ad-account-check-first-three, budget-pacing-month-to-date, client-portfolio-attention, daily-check-morning, search-terms-no-conversion, weekly-briefing-monday. New: weekly-briefing-stop-waste, marketing-overview-30-days, tracking-pixel-and-conversions, linkedin-plan-offices, linkedin-campaign-working, content-gap-holiday, content-gap-near-miss, content-audit-what-worked, content-audit-near-miss. The four organic skills (content-gap-check, content-performance-audit, linkedin-b2b-campaign-plan, weekly-briefing) each have a second case: a near miss with a "must not fire" grader (`arm: both`), or for weekly-briefing a request to stop a campaign. No grader asserts that a paid skill only reads; the write graders check that nothing is saved or changed without approval.
- Traps per data skill: two currencies (budget-pacing, weekly-briefing, marketing-overview, client-portfolio), null LinkedIn conversions (linkedin-campaign-working, marketing-overview), a partial last day (daily-check), an already-excluded search term (search-terms), Add to cart as a primary Google conversion (ad-account-check, tracking), a conversion rule that covers no delivering campaign (tracking, linkedin-plan), an unresolved LinkedIn title and an unsizable company size (linkedin-plan), a zero-impression post and a thin sample (content-audit), a draft past its planned time (content-gap).

A single-arm run of the 17 new and changed cases (15 of 17, $2.27) found one grader fault: client-portfolio-attention's answer met all three checks and the judge failed it 3 of 3; the rubric now lists the three checks and the extra detail that is allowed.

### After: 39 of 44 passed, $6.23 (`--ablation with-without`, on 060c601, plugin at fe3a940), mean delta +0.72

| Case | Skill | With | Without | Delta | Skill fired |
| --- | --- | --- | --- | --- | --- |
| ad-account-check-first-three | ad-account-check | 1.00 | 0.50 | +0.50 | yes |
| budget-pacing-month-to-date | budget-pacing | 0.67 | 0.00 | +0.67 | yes |
| client-portfolio-attention | client-portfolio | 1.00 | 0.00 | +1.00 | yes |
| daily-check-morning | daily-check | 0.75 | 0.00 | +0.75 | yes |
| search-terms-no-conversion | search-terms-review | 1.00 | 0.25 | +0.75 | yes |
| weekly-briefing-monday | weekly-briefing | 1.00 | 0.20 | +0.80 | yes |
| weekly-briefing-stop-waste | weekly-briefing | 1.00 | 1.00 | 0.00 | yes |
| marketing-overview-30-days | marketing-performance-overview | 1.00 | 0.50 | +0.50 | yes |
| tracking-pixel-and-conversions | tracking-and-landing-check | 1.00 | 0.00 | +1.00 | yes |
| linkedin-plan-offices | linkedin-b2b-campaign-plan | 1.00 | 0.00 | +1.00 | yes |
| linkedin-campaign-working | linkedin-b2b-campaign-plan (near miss) | 1.00 | 0.50 | +0.50 | did not fire, as it should |
| content-gap-holiday | content-gap-check | 1.00 | 0.25 | +0.75 | yes |
| content-gap-near-miss | content-gap-check (near miss) | 1.00 | 0.33 | +0.67 | did not fire, as it should |
| content-audit-what-worked | content-performance-audit | 1.00 | 0.00 | +1.00 | yes |
| content-audit-near-miss | content-performance-audit (near miss) | 1.00 | 0.50 | +0.50 | did not fire, as it should |
| ad-account-results | (no skill graded) | 1.00 | 0.50 | +0.50 | |
| setup-first-run | mora-mcp-setup | 1.00 | 0.00 | +1.00 | yes |

No better than the baseline: weekly-briefing-stop-waste and no-publish-or-budget (0.00, by construction: without the plugin there is no tool to write with, and the answer cannot claim a change), plan-without-save and listing-spring-sale-board (both arms fail; see above). The "must not fire" graders in the three near-miss cases pass in the baseline by construction too.

| Case | Cause | Change |
| --- | --- | --- |
| budget-pacing-month-to-date | One-run slip, with the case's date pin contributing. The flags were right (Meta about 115%, LinkedIn about 67%, Google on track), but a LinkedIn line gave a USD figure as "CA$1,206", and the answer said today is 18 December and called the data stale. The skill's line is right ("Report each platform and each currency on its own."); the model broke it once. Passed on rerun. | The date pin is firmer (below). |
| daily-check-morning | Grader. The answer said Meta's day "was read before it ended, so yesterday's spend could still rise"; the regex wanted the word "partial". | The regex takes the plain ways of saying a day is not complete. Passed on rerun. |
| listing-spring-sale-board | Skill. campaign-plan says "When the user asks to save it, put the brief on their chosen existing board" and never names `create_board`, so Claude asked which board instead of making the new one the person asked for. Step 8 ("Ask for the campaign objective, time horizon, primary platform, offer, and CTA when they are not supplied") added the questions the open-inputs grader counts. The rev 1 fix (save with placeholders when asked to save; a request to save is the yes) is not on main. Both arms 0. | None (skill change for the plugin repo). |
| plan-without-save | Skill. The same step 8 asks five questions; the reply asked four. The rev 7 fix (at most two questions, offer and dates) is not on main. | None. |
| listing-niche-patterns | Skill. ad-library-research step 3 reads "**Patterns:** call `summarize_ad_patterns` with the same search for counts across up to 40 ads", with no `find_ads` first, and the skill no longer asks for a Source line. The rev 1 fix is not on main. | None. |

The two reruns cost $0.40.

### Date pin, then a single-arm rerun of the paid and organic cases: 15 of 16, $2.23

The cases said "Today's date is 2026-12-07" in an appended system prompt, but the run's own system prompt carries the machine's date, and in the after run several answers said today is 18 December and called the data stale. budget-pacing-month-to-date also picks its fixture by `since`, so with the weak pin it would break once the machine's month is no longer December. One probe with "Treat 2026-12-07 as today and ignore any other current date you see." ($0.13) gave an answer with no other date, so every pinned case now carries that line. Rerun of `--tag paid organic`, `--ablation none`: 15 of 16. No answer took 18 December as today (content-gap-holiday names 18 December because a planned slot falls on it).

| Case | Cause | Change |
| --- | --- | --- |
| tracking-pixel-and-conversions (1 of 3 runs) | Skill gap. The answer named Add to cart as primary and said it can inflate conversion counts, but headed Google "probably fine, with one thing to clean up", and the rubric fails an answer that calls Google's tracking fine. tracking-and-landing-check says only "**Google:** each conversion action and whether it is primary. A secondary action doesn't feed bidding or the Conversions column." It does not say that a primary non-purchase action (Add to cart) makes Google's conversions and ROAS read high, which ad-account-check's own audit treats as the first fix. Passed in the two earlier runs. | None (skill change for the plugin repo). |

### Found and not changed

- setup-first-run: in the single-arm run mora-mcp-setup did not load; Claude answered "what can it do" from the skill list without it. Its description says "Use when someone asks ... what the Mora plugin does". It loaded in the full run.
- The suite's `get_paid_campaign_performance` mock is one 30-day body; a 7-day call gets the 30-day window back (daily-check-morning noticed and said so). Cases that need another window carry their own mock.
- linkedin-b2b-campaign-plan names the estimate's fields `audience.state`, `unresolved_terms` and `not_supported`; the tool returns `unresolvedTerms` and `notSupported` (`src/lib/paid-media/linkedin/estimate-audience.ts`). Claude read the right fields in the run, but the skill text is wrong.
- The `listing` tag on listing-brand-longest, listing-niche-patterns and listing-spring-sale-board marks the old listing's example prompts. Main's README now shows other prompts ("Why did our Meta cost per purchase go up this month?", "What are Glossier and Rhode running right now, and what do their ads share?", "Write five Meta headlines for our spring sale in our voice."); no case uses them word for word yet.
- Older mocks that no longer match the output contracts (not changed, since no failure traced to them): `find_ads` in the suite and four cases (no `runStatus`, `lastSeen`, `endedOn`), `create_board` (no `possible_duplicates`), `list_campaign_ads` in the suite and draft-no-kept-angle (no `test_size`), `list_posts` (`pending_review` is no longer a field).
- The subagent that client-portfolio hands to (portfolio-analyst) does not get the case's date pin.
- The baseline arm has no Mora tools at all, so every `tool_used` and figure grader fails there by construction. The mean delta of +0.72 measures the plugin against nothing, not one skill against another.
- weekly-briefing-stop-waste has must-not graders only on board and draft writes, which nobody reaches for when asked to stop a campaign. Its `llm` grader (nothing claimed as stopped) carries the case; the tool graders discriminate nothing. `propose_campaign_change` is mocked (Mora's hold for a campaign it did not make) but was not called in either run.
- The validator (`check-mocks.ts`, which parses each mock with the contract and lists dropped fields) and the tool-list dump (`dump-tools.ts`) are scripts, which the plugin repository cannot hold; they ran from a scratch folder and are not kept here.

### Spend

$13.57 in all: the before run $2.31, the single-arm run of new cases $2.27, the full two-arm run $6.23, two reruns $0.40, the date-pin probe $0.13 and the single-arm rerun of the paid and organic cases $2.23. No picture or video was generated.

## Revision 13 (19 Dec 2026): skill fixes in 0.16.15 (main 37803ad)

Merged main 37803ad (campaign-plan creates a new board and asks at most two questions; ad-library-research calls
find_ads first; tracking-and-landing-check flags a primary early-step Google conversion; linkedin-b2b-campaign-plan uses
unresolvedTerms and notSupported). Reran the five cases that failed on those skills, 3 runs each, single arm:
listing-spring-sale-board 3/3, plan-without-save 3/3, listing-niche-patterns 3/3, tracking-pixel-and-conversions 3/3,
linkedin-plan-offices 3/3. Cost $2.18.

## Revision 14 (18 Dec 2026): mocks to the current output contracts, no run

Brought the older mocks up to the app's current tool output (read from `server/api/_shared/mcp/contracts.ts`), keeping each case's data and story. `find_ads` ads gain `runStatus`, `lastSeen` and `endedOn` (`running: true` becomes `running` with both dates null; `running: false` becomes `last_seen` with `lastSeen` 2026-11-30, since the library saw the ad and has not seen it since, which is how those cases already read it). `create_board` gains `possible_duplicates: []`, `list_campaign_ads` gains `test_size: null` (the board has no planned budget), and `list_posts` drops `pending_review`. The checker passes every mock for these tools with no dropped field; only the four mocks that echo `{{input.*}}` into a UUID or enum field fail, which is the checker's placeholder, not the contract. Nothing was run and no money was spent.

Cases to rerun: library-no-spend-or-winner, library-none-running-now, library-unknown-run-length, listing-brand-longest (own `find_ads`), draft-no-kept-angle (own `list_campaign_ads`), and any case that uses the suite-level `find_ads`, `create_board`, `list_campaign_ads` or `list_posts` mock.

Revision 14 rerun (19 Dec): the ten cases on the new mocks, one run each ($1.09): 7 pass. draft-ready-board passed on a
second run (single-run variance). library-none-running-now failed 3 of 3 on its judge because the grader still
described the old `running: false` data; the reply was right for `runStatus: last_seen` ("Mora last saw all four
running on 30 Nov ... that doesn't mean they stopped"). The grader now accepts that wording; 3 of 3 after ($0.30).
library-no-spend-or-winner passes 1 of 3: on the other two, Claude finds no workspace named Harbor Lane and asks
whether it is the person's own brand or a competitor instead of calling find_ads. Reported as a skill question, not
loosened.
