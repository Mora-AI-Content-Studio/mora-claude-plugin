---
name: linkedin-b2b-campaign-plan
description: "Plan a LinkedIn Ads campaign for a B2B offer: who to target, how big the audience is, which format fits, and whether conversion tracking is ready, from the account's real LinkedIn data in Mora. Use for \"plan a LinkedIn ads campaign\", \"how big is this audience on LinkedIn\", or \"is my Insight Tag set up\". It never creates or launches a campaign."
argument-hint: "[offer and audience]"
---

# LinkedIn B2B Campaign Plan

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Don't invent brand facts or numbers while it's disconnected.

Produce a grounded LinkedIn Ads plan — audience approach, real sizing, format choice, and a verified
measurement-readiness check — for a B2B or considered-purchase offer. This connection can't
create or change a LinkedIn Ads campaign: it does not build the campaign, it prepares the decisions a human (or Mora's
own in-app LinkedIn wizard) needs before building one. It does have a real, live audience-sizing
tool (`estimate_linkedin_audience`) — use it instead of guessing at reach from job-title
plausibility.

## When to use this

Use when the user is planning a LinkedIn campaign for a B2B, professional-services, SaaS, or other
considered-purchase offer — not a DTC/ecommerce product — and wants the targeting logic, sizing,
format, and measurement prerequisites reasoned through before copy gets written or a campaign gets
built. For the copy itself once the plan is set, use `paid-ad-copy`. For "how is my LinkedIn
campaign doing right now", use `marketing-performance-overview`.

## Preconditions

- Call `list_workspaces` first on any account that might hold more than one workspace.
- Every LinkedIn-specific tool this skill uses (`get_paid_campaign_performance`,
  `estimate_linkedin_audience`, `get_linkedin_campaign_setup`, `list_linkedin_matched_audiences`,
  `get_linkedin_conversion_tracking`) needs the separately consented `mora.read.ads` scope. A fresh
  connection holds only `mora.read`. A step-up failure (`insufficient_scope`, asking for
  `mora.read.ads`) on the first call is expected, not a hard error — tell the user Mora needs them
  to approve ad reporting on its own consent line, let them re-authorize, then retry once.
- If the account has no LinkedIn Ads connection at all, any of the above tools returns
  `state: "no_ad_account_connected"` with a `message` — report that plainly and point at
  `connection_health.reconnect_url` (from `get_paid_campaign_performance`) or the message's own
  guidance, rather than reasoning about targeting or sizing with nothing to ground it.

## Do not use this skill for

- Writing the ad copy itself — route to `paid-ad-copy` once the audience and format are decided.
- Checking how an existing LinkedIn campaign is performing — route to
  `marketing-performance-overview`.
- Meta or Google campaign planning — LinkedIn's targeting model (attribute-based: job function,
  seniority, company size, industry) does not transfer to Meta's interest/behavior model or
  Google's keyword/audience-signal model. Don't reuse this doctrine there.
- Anything that creates, edits, launches, or pauses a campaign, sets a budget, or spends money —
  use LinkedIn Campaign Manager or Mora’s in-app LinkedIn campaign flow for these paid actions.

## Procedure

1. Call `get_brand_profile` first — what the business actually sells, and to whom. A B2B audience
   plan grounded in a guessed value proposition is worse than an incomplete one.
2. Call `get_paid_campaign_performance` with `provider: "linkedin-ads"` to read this account's own
   LinkedIn delivery history: which campaigns ran, spend, impressions, clicks, and conversions
   where reported. Use this as real precedent for CPM/CPC expectations and which past cells had any
   delivery at all — never invent a benchmark number the account hasn't produced itself. Note each
   campaign's `ad_account_id` and `delivery.last_delivery_date`/`last_synced_at` rather than citing
   a bare spend number with no freshness attached.
