# Mora AI MCP architecture and contract

This repository is Mora AI's public connector and workflow package. It is not the Mora MCP runtime.
The runtime is hosted by Mora at:

```text
https://app.mora-marketer.com/api/mcp
```

Repository: https://github.com/mora-marketer/mora-claude-plugin

## How the pieces fit

```mermaid
flowchart LR
    client["Claude or another MCP client"]
    plugin["This repository<br/>connector settings and skills"]
    endpoint["app.mora-marketer.com/api/mcp"]
    runtime["Mora<br/>sign-in, consent and tools"]
    client -->|installs| plugin
    plugin -->|points at| endpoint
    client -->|calls| endpoint
    endpoint --> runtime
```

This repository holds configuration and prose. The server, sign-in and tool code run inside Mora and are not
published here. Human documentation is at https://www.mora-marketer.com/developers/mcp.

## What the connection does

The connection lets an authorized AI client read the signed-in account's own marketing context before
drafting content: brand profile, products, posts, recorded performance, projects, audiences, content angles,
brief research, revenue attribution, paid-ad delivery across Google/Meta/LinkedIn, and — for LinkedIn Ads —
real audience sizing, a campaign's stored setup, synced matched audiences, and conversion-tracking
readiness. An account can hold more than one workspace (brand kit); `list_workspaces` lists them so a
question about one client's marketing is never answered with another's data. It is designed to reduce
confident guesses about a business.

Immediate personal LinkedIn text publishing uses an expiring approval bound to the exact post and destination. Shared ad-library tools return stored descriptions and links. They do not return the underlying media. The plugin's directory profile lists 62 tools: 50 reads and 12 that each need their own approval (`docs/mcp-contract.json`). This connection does not make pictures or video.
Additional tools for reporting, copy checks and tool discovery include `find_ads`, `summarize_ad_patterns`, `get_workspace_insights`, `get_paid_delivery_status`, `get_paid_trend`, `get_paid_audience_delivery`, `get_conversion_setup`, `get_creative_performance`, `get_google_search_terms`, `audit_paid_account`, `check_copy`, `get_skill`, `search_tools`, `describe`.

`/api/mcp?profile=compact` lists the same tools with lighter descriptions. The full server lists 65 tools on its
server card (`https://app.mora-marketer.com/.well-known/mcp/server-card.json`, 18 Dec 2026). Each tool that writes
asks for its own consent scope: `mora.write.drafts`, `mora.write.briefs`, `mora.write.ad_drafts`,
`mora.write.post_drafts`, `mora.write.video_plans`, `mora.publish.linkedin`, `mora.publish.social`,
`mora.propose.ad_changes` and `mora.write.feedback`. Nothing in an ad account changes before a person approves it in
Mora. `mora.read` is
what a connection requests by default. `mora.read.ads` gates the ad-platform tools, including the five —
`get_paid_campaign_performance`, `estimate_linkedin_audience`, `get_linkedin_campaign_setup`,
`list_linkedin_matched_audiences`, and `get_linkedin_conversion_tracking` — and is obtained by step-up:
calling any of them without it returns `403 insufficient_scope` with `scope="mora.read mora.read.ads"`,
and the client re-authorizes so the account owner can approve ad reporting on its own consent line. A
`mora.read` grant never receives ad data.

