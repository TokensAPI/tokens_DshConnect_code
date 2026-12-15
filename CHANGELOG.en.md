# Changelog

This file starts at 2.10.3; earlier versions are listed, in Chinese and English, in CHANGELOG.md.

## [2.10.3] - 2026-12-15

### Fixed

- Fix every channel failing at startup on DSH 0.2.3 (the settings page showed "WeChat failed to initialize" and similar, diagnosed as `*-startup-failed` at the "load channel configuration" stage). Cordis 4.2, shipped with DSH 0.2.3, no longer lets a plugin read `ctx.root` (`cannot get property "root" without inject`), which every channel activation and the session sync did. Following upstream dsh-im, the root context is now read through `Symbol.for('cordis.root')`, with the old property as a fallback, so 0.7 (DSH 0.2.1) is unaffected.
- DSH 0.2.3 moved the model catalog from `session/modelCatalog` to `models/catalog`, so listing or switching models from a bot failed. Following upstream, the plugin calls `models/catalog` when the host provides a model controller and keeps `session/modelCatalog` otherwise; a failed request returns its error without retrying the other endpoint.
- The "Connection center" row in the settings sidebar showed two icons (the network icon plus a gear) on DSH 0.2.3. That host wraps the navigation glyph in a container and offers a `settings.section.icon` slot, so the old CSS replacement drew a second icon there. On 0.2.3 the network icon is now registered through the host's `settings.section.icon` slot, and the CSS replacement applies only to the older layout (DSH 0.2.1); both show a single icon.
- The "GitHub ↗" button at the top right of the settings page wrapped onto two lines in its fixed-width box; it now shows the GitHub logo only (as upstream does), keeping its tooltip and accessible name.

### Changed

- Register the verified DSH `0.2.3-alpha.4` in `dsh.compatibility.dshReleases`. Add host case `HOST-STARTUP-01` (part of `npm run check:host`): it loads the plugin as its own plugin in the host's real Cordis runtime, reads every channel's management endpoint, and fails if any channel reports `*-startup-failed` or activation logs an error. The host-contract suites now follow 0.2.3's `models/catalog` and the `cursor` returned by `session/page`, and the bus-event scan reads the host root's own `@deepseek-ai` directory. The package now ships both the Chinese and English changelogs.

[2.10.3]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.2...v2.10.3
