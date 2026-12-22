# Changelog

This file starts at 2.10.3; earlier versions are listed, in Chinese and English, in CHANGELOG.md.

## [2.11.1] - 2026-12-20

- Allow the connection center to load on DSH `0.3.0-rc.3` in TokensCowork 0.8.6 while retaining the existing 0.2 range.
- Proactive delivery over HTTP works again on TokensCowork 0.8.x: the documented public route now declares anonymous admission, which DSH 0.2.3 and later require.

## [2.11.0] - 2026-12-15

### Added

- Sync upstream dsh-im to main `608e46cf` (18 commits after v5.14.1; the previous sync was v5.10.0). All upstream features and fixes from v5.11.0 through v5.14.1 are included; the connection center, personal Feishu/DingTalk authorization, private-registry updates, Telegram buttons and opt-in thinking traces stay as they were.
- Session navigation: `/ls` lists the session ring and `/go <n>`, `/prev`, `/next` switch; `/sessionlist --all` lists across workspaces and hides archived sessions by default; `/sessionarchive` and the `/sess` alias are new; the bot page toolbar gains a read-only Session history panel.
- Per-bot reply-content switches (progress text, tool steps, reasoning); the delivery-target picker shows session details and creates several targets at once; private two-way sync links straight to the global options it still needs.
- QQ: optional voice bubbles for short audio results (some audio formats need FFmpeg installed on the host), and the model can read QQ voice transcripts; `/progress` toggles tool notices; images and files in quoted messages reach the model; button approval cards; gradual back-off when the gateway refuses a session; private chats can answer synced desktop questions by text. QQ still uses manual AppID/AppSecret setup only, without QR binding.
- Feishu: reads merged-forward records; topic-bound sessions receive final answers; follow-ups in bot-created topics no longer need an @ in mention-only mode; large uploads no longer stop at 15 seconds and MP4 returns as a video tag; private forms can save secrets to DSH; fixes for half-open reconnects, `/watchlist` forms and process cards rejected for local images.
- Telegram: questions from automatic Goal rounds can be synced to the single eligible private chat, and whichever of Telegram or Web answers first wins; groups recognise `/cmd@bot`; with an empty private allowlist the bot replies with the user's numeric ID and setup steps; new bots default to sender allowlists (saved policies of existing bots are unchanged).
- Discord: button approvals; progress and the full answer appear in order below the last question or approval; Markdown tables render as aligned code blocks. Slack: per-channel and per-sender bot/app message allowlists plus a no-mention list. WeChat: replies are scheduled within each inbound quota, `/plan` and `/goal` go to host commands, videos use native video messages. DingTalk: the final answer after an interaction is sent separately, with streaming cards or plain text per bot. WhatsApp: no duplicate reply for HD photos, complete answers in LID self-chats, recovery when a Web version is refused.
- General: each failed turn is appended to `<DSH_HOME>/.dsh-im/failures.jsonl` with a reference number; insufficient balance, upstream errors, rejected requests and content-safety refusals each get a clear reason; empty turns show a retryable error; raw tool-call text in a reply is flagged; files from the `present` tool reach IM chats; per-command `commandAllowlist`; long sessions read their log page by page to cut memory use and stalls.

### Changed

- Session titles no longer get a channel prefix (following upstream): sessions started from an IM chat used to carry the channel name in front of the title; titles now stay as they are, and the session list shows the WeChat, Feishu or other channel icon from the session's source instead. The icon survives renames and reloads. Stored titles of existing sessions are not rewritten; an old channel prefix is shown as the icon in the list.
- The compatibility range is now `>=0.2.0-rc.2 <0.3.0-0` (host peers included), covering the 0.7 base (DSH 0.2.1-rc.2) and the new base (DSH 0.2.3-alpha.4) and keeping the desktop profile. The DSH 0.1 line is no longer supported (the product no longer ships 0.1 hosts and this release was not tested there); `dshReleases` lists only 0.2.0-rc.2, 0.2.1-rc.2, 0.2.2-rc.5, 0.2.3-alpha.3 and 0.2.3-alpha.4. The client inject list now names client packages present on both hosts, dropping `dsh-client-runtime` and `dsh-client-ui-slots`, which DSH 0.2.3 no longer has. The package adds the QQ voice encoder worker (`src/channels/qq/voice-worker.mjs`) with optional `silk-wasm` and `mpg123-decoder`; `@tencent-connect/qqbot-nodejs` is 1.1.0 and `ws` in the lockfile is 8.23.1.
- Telegram synced questions work alongside this plugin's buttons: a refused interaction card falls back to plain text as upstream does, multi-select questions keep this plugin's toggle buttons, and stopping the plugin removes the keyboard of a synced question within a bounded time.
- The README documents the new commands: `/ls`, `/go`, `/prev`, `/next`, `/sessionlist --all`, `/sessionarchive`, `/sess`, QQ's `/progress`, and WeChat's `/plan` and `/goal`.

### Fixed

- Clicking Session history in Settings → Connection Center opened the panel behind the settings dialog, so nothing seemed to happen. Settings now closes first and the session history opens in front.

## [2.10.3] - 2026-12-15

### Fixed

- Fix every channel failing at startup on DSH 0.2.3 (the settings page showed "WeChat failed to initialize" and similar, diagnosed as `*-startup-failed` at the "load channel configuration" stage). Cordis 4.2, shipped with DSH 0.2.3, no longer lets a plugin read `ctx.root` (`cannot get property "root" without inject`), which every channel activation and the session sync did. Following upstream dsh-im, the root context is now read through `Symbol.for('cordis.root')`, with the old property as a fallback, so 0.7 (DSH 0.2.1) is unaffected.
- DSH 0.2.3 moved the model catalog from `session/modelCatalog` to `models/catalog`, so listing or switching models from a bot failed. Following upstream, the plugin calls `models/catalog` when the host provides a model controller and keeps `session/modelCatalog` otherwise; a failed request returns its error without retrying the other endpoint.
- The "Connection center" row in the settings sidebar showed two icons (the network icon plus a gear) on DSH 0.2.3. That host wraps the navigation glyph in a container and offers a `settings.section.icon` slot, so the old CSS replacement drew a second icon there. On 0.2.3 the network icon is now registered through the host's `settings.section.icon` slot, and the CSS replacement applies only to the older layout (DSH 0.2.1); both show a single icon.
- The "GitHub ↗" button at the top right of the settings page wrapped onto two lines in its fixed-width box; it now shows the GitHub logo only (as upstream does), keeping its tooltip and accessible name.

### Changed

- Register the verified DSH `0.2.3-alpha.4` in `dsh.compatibility.dshReleases`. Add host case `HOST-STARTUP-01` (part of `npm run check:host`): it loads the plugin as its own plugin in the host's real Cordis runtime, reads every channel's management endpoint, and fails if any channel reports `*-startup-failed` or activation logs an error. The host-contract suites now follow 0.2.3's `models/catalog` and the `cursor` returned by `session/page`, and the bus-event scan reads the host root's own `@deepseek-ai` directory. The package now ships both the Chinese and English changelogs.

[2.11.0]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.3...v2.11.0
[2.10.3]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.2...v2.10.3
