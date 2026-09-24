---
name: linkedin-b2b-campaign-plan
description: This skill should be used when the user wants to plan a LinkedIn Ads B2B campaign — who to target and why, how to size the audience, which ad format fits a considered-purchase or thought-leadership message, and whether measurement is actually ready — grounded in their Mora AI account's real LinkedIn delivery history. It never creates, edits, launches, or spends on a campaign.
---

# LinkedIn B2B Campaign Plan

Produce a grounded LinkedIn Ads plan — audience approach, sizing judgment, format choice, and a
measurement-readiness check — for a B2B or considered-purchase offer. This connection has no
LinkedIn write tool and no facet-search tool: it does not build the campaign, it prepares the
decisions a human (or Mora's own in-app LinkedIn wizard) needs before building one.

## When to use this

Use when the user is planning a LinkedIn campaign for a B2B, professional-services, SaaS, or other
considered-purchase offer — not a DTC/ecommerce product — and wants the targeting logic, sizing,
format, and measurement prerequisites reasoned through before copy gets written or a campaign gets
built. For the copy itself once the plan is set, use `paid-ad-copy`. For "how is my LinkedIn
campaign doing right now", use `marketing-performance-overview`.

## Do not use this skill for

- Writing the ad copy itself — route to `paid-ad-copy` once the audience and format are decided.
- Checking how an existing LinkedIn campaign is performing — route to
  `marketing-performance-overview`.
- Meta or Google campaign planning — LinkedIn's targeting model (attribute-based: job function,
  seniority, company size, industry) does not transfer to Meta's interest/behavior model or
  Google's keyword/audience-signal model. Don't reuse this doctrine there.
- Anything that creates, edits, launches, or pauses a campaign, sets a budget, or spends money —
  this connection is read-only and has no such tool. Say so plainly if asked; point to LinkedIn
  Campaign Manager or Mora's own in-app LinkedIn campaign flow as where that actually happens.

## Procedure

1. Call `get_brand_profile` first — what the business actually sells, and to whom. A B2B audience
   plan grounded in a guessed value proposition is worse than an incomplete one.
2. Call `get_paid_campaign_performance` with `provider: "linkedin-ads"` to read this account's own
   LinkedIn delivery history: which campaigns ran, spend, impressions, clicks, and conversions
   where reported. Use this as real precedent for CPM/CPC expectations and which past cells had any
   delivery at all — never invent a benchmark number the account hasn't produced itself. **This
   tool does not return facet-level breakdowns** (which seniority, industry, or job function a past
   campaign actually reached) — that data isn't available through this connection at all. Say so
   directly rather than guessing at what a past campaign's audience looked like from its name alone.
3. Call `list_audiences` for any hand-authored personas already on file (who they're for, their
   pain language). Treat this as **persona/positioning input, not ad-platform delivery data** — it
   is a completely different object from LinkedIn's own targeting facets, and conflating the two is
   the single easiest mistake to make here.
4. Call `list_content_angles` if the user wants message angles considered as part of the plan, and
   `list_products` if a specific offer or catalogue item needs naming.
5. If the account has run LinkedIn before (step 2 returned campaigns) but this skill's tools
   report nothing about facets or targeting, or if it's a new LinkedIn effort, ask the user directly
   for the job function(s), seniority band, and industry/company-size signal they're targeting —
   do not invent an audience from the brand profile alone.

## Audience and sizing doctrine

- **LinkedIn's core B2B facets are attribute-based** — job function, seniority, company size,
  industry, geography — not Meta's interest/behavior model. "Broad audience + strong creative"
  (a reasonable Meta/DTC default) is the wrong starting instinct here; a B2B audience is narrower
  by design, and that's a feature of the targeting model, not a shortfall to fix by widening it.
- **A considered-purchase sales motion prices differently.** Expect materially higher CPM/CPC than
  a consumer feed placement, and expect fewer, more senior candidates in the audience pool. Plan
  a budget and flight length around that reality using step 2's real account history, not a
  consumer-campaign mental model.
- **Sizing is a real constraint, not a nice-to-have.** A stack of narrow facets (a specific job
  function + a specific seniority + a specific industry + a specific geography) can shrink an
  audience below what will deliver readable results in the flight window. If the user's target
  reads as very narrow, say so and ask which facet they'd loosen first, in order of how load-bearing
  it is to the message — don't silently drop a facet on their behalf.
- **Job title and company-size precision may not be available everywhere a marketer expects.**
  LinkedIn's ad-targeting facet registry is broader than what any one tool surface always exposes;
  don't assume a specific facet (e.g. exact job title) is wired without confirming it in the actual
  build surface being used. State that as an open question for the person building the campaign,
  not as a fact this connection can verify.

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

Before recommending real budget behind a plan, check readiness — and be explicit that this
connection **cannot verify any of the following itself**, so ask the user to confirm each one
rather than assuming it's in place:

- Is the LinkedIn Insight Tag installed on the destination site? Click and landing-page-visit
  numbers are a weak leading indicator without it, and conversion attribution needs it.
- Are conversion events actually defined and firing for the offer in question (a form submit, a
  demo request)? A campaign can deliver clicks for weeks with no way to tell whether any of them
  became a lead if this isn't set up.
- Is there a way to trace a lead back to a specific creative or audience (UTM parameters, a
  dedicated landing page, a CRM source field)? Without one, a later performance read can only speak
  to clicks and spend, never to pipeline.

If any of these is unconfirmed, say so as an open prerequisite in the plan's output, not as a
footnote — a plan that quietly assumes measurement is ready sets the person up to spend without
ever learning what worked.

## Output shape

- **Audience** — facets and the reasoning per facet, sizing judgment, and which facet would loosen
  first if delivery runs thin.
- **Format** — Sponsored Content or Thought Leader Ads, with the prerequisite each needs.
- **Budget and pacing expectation** — grounded in this account's own LinkedIn history from step 2
  where any exists; otherwise say plainly that there's no account-specific precedent yet.
- **Measurement readiness** — the three checks above, each marked confirmed, unconfirmed, or asked
  and pending an answer.
- **Open inputs** — anything the user still needs to supply before this plan is buildable.
- **What happens next** — one concrete instruction for where to actually build this (LinkedIn
  Campaign Manager, or Mora's own in-app LinkedIn campaign flow), since this connection cannot do
  it.

## Honest emptiness

If `get_paid_campaign_performance` returns no LinkedIn campaigns for this account, say plainly that
there is no LinkedIn delivery history to draw on — that's a statement about this account's own
record, not evidence the plan below is wrong or that LinkedIn won't work for this business. If
`list_audiences` returns nothing, say persona data isn't on file and ask for the target directly
rather than inventing one from the brand profile. Never present a facet, a sizing number, or a
CPM/CPC expectation as fact unless it traces to something a tool actually returned or the user
actually stated.
