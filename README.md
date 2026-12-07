# Mora for Claude

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/badge/version-0.17.0-green.svg)](./CHANGELOG.md)
[![Skills](https://img.shields.io/badge/skills-5-blueviolet.svg)](#skills)
[![Agents](https://img.shields.io/badge/agents-2-blueviolet.svg)](#agents)
[![Tools](https://img.shields.io/badge/tools-16-0c3a46.svg)](#what-claude-can-do)
[![Setup guide](https://img.shields.io/badge/setup%20guide-help%20center-0c3a46.svg)](https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora)

Search Mora's library of ads other brands run on Meta, Google and LinkedIn, and read each one in words: its text, how long it ran and, where Mora has read it, its hook, angle and offer. Then write copy in your brand's voice from your products in Mora, plan a campaign and save the brief to a board in Mora, where the pictures are made. No ad account needed.

## What you can ask

- "What has AG1 run on Meta, and which ads ran the longest?"
- "What do the long-running ads for coffee subscription brands have in common?"
- "Plan a campaign for our spring sale and save the brief to a new board in Mora."
- "Read my Holiday gift box board's brief, tighten the audience section, and save it as the working brief."

The third saves to your Mora workspace, so it needs **Create boards and save draft briefs and storyboards** ticked on Mora's sign-in page (see [Install](#install)); if it isn't, Claude's save asks for it and tries again once you tick it. The fourth changes a document that is already on the board, so it needs its own line, **Edit board documents and set the campaign brief**.

Claude quotes what each ad says, how long it ran and whether Mora last saw it running. The library holds no spend or results for any ad, so Claude reports how long an ad ran, not how well it did.

## What it needs

- **For the ad library:** a free Mora account. Nothing else.
- **For your brand and products:** a brand set up in a Mora workspace, and a Shopify store connected in Mora for the product list.
- **For a saved board or brief:** tick **Create boards and save draft briefs and storyboards** on Mora's sign-in screen. It starts unticked. Without it, Claude's first save is refused with the line named; you reconnect Mora and tick it then. A Viewer of the workspace is not offered it.
- **To read a board's brief:** nothing extra. Reading the brief and its saved documents is part of the always-included access.
- **To revise a board's brief:** tick **Edit board documents and set the campaign brief** on Mora's sign-in screen. It starts unticked and is separate from the saving line above, so a board can be saved to without it. A Viewer of the workspace is not offered it.
- **For an editable Meta ad draft:** tick **Save editable Meta ad drafts** for the workspace (it is chosen on its own; **Allow all** does not tick it), a board with an angle someone on your team kept in Mora, and an image a workspace owner or admin confirmed as your own (square or 4:5, JPEG or PNG). A board made from Claude starts with no angle, so its first save is the brief.

Connecting uses no Mora credits. Mora has a free plan with no card ([pricing](https://www.mora-marketer.com/pricing)).

## What it never does

It never reads or changes an ad account, makes pictures or video, publishes or schedules anything, or spends money. Ads are made and published in Mora. For reading your Meta, Google and LinkedIn ad account results, Mora has a separate plugin, `mora-paid-ads`.

## Install

### From Claude's plugin directory

**[Open Mora in the directory](https://claude.ai/customize/plugins/id/a747d7f7-be72-4606-94ca-3ffc6e9e8ffe%40anthropic-plugin-directory?via=directory)** and select **Install**. The plugin adds Mora's connector and its five skills to Claude on the web, Desktop and Cowork, plus two agents in Cowork and Claude Code.

In Claude Code on its own:

```bash
claude plugin install mora-mora-ai-content-studio@anthropic-plugin-directory
```

Then open Mora's plugin page (**Customize** > **Plugins** > **Mora**) and select **Connect** under **Connectors**. Sign in or create a Mora account (a new account can create its first workspace there). With several workspaces, tick the ones Claude may use and select **Continue**. On **Review access**, every saving line starts unticked: to save a campaign brief to a board, tick **Create boards and save draft briefs and storyboards**; to have Claude revise a brief that is already on a board, tick **Edit board documents and set the campaign brief**; for Meta ad drafts, also tick **Save editable Meta ad drafts**. **Also read ad reporting** is ticked by default; this plugin does not use it, so you may untick it. Then select **Allow**.

### Connector only

**[Add Mora to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mora&connectorUrl=https%3A%2F%2Fapp.mora-marketer.com%2Fapi%2Fmcp%3Fprofile%3Dads)** fills in the name and address. By hand: **Customize** > **Connectors** > **Add custom connector**, name it Mora and paste:

```text
https://app.mora-marketer.com/api/mcp?profile=ads
```

On Team and Enterprise plans an owner adds the connector first.

### Claude Code, from this repository

In Claude Code 2.1.275 or later, one step:

```
/plugin install mora --marketplace Mora-AI-Content-Studio/mora-claude-plugin
```

On older versions:

```bash
claude plugin marketplace add https://github.com/Mora-AI-Content-Studio/mora-claude-plugin
claude plugin install mora
```

Install from the directory or from this repository, not both: each adds a server named `mora`.

## Skills

| Skill                                                      | Run in Claude Code          | What it does                                                                   |
| ---------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------ |
| [Setup](skills/mora-setup/SKILL.md)                        | `/mora:mora-setup`          | Connecting, a first answer, and what to try next                               |
| [Ad library research](skills/ad-library-research/SKILL.md) | `/mora:ad-library-research` | What a brand or niche runs, and the hooks, angles and offers its ads share |
| [Brand brief](skills/brand-brief/SKILL.md)                 | `/mora:brand-brief`         | What the brand sells, who it is for and how it sounds                          |
| [Campaign plan](skills/campaign-plan/SKILL.md)             | `/mora:campaign-plan`       | A plan from the brand, products and library, saved as a brief on a board       |
| [Paid ad copy](skills/paid-ad-copy/SKILL.md)               | `/mora:paid-ad-copy`        | Meta, Google and LinkedIn copy in the brand's voice, checked before you see it |

## What Claude can do

The plugin's connection lists 16 tools. A tool outside this list cannot be called through it.

| Area                | Tools                                                                    |
| ------------------- | ------------------------------------------------------------------------ |
| Workspace and brand | `list_workspaces`, `get_brand_profile`, `list_products`, `check_copy`    |
| Ad library          | `find_ads`, `look_up_brand_ads`, `summarize_ad_patterns`                 |
| Boards              | `list_projects`, `create_board`, `save_board_draft`, `list_campaign_ads`, `get_board_brief`, `update_board_brief` |
| Meta ad drafts      | `list_campaign_draft_images`, `prepare_campaign_ad`                      |
| Feedback            | `send_mora_feedback`                                                     |

Prompt: `competitor_ads`.

- `look_up_brand_ads` reads a named brand's current Meta, Google and LinkedIn ads into Mora's shared library when it holds none. It uses a daily allowance, and Claude asks first.
- `create_board` makes a board, with an optional first brief. `save_board_draft` adds a brief to a board that exists. Each save is a new editable document.
- `get_board_brief` reads a board's saved documents and its working brief. `update_board_brief` revises a document that is already on the board, makes a document you have read the working brief, or changes the working brief's product, offer, end date or never-say list. It needs the **Edit board documents and set the campaign brief** line, and a change is refused when the document was edited since Claude read it, so Claude reads it again first. Claude changes a brief only when you ask for the change.
- `prepare_campaign_ad` saves one editable Meta single-image ad under a kept angle, and returns a link to the editor in Mora.
- `send_mora_feedback` tells Mora's team that an answer looked wrong. Emails and phone numbers are removed first. It needs the **Report answers that look wrong** line on the sign-in page.

## Data

The plugin itself is Markdown and JSON. It runs no code on your computer. Everything goes through Mora's server at `app.mora-marketer.com`, signed in with your Mora account over OAuth, and only for the workspaces you approve.

| What                                          | Where it goes                                                                                            | When                                              |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Tool calls (workspace, search words, filters) | Mora's server                                                                                            | Each time Claude calls a Mora tool                |
| Draft copy to check                           | Mora's server (`check_copy`)                                                                             | When Claude checks a draft against your brand     |
| Boards, briefs and Meta ad drafts             | Your Mora workspace                                                                                      | Only when you ask Claude to save or revise        |
| A brand name                                  | Mora reads that brand's public ads from the Meta, Google and LinkedIn ad libraries (`look_up_brand_ads`) | Only for a brand you named that the library lacks |
| A note that an answer looked wrong            | Mora's team (`send_mora_feedback`)                                                                       | Only when Claude reports a wrong answer           |

Mora's privacy policy: https://www.mora-marketer.com/legal/privacy-policy

## Agents

In Cowork and Claude Code, the plugin adds two agents. Neither can run commands or edit files, and both are told to only read; they are not blocked from Mora's saving tools, so a save still happens only from the main conversation, when the person asks.

| Agent                   | What it does                                                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| `ad-library-researcher` | Sweeps Mora's ad library for a brand or niche and returns the hooks, offers and formats it shares  |
| `copy-checker`          | Checks draft ad copy against your brand's banned words, products and prices, and flags any figure that needs approved proof |

## Codex

The same repository is also a Codex plugin, with the same skills and server.

```bash
codex plugin marketplace add Mora-AI-Content-Studio/mora-claude-plugin
codex plugin add mora@mora
codex mcp login mora --scopes mora.read
```

Mora's sign-in page offers every permission as its own line, whatever scopes the app asks for, so tick the saving lines there as above. Asking for more scopes on the command line ticks nothing.

## If something goes wrong

| What you see                                 | What to do                                                           |
| -------------------------------------------- | -------------------------------------------------------------------- |
| No Mora tools                                | Remove the connector, add it again and start a new chat              |
| A save asks for a permission                 | Reconnect Mora, tick that line and any other saving line you still want on Mora's sign-in page, and select **Allow**; Claude then tries again. A Viewer is not offered the saving lines |
| A save says the workspace is unavailable     | Reconnect Mora and tick that workspace                               |
| No products                                  | Connect your Shopify store in Mora, or tell Claude the product facts. If the note says the catalogue is withheld, the connection covers only some of the account's workspaces |
| No angle on the board                        | Keep an angle on the board in Mora, then ask for the draft again     |

## More

[Setup guide](https://www.mora-marketer.com/help/ai-assistants/connect-claude-to-mora) · [Connection page](https://www.mora-marketer.com/developers/mcp) · [Architecture](docs/mcp-architecture.md) · [Contract](docs/mcp-contract.json) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

This repository (https://github.com/Mora-AI-Content-Studio/mora-claude-plugin) holds the connector settings and skills. The server runs inside Mora and is not published here. MIT licensed.
