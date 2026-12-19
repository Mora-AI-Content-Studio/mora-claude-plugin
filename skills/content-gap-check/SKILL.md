---
name: content-gap-check
description: Compare a brand's planned posts in Mora with what actually went out. Use for "am I behind on posting", "what's overdue", or "did we post what we planned this month". Not for which posts performed (content-performance-audit).
argument-hint: "[month or date range]"
---

# Content Gap Check

## Before you start

If Mora's tools aren't available, Mora isn't connected yet. Say so, and point to the Mora plugin's page (**Customize** > **Plugins** > **Mora**), where **Connect** sits under **Connectors** (in Claude Code, `/mcp`). The mora-mcp-setup skill has the full steps. Don't invent brand facts or numbers while it's disconnected.

Compare what a Mora account has *planned* against what has actually been *posted*, and surface
the difference. This is a distinct question from performance (content-performance-audit) or
brand facts (brand-brief): it's about execution against a plan, not quality or identity.

## Scope

This is a question about execution against a plan, not about quality or identity. Route
performance questions ("what's working") to content-performance-audit and brand questions
("what do we sell") to brand-brief instead of this skill.

## Procedure

1. Call `list_projects` to get this account's content projects, each with its planned `slots`
   (`topic`, `cta`, `platform`, `scheduled_at`, `status`).
2. Call `list_posts` with each project's `campaign_id` to get the posts filed on it, then once with no
   filter and a generous limit for posts filed on no board. A post marked `stale` names a date that has
   passed: list it as needing a decision, whatever its status. For "what changed since last time", pass
   `updated_since`.
3. Compare, per project:
   - **Overdue** — a slot with `scheduled_at` in the past whose `status` is not a terminal
     completed state, and with no obviously matching post in `list_posts` (match loosely on
     platform + rough timing + topic language; do not claim a definitive 1:1 match the data
     can't support — say "likely matches" or "no clear match" rather than asserting certainty).
   - **On track** — slots with a scheduled date still ahead, or a status indicating completion.
   - **Orphan posts** — published or scheduled posts in `list_posts` that don't correspond to
     any planned slot. This is not necessarily a problem (spontaneous posts are normal) but is
     worth naming if the user is asking specifically about plan adherence.
4. Report gaps plainly, grouped by project: what's overdue, what's on track, and what's
   unaccounted for. Do not soften an overdue slot into "on track" language, and do not treat a
   slot's mere existence as proof it was executed — only `list_posts` evidence counts as
   execution.

## Honest emptiness

If `list_projects` returns zero projects, say this account has no content projects in Mora —
that's a statement about planning, not about the business having no content strategy. If
`list_posts` returns zero posts while projects exist, say the plan has no matching execution
yet rather than guessing at reasons. Never infer that a gap was intentional (e.g. "they must
have decided to skip this") — report the gap and let the user explain it.
