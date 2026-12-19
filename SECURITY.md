# Security policy

## Scope

This repository contains public connector configuration and workflow documentation. The hosted MCP runtime
and OAuth implementation are private Mora application code. Do not submit secrets, private runtime code,
database identifiers, or customer data here.

Repository: https://github.com/mora-marketer/mora-claude-plugin

## Safe use

- Install from the public repository, but authenticate only through Mora's browser consent flow.
- Do not paste a Mora session token or OAuth token into source control, prompts, screenshots, issue reports,
  `.mcp.json`, or shared configuration.
- Mora uses OAuth 2.1 authorization code, public CIMD client identity, and PKCE S256. There is no public API-key
  program and no Dynamic Client Registration endpoint.
- Connections default to `mora.read`. Each of these is asked for separately, only when a tool needs it, and only for
  the workspaces the person approves. All tools are account-scoped.
  - `mora.read.ads`: ad-account reporting
  - `mora.write.drafts`: board draft documents and new boards
  - `mora.write.briefs`: editing a board's working brief
  - `mora.write.post_drafts`: unscheduled LinkedIn text drafts
  - `mora.write.ad_drafts`: editable Meta single-image ad drafts
  - `mora.publish.linkedin`: publishing one personal LinkedIn text post the person approved in Mora
  - `mora.publish.social`: scheduling one Instagram, Facebook Page or LinkedIn picture post the person approved in Mora
  - `mora.propose.ad_changes`: proposing a campaign change that an owner approves in Mora
  - `mora.write.feedback`: telling Mora's team an answer looked wrong
- Mora's server also supports `mora.write.knowledge` and `mora.write.reach` for other Mora connections; no tool in
  this plugin asks for them.
- The plugin runs no code on the user's machine and reaches only `app.mora-marketer.com`.
- Treat tool output as private account data and do not forward it to another service without the account
  owner's direction.

## Reporting a vulnerability

For credential exposure, tenant-isolation, OAuth, or hosted-runtime issues, contact `security@mora-marketer.com`
with the affected endpoint, reproduction steps, timestamps, and redacted evidence. Do not open a public issue
for an active credential or a suspected cross-account data disclosure.

For connector-only bugs, open a GitHub issue after removing tokens and private account data.
