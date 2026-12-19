# Contributing

Contributions to this repository must stay within the public connector and workflow boundary. Do not add
private Mora runtime code, database queries, credentials, API keys, or claims that are not present in the
live server card or public documentation.

Repository: https://github.com/mora-marketer/mora-claude-plugin

## Documentation changes

1. Check the live server card and OAuth metadata.
2. Update `README.md`, the relevant skill, `docs/mcp-architecture.md`, and `docs/mcp-contract.json` together
   when the public contract changes.
   Keep the current safety boundary (`mora.read` by default, each write behind its own consent, account-scoped) explicit when changing auth or
   capability documentation.
3. The contract check runs daily from Mora's product repository against this repository's `master`, which is kept level
   with `main` (the default branch since 18 Dec 2026).
   The Claude directory accepts no scripts here, so it lives there. Mora maintainers run it before a release.
4. Explain client compatibility claims with a tested client and date. Do not imply that every MCP host
   supports prompts or resources just because the server advertises them.

## Pull requests

Describe whether the change affects connector installation, workflow behavior, or only documentation. Include
the live contract-check result. Never include access tokens, customer payloads, or unredacted OAuth URLs with
authorization codes.
