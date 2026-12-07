# Changelog

Repository: https://github.com/Mora-AI-Content-Studio/mora-claude-plugin

## 0.15.2 — 2026-12-06

- Kept only file types the Claude directory accepts. The header pictures are PNG files, and the contract, first-connection and Codex install checks moved to Mora's product repository, where they run daily against this one. Nothing in this repository reads a credential from your machine.
- Added the plugin icon (`.claude-plugin/icon.png`) and the privacy policy link to the manifest. The Codex manifest no longer points at an image file.
- Synced the documented tools with the live server: 56 tools, including `create_board`, `plan_video_remake`, `look_up_brand_ads`, five campaign review reads, `propose_campaign_change` (waits for an owner's approval in Mora) and `send_mora_feedback`.
- New description and keywords. The README starts with the install from Claude's plugin directory; Codex setup moved to its own section.

## 0.15.1 — 2026-11-29

- Updated the Claude and Codex marketplace descriptions and the paid-copy skill trigger for editable campaign ads.

## 0.15.0 — 2026-11-29

- Added separately consented preparation of an editable Meta single-image ad on an existing planned board and kept angle, with a link to the native editor.

## 0.14.1 — 2026-11-29

- Campaign planning and paid-copy workflows can save a requested creative test brief or storyboard on an existing board. The instructions cover missing campaign history and the handoff to native angle review.

## 0.14.0 — 2026-11-29

- Claude and Codex can request human review of one public, text-only personal LinkedIn post and submit its exact approval. The existing native editor also supports scheduling.
- Added a native Codex marketplace index and automated installation checks for all eight shared skills.

## 0.13.1 — 2026-11-29

- Campaign guidance distinguishes changes to official product and offer details from Markdown revisions. LinkedIn target receipts also identify the selected destination and timezone where recorded.

## 0.13.0 — 2026-11-29

- Added board brief read, version-checked revision and promotion, and board-scoped paid performance.
- Added an unscheduled LinkedIn draft handoff to Mora’s editor and a separate delivery receipt. Native Post now or Schedule is the outward approval step.
- Codex: manifest version brought to 0.13.0 (it still said 0.8.0), install steps added, sign-in verified on 0.171.0.
- Shorter README with a header image, install commands, skills and tools in tables. New app icon. Fixed both
  architecture diagrams. Removed internal store-submission files and a working plan from the public repository.

## 0.12.0 — 2026-11-29

- The hosted connector can save an editable draft brief or storyboard on an existing campaign board using separate draft-write consent. A repeated save preserves subsequent edits and promotion. Default connection access remains read-only.

## 0.11.2 — 2026-11-29

- Paid-ad copy now covers controlled opening-hook variants and localization of approved ads, including offer preservation, text fit and caption timing.

## 0.11.1 — 2026-11-29

- Campaign planning can fetch the production handoff for product stills, cards, hook comparisons, motion and landing pages. It distinguishes missing or unrequested previews from returned links.

## 0.11.0 — 2026-11-29

- Added verified Claude web first-connection instructions and the customer setup guide.
- Campaign planning and connector setup now load Mora’s static or video review skill on demand. Picture review checks the delivered crop. Motion briefs identify the starting frame, action, ending frame and continuity to preserve.
- The hosted server ships separately from the plugin. Installing these skills initiates no generation jobs.

## 0.10.0 — 2026-11-18

- Brought the checked-in contract, README, setup skill, architecture guide and contract checker up to what the
  server card already lists: 39 tools and 13 prompts, not sixteen and four. Added the two ad-library tools
  `find_ads` and `summarize_ad_patterns` (stored competitor ads as text and links, with the library's reasons
  and, for ads Mora has read, hook, angle and offer; counts across up to 40 ads), and documented the paid-depth
  tools, the knowledge-library tools, the draft checks and the helpers (`get_skill`, `search_tools`, `describe`).
- Corrected the read-only claim. Four tools write, all to the account's own knowledge library behind the
  separately consented `mora.write.knowledge` scope (`save_source`, `upload_attached_file`,
  `request_upload_link`, `update_source`); nothing publishes, schedules, connects an account or spends money. The
  contract checker now asserts exactly those four write tools instead of `readOnly: true`.
- Replaced the "so few tools" rationale with how to keep a long list usable: start from the core tools, use
  `search_tools` and `describe`, or connect with `?profile=compact` for lighter descriptions. The bundled
  connection still uses the plain endpoint.
- Not changed: `chatgpt-app-submission.json` and the OpenAI submission documents still describe the sixteen-tool
  read-only set that was submitted, and the Codex manifest and `server.json` versions.

## 0.9.0 — 2026-09-24

- Synchronized the checked-in contract, README, setup skill, architecture guide, and contract checker
  to five new tools live on the server card: `estimate_linkedin_audience` (real LinkedIn Ads audience
  sizing from free-text targeting terms, before a campaign exists), `get_linkedin_campaign_setup` (a
  named campaign's real stored targeting/schedule/format/budgets/creative copy — setup, never
  delivery), `list_linkedin_matched_audiences` (synced retargeting segments and uploaded lists, with
  real member counts), `get_linkedin_conversion_tracking` (Insight Tag status and synced conversion
  rules, so measurement readiness can be checked structurally instead of only asked about), and
  `list_workspaces` (every workspace/brand-kit on an account — call it first whenever one might hold
  more than one, since every other tool answers for a single workspace at a time). The connector is
  now a sixteen-tool contract; the four LinkedIn-specific additions sit behind the same `mora.read.ads`
  step-up scope as `get_paid_campaign_performance`.
- Rewrote `skills/linkedin-b2b-campaign-plan` around the new tools: real audience sizing instead of a
  guessed number, an existing campaign's actual stored setup instead of reasoning from its name alone,
  matched-audience retargeting as a real option, and a measurement-readiness check that verifies
  Insight Tag status and conversion-rule attachment structurally rather than only asking the user to
  confirm each one.
- Updated `skills/marketing-performance-overview`, `skills/paid-ad-copy`, and `skills/campaign-plan` to
  call `list_workspaces` first on any account that might hold more than one workspace, cite each
  campaign's own `ad_account_id` and delivery evidence (`delivery.last_delivery_date`/`last_synced_at`)
  instead of a bare spend number, surface `connection_health.reconnect_url` rather than reporting an
  unhealthy connection's figures as current, and — before recommending real budget behind a paid
  component — check conversion-tracking readiness where this connection can verify it.
- Reworded the README's tool-count rationale: sixteen tools is a real increase from the nine this
  connector shipped with, traced to a point-by-point comparison against a working competitor's agent
  surface, not "more tools by default."

## 0.8.0 — 2026-09-24

- Synchronized the checked-in contract, README, setup skill, architecture guide, and contract checker to a
  new prompt already live on the server card: `marketing_performance_overview`, the canonical "how is my
  marketing doing right now" workflow — organic and paid reported as separate figures per provider
  (including LinkedIn Ads), never blended, with an optional `provider` argument to narrow to one platform.
- Added `skills/marketing-performance-overview`, packaging that prompt (and its tools-only equivalent for
  hosts without prompt support) into the same canonical answer shape: per-channel breakdown, honest
  coverage caveats, and one next step tied to the actual evidence returned rather than a generic list.
- Added `skills/linkedin-b2b-campaign-plan`: audience/facet reasoning, sizing judgment, format choice
  (Sponsored Content vs. Thought Leader Ads), and a measurement-readiness check for LinkedIn B2B campaigns,
  grounded in the account's own LinkedIn delivery history. Read-only — it never creates, edits, or launches
  a campaign; this connection has no such tool.
- Upgraded `paid-ad-copy` and `campaign-plan` with explicit preconditions (the `mora.read.ads` step-up),
  negative routing to the two new skills and to each other, an explicit null-means-not-reported-never-zero
  rule wherever `get_paid_campaign_performance` is cited, and a result-driven "what to do next" step instead
  of a generic close.

## 0.7.0 — 2026-09-10

- Added `get_paid_campaign_performance`: Google, Meta, and LinkedIn Ads campaign delivery as each platform
  reports it, read-only, never summed across currencies, with a missing figure reported as null rather than zero.
- It sits behind a new, separately consented scope, `mora.read.ads`. A new connection requests only `mora.read`;
  the ads tool is obtained by step-up (`403 insufficient_scope`), and the account owner approves ad reporting
  on its own consent line. A `mora.read` grant never receives ad data.
- Synchronized the README, setup skill, architecture guide, checked-in contract, submission metadata, and the
  contract checker to the new tool and scope. Tool counts are now written count-free.

## 0.6.0 — 2026-08-21

- Renamed public-facing plugin copy to Mora AI while preserving the stable `mora` identifier and the organization repository URL.
- Added the required `.codex-plugin/plugin.json` manifest for Codex and the shared plugin directory.
- Added a grounded, read-only `paid-ad-copy` workflow based on the public ten-tool MCP contract.
- Kept client compatibility claims aligned with `docs/mcp-contract.json`; the Codex CLI OAuth limitation remains documented.

## 0.5.1 — 2026-08-19

- Cut every marketplace-facing description down to a single punchy line ("Claude guesses your brand voice. Mora gives it the real one, plus your real catalogue and performance.") — the prior 0.5.0 wording fixed the Shopify-only narrowing but was still a full paragraph, which reads badly next to other listings on aggregator sites like claudemarketplaces.com. Replaced the README's buried single example with three short, concrete example prompts.

## 0.5.0 — 2026-08-19

- Fixed a real positioning bug, not just wording: every description (README, plugin.json, marketplace.json, the setup skill) called Mora "an AI content OS for Shopify/DTC brands," which excludes two of Mora's three co-primary consumer personas by weight. Mara (personal brand/thought leadership, LinkedIn, no catalogue) and Julien (full-time creator, IG/TikTok/YouTube, no catalogue) are 50% combined weight per `docs/planning/personas_Updated061326.md` and have no Shopify store at all. Shopify catalogue and revenue grounding is a real capability for stores that connect one, not the plugin's whole identity. Rewrote every description to lead with "creators and small teams" and treat Shopify grounding as additive.

## 0.4.0 — 2026-08-19

- Synchronized with the live 10-tool contract: added `get_brief_workspace` to the README, setup skill, architecture doc, and checked-in contract summary.
- Replaced the vague "client-dependent" compatibility table with a verified matrix: the real gate for any client is CIMD vs. Dynamic Client Registration (DCR) support, not tool/resource/prompt rendering. This server issues CIMD `client_id`s only and has no `/register` endpoint. Live-tested 2026-08-19: Codex CLI 0.147.0 fails immediately on `Dynamic client registration not supported`. VS Code and Cursor are documented as unverified/likely-fails rather than implied to work.
- Added a request/auth-flow sequence diagram and a repo-relationship diagram to `docs/mcp-architecture.md`.
- Fixed `scripts/check-mora-mcp-contract.mjs`'s own hardcoded repository/architecture URL constants, which still pointed at the pre-transfer `jut147/mora-claude-plugin` path after 0.3.1.

## 0.3.1 — 2026-08-19

- Repository moved from `jut147/mora-claude-plugin` to `Mora-AI-Content-Studio/mora-claude-plugin`. No functional change; GitHub redirects the old path automatically.

## 0.3.0 — 2026-08-11

- Synchronized the public connector with Mora's hosted nine-tool read-only MCP contract.
- Added contract, architecture, security, contribution, and compatibility documentation.
- Added live drift checks for primitive inventory, repository linkage, and transport method behavior.

## Versioning policy

- The plugin version describes this public connector repository.
- The server-card version describes the hosted MCP service contract and is owned by the Mora app.
- The MCP protocol revision is negotiated by the hosted runtime and is not the plugin version.
- A hosted deployment timestamp is operational metadata, not a connector release.

Read the live server card before relying on a capability. A connector release does not itself deploy or change
the hosted MCP runtime.
