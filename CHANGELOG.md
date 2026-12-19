# Changelog

Repository: https://github.com/mora-marketer/mora-claude-plugin

## 0.16.15 — 2026-12-18

Fixes found by the plugin's evals:

- campaign-plan makes a new board with `create_board` when asked for one, instead of asking which existing board.
  It writes the plan with stated defaults and asks at most two questions at the end, and a request to save is the
  yes. Saving a brief someone wrote themselves skips the plan.
- ad-library-research reads ads with `find_ads` before counting patterns, says whether an ad runs only from its
  run status, and ends with a Source line.
- tracking-and-landing-check says a primary add-to-cart (or other early-step) Google conversion makes conversions
  and ROAS read high.
- linkedin-b2b-campaign-plan and the tool reference name the audience estimate's fields as it returns them:
  `unresolvedTerms` and `notSupported`.

## 0.16.14 — 2026-12-18

- `prepare_social_post` now prepares Facebook Page picture posts and carousels for a set time, as it does for Instagram
  and LinkedIn. A Facebook Page post is scheduled only when you approve the exact pictures, words, Page and time in
  Mora. It never posts to a personal Facebook profile. Words-only Facebook posts, video, X and TikTok are not covered.
  The manifests, README and guides say so.

## 0.16.13 — 2026-12-18

- The plugin connects to `https://app.mora-marketer.com/api/mcp/directory`, the address of the Mora AI - Ads and Posts
  connector in Claude's connector directory, in `.mcp.json`, the Codex manifest and Cursor's `mcp.json`. Someone with
  both the connector and the plugin now has one connection and signs in once. The tools are the same 62. A copy
  installed before this version asks you to sign in to Mora once more.
- The description no longer says "read-only by default". It says what waits for your approval in Mora: drafts,
  scheduled Instagram and LinkedIn posts and a proposal to stop a campaign.


- `main` is the default branch, and `master` is moved level with it. Claude's directory serves a reviewed commit, not
  `master`, so the 0.16.3 freeze kept GitHub visitors, `npx skills`, Codex and Cursor's import on an old version.
- `docs/mcp-architecture.md` gives the directory profile's 62 tools (50 reads, 12 that need their own approval) as
  `docs/mcp-contract.json` lists them, and the full server's 65 tools and nine write scopes as its server card lists
  them on 18 Dec 2026. `mora.write.knowledge` is not on the server card, so the guide no longer names it. The guide
  links the Meta Ads, Google Ads and LinkedIn pages on mora-marketer.com.
- Cursor plugin: `.cursor-plugin/plugin.json`, `.cursor-plugin/marketplace.json` and `mcp.json` (the connector in
  `.mcp.json` with Cursor's client ID), so Cursor can install the connector, the skills and the agents from this repository through
  **Customize** > **From GitHub Repository**. Cursor signs in with a fixed client ID,
  `https://www.mora-marketer.com/oauth/cursor-client.json`, the Client ID Metadata Document Mora's server reads.

## 0.16.12 — 2026-12-17

- Eight skills (`ad-account-check`, `campaign-plan`, `content-performance-audit`, `daily-check`, `linkedin-b2b-campaign-plan`, `paid-ad-copy`, `tracking-and-landing-check`, `weekly-briefing`) had a description that strict YAML readers refused, so the skills installer and some agents skipped them. Each description is now quoted; the words are unchanged.
- The README adds the `npx skills add` line for Cursor, GitHub Copilot, Gemini CLI and other agents.

## 0.16.11 — 2026-12-17

- With no Shopify store, `list_products` returns `website_offerings`: the products and prices Mora read on the workspace's website. The brand brief, ad copy and campaign plan skills use them, named exactly as written, instead of saying there is no product to name.
- `get_brand_profile` gives one font pair and palette: the brand kit's current ones, the same Mora uses to make ads.
- Needs Mora's server from the 17 Dec 11:05 build or later; before it, a workspace without a store still returns an empty list.

## 0.16.10 — 2026-12-17

- `prepare_linkedin_post` and `update_post_draft` take `image_urls`: public picture links Mora downloads and keeps its own copy of on the draft. A repeat save never replaces pictures already on a draft; `update_post_draft` replaces them, held to the `updated_at` Claude read, and new pictures clear an earlier approval.
- `create_board` lists open boards in the same workspace from the last 30 days with the same name in `possible_duplicates`, so Claude can ask which one the person meant.
- Asking `prepare_social_post` again for the same post returns its open approval instead of a second one.
- Pictures on drafts need Mora's server from the 17 Dec 21:05 build or later; before it, a save with `image_urls` is refused.

## 0.16.9 — 2026-12-17

- `add_library_ads_to_board` puts ads from Mora's ad library on a campaign board as inspiration, as **Add to board** on Discover does: each ad is saved to the workspace's Saved, then added to a board you name or a new one. It answers each ad as added, already on the board or not found, with the board link. It uses `mora.write.drafts`. The connection lists 62 tools.
- The ad library research skill ends by offering to put the ads the person picked on a board.
- Needs Mora's server from 17 Dec 2026 or later; on an older server the tool is not listed.

## 0.16.8 — 2026-12-17

- The setup skill says how to save so the person can find it: a LinkedIn draft goes on a board (`board_id`) and a calendar day (`planned_for`) and stays a draft, and every save ends by telling the person the result's `where` line and link.
- On accounts with several workspaces, every save passes `expect_workspace_name`; a `WORKSPACE_MISMATCH` means nothing was saved.
- `check_social_post` checks Facebook, Instagram and LinkedIn posts by the rules Mora uses when it sends, including text posts.
- The content gap check reads posts per board (`campaign_id`), flags `stale` posts and can look at what changed (`updated_since`).
- `update_post_draft` moves or rewords a draft already on a board, and `list_projects` finds any board by name or from a post. The connection lists 61 tools.
- Needs Mora's server from 17 Dec 2026 or later; on an older server these arguments are refused.

## 0.16.7 — 2026-12-15

- Three tools the server already serves are now documented: `query_ad_insights` (a live read-only question to Meta or Google that stored reads can't answer), `get_platform_suggestions` (Meta's suggestions or Google's Recommendations for one campaign) and `refresh_ad_account` (read a connected ad account again now). All three need ad reporting consent and change nothing in an ad account. The connection lists 60 tools.

## 0.16.6 — 2026-12-14

- Mora AI's marketplace comes first in the Claude app too (the directory review may take weeks); the directory stays as the second route. Matches Mora's site and help center.

## 0.16.5 — 2026-12-14

- In the Claude app, the README and the setup skill give Claude's directory first (one click, every current tool) and Mora AI's marketplace for the newest skills, as Mora's site and help center do. Claude Code still installs from the marketplace.

## 0.16.4 — 2026-12-14

- Install from Mora AI's plugin marketplace, `mora-marketer/plugins` (`/plugin install mora@mora-ai`), which serves the newest version. The setup skill gives it and the directory.
- The README is shorter, in the shape of a skill repo: what to ask, install, the 16 skills with links, what Claude can change and what it sends. The tool list, every kind of saving, where data goes, the agents, client support, Codex and troubleshooting moved to `docs/tools-and-data.md`.
- The Codex manifest's version matches the Claude manifest again.

## 0.16.3 — 2026-12-11

- Name, display name and author match the live 0.7.0 listing, so Claude's directory can accept the update.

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
