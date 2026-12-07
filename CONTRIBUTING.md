# Contributing

Contributions to this repository must stay within the public connector and workflow boundary. Do not add
private Mora runtime code, database queries, credentials, API keys, or claims that are not present in the
server card or public documentation.

Repository: https://github.com/Mora-AI-Content-Studio/mora-claude-plugin

## Documentation changes

1. Check the server card, the `?profile=ads` tool list and OAuth metadata.
2. Update `README.md`, the relevant skill, `docs/mcp-architecture.md`, and `docs/mcp-contract.json` together
   when the public contract changes.
   Keep the current safety boundary (reading by default under `mora.read`; boards and briefs, Meta ad drafts and feedback each ticked by the person on Mora's sign-in page; only for the workspaces approved; account-scoped) explicit when changing auth or
   capability documentation.
3. The contract check runs daily from Mora's product repository against this repository's `master`.
   The Claude directory accepts no scripts here, so it lives there. Mora maintainers run it before a release.
4. Explain client compatibility claims with a tested client and date. Do not imply that every MCP host
   supports prompts or resources just because the server advertises them.

## Pull requests

Describe whether the change affects connector installation, workflow behavior, or only documentation. Include
the contract-check result. Never include access tokens, customer payloads, or unredacted OAuth URLs with
authorization codes.
