---
name: marketing-performance-overview
description: This skill should be used when the user asks an open-ended performance question — "how is my marketing performing", "give me an overview of my marketing", "how are my ads doing", "how's LinkedIn doing right now" — that spans or doesn't name a single channel, grounded in Mora AI's organic and paid data together.
---

# Marketing Performance Overview

Answer the single most common opening question — "how is my marketing doing right now" — with
one canonical shape: organic and paid reported **separately, per channel, never blended**, the
window stated plainly, and one concrete next step tied to the actual numbers returned. This is
not a data dump of two tool results; it is the synthesized read a marketer would want first.

## Preconditions

- `get_paid_campaign_performance` needs the separately consented `mora.read.ads` scope. A fresh
  connection only holds `mora.read`. If the first call returns a step-up failure
  (`insufficient_scope`, asking for `mora.read.ads`), that is expected on a new connection, not a
  hard error — tell the user Mora needs them to approve ad reporting on its own consent line, let
  them re-authorize, then retry the same call once.
- If this MCP host exposes named prompts, prefer invoking the `marketing_performance_overview`
  prompt directly (pass a `provider` argument — `"google-ads"`, `"meta-ads"`, or `"linkedin-ads"`
  — only when the user named one channel; omit it for "all my marketing"). The prompt carries the
  same grounding and non-blending rules this skill describes, so following it is equivalent to the
  procedure below. If the host is tools-only (no prompt support — this is the normal case for
  ChatGPT-style connectors), run the procedure below directly.

## Do not use this skill for

- Writing ad copy or a campaign plan — route to `paid-ad-copy` or `campaign-plan`.
- A LinkedIn audience/targeting/format decision for a new campaign — route to
  `linkedin-b2b-campaign-plan`.
- Anything that would create, edit, launch, or pause a campaign, or change a budget — this
  connection has no such tool. Say so plainly if asked.

## Procedure

1. Call `get_brand_profile` first, so the readout is described in terms the account owner
   actually uses for their own business, not generic marketing language.
2. Call `get_post_performance` for the organic half. This is engagement on published posts —
   likes, comments, shares, saves — never money, and never a stand-in for paid delivery.
3. Call `get_paid_campaign_performance` for the paid half:
   - Omit `provider` (or pass `"all"`) when the user asked about "marketing" broadly. Report each
     connected provider's totals **separately** — Google Ads, Meta Ads, and LinkedIn Ads never get
     summed into one spend or one CTR, and `totals_by_currency` is never summed across currencies
     either.
   - Pass `provider: "linkedin-ads"` when the user named LinkedIn specifically.
4. State the window plainly (the tool snaps `days` to 7, 30, or 90, and returns the resolved
   `since`/`until` dates — read those back, don't assume the number you asked for is the number you
   got). **This MCP surface has no prior-period comparison parameter.** Do not compute or imply a
   week-over-week or month-over-month trend from a single snapshot call — that would be inventing a
   comparison the tool never returned. If the user wants a trend, say plainly that this connection
   returns a snapshot, not a comparison, rather than approximating one.
5. Report per channel:
   - **Organic** — from `get_post_performance`: what published, what engaged, and its own `note`
     if the result is empty or thin.
   - **Paid, per provider** — from `get_paid_campaign_performance`'s `providers` array: connected
     or not, campaigns synced, campaigns with delivery. For each connected provider with delivery,
     name the campaign(s) driving spend from the `campaigns` array (ranked by spend already).
6. Coverage caveats — state these every time, briefly, not as a footnote buried at the end:
   - A `null` metric means **not reported**, never zero.
   - No ROAS or CPA is computed by this tool; that needs an attribution decision it doesn't make.
   - No per-campaign audience/targeting delivery breakdown (seniority, industry, job function,
     geo) is available from this tool for any provider. `list_audiences` is a different object —
     hand-authored personas, not ad-platform delivery data — and is not a substitute.
   - Organic and paid are reported as two separate figures on purpose. Never combine an engagement
     count with a spend or click number into one blended "performance" figure.
7. Close with **one concrete next step**, tied to what the numbers actually showed — not a list of
   generic options. If nothing connected reported delivery, the next step is to say what's missing
   (no ad account connected, or connected with no delivery in the window) and what to check, not to
   invent a recommendation the data can't support.

## Honest emptiness

- No paid account connected for a requested provider: `get_paid_campaign_performance`'s own `note`
  says so — report exactly that, and do not guess at spend or performance.
- A paid account connected but nothing delivered in the window: its `note` says this can mean new,
  paused, or between billing cycles — never report it as "zero spend" or "campaigns aren't
  working."
- Zero published posts with metrics: say organic has no recorded performance yet, and do not
  invent a content-performance narrative to fill the gap.
- A connection holding only `mora.read` (no ads step-up yet): report organic fully, and say the
  paid half needs the account owner to approve ad reporting — don't silently drop the paid section
  without explaining why it's missing.
