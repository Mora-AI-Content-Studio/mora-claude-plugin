# Mora AI MCP architecture and contract

This repository is Mora AI's public connector and workflow package. It is not the Mora MCP server. The server is
hosted by Mora at:

```text
https://app.mora-marketer.com/api/mcp
```

This plugin connects to `https://app.mora-marketer.com/api/mcp?profile=ads`, the tool list Mora serves for this
listing in Claude's plugin directory.

Repository: https://github.com/Mora-AI-Content-Studio/mora-claude-plugin

## How the pieces fit

```mermaid
flowchart LR
    client["Claude or another MCP client"]
    plugin["This repository<br/>connector settings and skills"]
    endpoint["app.mora-marketer.com/api/mcp?profile=ads"]
    runtime["Mora<br/>sign-in, consent and tools"]
    client -->|installs| plugin
    plugin -->|points at| endpoint
    client -->|calls| endpoint
    endpoint --> runtime
```

This repository holds configuration and prose. The server, sign-in and tool code run inside Mora and are not
published here. Human documentation is at https://www.mora-marketer.com/developers/mcp.

## What the connection does

The `ads` profile lists 16 tools. It needs no ad account. It lets Claude search Mora's shared ad library (Meta,
Google, LinkedIn and TikTok ads, returned as text and links, never as pictures or video), read the person's brand
and products in Mora, make a campaign board and save a text brief on it, and save an editable Meta single-image ad
draft on a board that has a kept angle, using an image a workspace owner or admin confirmed as the brand's own. It can also read a board's brief and revise it with the person's approval.

A tool the profile does not list cannot be called through this connection. Ad account reads are served to a
separate Mora plugin, `mora-paid-ads`.

## Tools

| Tool                         | What it does                                                                                  | Needs                  |
| ---------------------------- | --------------------------------------------------------------------------------------------- | ---------------------- |
| `list_workspaces`            | The account's workspaces (brands)                                                             | `mora.read`            |
| `get_brand_profile`          | The business, its buyers and its voice                                                        | `mora.read`            |
| `list_products`              | The Shopify catalogue; withheld when the connection covers only some workspaces               | `mora.read`            |
| `find_ads`                   | Stored library ads as text, run length and links; hook, angle and offer readings for some ads | `mora.read`            |
| `look_up_brand_ads`          | Reads a named brand's current Meta, Google and LinkedIn ads into the library; daily allowance | `mora.read`            |
| `summarize_ad_patterns`      | Counts across up to 40 stored ads                                                             | `mora.read`            |
| `list_projects`              | The workspace's campaigns and boards                                                          | `mora.read`            |
| `create_board`               | A new campaign board, optionally with a first draft brief                                     | `mora.write.drafts`    |
| `save_board_draft`           | A new brief or storyboard document on an existing board                                       | `mora.write.drafts`    |
| `list_campaign_ads`          | A board's ads and its kept angles (`angles`)                                                  | `mora.read`            |
| `list_campaign_draft_images` | Images the workspace confirmed as its own, eligible for a Meta draft                          | `mora.read`            |
| `get_board_brief`            | A board's saved documents and its working brief                                              | `mora.read`            |
| `update_board_brief`         | Revises a board document, makes one the working brief, or changes its typed details           | `mora.write.briefs`    |
| `prepare_campaign_ad`        | One editable Meta single-image ad draft under a kept angle                                    | `mora.write.ad_drafts` |
| `check_copy`                 | Checks a draft against the workspace's voice rules; changes nothing                           | `mora.read`            |
| `send_mora_feedback`         | Tells Mora's team an answer looked wrong                                                      | `mora.write.feedback`  |

Prompt: `competitor_ads`. The profile serves no resources.

`create_board`, `save_board_draft`, `update_board_brief` and `prepare_campaign_ad` need a connection granted to named workspaces; a grant
to the whole account is refused. No tool makes pictures or video, publishes, schedules, spends money or changes a
campaign in an ad account.

## Sign-in and request flow

```mermaid
sequenceDiagram
    participant C as MCP client (Claude Code, ...)
    participant R as Protected-resource metadata
    participant A as Mora authorization server
    participant U as User (browser consent)
    participant M as Mora MCP server

    C->>R: GET /.well-known/oauth-protected-resource
    R-->>C: authorization server location
    C->>A: authorization_code request<br/>client_id = CIMD https:// URL, PKCE S256
    A->>A: fetch and validate the client's CIMD document<br/>(no /register endpoint)
    A->>U: consent screen (reading included; each saving line unticked)
    U-->>A: approve, for the workspaces ticked
    A-->>C: opaque OAuth bearer token
    C->>M: POST JSON-RPC /api/mcp?profile=ads (Bearer token on every request)
    M->>M: resolve the account owner and run the tool
    M-->>C: result, scoped to the consenting account
```

The server's sign-in challenge asks for `mora.read` only. Mora's sign-in page offers every other permission as its
own line whatever the client asked for: ad reporting ticked, each write unticked. So a person who wants Claude to save
a board or brief ticks "Create boards and save draft briefs and storyboards", and for a Meta ad draft also "Save
editable Meta ad drafts" for that workspace. A write tool called without its scope answers with a 403
`insufficient_scope` naming it; the client opens the sign-in page again, the person ticks the line, and the client
retries. A client that cannot present a CIMD `client_id` (one that only
implements Dynamic Client Registration) fails before any tool is called.

The client discovers the flow from:

- Protected resource metadata: `https://app.mora-marketer.com/.well-known/oauth-protected-resource`
- Authorization server metadata: `https://app.mora-marketer.com/.well-known/oauth-authorization-server`
- Server card: `https://app.mora-marketer.com/.well-known/mcp/server-card.json`

## Data and behavior boundaries

- Results are scoped to the account that granted consent, and to the workspaces it ticked.
- Every tool answers for one workspace at a time.
- Empty catalogue, brand or board data comes back with a note saying why; clients must not invent the missing facts.
- The ad library holds what ads say and how long they have run, never spend, reach or results.
- `GET /api/mcp` and `DELETE /api/mcp` return `405` with `Allow: POST, OPTIONS`; the deployment is stateless.

## Verified client compatibility

| Client            | Status               | Evidence                                                                                                   |
| ----------------- | -------------------- | ---------------------------------------------------------------------------------------------------------- |
| Claude web        | Verified             | Custom connector, browser consent and a successful `list_workspaces` call, 29 November 2026.               |
| Claude Code       | Supported            | This repository is its plugin.                                                                             |
| Claude Desktop    | Expected, unverified | Ships Anthropic's CIMD-capable SDK. Not tested on its own.                                                 |
| Codex CLI 0.171.0 | Verified             | Marketplace install, browser consent and `list_workspaces` through the Codex app server, 29 November 2026. |
| Cursor            | Not yet supported    | Cursor has an open feature request for CIMD support; no shipped support found as of 19 August 2026.        |
| VS Code           | Not yet supported    | No public evidence of CIMD support found as of 19 August 2026.                                             |

These were verified on the full server address. Re-test before changing a status.

## Contract source of truth

The server is authoritative for tool names and availability. The checked-in summary is
[`docs/mcp-contract.json`](./mcp-contract.json). Mora checks this repository from its product repository, because
the Claude directory accepts no scripts here.
