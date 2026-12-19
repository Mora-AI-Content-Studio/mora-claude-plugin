# Tools, data and clients

The reference behind the [README](../README.md): every tool the plugin's connection lists, what each kind of saving does, where data goes, the agents, which clients are verified, and Codex.

## What Claude can do

The plugin's connection (`/api/mcp/directory`, the same address as the Mora AI - Ads and Posts connector in Claude's directory) lists 62 tools: Mora's full server except the tools that plan pictures and video. Most read; one ad-library lookup spends a daily allowance (`look_up_brand_ads`), and 12 need their own approval. Seven save or edit drafts or boards, two publish a LinkedIn post you approved in Mora, one schedules an Instagram, Facebook Page or LinkedIn picture post you approve in Mora, one proposes a campaign change that waits for an owner's approval in Mora, and one sends feedback to Mora's team.

| Area | Tools |
| --- | --- |
| Brand and workspaces | `get_brand_profile`, `list_workspaces`, `check_copy` |
| Products and audiences | `list_products`, `list_audiences`, `list_content_angles` |
| Posts and plans | `list_posts`, `list_projects`, `get_brief_workspace`, `list_brief_runs`, `get_post_performance`, `get_revenue_attribution` |
| Campaign boards | `create_board`, `add_library_ads_to_board`, `list_campaign_ads`, `get_campaign_ad`, `list_campaign_draft_images`, `prepare_campaign_ad` |
| Board documents | `get_board_brief`, `save_board_draft`, `update_board_brief`, `get_board_performance` |
| LinkedIn posts | `prepare_linkedin_post`, `update_post_draft`, `prepare_linkedin_publication`, `submit_approved_linkedin_publication`, `get_linkedin_post_receipt` |
| Picture posts and calendar | `check_social_post`, `prepare_social_post`, `get_social_post_approval`, `list_calendar_posts` |
| Site checks | `check_site_tracking`, `check_landing_page` |
| Paid results | `get_campaign_review`, `get_ad_fatigue`, `get_ad_breakdown_results`, `get_paid_change_log`, `get_ad_iteration_diagnosis`, `propose_campaign_change`, `get_paid_campaign_performance`, `get_workspace_insights`, `get_paid_delivery_status`, `get_paid_trend`, `get_paid_audience_delivery`, `get_creative_performance`, `get_google_search_terms`, `get_conversion_setup`, `audit_paid_account`, `query_ad_insights`, `get_platform_suggestions`, `refresh_ad_account` |
| LinkedIn Ads | `get_linkedin_conversion_tracking`, `get_linkedin_campaign_setup`, `list_linkedin_matched_audiences`, `estimate_linkedin_audience` |
| Ad library | `find_ads`, `look_up_brand_ads`, `summarize_ad_patterns` |
| Helpers | `get_skill`, `search_tools`, `describe`, `send_mora_feedback` |

Prompts: `search_terms_review`, `ad_account_check`, `competitor_ads`, `marketing_performance_overview`, `marketing_diagnosis`, `write_like_what_worked`. Resource: `mora://brand/voice`.

Try asking: “Use my board brief and linked campaign results to suggest three angles for the next test. Show the evidence for each, then save the angle I choose as an editable test brief.” A saved brief is a text document you can reopen and revise in Mora.

### Saving, and what stays in Mora

- `prepare_campaign_ad` saves an editable Meta single-image ad under a kept angle on a planned campaign board. Choose the board, an angle already on it (each ad from `list_campaign_ads` carries its angle), and an eligible image, then open the returned editor link to edit the headline and primary text. The CTA is stored with the draft. It requires `mora.write.ad_drafts`. The receipt identifies a local draft. Provider delivery and campaign budget use their own workflows.
- `save_board_draft` adds a text brief to a board you can edit.
- `update_board_brief` revises a board document or makes it the working brief. An out-of-date version is refused. Changes to the approved product, offer, end date or never-say list go in the structured brief details.
- `prepare_linkedin_post` saves your exact words as a draft. With a board and a day it shows in that board's Posts block and on the calendar that day, still a draft. Pass `image_urls` (public links) to put pictures on it; Mora keeps its own copy of each. You choose **Schedule** or **Post now** in Mora.
- `update_post_draft` moves a draft to another day or board, changes its words, or replaces its pictures (`image_urls`). It edits drafts only, stops if someone changed the post since Claude read it, and clears an earlier approval when the words or pictures change. It uses `mora.write.post_drafts`.
- `list_projects` finds any board by name (`search`), by id, or from a post (`post_id`), and pages past the newest ten with `offset`.
- To publish from Claude or Codex, grant `mora.publish.linkedin` for the selected workspace. Ask the assistant to prepare publication of an existing personal LinkedIn text draft. Open the Mora approval link, check the exact words, profile, public visibility and immediate timing, and approve. Return to the assistant to submit the approval ID. Use the delivery receipt to check the result. Future scheduling, media, and organization pages use the native editor.

- `create_board` makes an empty campaign board in a workspace you chose, with an optional first draft brief. If an open board in that workspace from the last 30 days has the same name, it still makes the board and lists the others in `possible_duplicates`, so Claude can ask which one you meant. It uses `mora.write.drafts`.
- `add_library_ads_to_board` puts ads you picked from `find_ads` on a board as inspiration, as **Add to board** on Discover does: each is saved to the workspace's Saved, then added to the board you named, or to a new board. It answers each ad as added, already on the board or not found, with the board link. A board holds up to 20 things it is made from. It uses `mora.write.drafts`.
- `propose_campaign_change` proposes stopping a campaign Mora made, or switching one of its ads off, with the evidence. Nothing changes in the ad account until the owner or an admin approves it in Mora. It uses `mora.propose.ad_changes`.
- `send_mora_feedback` tells Mora's team that an answer looked wrong. Emails and phone numbers are removed first. It uses `mora.write.feedback`.
- `prepare_social_post` prepares one Instagram, Facebook Page or LinkedIn picture post or carousel, from public picture links you give, for a set time. It is scheduled only when the person approves it in Mora. Asking again for the same post returns the open approval instead of a second one. It uses `mora.publish.social`. `check_social_post` checks a Facebook, Instagram or LinkedIn post, text or pictures, by the rules Mora uses when it sends, and changes nothing.
- `look_up_brand_ads` fetches a named brand's current ads into Mora's shared library when it holds none, at most three a day.

