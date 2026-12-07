# Changelog

Repository: https://github.com/Mora-AI-Content-Studio/mora-claude-plugin

## 0.17.0 (2026-12-07)

- The plugin has one job: ads other brands run, and your own campaign planned from them. It connects to `https://app.mora-marketer.com/api/mcp?profile=ads`, which lists 16 tools: the ad library, the brand and products, boards and briefs (read and revise), editable Meta ad drafts, the copy check and feedback. No ad account is needed.
- Five skills: ad-library-research, brand-brief, campaign-plan, paid-ad-copy and mora-setup (renamed from mora-mcp-setup). Each says what to do when Mora isn't connected and, where it applies, when the library has no ads for a brand or the workspace has no products.
- campaign-plan and paid-ad-copy plan from the brand, its products and the ad library, and end by saving a brief to a board. They save an editable Meta draft only where the board has a kept angle and an image the workspace confirmed as its own.
- Removed the skills and agents that read ad accounts, results, organic posts or LinkedIn posting, and the guide to tools this connection doesn't list. Reading ad account results moves to Mora's separate plugin, `mora-paid-ads`.
- Two agents remain: ad-library-researcher and copy-checker.
- Claude can read a board's brief and its saved documents, and revise it when you ask: tighten a section, correct a line, make a saved draft the working brief, or change the working brief's product, offer, end date or never-say list. Revising needs its own line on Mora's sign-in page, **Edit board documents and set the campaign brief**, which starts unticked. A change is refused when the document was edited after Claude read it, so Claude reads it again and tries once more. campaign-plan reads the brief already on a board before planning onto it; the setup skill and README name the line. The plugin keeps every change it can make with your approval and does not describe itself as read-only.
- The listing description, keywords, README, contract summary and Codex manifest describe the new tool list. Mora's sign-in page offers each saving permission unticked; the setup skill and README say which line to tick for each job, and a save that lacks one answers with a 403 that names it. The person reconnects Mora and ticks it, then Claude retries. A request to save is the yes; otherwise Claude offers once. The Codex login passes only `mora.read`: asking for the write scopes there ticked nothing on that page.

## 0.16.2 — 2026-12-06

- Fixes the refusal of 0.16.1: no text file names a bundled image's path any more. Only the manifest's icon field points at the icon.

## 0.16.1 — 2026-12-06

- Fixes the directory's refusal of 0.16.0: the manifest no longer carries `network`, a field outside the directory's allowed list.
- The icon is back in the folder beside the manifest, where the directory looks for it.
- Agents no longer list Mora's tools by their Claude Code names, which don't resolve in Cowork; they can't run commands or edit files.
- `.mcp.json` uses the documented `mcpServers` shape. The README header pictures are gone, so the icon is the only image.

## 0.16.0 — 2026-12-06

- Four read-only agents for Cowork and Claude Code: paid-account-analyst, ad-library-researcher, copy-checker and portfolio-analyst (every client workspace at once, for agencies). None of them can save, publish or propose a change.
- Three workflow skills: daily-check (safe as a scheduled morning task), budget-pacing (month-to-date and forecast) and weekly-briefing (the one priority, what's working, what to ignore).
- The listing description names the platforms and jobs, and the setup skill ends with a first report and questions that fit what is connected.
- Paid ad copy and campaign plans check every draft against the brand with `check_copy` in chat, and every skill that saves shows the text and asks once first.
- client-portfolio gives agencies one row per client in chat. Search terms and budget pacing can work from a pasted export when Mora isn't connected. The ad library asks before using a daily brand lookup.
- Two new skills: search-terms-review (Google search terms and negatives to review) and tracking-and-landing-check (pixels and tags, conversion setup, and whether a landing page backs the ad).
- The README lists every place data goes, and SECURITY.md lists every permission the plugin's tools can ask for.
- Corrections: the marketing overview uses the period comparison, ROAS and CPA the server returns, and who a campaign reached; the ad account check covers tracking, change history and Google search terms; the LinkedIn publishing steps are back, in the paid ad copy skill.
- The manifest names the one host the plugin reaches and a support email. The README header uses a plain Markdown image.

## 0.15.4 — 2026-12-06

- Two new skills: ad-library-research (what a brand or niche is running now) and ad-account-check (account health, tired ads, what carries a campaign).
- Every skill now says what to do when Mora isn't connected yet, and skill descriptions use the words people ask with. The setup skill is shorter, with the tool guide in a reference file.
- The listing shows the name Mora AI and links to the setup guide, support and terms of service.
- The marketing overview reads a paid trend with `get_paid_trend` instead of saying none exists, and the setup skill gives the directory address everywhere.

## 0.15.3 — 2026-12-06

- The plugin connects to `https://app.mora-marketer.com/api/mcp?profile=directory`, the tool list Mora serves for Claude's plugin directory. The plugin reads results, the ad library and the brand, writes copy and text briefs, saves Meta drafts from pictures the workspace already owns, and prepares posts for approval in Mora. It does not make pictures or video; ads are made in Mora's app.
- Added the picture-post tools: `check_social_post`, `prepare_social_post` (scheduled only after approval in Mora), `get_social_post_approval` and `list_calendar_posts`.
- The setup guide link points to the Claude page in Mora's help centre.

## 0.15.2 — 2026-12-06

- Kept only file types the Claude directory accepts. The header pictures are PNG files, and the contract, first-connection and Codex install checks moved to Mora's product repository, where they run daily against this one. Nothing in this repository reads a credential from your machine.
- Added the plugin icon and the privacy policy link to the manifest. The Codex manifest no longer points at an image file.
- Synced the documented tools with the live server, including `create_board`, `look_up_brand_ads`, five campaign review reads, `propose_campaign_change` (waits for an owner's approval in Mora) and `send_mora_feedback`.
- New description and keywords. The README starts with the install from Claude's plugin directory; Codex setup moved to its own section.

## 0.15.1 — 2026-11-29

- Updated the Claude and Codex marketplace descriptions and the paid-copy skill trigger for editable campaign ads.

## Earlier releases

Releases 0.1.0 to 0.15.0 are in this repository's git history.