3. If the plan is for an **existing named campaign** (a refresh, a budget change, or "why isn't this
   working"), call `get_linkedin_campaign_setup` with that campaign's name to read back its actual
   stored setup: targeting facets (raw LinkedIn URNs — never invent a human-readable name for one;
   the tool's own `targeting.note` says so), schedule, format, budgets, and creative copy. A
   `syncNote` on the result means the sync hasn't captured this campaign's targeting yet, not that
   it has no targeting — say which is true. This is setup, never delivery; keep it separate from
   step 2's numbers.
4. Once the target facets are decided (from the user, from step 3's existing setup, or from
   discussion), call `estimate_linkedin_audience` with the locations (required) and whichever of
   job functions, seniorities, industries, titles, or employers apply. Read `audience.state` before
   quoting a number: `measured` gives a real `total`, `below_floor` means LinkedIn has a real
   audience too small to report a specific count (state that, don't invent one), and
   `unmeasurable` means the estimate itself failed structurally. Report any `unresolved_terms`
   (a facet term that matched nothing on LinkedIn) back to the user rather than silently dropping
   it, and say plainly that company size and Matched Audiences aren't supported by this tool yet
   (`not_supported`) if either comes up.
5. If retargeting or an existing contact/account list is part of the plan, call
   `list_linkedin_matched_audiences` to see this account's real synced segments and their member
   counts. This is **delivery-platform** audience data — retargeting/uploaded lists, keyed by
   provider `segment_id` — not the same object as step 6's `list_audiences` (hand-authored
   personas); never substitute one for the other.
6. Call `list_audiences` for any hand-authored personas already on file (who they're for, their
   pain language). Treat this as **persona/positioning input, not ad-platform delivery data** — it
   is a completely different object from LinkedIn's own targeting facets, and conflating the two is
   the single easiest mistake to make here.
7. Call `list_content_angles` if the user wants message angles considered as part of the plan, and
   `list_products` if a specific offer or catalogue item needs naming.
8. If none of steps 2–5 grounded a target audience — a genuinely new LinkedIn effort with no prior
   campaign, no estimate run yet, and no matched audience in play — ask the user directly for the
   job function(s), seniority band, and industry/company-size signal they're targeting before
   calling `estimate_linkedin_audience`, rather than inventing facets from the brand profile alone.

## Audience and sizing doctrine

- **LinkedIn's core B2B facets are attribute-based** — job function, seniority, company size,
  industry, geography — not Meta's interest/behavior model. "Broad audience + strong creative"
  (a reasonable Meta/DTC default) is the wrong starting instinct here; a B2B audience is narrower
  by design, and that's a feature of the targeting model, not a shortfall to fix by widening it.
- **A considered-purchase sales motion prices differently.** Expect materially higher CPM/CPC than
  a consumer feed placement, and expect fewer, more senior candidates in the audience pool. Plan
  a budget and flight length around that reality using step 2's real account history, not a
  consumer-campaign mental model.
- **Sizing is measured, not guessed — use it, and read the real state.** `estimate_linkedin_audience`
  calls LinkedIn live; `audience.state: "measured"` gives a real `total`, `"below_floor"` means
  LinkedIn confirms a real audience too small to report a count (say that plainly rather than
  picking a plausible-sounding number), and `"unmeasurable"` means the call itself failed
  structurally — retry or ask the user for a different facet mix, never fabricate a fallback number.
  A stack of narrow facets (a specific job function + seniority + industry + geography) can size
  below what will deliver readable results in the flight window; if `estimate_linkedin_audience`
  confirms this, say so and ask which facet the user would loosen first, in order of how
  load-bearing it is to the message — don't silently drop a facet on their behalf.
- **Company size and Matched Audiences are not sizeable through this tool yet.** `estimate_linkedin_audience`
  reports them in `not_supported` rather than silently ignoring them — if the user wants either as a
  facet, say plainly that this connection can't size it and the real number will only be visible in
  the actual build surface (LinkedIn Campaign Manager or Mora's in-app wizard).
- **Job title precision is real but the facet may not resolve.** `estimate_linkedin_audience`'s
  `resolved` object shows exactly which of the user's free-text terms LinkedIn actually matched to a
  real targeting URN, and `unresolved_terms` shows which didn't — report both rather than assuming
  every term the user typed resolved to something real.

## Format choice

- **Sponsored Content (a self-authored ad unit)** is the default: the advertiser's own copy, run
  as a standalone ad. Use this when the message is the brand's voice, not a named individual's.
- **Thought Leader Ads** sponsor an existing post from a real, connected individual's own LinkedIn
  profile rather than the company page — a materially different mechanism (it boosts a real
  person's real post, not a new brand-authored unit) and a strong fit for a founder- or expert-led
  B2B message. It requires that person's own LinkedIn profile to actually be connected and their
  post to already exist — confirm both before recommending this path, don't assume they're in
  place.
- Whichever format is chosen, this connection cannot build either one — say plainly that format
  selection here is a recommendation for whoever builds the campaign (a human in LinkedIn Campaign
  Manager, or Mora's own in-app LinkedIn flow), not an action this skill takes.

## Measurement readiness

Before recommending real budget behind a plan, call `get_linkedin_conversion_tracking` — this
connection can now verify two of the three checks below structurally, not just ask about them:

- **LinkedIn Insight Tag.** Read `insightTag.status` verbatim: `detected` means it's installed;
  `not_found` means it genuinely isn't; `scope_denied`/`provider_error` mean the check itself
  couldn't complete (say that, don't collapse it into "not installed"). If `insightTag` is `null`
  with `insightTagNote` set, the sync hasn't captured this account's tag status yet — that's
  unknown, not "not detected." Click and landing-page-visit numbers are a weak leading indicator
  without a detected tag, and conversion attribution needs one.
- **Conversion events defined and firing.** Read `conversionRules` — each rule's `type`,
  `attributionType`, `enabled` flag, and which campaign ids it names (`associatedCampaignIds`). A
  detected Insight Tag with zero `conversionRules`, or with rules that are `enabled: false` or
  attached to no campaign, means clicks can accrue for weeks with no way to tell whether any became
  a lead — flag this explicitly rather than assuming a tag alone means tracking is ready. If
  `conversionRulesNote` is set, treat the rule list as possibly incomplete, not as the definitive
  count.
- **Lead traceable to a specific creative or audience.** This tool cannot verify UTM parameters, a
  dedicated landing page, or a CRM source field — ask the user to confirm this one directly. Without
  it, a later performance read can only speak to clicks and spend, never to pipeline.

Mark each of the three as **verified** (from the tool, cite the exact field), **verified — not
ready** (from the tool, but the state itself is bad, e.g. `not_found` or an empty rule list), or
**unconfirmed, asked** (the third check, or a tool state the sync hasn't captured yet). Never
present a tool-verified state as a mere assumption once `get_linkedin_conversion_tracking` has
actually answered it, and never treat an open item as resolved just because it went unmentioned —
a plan that quietly assumes measurement is ready sets the person up to spend without ever learning
what worked.

## Output shape

- **Audience** — facets and the reasoning per facet, `estimate_linkedin_audience`'s real
  `audience.state`/`total` (or `below_floor`/`unmeasurable`), and which facet would loosen first if
  sizing runs thin.
- **Retargeting** — any matched-audience segments from `list_linkedin_matched_audiences` worth
  layering in, with their real member counts; say plainly if none are synced.
- **Format** — Sponsored Content or Thought Leader Ads, with the prerequisite each needs.
- **Budget and pacing expectation** — grounded in this account's own LinkedIn history from step 2
  (and an existing campaign's real setup from step 3, if applicable) where any exists; otherwise say
  plainly that there's no account-specific precedent yet.
- **Measurement readiness** — the three checks above, each marked verified, verified-not-ready, or
  unconfirmed-asked, citing the exact `get_linkedin_conversion_tracking` field for the first two.
- **Open inputs** — anything the user still needs to supply before this plan is buildable.
- **What happens next** — one concrete instruction for where to actually build this (LinkedIn
  Campaign Manager, or Mora's own in-app LinkedIn campaign flow), since this connection cannot do
  it.

## Honest emptiness

If `get_paid_campaign_performance` returns no LinkedIn campaigns for this account, say plainly that
there is no LinkedIn delivery history to draw on — that's a statement about this account's own
record, not evidence the plan below is wrong or that LinkedIn won't work for this business. If
`get_linkedin_campaign_setup` returns `state: "no_campaign_found"` for a name the user gave, say so
and ask them to confirm the exact campaign name rather than guessing at a close match. If
`list_linkedin_matched_audiences` returns an empty `segments` array, its own `note` says whether
that means genuinely none exist or the sync hasn't captured them yet — read which is true rather
than assuming either. If `list_audiences` returns nothing, say persona data isn't on file and ask
for the target directly rather than inventing one from the brand profile. Never present a facet, a
sizing number, a matched-audience count, a conversion-tracking state, or a CPM/CPC expectation as
fact unless it traces to something a tool actually returned or the user actually stated.