This plugin does not make pictures or video. New ads are made in Mora's app. No tool spends money in an ad account.

## Data

The plugin itself is Markdown and JSON. It runs no code on your computer. Everything goes through Mora's server at `app.mora-marketer.com`, signed in with your Mora account over OAuth, and only for the workspaces you approve.

| What | Where it goes | When |
| --- | --- | --- |
| Your questions' tool calls (workspace, dates, filters) | Mora's server | Each time Claude calls a Mora tool |
| Draft copy you ask Claude to check | Mora's server (`check_copy`) | When Claude checks a draft against your brand |
| Text you ask Claude to save: briefs, board drafts, LinkedIn drafts, Meta ad drafts | Your Mora workspace | Only after you grant that kind of saving |
| A LinkedIn text post you approved in Mora | LinkedIn, through Mora | Only after you approve the exact post in Mora |
| An Instagram, Facebook Page or LinkedIn picture post you approved in Mora | Instagram, a Facebook Page or LinkedIn, through Mora | Only after you approve it in Mora |
| A proposed campaign change | Mora, for the account owner to approve | Nothing changes in the ad account until they approve it |
| A web address you or your ad points to | Mora fetches that one public page (`check_site_tracking`, `check_landing_page`) | When Claude checks tracking or a landing page |
| Targeting terms (locations, job titles, employers) | LinkedIn, through Mora (`estimate_linkedin_audience`) | When Claude sizes a LinkedIn audience |
| Picture links for a post | Mora fetches each picture from the link (`check_social_post`, `prepare_social_post`, `prepare_linkedin_post`, `update_post_draft`) and keeps its own copy | When Claude checks or prepares a picture post, or puts pictures on a draft |
| A brand name | Mora reads that brand's public ads from the Meta, Google and LinkedIn ad libraries (`look_up_brand_ads`) | Only for a brand you named that Mora's library lacks, at most three a day |
| A note that an answer looked wrong | Mora's team (`send_mora_feedback`), with emails and phone numbers removed | Only when Claude reports a wrong answer |

What comes back is your own account's data: brand, products, posts, plans and paid results from the ad accounts you connected in Mora. Mora's privacy policy: https://www.mora-marketer.com/legal/privacy-policy

## Agents

In Cowork and Claude Code, the plugin adds four read-only agents that Claude can hand a long job to. Each is told to only read, can't run commands or edit files, and returns a readout; Claude asks you before any saving, and every save needs its own approval in Mora.

| Agent | What it does |
| --- | --- |
| `paid-account-analyst` | Reads Meta, Google and LinkedIn results in Mora and returns a per-platform readout with evidence |
| `ad-library-researcher` | Sweeps Mora's ad library for a brand or niche and returns the hooks, offers and formats it shares |
| `copy-checker` | Checks draft ad copy against your brand voice and banned claims before anything is saved |
| `portfolio-analyst` | Reads every client or brand workspace and returns one row each, with the ones that need attention |

## Works with

| Client | Status |
| --- | --- |
| Claude web | Verified 29 November 2026 |
| Claude Code | Supported, this repository is its plugin |
| Claude Desktop | Expected, not yet verified |
| Codex CLI | 0.171.0 installed the plugin, signed in, listed workspaces and retrieved a skill reference on 29 November 2026 |
| Cursor, VS Code | Not verified |
| Windsurf | Not yet, it needs an API key |

## Codex

The same repository is also a Codex plugin, with the same skills and server. `main` is the default branch and holds the newest version; `--ref main` names it explicitly.

```bash
codex plugin marketplace add mora-marketer/mora-claude-plugin --ref main
codex plugin add mora@mora
codex mcp login mora --scopes mora.read
```

This requests workspace reads. To save a board draft, run `codex mcp login mora --scopes mora.read,mora.write.drafts` and approve the workspace on Mora's consent screen.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| Workspace access needed | Ask the account owner for a workspace, then **Check again** |
| No Mora tools | Remove the connector, add it again and start a new chat |
| A connector missing after switching Claude accounts | Add it in the account you are using |
| Claude shows **Reconnect** for ad results | Approve the extra permission, or keep using standard reads |

## Questions

**Why don't Mora's numbers match Ads Manager?** Check the same dates and the same level (campaign, ad set or ad). Meta and Google days follow the ad account's time zone, so the last day can be partial. Each platform counts its own conversions, so the same sale can appear on two platforms; Mora never adds them together.

**Can Claude change my campaigns?** No. Claude can propose stopping a campaign Mora made, or switching one of its ads off, with the evidence. Nothing changes until the account owner approves it in Mora.

**My accounts use different currencies.** Each stays in its own currency. Mora never converts or adds money across currencies.

**I run ads for several clients.** Give each client its own workspace in Mora and approve the ones Claude may read. Name the client in your question, or Claude asks which one.

**Is the data current?** Mora syncs each connected ad account. Every answer carries its window and when the account last synced; a window Mora hasn't synced reads as "not measured", never zero.

**Does Claude see other companies' ad accounts?** No. The ad library holds other brands' public ads only: the words, the channel and how long each has run. It holds no one's spend or results.