What an assistant can ask and do for each ad platform, and how Mora differs from the platform's own MCP server, is on
[Meta Ads](https://www.mora-marketer.com/developers/mcp/meta-ads),
[Google Ads](https://www.mora-marketer.com/developers/mcp/google-ads) and
[LinkedIn](https://www.mora-marketer.com/developers/mcp/linkedin).

## Sign-in and request flow

```mermaid
sequenceDiagram
    participant C as MCP client (Claude Code, ...)
    participant R as Protected-resource metadata
    participant A as Mora authorization server
    participant U as User (browser consent)
    participant M as Mora MCP runtime

    C->>R: GET /.well-known/oauth-protected-resource
    R-->>C: authorization server location
    C->>A: authorization_code request<br/>client_id = CIMD https:// URL, PKCE S256
    A->>A: fetch and validate the client's CIMD document<br/>(no /register endpoint)
    A->>U: consent screen (mora.read by default, other scopes by separate consent)
    U-->>A: approve
    A-->>C: opaque OAuth bearer token
    C->>M: POST JSON-RPC /api/mcp (Bearer token on every request)
    M->>M: resolve the account owner and run the tool
    M-->>C: result, scoped to the consenting account
```

A client that cannot present a CIMD `client_id` (i.e. one that only implements Dynamic Client Registration)
fails at the second step, before any tool, resource, or prompt is ever negotiated — see
[Works with](../README.md#works-with) in the README for which clients have been verified.

The client discovers the flow from:

- Protected resource metadata: `https://app.mora-marketer.com/.well-known/oauth-protected-resource`
- Authorization server metadata: `https://app.mora-marketer.com/.well-known/oauth-authorization-server`
- Server card: `https://app.mora-marketer.com/.well-known/mcp/server-card.json`

This repository contributes connector configuration and workflow skills. It never contains private handler
code, database access, credentials, or a replacement OAuth server.

## MCP primitives

Tools are selected by the model. The tools are:

`list_posts`, `get_post_performance`, `get_brand_profile`, `get_brief_workspace`, `list_products`, `get_revenue_attribution`, `list_projects`, `list_audiences`, `list_content_angles`, `find_ads`, `look_up_brand_ads`, `summarize_ad_patterns`, `list_brief_runs`, `get_paid_campaign_performance`, `estimate_linkedin_audience`, `get_linkedin_campaign_setup`, `list_linkedin_matched_audiences`, `get_linkedin_conversion_tracking`, `get_workspace_insights`, `get_paid_delivery_status`, `get_paid_trend`, `get_paid_audience_delivery`, `get_conversion_setup`, `get_creative_performance`, `get_google_search_terms`, `query_ad_insights`, `audit_paid_account`, `list_workspaces`, `list_campaign_ads`, `get_campaign_ad`, `list_campaign_draft_images`, `prepare_campaign_ad`, `save_board_draft`, `get_board_brief`, `update_board_brief`, `get_board_performance`, `prepare_linkedin_post`, `update_post_draft`, `get_linkedin_post_receipt`, `prepare_linkedin_publication`, `submit_approved_linkedin_publication`, `check_social_post`, `list_calendar_posts`, `prepare_social_post`, `get_social_post_approval`, `create_board`, `add_library_ads_to_board`, `get_campaign_review`, `get_ad_fatigue`, `get_ad_breakdown_results`, `get_paid_change_log`, `get_platform_suggestions`, `refresh_ad_account`, `get_ad_iteration_diagnosis`, `propose_campaign_change`, `send_mora_feedback`, `check_site_tracking`, `check_landing_page`, `check_copy`, `get_skill`, `search_tools`, `describe`.

Every tool answers for one workspace at a time: the active one, unless `workspace_id` or `workspace_name` is passed.
Ad-account tools need `mora.read.ads`.

The resource `mora://brand/voice` is attached by the user when they want brand voice to remain in context for
the conversation. The prompts `ad_account_check`, `search_terms_review`, `competitor_ads`,
`write_like_what_worked`, `marketing_performance_overview` and `marketing_diagnosis` are named user-invoked workflows,
not hidden autonomous actions.

Clients should inspect negotiated capabilities. A client may support tools without supporting resources or
prompts; the connector does not assume every host renders every primitive identically.

## Data and behavior boundaries

- Results are scoped to the account that granted consent.
- Empty catalogue, post, performance, audience, angle, or brief data is returned with explanatory context;
  clients must not invent the missing business facts.
- List results use bounded limits and may include a truncation note directing the client to narrow the query.
- `GET /api/mcp` and `DELETE /api/mcp` return `405` with `Allow: POST, OPTIONS` because this deployment is
  stateless and does not expose a GET stream or session teardown. `OPTIONS` is the CORS preflight.
- The public connector is separate from browser WebMCP. Browser WebMCP is a signed-in, consent-gated app
  capability and is not this HTTP endpoint or its OAuth discovery mechanism.

## Verified client compatibility — evidence

The README states the headline table; this is the evidence behind it, kept here rather than in the
top-level README because it's implementation detail, not something a first-time reader needs.

| Client            | Status                        | Evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Claude web | Verified | Custom connector, browser consent and a successful `list_workspaces` call, 29 November 2026. |
| Claude Code       | Supported                     | This repository is its connector; exercised on every use.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Claude Desktop    | Expected, unverified          | Ships Anthropic's CIMD-capable SDK. No independent live test performed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Codex CLI 0.171.0 | Verified | Marketplace install, the shared skills, browser consent, `list_workspaces` and `get_skill` through the Codex app server on 29 November 2026. Mora maintainers re-run the installation check before each release. |
| Cursor            | Not yet supported             | Not independently live-tested (Cursor isn't installed on the machine this was verified from). Cursor has an open community feature request specifically asking for CIMD support (forum: "MCP OAuth: CIMD Support Plans and Timelines"), with no shipped-support changelog entry found as of 2026-08-19 — i.e. this is Cursor's own tracked gap, not speculation.                                                                                                                                                                                      |
| VS Code           | Not yet supported, unverified | No public evidence of CIMD support found as of 2026-08-19. Not independently live-tested.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

Re-verify before changing any status in the README table — do not upgrade a row from evidence alone getting
older; re-test or find a dated changelog entry from the client vendor.

## Contract source of truth

The live server card is authoritative for primitive names and availability. The checked-in summary is
[`docs/mcp-contract.json`](./mcp-contract.json). Mora runs a daily check from its product repository. The check compares the summary and public documentation with the live card and verifies the transport
method behavior. It does not claim input/output JSON Schemas that the public server card does not expose.

### Board documents

`save_board_draft` saves a new text brief to an existing board after separate `mora.write.drafts` consent and a current author check. Identical requests are idempotent. The receipt identifies the board and saved document. The official campaign brief is promoted separately in Mora.

### Board operations and LinkedIn handoff

`get_board_brief` exposes versioned board text; `update_board_brief` revises or promotes it with separate brief-edit consent. `get_board_performance` reads board-bound paid reporting. `prepare_linkedin_post` creates a draft post, optionally on a board and a calendar day, with separate post-draft consent; `update_post_draft` changes a draft's words, board or day under the same consent, held to the `updated_at` it read; `get_linkedin_post_receipt` reports recorded delivery evidence. `add_library_ads_to_board` takes up to 20 `libraryAdRef` values from `find_ads`, saves each ad to the workspace's Saved and adds it to an existing board or a new one, with draft-write consent, the same as Discover's Add to board; each ad is answered as added, already on the board or not found. For an immediate personal text post, `prepare_linkedin_publication` returns a native human approval link and `submit_approved_linkedin_publication` submits the approved ID through Mora’s native delivery path.

`list_campaign_draft_images` lists eligible workspace image IDs. An editor can use `prepare_campaign_ad` with `mora.write.ad_drafts` to save an editable Meta single-image creative on a kept board angle. The receipt links to the saved creative. Campaign execution is a separate operation.
