# Changelog / 更新日志

本文件记录 dsh-im 各正式版本的重要变化。格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

This file records the notable changes in each dsh-im release. Its format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and its versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.11.1] - 2026-12-20

- 连接中心支持 TokensCowork 0.8.6 使用的 DSH `0.3.0-rc.3`，保留对原有 0.2 系列宿主的支持。
  Allow the connection center to load on DSH `0.3.0-rc.3` in TokensCowork 0.8.6 while retaining the existing 0.2 range.
- 主动投递 HTTP 接口在 TokensCowork 0.8.x 上恢复可用：DSH 0.2.3 起未声明鉴权的路由默认要求认证，现将文档中的公开接口显式声明为匿名访问。
  Proactive delivery over HTTP works again on TokensCowork 0.8.x: the documented public route now declares anonymous admission, which DSH 0.2.3 and later require.

## [2.11.0] - 2026-12-15

### Added / 新增

- 同步上游 dsh-im 至 main `608e46cf`（v5.14.1 之后 18 个提交；上次同步为 v5.10.0）。上游 v5.11.0 到 v5.14.1 的新功能与修复全部带入，连接中心、个人飞书/钉钉授权、私有源更新、Telegram 按钮与思考留痕默认关闭等本插件定制保持不变。
  Sync upstream dsh-im to main `608e46cf` (18 commits after v5.14.1; the previous sync was v5.10.0). All upstream features and fixes from v5.11.0 through v5.14.1 are included; the connection center, personal Feishu/DingTalk authorization, private-registry updates, Telegram buttons and opt-in thinking traces stay as they were.
- 会话导航与管理：`/ls` 列出会话环，`/go <n>`、`/prev`、`/next` 切换；`/sessionlist --all` 跨工作区列出并默认隐藏已归档会话；新增 `/sessionarchive` 与 `/sess` 短别名；机器人页工具栏新增只读的「会话历史」面板。
  Session navigation: `/ls` lists the session ring and `/go <n>`, `/prev`, `/next` switch; `/sessionlist --all` lists across workspaces and hides archived sessions by default; `/sessionarchive` and the `/sess` alias are new; the bot page toolbar gains a read-only Session history panel.
- 按机器人的「投递内容」开关（过程正文、工具步骤、思考过程）；投递目标选择器显示会话信息并可一次创建多个目标；私聊双向同步未开全局选项时给出直达入口。
  Per-bot reply-content switches (progress text, tool steps, reasoning); the delivery-target picker shows session details and creates several targets at once; private two-way sync links straight to the global options it still needs.
- QQ：可开启语音气泡回传短音频（部分音频格式需要本机已安装 FFmpeg），模型可读取 QQ 语音转写；`/progress` 切换工具通知；引用消息中的图片和文件交给模型；按钮审批卡片；被网关拒绝时逐步退避重试；私聊可用文字回答已同步的桌面端提问。QQ 仍只支持手动填写 AppID/AppSecret，不提供扫码绑定。
  QQ: optional voice bubbles for short audio results (some audio formats need FFmpeg installed on the host), and the model can read QQ voice transcripts; `/progress` toggles tool notices; images and files in quoted messages reach the model; button approval cards; gradual back-off when the gateway refuses a session; private chats can answer synced desktop questions by text. QQ still uses manual AppID/AppSecret setup only, without QR binding.
- 飞书：可读取合并转发记录；话题绑定的会话能同步最终回答；仅 @ 模式下机器人创建的话题内追问不必再 @；大文件上传不再 15 秒中断，MP4 以视频标签回传；私聊表单可把密钥存入 DSH；修复半开连接重连、`/watchlist` 表单与过程卡本地图片被拒等问题。
  Feishu: reads merged-forward records; topic-bound sessions receive final answers; follow-ups in bot-created topics no longer need an @ in mention-only mode; large uploads no longer stop at 15 seconds and MP4 returns as a video tag; private forms can save secrets to DSH; fixes for half-open reconnects, `/watchlist` forms and process cards rejected for local images.
- Telegram：自动 Goal 轮次的提问可同步到唯一符合条件的私聊，Telegram 或 Web 先提交者生效；群聊识别 `/cmd@bot`；私聊白名单为空时回复本人的数字 User ID 与设置指引；新建机器人默认使用发送者白名单（已有机器人的保存策略不变）。
  Telegram: questions from automatic Goal rounds can be synced to the single eligible private chat, and whichever of Telegram or Web answers first wins; groups recognise `/cmd@bot`; with an empty private allowlist the bot replies with the user's numeric ID and setup steps; new bots default to sender allowlists (saved policies of existing bots are unchanged).
- Discord：消息按钮审批；提问或审批后的进度和完整回答按顺序显示在交互消息下方；Markdown 表格显示为对齐代码块。Slack：按频道与发送者的机器人/应用消息白名单及免 @ 白名单。微信：按入站额度分批投递、`/plan` 与 `/goal` 交给宿主命令、视频以原生视频消息发送。钉钉：交互后的最终回答单独发送，可选流式卡片或纯文本。WhatsApp：HD 照片不再重复回复、LID 自聊收到完整回答、Web 版本被拒时可恢复。
  Discord: button approvals; progress and the full answer appear in order below the last question or approval; Markdown tables render as aligned code blocks. Slack: per-channel and per-sender bot/app message allowlists plus a no-mention list. WeChat: replies are scheduled within each inbound quota, `/plan` and `/goal` go to host commands, videos use native video messages. DingTalk: the final answer after an interaction is sent separately, with streaming cards or plain text per bot. WhatsApp: no duplicate reply for HD photos, complete answers in LID self-chats, recovery when a Web version is refused.
- 通用：失败回合写入 `<DSH_HOME>/.dsh-im/failures.jsonl` 并带参考号；余额不足、上游异常、请求被拒、内容安全拒答分别给出明确原因；空回合提示可重试；模型把工具调用原文写进正文时给出提示；模型调用 `present` 的文件能送达 IM；按命令白名单 `commandAllowlist`；长会话按页读取日志，减少内存与卡顿。
  General: each failed turn is appended to `<DSH_HOME>/.dsh-im/failures.jsonl` with a reference number; insufficient balance, upstream errors, rejected requests and content-safety refusals each get a clear reason; empty turns show a retryable error; raw tool-call text in a reply is flagged; files from the `present` tool reach IM chats; per-command `commandAllowlist`; long sessions read their log page by page to cut memory use and stalls.

### Changed / 变更

- 会话标题不再加渠道前缀（跟随上游）：以前 IM 发起的会话标题前会带上渠道名，现在标题保持原样，改由会话列表按会话来源显示微信、飞书等渠道图标；改名或重新加载后图标仍在。已有会话保存的标题不会被改写，旧标题里的渠道前缀在列表中显示为图标。
  Session titles no longer get a channel prefix (following upstream): sessions started from an IM chat used to carry the channel name in front of the title; titles now stay as they are, and the session list shows the WeChat, Feishu or other channel icon from the session's source instead. The icon survives renames and reloads. Stored titles of existing sessions are not rewritten; an old channel prefix is shown as the icon in the list.
- 兼容范围改为 `>=0.2.0-rc.2 <0.3.0-0`（宿主 peer 同步），覆盖 0.7 底座（DSH 0.2.1-rc.2）和新底座（DSH 0.2.3-alpha.4），保留 desktop profile；不再支持 DSH 0.1 系列（产品不再发 0.1 宿主，本版也未在其上测试），`dshReleases` 只保留 0.2.0-rc.2、0.2.1-rc.2、0.2.2-rc.5、0.2.3-alpha.3、0.2.3-alpha.4。客户端依赖列表改用两个宿主都存在的客户端包，去掉 0.2.3 已不存在的 `dsh-client-runtime` 与 `dsh-client-ui-slots`。发布包新增 QQ 语音转码 worker（`src/channels/qq/voice-worker.mjs`），可选依赖 `silk-wasm`、`mpg123-decoder`，`@tencent-connect/qqbot-nodejs` 升至 1.1.0；锁文件中的 `ws` 为 8.23.1。
  The compatibility range is now `>=0.2.0-rc.2 <0.3.0-0` (host peers included), covering the 0.7 base (DSH 0.2.1-rc.2) and the new base (DSH 0.2.3-alpha.4) and keeping the desktop profile. The DSH 0.1 line is no longer supported (the product no longer ships 0.1 hosts and this release was not tested there); `dshReleases` lists only 0.2.0-rc.2, 0.2.1-rc.2, 0.2.2-rc.5, 0.2.3-alpha.3 and 0.2.3-alpha.4. The client inject list now names client packages present on both hosts, dropping `dsh-client-runtime` and `dsh-client-ui-slots`, which DSH 0.2.3 no longer has. The package adds the QQ voice encoder worker (`src/channels/qq/voice-worker.mjs`) with optional `silk-wasm` and `mpg123-decoder`; `@tencent-connect/qqbot-nodejs` is 1.1.0 and `ws` in the lockfile is 8.23.1.
- Telegram 同步提问与本插件按钮并存：交互卡片被平台拒绝时按上游回退为纯文本；多选题仍带本插件的勾选按钮；停止插件时会在有限时间内撤下已同步提问的按钮。
  Telegram synced questions work alongside this plugin's buttons: a refused interaction card falls back to plain text as upstream does, multi-select questions keep this plugin's toggle buttons, and stopping the plugin removes the keyboard of a synced question within a bounded time.
- README 补充新命令说明：`/ls`、`/go`、`/prev`、`/next`、`/sessionlist --all`、`/sessionarchive`、`/sess`，以及 QQ 的 `/progress`、微信的 `/plan` 与 `/goal`。
  The README documents the new commands: `/ls`, `/go`, `/prev`, `/next`, `/sessionlist --all`, `/sessionarchive`, `/sess`, QQ's `/progress`, and WeChat's `/plan` and `/goal`.

### Fixed / 修复

- 在「设置 → 连接中心」点「会话记录」时，会话历史面板会打开在设置弹窗后面，看起来没有反应。现在会先关闭设置，再打开会话历史。
  Clicking Session history in Settings → Connection Center opened the panel behind the settings dialog, so nothing seemed to happen. Settings now closes first and the session history opens in front.

## [2.10.3] - 2026-12-15

### Fixed / 修复

- 修复在 DSH 0.2.3 上所有渠道启动即失败的问题（设置页显示「微信初始化失败」等，诊断为 `*-startup-failed`、失败阶段「加载渠道配置」）。DSH 0.2.3 自带的 Cordis 4.2 不再允许插件直接读取 `ctx.root`（报错 `cannot get property "root" without inject`），而每个渠道启动和会话同步都要读它。现照搬上游 dsh-im 的做法，统一通过 `Symbol.for('cordis.root')` 取根上下文，旧宿主仍回落到原属性，0.7（DSH 0.2.1）不受影响。
  Fix every channel failing at startup on DSH 0.2.3 (the settings page showed "WeChat failed to initialize" and similar, diagnosed as `*-startup-failed` at the "load channel configuration" stage). Cordis 4.2, shipped with DSH 0.2.3, no longer lets a plugin read `ctx.root` (`cannot get property "root" without inject`), which every channel activation and the session sync did. Following upstream dsh-im, the root context is now read through `Symbol.for('cordis.root')`, with the old property as a fallback, so 0.7 (DSH 0.2.1) is unaffected.
- DSH 0.2.3 把模型目录从 `session/modelCatalog` 移到 `models/catalog`，机器人里查看、切换模型会失败。现照搬上游：宿主提供独立模型控制器时调用 `models/catalog`，否则仍用 `session/modelCatalog`；请求失败直接返回错误，不换接口重试。
  DSH 0.2.3 moved the model catalog from `session/modelCatalog` to `models/catalog`, so listing or switching models from a bot failed. Following upstream, the plugin calls `models/catalog` when the host provides a model controller and keeps `session/modelCatalog` otherwise; a failed request returns its error without retrying the other endpoint.
- 设置左栏「连接中心」一行在 DSH 0.2.3 上出现两个图标（网络图标加齿轮）。0.2.3 把导航图标放进一层容器并提供 `settings.section.icon` 登记位，原先用样式替换图标的做法在新结构上会再画一个。现在 0.2.3 通过宿主的 `settings.section.icon` 登记网络图标，样式替换只用于旧结构（DSH 0.2.1），两边都只显示一个图标。
  The "Connection center" row in the settings sidebar showed two icons (the network icon plus a gear) on DSH 0.2.3. That host wraps the navigation glyph in a container and offers a `settings.section.icon` slot, so the old CSS replacement drew a second icon there. On 0.2.3 the network icon is now registered through the host's `settings.section.icon` slot, and the CSS replacement applies only to the older layout (DSH 0.2.1); both show a single icon.
- 设置页右上角的「GitHub ↗」按钮在固定宽度下被挤成两行，改为只显示 GitHub 标志（照搬上游），悬停提示与无障碍名称不变。
  The "GitHub ↗" button at the top right of the settings page wrapped onto two lines in its fixed-width box; it now shows the GitHub logo only (as upstream does), keeping its tooltip and accessible name.

### Changed / 变更

- 在 `dsh.compatibility.dshReleases` 登记已验证的 DSH `0.2.3-alpha.4`。新增宿主用例 `HOST-STARTUP-01`（纳入 `npm run check:host`）：在宿主真实的 Cordis 运行时里把插件作为独立插件加载，逐一读取各渠道管理接口，任何渠道处于 `*-startup-failed` 或启动日志有错误即失败；宿主契约用例同步适配 0.2.3 的 `models/catalog` 与 `session/page` 返回的 `cursor`，事件声明扫描改读宿主根自己的 `@deepseek-ai` 目录。发布包同时附带中英文更新日志。
  Register the verified DSH `0.2.3-alpha.4` in `dsh.compatibility.dshReleases`. Add host case `HOST-STARTUP-01` (part of `npm run check:host`): it loads the plugin as its own plugin in the host's real Cordis runtime, reads every channel's management endpoint, and fails if any channel reports `*-startup-failed` or activation logs an error. The host-contract suites now follow 0.2.3's `models/catalog` and the `cursor` returned by `session/page`, and the bus-event scan reads the host root's own `@deepseek-ai` directory. The package now ships both the Chinese and English changelogs.

## [2.10.2] - 2026-11-24

### Fixed / 修复

- 钉钉个人账号授权：修复 DWS 1.0.62 起界面不出现授权入口、5 分钟后授权超时的问题。授权链接改为只严格校验安全相关部分（https、主机 `login.dingtalk.com`、无端口与账号信息、已知路径、唯一的 `client_id` 与 `127.0.0.1` 的 `/callback` 回调；设备码链接校验 `user_code` 格式），其余参数与取值不再限定，只设链接长度和参数个数上限，DWS 以后新增参数不会再导致授权失效；宿主与界面共用同一套规则。若 DWS 给出无法信任的钉钉链接，立即结束本次授权并提示更新插件，日志只记录路径与参数名。
  Fix the DingTalk personal authorization that never showed its entry and timed out after five minutes since DWS 1.0.62. Links are now checked only on their trust anchors (https, host `login.dingtalk.com`, no port or credentials, a known path, a single `client_id` and a single `127.0.0.1` `/callback` redirect; the device link keeps its `user_code` format check). Other parameters and values are tolerated within link-length and parameter-count bounds, so future DWS parameters no longer break sign-in. Host and client share one rule set. An untrusted DingTalk link now ends the attempt at once with a clear message, and the log records only the path and parameter names.

## [2.10.1] - 2026-11-18

### Fixed / 修复

- Telegram 思考过程留痕改为默认关闭：新机器人及缺少 `thinkingTraces` 的旧配置均不逐条发送 💭 思考和 🔧 工具调用。显式设置 `true` 的用户继续开启，显式 `false` 继续关闭；不迁移或重写已保存的配置。
  Make Telegram thinking traces opt-in across status, runtime creation, the settings switch and client normalization. New bots and legacy configs without `thinkingTraces` no longer emit reasoning/tool messages individually. Explicit `true` remains enabled and explicit `false` remains disabled, without a configuration migration.
- 补齐已发布的 2.10.0 源码、锁文件、测试与构建输入，保留 2.9.8 的宿主会话准入回归；发布仓库迁移到 `TokensAPI/tokens_DshConnect_code`，记录私有源手动发布与校验流程。
  Restore the published 2.10.0 source/build inputs and retain the 2.9.8 host-admission regression. Update the release repository to `TokensAPI/tokens_DshConnect_code` and document the private-registry pack/publish/verification procedure.

- 将 DS Bot 会话切换投递测试恢复为独立用例，避免 Node 22 在父测试结束时取消子测试；不修改投递逻辑或断言。
  Keep the rolled-over DS Bot delivery regression at top level to avoid Node 22 parent-test cancellation, without changing delivery logic or assertions.

## [2.10.0] - 2026-11-11

- Integrate xmanrui/dsh-im v5.10.0 (`c826bfa415d79669d8ebba206cf4a1eac554d8e2`), preserving connection-center navigation, personal Feishu/DingTalk authorization, shared Feishu applications, private updater and Host compatibility fixes.
- Keep in-flight Telegram Harness tasks and artifact consumers alive during polling recovery. Hold calls not yet dispatched for up to five minutes of continuous reconnection waiting; resume after connectivity returns. Do not retry requests with an uncertain remote outcome. Plugin/process shutdown still cancels pending delivery; recovery is not persisted across process restarts.
- Preserve upstream Email, Matrix, DS Bot, conversation isolation, queue and delivery changes. Keep the UNLICENSED QQ QR connector excluded and retain manual QQ setup.
- Preserve upstream Russian translations; fork-only UI keys explicitly fall back to English where Russian translations are absent.
- Initially built locally on 2026-11-05 and published to the private Registry on 2026-11-11. Its archived sources and build inputs are restored in the 2.10.x source branch.

## [2.9.8] - 2026-11-04

### Fixed / 修复

- 注入上下文消息改用本插件自己的来源 kind。dsh 0.2 的会话格式 v4 在写入前用 `assertV4RowAdmission` 校验每一行，已退役的 `{ kind: 'plugin', plugin }` 来源会被拒（`format v4 message requires a producer-owned source kind`），而且整次追加一起失败：IM 消息只要带了来源/指引块，这一轮就写不进会话，之后每一轮都卡住，导出会话也返回 500。现在来源写成 `{ kind: 'dsh-im', form, summary }`，与上游自有生产者（如 `repeat-tool-reminder`）的写法一致。新增 `test/host-session-admission-contract.test.mjs`（`HOST-SESSION-01/02`，纳入 `npm run check:host`）把改写后的消息交给宿主真实的 v4 准入校验，并以退役写法必被拒作为对照；把源码换回旧写法时 01 变红。
  Give injected context messages a source kind this plugin owns. dsh 0.2's session format v4 admits every row through `assertV4RowAdmission` before writing it and refuses the retired `{ kind: 'plugin', plugin }` source (`format v4 message requires a producer-owned source kind`), failing the whole append: an IM message carrying a source or guidance block could not be written, every later turn of that Session stalled, and exporting it returned HTTP 500. The source is now `{ kind: 'dsh-im', form, summary }`, the way upstream's own producers such as `repeat-tool-reminder` name themselves. A new `test/host-session-admission-contract.test.mjs` (`HOST-SESSION-01/02`, part of `npm run check:host`) feeds the rewritten messages to the installed host's real v4 admission check, with the retired shape's refusal as the control; restoring the old source turns 01 red.

## [2.9.7] - 2026-10-22

### Fixed / 修复

- 每次 Harness 调用都带上宿主要求的 Peer。dsh 0.2.1 把网关请求的 `peer` 字段改成必填（注释写明「每个 carrier 和进程内调用方都要显式命名」），同时删掉了网关自己的 `operatorPeer()` 兜底，于是 `prepareInvocation` 第一句就读 `peer.signal`：本插件的宿主桥没有传这个字段，在 dsh 0.2.1（产品 0.7.x）上 host/workspace/session/llm 四个命名空间的每一次调用都在解析 descriptor 之前抛 TypeError，被桥包成 `code: 'internal'`、渠道显示为 `INTERNAL_UNKNOWN`。用户看到的是收到消息后机器人回「任务未完成」，宿主日志里只有一行 `HarnessRpcError … method: workspace.list`——那是入站消息路径的第一跳，不是唯一坏掉的调用。dsh 0.2.0 接受不带 peer 的请求并替换成 `connection.operator`，所以 0.5/0.6 一直正常，这个故障随产品 0.7 线出现、与插件版本无关（2.9.5 在 0.7 上同样不可用）。现在按宿主实际能力取 Peer：有 `connection.createPeer` 就建一个 `owner` 身份、不要交互权限的进程内 Peer 并随桥一起释放，否则用 0.2.0 的 `connection.operator`，都没有就照旧不带——不按版本号分支。新增 `test/host-gateway-peer-contract.test.mjs` 用宿主真实的网关、真实的生成 descriptor 和宿主导出的真实 `Peer` 类跑通 `workspace.list`，并反向证明不带 Peer 时正是线上那个失败；同时核对桥调用的 11 个 endpoint 都在宿主自己的 descriptor 里（0.2.0 与 0.2.1 逐条相同）。`npm run check:host` 成为常驻的宿主契约命令（升级上游时跑这一条）：`HOST-RPC-01`…`13` 把桥用到的 11 个 endpoint 各调一次，`HOST-CHANNEL-01`…`11` 为每个渠道（微信、企业微信、企业微信应用、钉钉、飞书、Telegram、QQ、Slack、Discord、WhatsApp、iMessage）各跑一次「入站消息 → 渠道客户端 → 桥 → 宿主 → 回复」，没有 `DSH_HOST_ROOT` 时每条都报「NOT EXECUTED」而不是通过；它还新增一条声明检查：宿主要求 Peer 时必须同时公布 `connection.createPeer` 工厂。门禁有效性实测：把 2.9.6 的桥换回去，在 0.2.1-rc.2 上这两套 24 条里 22 条红（11 个 endpoint 与 11 个渠道全红，只有「无 Peer 必失败」的对照条目和不走网关的 descriptor 清单通过），同一个 2.9.6 的桥在 0.2.0-rc.2 上 24 条全绿。
  Name the Peer the host requires on every Harness call. dsh 0.2.1 made the gateway request's `peer` field required — "every carrier and in-process caller names it explicitly" — and removed the gateway's own `operatorPeer()` fallback, so `prepareInvocation` now reads `peer.signal` as its first statement. This plugin's host bridge sent no such field, so on dsh 0.2.1 (product 0.7.x) every call across the host, workspace, session, and llm namespaces threw a TypeError before its descriptor was resolved; the bridge reported it as `code: 'internal'` and the channels showed `INTERNAL_UNKNOWN`. Users saw the bot answer an inbound message with a failure notice, and the host log carried a single `HarnessRpcError … method: workspace.list` line — the first call of the inbound-message path, not the only broken one. dsh 0.2.0 accepted a request with no peer and substituted `connection.operator`, which is why 0.5 and 0.6 kept working: this failure arrived with the product's 0.7 line and is not a plugin regression (2.9.5 is equally unusable on 0.7). The Peer now comes from whatever the installed host offers — `connection.createPeer` for an in-process `owner` Peer with no interactions, released with the bridge; otherwise dsh 0.2.0's `connection.operator`; otherwise none, as the older gateway expects — rather than from a version test. A new `test/host-gateway-peer-contract.test.mjs` drives `workspace.list` through the host's real gateway, its real generated descriptors, and the real `Peer` class the host exports, and proves in reverse that omitting the Peer reproduces exactly the production failure; it also checks that all eleven endpoints the bridge calls exist in the host's own descriptors (identical on 0.2.0 and 0.2.1). `npm run check:host` becomes the resident host-contract command, the one to run on every upstream upgrade: `HOST-RPC-01`…`13` call each of the eleven endpoints the bridge uses once, `HOST-CHANNEL-01`…`11` run one "inbound message → channel client → bridge → host → reply" round trip per channel (weixin, wecom, wecom-app, dingtalk, feishu, telegram, qq, slack, discord, whatsapp, imessage), and without `DSH_HOST_ROOT` every case reports NOT EXECUTED rather than passing; it also gains a declaration check that a host requiring a Peer still publishes the `connection.createPeer` factory to build one with. Measured gate effectiveness: with the 2.9.6 bridge restored, 22 of those 24 cases fail on 0.2.1-rc.2 (all eleven endpoints and all eleven channels; the two that pass are the "a peerless bridge must fail" control and the descriptor listing, which calls no gateway), while the same 2.9.6 bridge passes all 24 on 0.2.0-rc.2.
- 同一个 attempt id 被替换后继续推送打字机增量。attempt id 是 `<会话id>:<计数器>`，计数器属于挂载中的 agent，所以会话被清空、压缩或恢复后，替换上来的 agent 会第二次发出 `<会话id>:1` 并把 `revision` 重启回 1，而被替换的那次 attempt 仍可能带着同一个 id 送达它的终止 frame。此前桥只按 attempt id 和 `index` 配对，那个终止 frame 会把新 attempt 的瞬态条目清掉，之后每一条分片都配不上 `index === entries.length` 而被丢弃，打字机停在替换点（最终文本仍由定稿的 `assistant/message` 兜住，所以用户看到的是「打字机卡住、答案最后才整段出现」）。现在按 `(attemptId, revision, index)` 配对：`revision` 由宿主对每一个发出的 frame 各分配一次、同一 agent 内 attempt 不重叠，因此一次 attempt 的 frame 是连号的（start、chunk 0、chunk 1、…、end，三个真实宿主一致），接不上本 attempt 连号的 frame 来自另一个生命周期、直接忽略，而 `start` 就是那次重启本身、顺带清掉上一代的瞬态条目。瞬态条目的 seq 序号也改为按会话编号而不是按 attempt 内 `index`：渠道运行时会丢弃不高于已消费 seq 的条目，替换后的 attempt 若落在同一个数字间隙里就会把已经用过的 seq 再报一遍、整段不可见。新增真实宿主用例：用宿主自己的 `AssistantStreamAccumulator` 造两次 attempt，覆盖「替换 + 上一代终止 frame 迟到」，断言文本单调递增、定稿与实际结清的那次 attempt 一致；另有一条用例把宿主的 frame 编号规则本身钉住，宿主改了编号方式会直接报错而不是静默退化。
  Keep the typewriter moving after an attempt id is reused by a replacement. An attempt id is `<sessionId>:<counter>` with a counter owned by the attached agent, so clearing, compacting, or resuming a Session makes the replacement agent hand out `<sessionId>:1` a second time and restart `revision` at 1 with it, while the attempt it replaced can still deliver its terminal frame under that shared id. The bridge paired frames by attempt id and `index` alone, so that terminal frame dropped the new attempt's transient entries, every later chunk then failed the `index === entries.length` pairing, and the typewriter stopped at the replacement point — the durable `assistant/message` still carried the final text, so what users saw was a stalled typewriter followed by the whole answer at once. Pairing is now `(attemptId, revision, index)`: the host allocates `revision` once per emitted frame and attempts never overlap inside an agent, so one attempt's frames are consecutive (start, chunk 0, chunk 1, …, end — identical on all three real hosts); a frame that does not continue this attempt belongs to another lifecycle and is ignored, and a `start` is the announced restart that clears the previous lifecycle's transient entries. Transient entries are also numbered per Session rather than by an attempt's own `index`: a channel runtime drops anything at or below the seq it has already consumed, so a replacement opening in the same numeric gap would restate used seqs and go invisible. New real-host cases build two attempts with the host's own `AssistantStreamAccumulator`, cover a replacement whose predecessor's terminal frame arrives late, and assert the text only grows and that the final answer is the durable message of the attempt that actually settled; a further case pins the host's own frame-numbering rule, so a host that changes it fails loudly instead of quietly degrading.

### Changed / 变更

- 说明 `expandChunkRecord` 里打包分片 `{type:'chunks'}` / `chunkrow/*` 那一支为何保留。三个仍可本地复现的宿主（0.1.5-rc.2 / 0.2.0-rc.2 / 0.2.1-rc.2）都把会话历史记录声明为只有 `{type:'event'}` 一种，`chunkrow` 字符串在这些安装里一次都搜不到，所以那一支在它们上面是死代码。保留而不删除的理由是：声明的兼容下界 0.1.3-alpha.1 已无法在本机复现，删掉就把「无法核对那个宿主」变成「在那个宿主上解析历史直接抛错」；而把下界抬上来也换不到任何保护，因为 dsh 0.1 根本不带兼容评估器、peer 区间在那条线上不生效。`npm run check:host` 改为读宿主自己公布的历史记录联合类型：只要 `event` 是唯一的判别值就证明那一支不可达，哪天某个宿主又允许打包记录，检查会直接失败——那时它就不再是死代码，需要重新取证而不是继续留着。
  Document why `expandChunkRecord` keeps its packed `{type:'chunks'}` / `chunkrow/*` arm. All three hosts still reproducible locally (0.1.5-rc.2, 0.2.0-rc.2, 0.2.1-rc.2) declare the session history record as `{type:'event'}` only, and the string `chunkrow` does not occur anywhere in those installs, so the arm is dead code on them. It is kept rather than deleted because the declared floor, 0.1.3-alpha.1, can no longer be staged locally: deleting the arm would turn "we cannot check that host" into a history parse that throws on it. Raising the floor would buy no protection either, since dsh 0.1 ships no compatibility evaluator and the peer range is not enforced on that line at all. `npm run check:host` now reads the host's own history-record union instead of trusting a fixture: while `event` is the only discriminant the arm is provably unreachable, and a host that admits a packed record again fails the check — that is when the arm stops being dead and needs fresh evidence rather than continued retention.

## [2.9.6] - 2026-10-21

### Changed / 变更

- 把宿主契约检查扩到流式增量这条路。IM 侧的打字机效果不走任何会话事件：宿主用 Cordis 事件 `agent/assistant-stream` 广播进行中的一次模型 attempt，本插件的宿主桥把这些 frame 折叠成瞬态历史条目，和 DSH 自己的 Web 客户端用 `assistant/live-chunk` 做的是同一件事。所以 `assistant/chunk` 和 `assistant/live-chunk` 都不在任何宿主的 `KNOWN_SESSION_EVENT_TYPES` 里（0.1.5-rc.2 / 0.2.0-rc.2 / 0.2.1-rc.2 实测都没有），这是设计如此，不是失配；真正没有保护的是 `ctx.on` 的事件名——宿主改名后监听器只是不再触发。现在 `npm run check:host` 会用宿主自己公布的 Cordis 类型面核对桥订阅的 5 个总线事件名，并核对定稿事件 `assistant/message` 在宿主词表里、两个瞬态名不在；新增用例改用宿主自己的 `AssistantStreamAccumulator` 造 frame，证明一次 attempt 的增量能逐条推送、且拼出的最终文本与定稿的 `assistant/message` 完全一致。客户端同时接受 `assistant/chunk` 和 `assistant/live-chunk`，宿主桥仍写前者（渠道运行时可能通过显式 baseUrl 连到更早的安装）。
  Extend the host contract check to cover the live-delta path. The IM typewriter effect rides on no Session event at all: the host broadcasts one in-flight model attempt on the Cordis event `agent/assistant-stream`, and this plugin's host bridge folds those frames into transient history entries — the same fold DSH's own Web client performs under the name `assistant/live-chunk`. Neither `assistant/chunk` nor `assistant/live-chunk` is therefore in any host's `KNOWN_SESSION_EVENT_TYPES` (confirmed absent on 0.1.5-rc.2, 0.2.0-rc.2, and 0.2.1-rc.2), and that is by design rather than a mismatch; what had no protection was the `ctx.on` event names, where a host-side rename just stops firing the listener. `npm run check:host` now checks the bridge's five bus-event subscriptions against the Cordis type surface the host itself publishes, and checks that the settlement event `assistant/message` is in the host vocabulary while both transient names are not. A new suite builds its frames with the host's own `AssistantStreamAccumulator` and proves one attempt's deltas arrive incrementally and add up to exactly the text the durable `assistant/message` carries. The channel client now accepts both `assistant/chunk` and `assistant/live-chunk`; the bridge keeps writing the former, because a channel runtime pointed at an explicit baseUrl may be reading from an earlier install.

## [2.9.5] - 2026-10-19

### Changed / 变更

- 声明宿主兼容区间 `peerDependencies`：`@deepseek-ai/dsh-tools` 与 `@deepseek-ai/dsh-credentials` 均为 `>=0.1.3-alpha.1 <0.3.0-0`，并标记为可选 peer。dsh 0.2 只按 `peerDependencies` 判断兼容、不读 `dsh.compatibility`，此前本插件没有这个字段，宿主无从判断：既不会被拦，也没有任何上下界保护，将来 dsh 出不兼容版本仍会照常加载、在运行时才失败。下界取实测验证过的最低宿主 0.1.3-alpha.1（不替未验证的 0.1.2-alpha.4 背书），上界 `<0.3.0-0` 连同预发布版一起排除下一个大版本；`dsh.compatibility.dsh` 同步为相同区间，其 `dshReleases` 逐版本记录作为历史证据保留。
  Declare the host compatibility range in `peerDependencies`: `>=0.1.3-alpha.1 <0.3.0-0` for both `@deepseek-ai/dsh-tools` and `@deepseek-ai/dsh-credentials`, marked as optional peers. dsh 0.2 decides compatibility from `peerDependencies` alone and never reads `dsh.compatibility`, so a manifest without them declared nothing: the plugin was neither blocked nor protected, and an incompatible future dsh would still load it and fail at runtime. The floor is the lowest host actually exercised, 0.1.3-alpha.1, rather than the unverified 0.1.2-alpha.4, and the `<0.3.0-0` ceiling excludes the next major including its prereleases; `dsh.compatibility.dsh` now states the same range, while its per-release `dshReleases` records stay as historical evidence.

## [2.9.4] - 2026-10-19

### Fixed / 修复

- 识别 Harness 在 dsh 0.1.5 改名后的 `run_code` 子调用事件 `tool/ptc-dispatch-start`，同时继续识别改名前的 `tool/code-dispatch-start`。此前只读旧名字，0.5（dsh 0.1.5-rc.2）和 0.6（dsh 0.2.0-rc.2）上都读不到，`run_code` 内的子调用审批因此拿不到工具名和参数，审批卡片只能显示空白上下文；改名前写入的历史会话记录照常工作。
  Recognize the `run_code` sub-dispatch event `tool/ptc-dispatch-start` that Harness renamed in dsh 0.1.5, while still recognizing the pre-rename `tool/code-dispatch-start`. Reading only the old name matched nothing on either 0.5 (dsh 0.1.5-rc.2) or 0.6 (dsh 0.2.0-rc.2), so approvals raised inside `run_code` lost their tool name and arguments and the approval card showed empty context; Session records written before the rename keep working.

## [2.9.3] - 2026-10-12

### Changed / 变更

- 新增 dsh 约定的 `locale/en.json`、`locale/zh.json` 展示元数据并导出，dsh 插件页按界面语言显示「连接中心 / Connection Center」及说明，不再退回完整包名和单语描述；文案与市场 `tokenscowork` 字段一致，测试覆盖两者一致性与打包清单。
  Add dsh `locale/en.json` and `locale/zh.json` display metadata with exports, so the dsh Plugins page shows the localized title and description instead of the full package name and a single-language description; the text matches the market `tokenscowork` metadata, with tests for consistency and packed files.

## [2.9.2] - 2026-10-08

### Changed / 变更

- 补齐连接中心市场双语元数据，英文说明迁入 docs；生成的 lib 由构建提供。
  Add bilingual market metadata, move English documentation into docs, and generate lib during builds.
- 分离分支检查与标签发布，覆盖 Node 22.19/24，增加浏览器回归、实际 tarball 与私有源发布完整性检查。
  Separate branch checks from tag releases, cover Node 22.19/24, and validate browser behavior, packed files, and registry integrity.
- 更新检查复用宿主包管理器查询私有源；手动升级命令使用正确包名和私有 Registry。
  Query private update metadata through the host package manager and correct the manual package name and registry.
- 安装前复查继续使用私有源鉴权；Windows 状态读取仅对短暂共享错误做有界重试。
  Revalidate releases with private-registry authentication before installing and bound Windows sharing-error retries when reading update state.
- Node 与宿主要求采用最低版本范围，允许后续升级；测试环境兼容 Node 22 的无引用超时和模拟计时器。
  Use minimum runtime requirements to allow future upgrades and support unreferenced timeouts and fake timers in the Node 22 test runner.

## [2.9.1] - 2026-10-08

### Fixed / 修复

- 隔离渠道 Logo 替换标题的原始文字阴影，修复 TokensCowork 浅色主题下微信、WhatsApp 等 IM 会话标题与图标重叠；普通会话样式与卸载后的原始标题保持不变。
  Suppress shadows on visually replaced channel titles to prevent IM logos and text from overlapping under the TokensCowork light theme, while preserving ordinary session styling and restoring host typography on unload.

## [2.9.0] - 2026-10-08

### Changed / 变更

- 同步上游 dsh-im v4.21.2（34a370bf），包含 WeCom 应用、AI Office、主动投递、Session 同步及访问、模型和上下文设置；保留本仓库个人授权、共享飞书应用、Telegram 多选/审批和手动 QQ 凭据等差异。
  Integrate upstream dsh-im v4.21.2 (34a370bf), including WeCom applications, AI Office, proactive delivery, Session synchronization, and access/model/context settings while retaining reviewed fork extensions.
- 结果文件返回兼容 snapshotEvents()，并增加完整源码同步审计；准确范围见 [IM 同步记录](docs/im-upstream-sync.md)。
  Support snapshotEvents() for returned files and add full-source synchronization auditing; see the integration record for the exact scope.
- 标签发布改用私有 npm 源 npm.tokensapi.ai。
  Publish tagged packages to the private npm.tokensapi.ai registry.

## [2.8.0] - 2026-09-11

### Added / 新增

- Telegram 提问和审批支持内联按钮：单选直接提交，多选勾选后提交，审批支持批准或拒绝；保留文字回复，并校验用户及交互归属，防止重复或过期按钮误操作。
  Telegram questions and approvals support inline keyboards: submit single choices immediately, select multiple options before submitting, and approve or reject operations. Text replies remain available, with user and interaction checks guarding against duplicate or stale actions.

- 按钮回调复用现有长轮询，提交完成后原地移除按钮。
  Button callbacks use the existing long poll and remove the keyboard in place after submission completes.

### Fixed / 修复

- 兼容新版 Harness Session 的 `snapshotEvents()` 和旧版 `events` 数组，修复 IM 提问和审批未被连接器接管的问题。
  Support both the current Harness Session `snapshotEvents()` API and the legacy `events` array so IM questions and approvals are claimed by the connector.

## [2.7.0] - 2026-09-10

### Added / 新增

- 新增原生 macOS iMessage 通道：读取本机 Messages 数据库、经 AppleScript 发送，含权限检测与首次启动游标初始化；Windows 上明确显示为不支持。
  Added the native macOS iMessage channel: it reads the local Messages database, sends via AppleScript, and includes permission detection plus first-run cursor initialization; Windows explicitly reports it as unsupported.

- 新增消息失败诊断：文本与文件发送失败带稳定错误码、脱敏参考号和可执行的恢复提示，机器人状态暴露 `lastMessageError`，连接中心展示最近一次消息失败。
  Added message-failure diagnostics: text and file delivery failures carry stable error codes, redacted reference IDs, and actionable recovery guidance; bot status exposes `lastMessageError`, and the Connection Center shows the most recent failure.

### Fixed / 修复

- IM 通道改用 Host 进程内 Harness API（新版走 `typertGateway`，旧版走 `apiProxy`），不再请求本机回环 HTTP，修复新版桌面端访问隔离导致所有 IM 通道 `host.describe` 403 的问题；显式配置 `harnessBaseUrl` 时仍保留 HTTP／WS 路径。
  IM channels now use the in-process Harness API of the Host (`typertGateway` on current DSH, `apiProxy` on legacy) instead of loopback HTTP, fixing the desktop access isolation that returned 403 on `host.describe` for every IM channel; an explicit `harnessBaseUrl` still keeps the HTTP/WS path.

- 兼容旧版与新版 DSH Host，插件可在两代宿主上加载运行。
  Support both legacy and current DSH hosts, so the plugin loads and runs on either generation.

- IM 管理 RPC 统一通过 DSH 公共 `/api` 承载层（`/api/dsh-im/...`）传递；个人账号授权 RPC 保持原有独立通道。
  IM management RPC is now carried over the shared DSH `/api` layer (`/api/dsh-im/...`); personal-account authorization RPC keeps its original dedicated channel.

- 同步上游 IM 管理信任策略：默认沿用 Harness 的浏览器认证与 Host／Origin 校验，仍可显式设置 `rpcAuthority: loopback` 限制为本机访问。
  Synced the upstream IM management trust policy: browser authentication and Host/Origin checks from Harness are used by default, while `rpcAuthority: loopback` remains available for local-only access.

- 保留 DSH 直接抛出的 `RemoteError` 原始错误码与详情，不再被适配层降级为 `internal`。
  Preserve the original code and details of `RemoteError` thrown directly by DSH instead of degrading them to `internal` in the adapter.

- Telegram 慢请求期间不再排队草稿心跳，避免占位消息堆积。
  Telegram no longer queues draft heartbeats during slow requests, preventing piled-up placeholder updates.

- 同步 iMessage 自聊防循环修复：只处理入站副本，机器人回复写入 `🤖 DSH` 标记，并在重启后继续过滤机器人回声。
  Synced the iMessage self-chat loop protection: process only inbound copies, mark bot replies with `🤖 DSH`, and keep filtering bot echoes after restart.

- 增加消息失败诊断回归测试，覆盖 Harness、模型、渠道发送、Preset 和附件权限错误的稳定错误码与脱敏参考号。
  Added regression coverage for stable, redacted message-failure diagnostics across Harness, model, channel delivery, Preset, and artifact-permission errors.

## [2.6.1] - 2026-09-08

### Changed / 变更

- npm 正式分发包迁移为 `@tokensapi/dsh-connect`；发布前自动执行测试、构建与包校验，升级安装器会移除未发布的旧包身份 `@tokens/dsh-connect`。
  The official npm package is now `@tokensapi/dsh-connect`; publishing automatically runs tests, builds runtime artifacts, verifies the package, and the upgrade installer removes the unpublished legacy identity `@tokens/dsh-connect`.

### Fixed / 修复

- 钉钉个人授权改用 DWS 为桌面本机设计的 loopback OAuth，不再误用 SSH/无头环境的设备流；网页 OAuth 完成后可继续处理组织 CLI 数据访问申请，并只接受回调到 `127.0.0.1` 的钉钉官方一键链接。
  DingTalk personal authorization now uses DWS loopback OAuth designed for a local desktop instead of its SSH/headless device flow; after OAuth it can continue the organization CLI data-access application, while only official DingTalk links that redirect to a `127.0.0.1` callback are accepted.

- 钉钉个人授权现在会在 DWS 登录命令异常退出后复查已保存的登录态；若平台确实拒绝授权，则展示经过凭据和授权链接脱敏的真实原因，不再只报告无信息量的退出码或错误地要求重复扫码。
  DingTalk personal authorization now rechecks the persisted DWS session after an abnormal login exit; when the platform genuinely rejects authorization, it reports the credential- and link-redacted upstream reason instead of only an opaque exit code or incorrectly asking the user to scan again.

## [2.5.0] - 2026-08-28

### Added / 新增

- 新增只读的 `feishu_permissions` 工具，直接查询并区分应用租户权限、应用用户权限与当前个人 OAuth 权限，可按精确 scope 检查授权、待生效或缺失状态，不再依赖模型搜索或推断。
  Added the read-only `feishu_permissions` tool to query application tenant permissions, application user permissions, and the current personal OAuth grant separately, including exact-scope checks for granted, pending, or missing states without model-side searching or inference.

### Changed / 变更

- 飞书个人授权页改为展示飞书接口返回的真实应用权限、待生效权限、个人权限及各自能力域，移除根据少量工具定义生成的自定义能力列表。
  The personal Feishu authorization page now displays actual application permissions, pending permissions, personal permissions, and their domains from Feishu provider data, replacing the inferred capability list derived from a small set of tool definitions.

### Fixed / 修复

- 飞书个人授权状态缓存现在跨 RPC 包装器复用并在一分钟后后台刷新，避免进入授权页面时先出现加载状态或长时间显示旧结果。
  Personal Feishu authorization status is now reused across RPC wrapper changes and refreshed in the background after one minute, avoiding unnecessary loading states and stale results when opening the authorization page.

## [2.4.3] - 2026-08-26

### Added / 新增

- 新增统一「连接中心」，在一个插件内分别管理九种 IM 机器人与一个飞书个人账号授权；飞书机器人和个人 OAuth 可复用同一个应用，也可使用独立应用。
  Added a unified Connection Center that separately manages nine IM bot channels and one personal Feishu authorization; Feishu bots and personal OAuth can share one application or use independent applications.
- 新增飞书应用注册表与真实能力检测，统一保护 App Secret，并从 `lark-cli auth status --verify` 和本地官方 Skills 清单展示实际身份、个人权限与可用能力。
  Added a Feishu application registry and verified capability inspection, protecting each App Secret once and reporting real identities, user scopes, and available capabilities from `lark-cli auth status --verify` and the installed official Skills manifest.

### Changed / 变更

- 飞书一键创建应用现在默认包含审批实例评论等机器人权限，并预配置消息事件与卡片回调；应用权限与个人 OAuth 权限保持独立。
  Feishu one-click application creation now includes bot permissions such as approval instance comments and preconfigures message events and card callbacks; application permissions remain independent from personal OAuth scopes.
- 移除实验性的 AI Office Connector，连接中心聚焦 IM 机器人和飞书应用授权。
  Removed the experimental AI Office Connector so the Connection Center focuses on IM bots and Feishu application authorization.
- 飞书原“修复卡片按钮”操作已更名为“补全权限”，并会同时增量申请读取用户消息内图片或文件所需的 `im:message:readonly`、上传机器人图片或文件所需的 `im:resource`，以及卡片回调；缺权提示会引导用户私聊执行 `/repair`，或在插件页面点击“补全权限”。界面会说明各自用途，并明确确认页只展示应用当前缺少的配置。
  The former Feishu **Repair card buttons** action is now **Complete permissions**. It incrementally requests `im:message:readonly` for reading images or files in user messages, `im:resource` for uploading bot-sent images or files, and the card callback. The UI explains each purpose and that the confirmation page shows only the app's currently missing items.
- 飞书 `/repair` 不再额外区分管理员和普通用户；所有通过当前机器人渠道访问策略的私聊用户都能发起修复，包括使用 `*` 开放访问的手动绑定机器人。
  Feishu `/repair` no longer defines a separate administrator role. Any direct-message user admitted by the current bot's channel access policy can start repair, including manually bound bots configured with `*` access.
- 飞书私聊重复发送普通 `/repair` 时会作废仍在等待授权的旧一次性链接并生成新链接，避免错误账号打开链接后继续复用已消耗的授权码；查询、二维码、验证和取消命令不会意外重启流程，已提交的平台更新也不会并发执行。
  Repeating bare `/repair` in a Feishu direct chat now invalidates a still-pending one-time authorization link and generates a fresh one, avoiding reuse after the link was opened under the wrong account. Status, QR, verify, and cancel commands do not restart the flow, and a platform update that has already been submitted is never duplicated concurrently.

### Fixed / 修复

- 修复已有个人授权在页面加载后延迟同步、应用切换时误复用旧授权状态，以及连接成功后能力页把未授予权限错误显示为可用的问题。
  Fixed delayed reconciliation of existing personal authorization, stale authorization reuse while switching applications, and capability UI entries being marked available without the required scopes.

## [2.3.0] - 2026-08-25

### Added / 新增

- 九种内置聊天渠道新增私聊批量输入命令：使用 `/batch` 暂存最多 10 条纯文字消息，使用 `/send` 按原顺序合并为一次 Harness 输入，或使用 `/cancel` 放弃当前批次；提交失败时会保留内容以便重试。
  Added private-chat batch input commands to all nine built-in chat channels: `/batch` collects up to 10 text-only messages, `/send` submits them in order as one Harness input, and `/cancel` discards the batch; failed submissions retain their content for retry.

## [2.2.1] - 2026-08-25

### Fixed / 修复

- WhatsApp 开放响应模式现在会处理已绑定账号自己在群聊中发出的消息，包括只有自己的群；出站文本消息会在发送前预留消息 ID，避免机器人回复的本地回显再次触发 Harness。
  WhatsApp Open responses now handles group messages sent by the linked account, including owner-only groups; outbound text message IDs are reserved before sending so local reply echoes cannot trigger Harness again.

## [2.2.0] - 2026-08-25

### Added / 新增

- 所有聊天渠道新增 `/reasoninglist`、`/reasonings` 和 `/reasoning` 命令，可查看当前模型支持的推理等级、切换指定等级或恢复模型默认值；`/model` 也支持在切换模型时同时指定推理等级。
  Added `/reasoninglist`, `/reasonings`, and `/reasoning` commands across all chat channels for listing the current model's reasoning efforts, selecting an effort, or restoring the model default; `/model` can also select a reasoning effort while switching models.

### Fixed / 修复

- 当浏览器使用不兼容的回环地址访问 Web 设置页并触发 RPC 403 时，插件现在会提供保留当前端口的 `localhost` 恢复入口，避免各 IM 渠道配置页面持续请求失败。
  When an incompatible loopback address causes RPC 403 responses in the Web settings UI, the plugin now offers a `localhost` recovery link that preserves the current port, preventing persistent request failures across IM channel settings.
- 微信长回复现在在桥接层和运行时统一按腾讯 iLink 的 1,800 字符限制分段发送，避免超长回复被平台拒绝或截断。
  Long WeChat replies are now split consistently at Tencent iLink's 1,800-character limit across the bridge and runtime, preventing oversized replies from being rejected or truncated.
- Telegram Bot API 无法连接时会给出明确的代理诊断提示，并补充 Node 环境代理、`HTTPS_PROXY` 和 `NO_PROXY` 的中英文配置说明。
  Telegram Bot API connection failures now provide actionable proxy diagnostics, with bilingual setup guidance for Node environment proxy support, `HTTPS_PROXY`, and `NO_PROXY`.

## [2.1.0] - 2026-08-24

### Added / 新增

- 飞书 `/m` 菜单升级为交互式助手中心，集中提供会话、工作区、Agent Preset 和模型下拉切换，以及新会话、任务停止、上下文压缩、补充指令、关注管理和归档显示控制。
  The Feishu `/m` menu is now an interactive assistant center with dropdowns for sessions, workspaces, Agent Presets, and models, plus controls for new sessions, task stopping, context compaction, steering, watch management, and archived-session visibility.

### Changed / 变更

- 飞书菜单按设置、会话和任务控制重新组织；`/m` 会发送一张新菜单卡片，卡片内的导航和配置操作会尽量原位刷新，减少聊天中的重复卡片。
  The Feishu menu is reorganized around settings, sessions, and task controls; `/m` sends a new menu card, while navigation and configuration actions refresh it in place whenever possible to reduce duplicate cards in chat.

### Fixed / 修复

- 加固飞书卡片回调的字段兼容、串行执行、重试去重、并发上限和超时降级，避免快速或重复点击造成重复操作、状态错乱或 Host 请求堆积。
  Hardened Feishu card callbacks with payload compatibility, serialized execution, retry deduplication, concurrency limits, and timeout fallbacks, preventing rapid or repeated clicks from duplicating actions, corrupting state, or exhausting Host requests.
- 改进飞书 Session 关注完成事件的基线、重连补偿和并发处理，避免错过完成通知、重复推送或阻塞无关 Session。
  Improved baselining, reconnect compensation, and concurrent handling for Feishu Session-watch completion events, preventing missed notifications, duplicate deliveries, and blocking between unrelated Sessions.
- 修复飞书 WebSocket 在握手阶段关闭时的清理竞态，并阻止任务或交互尚未结束时误建新 Session。
  Fixed the Feishu WebSocket cleanup race when closing during the handshake, and prevented new Sessions from being created while a task or interaction is still pending.

## [2.0.1] - 2026-08-24

### Fixed / 修复

- 机器人卡片的操作区域现在会在空间不足时自动换行，避免英文或其他较长本地化文案把操作按钮挤出可视区域。
  Bot-card actions now wrap when space is limited, preventing English or other longer localized labels from pushing actions out of view.
- 一个 IM 渠道激活失败时，Host 现在会记录错误并继续依次激活其他渠道，避免单个渠道的本地配置或初始化故障阻断其余渠道。
  When one IM channel fails to activate, the Host now logs the error and continues activating the remaining channels in order, so a channel-local configuration or initialization failure cannot block the others.

## [2.0.0] - 2026-08-24

### Added / 新增

- Discord 服务器文字和公告频道首次 @ 机器人后会创建原生 Thread；后续消息、流式回答和结果文件都留在该 Thread，并在重启、事件重放和并发创建时保持同一会话。
  The first bot mention in a Discord server text or announcement channel now creates a native Thread; follow-up messages, streamed replies, and result files stay in that Thread, with stable routing across restarts, event replays, and concurrent creation attempts.
- Telegram 新增原生 Rich Message：私聊使用可更新 Draft 并持久化唯一最终消息，群聊和 Topic 原位完成占位消息，同时保留 Markdown 结构、长内容拆分和确定性纯文本降级。
  Added native Telegram Rich Messages: private chats update a Draft and persist one final message, while groups and Topics finalize their placeholder in place, preserving Markdown structure, long-content splitting, and deterministic plain-text fallback.
- 新增机器人聊天消息的英文支持：Host 配置 `language: en`（或环境变量 `DSH_IM_LANGUAGE=en`）后，各渠道发送给用户的提示、命令帮助和交互消息会切换为英文；未设置或未收录的文案仍以中文原样输出，不影响现有中文用户。
  Added English support for bot chat messages: with `language: en` in the Host config (or the `DSH_IM_LANGUAGE=en` environment variable), prompts, command help, and interaction messages sent by every channel switch to English; unset or untranslated text is still sent verbatim in Chinese, so existing Chinese users are unaffected.

### Changed / 变更

- **重大变更：** Discord 服务器父频道中的任务现在默认迁移到机器人创建的 Public Thread。部署方需要启用 **Message Content Intent**，并授予 **Create Public Threads**、**Send Messages in Threads**、**Send Messages** 和 **Read Message History**；文件交付还需要 **Attach Files**。
  **Breaking:** Discord tasks started in server parent channels now move into bot-created Public Threads by default. Deployments must enable **Message Content Intent** and grant **Create Public Threads**, **Send Messages in Threads**, **Send Messages**, and **Read Message History**; file delivery also requires **Attach Files**.
- Harness 助手增量和最终回答现在保留 Markdown 呈现意图，Telegram 交付回执会记录 Rich、纯文本降级、失败或不确定终态，并避免重复最终消息。
  Harness assistant updates and final replies now preserve Markdown presentation intent; Telegram delivery receipts record Rich delivery, plain-text fallback, failure, or uncertain terminal outcomes without duplicating final messages.
- 统一各渠道共用的英文文案到共享词典，消除同名键在不同渠道词典中的重复定义。
  Consolidated English copy shared across channels into the shared dictionaries, removing duplicate keys that were defined in multiple channel dictionaries.

### Fixed / 修复

- 最终文本交付明确失败时会向渠道上层报告安全错误，同时仍然完成已登记结果文件的交付，不会重复运行 Prompt。
  Definite final-text delivery failures now surface a safe channel-level error while registered result files still settle, without rerunning the Prompt.
- 收紧 Host 语言值识别并修复 Discord、Slack、Telegram 等渠道的英文消息边界，未知语言继续可靠回退为中文。
  Hardened Host language-value recognition and English-message handling in Discord, Slack, Telegram, and other channels, while unknown languages continue to fall back reliably to Chinese.

## [1.5.0] - 2026-08-24

### Added / 新增

- Harness 返回的图片现在会在九个内置 IM 渠道中优先使用原生图片消息呈现；渠道不支持或明确拒绝图片发送时自动回退为文件附件。
  Images returned by Harness now prefer native image messages across all nine built-in IM channels, with automatic file-attachment fallback when a channel does not support or definitively rejects image delivery.

### Changed / 变更

- 统一结果文件与图片的发送、交付回执、失败提示和资源释放，并在发送结果不确定时避免补发文件造成重复消息。
  Unified result-file and image sending, delivery receipts, failure notices, and resource cleanup, while avoiding duplicate file fallback when an image delivery result is uncertain.

## [1.4.0] - 2026-08-24

### Added / 新增

- QQ 最终回答现在支持 Markdown；长回答会尽量按代码块和 GFM 表格边界切分，平台拒绝 Markdown 时自动回退为纯文本。
  QQ final answers now support Markdown; long answers are split around code blocks and GFM tables where possible, with automatic plain-text fallback when QQ rejects Markdown.

### Changed / 变更

- QQ 私聊把进度和最终答案收束在一个回复气泡中，群聊只发送最终答案；工具失败会附在最终回答中，避免成功工具和状态消息刷屏。
  QQ private chats keep progress and the final answer in one reply bubble, while group chats send only the final answer; tool failures are appended to the final response without spamming successful tool or status messages.
- 长 QQ 回答使用唯一消息序号并避开被动回复额度，降低重复去重和超额发送失败。
  Long QQ answers use unique message sequence numbers and avoid passive-reply quotas, reducing duplicate suppression and over-quota delivery failures.

## [1.3.0] - 2026-08-23

### Added / 新增

- 九个内置 IM 渠道现在都能接收普通文件，并把文件随同用户消息安全地交给当前 Harness Session。
  All nine built-in IM channels can now receive ordinary files and safely pass them with the user message to the active Harness Session.

### Changed / 变更

- 统一入站文件的提前下载、工作区暂存、路径保护、失败提示和 Turn 结束清理，并继续由各消息平台决定文件类型、数量和大小限制。
  Unified inbound-file prefetching, workspace staging, path protection, failure messages, and end-of-Turn cleanup, while leaving file type, count, and size limits to each messaging platform.

## [1.2.0] - 2026-08-23

### Added / 新增

- WhatsApp 新增仅自己、指定联系人和开放响应三种访问模式；旧机器人和新接入机器人均默认仅响应账号自聊。
  Added Only me, Selected contacts, and Open responses access modes for WhatsApp; existing and newly linked bots now default to self-chat only.

## [1.1.0] - 2026-08-23

### Added / 新增

- 新增 Harness 结果文件的原生交付能力，支持通过钉钉、Discord、飞书、QQ、Slack、Telegram、企业微信、微信和 WhatsApp 返回文件。
  Added native delivery of Harness result files through DingTalk, Discord, Feishu, QQ, Slack, Telegram, WeCom, Weixin, and WhatsApp.
- 新增统一的结果文件快照、交付回执、失败分类与消息 ID 追踪。
  Added unified result-file snapshots, delivery receipts, failure classifications, and message ID tracking.

### Changed / 变更

- 压缩机器人连接元数据布局，并统一各频道卡片的反馈样式。
  Compacted bot connection metadata and unified feedback styling across channel cards.
- 将 Agent Preset 使用说明移入可访问的帮助提示。
  Moved Agent Preset guidance into an accessible help tooltip.

### Fixed / 修复

- 改进微信对 Harness 访问失败、回环地址拒绝和健康检查错误的提示。
  Improved Weixin messages for Harness access failures, loopback denials, and health-check errors.

## [1.0.2] - 2026-08-22

### Fixed / 修复

- 飞书 REST 请求和 WebSocket 连接现在都会遵循系统代理设置。
  Feishu REST requests and WebSocket connections now honor system proxy settings.

## [1.0.1] - 2026-08-22

### Fixed / 修复

- 改进微信对 Harness 健康检查失败的分类和安全提示。
  Improved the classification and safe messaging of Harness health-check failures in Weixin.

## [1.0.0] - 2026-08-22

### Added / 新增

- 新增 `/presetlist` 与 `/preset` 聊天命令，可查看和切换 Agent Preset，并支持恢复跟随 Host 默认值。
  Added `/presetlist` and `/preset` chat commands for viewing and switching Agent Presets, including returning to the Host default.

## [0.19.0] - 2026-08-22

### Added / 新增

- Telegram 启动时注册命令菜单和菜单按钮。
  Telegram now registers its command menu and menu button when the bot starts.
- 飞书新增群聊响应模式配置和群消息权限授权流程。
  Added configurable group response modes and group-message permission authorization for Feishu.

## [0.18.0] - 2026-08-22

### Added / 新增

- 支持为每个机器人独立选择 Agent Preset，并完成创建、持久化和会话启动生命周期。
  Added per-bot Agent Preset selection across bot creation, persistence, and session startup.

## [0.17.1] - 2026-08-21

### Fixed / 修复

- 当模型不支持图片输入时，各频道会返回更明确的提示。
  Channels now provide clearer feedback when a model does not support image input.

## [0.17.0] - 2026-08-21

### Added / 新增

- 飞书新增持久化 Session 关注、完成推送和菜单入口。
  Added persistent Session watches, completion notifications, and a watch menu entry for Feishu.
- 飞书 Session 列表支持关注按钮、归档标记和 `/archived on|off` 切换。
  Feishu Session lists now include watch buttons, archived badges, and the `/archived on|off` toggle.

### Fixed / 修复

- 改进飞书关注完成消息的可靠交付和重连补偿。
  Improved reliable delivery and reconnect compensation for Feishu watch completions.

## [0.16.0] - 2026-08-21

### Added / 新增

- 飞书新增交互式菜单卡片、Session/工作区列表卡片和一键回调修复。
  Added interactive menu cards, Session and workspace list cards, and one-click callback repair for Feishu.

### Fixed / 修复

- 改进飞书交互卡片回调的可靠性。
  Improved the reliability of Feishu interactive-card callbacks.

## [0.15.0] - 2026-08-21

### Changed / 变更

- 将 AI Office 连接器标记为实验性功能。
  Marked the AI Office connector as experimental.

### Fixed / 修复

- 改进微信机器人激活失败的分类和提示。
  Improved classification and messaging for Weixin bot activation failures.

## [0.14.0] - 2026-08-21

### Added / 新增

- 新增 AI Office 连接器，并支持在 Harness 中执行 Office 任务。
  Added the AI Office connector and support for executing Office jobs in Harness.
- 加强 Telegram 私聊访问控制。
  Strengthened access control for Telegram private chats.

### Changed / 变更

- 更新插件品牌、README 视觉和 AI Office 配置示例。
  Updated plugin branding, README visuals, and the AI Office configuration example.

## [0.13.0] - 2026-08-20

### Added / 新增

- 支持通过编号选择模型。
  Added model selection by list number.

### Changed / 变更

- 完善机器人交互、多机器人能力和频道配置文档。
  Expanded documentation for bot interactions, multi-bot support, and channel setup.
- 加强发布包检查，避免捆绑 DSH 运行时包。
  Strengthened package verification to prevent bundling DSH runtime packages.

## [0.12.0] - 2026-08-20

### Added / 新增

- 新增模型查看、模型切换、停止和引导当前 Turn 的聊天命令。
  Added chat commands for listing and switching models, stopping work, and steering the active Turn.

### Changed / 变更

- 改进 npm 安装文档、包元数据和项目徽章。
  Improved npm installation documentation, package metadata, and project badges.

## [0.11.0] - 2026-08-19

### Added / 新增

- 建立统一 IM 插件的首个保留标签版本，集中管理飞书、微信、钉钉、企业微信、QQ、Slack、Telegram、Discord 和 WhatsApp。
  Established the first retained tag of the unified IM plugin, covering Feishu, Weixin, DingTalk, WeCom, QQ, Slack, Telegram, Discord, and WhatsApp.
- 支持多机器人、工作区切换、Session 列表与绑定、Harness 交互和审批、图片输入及连接测试。
  Added multi-bot support, workspace switching, Session listing and binding, Harness interactions and approvals, image input, and connection tests.
- 支持按 Harness 默认 Agent Preset 创建 IM Session。
  Added IM Session creation using the Harness default Agent Preset.

### Changed / 变更

- 完成双语 README、插件品牌、深色主题和紧凑机器人卡片。
  Added a bilingual README, plugin branding, dark-theme support, and compact bot cards.
- 改进 npm 发布包结构，保留 CLI 入口并避免安装脚本拦截。
  Improved npm package contents to preserve the CLI entry point and avoid install-script blocking.

[Unreleased]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.6...HEAD
[2.9.7]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.6...v2.9.7
[2.9.6]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.5...v2.9.6
[2.9.0]: https://github.com/sobermh/tokens_DshConnect_code/compare/1653fe5...v2.9.0
[2.8.0]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.7.0...1653fe5
[2.7.0]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.6.1...v2.7.0
[2.9.5]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.4...v2.9.5
[2.9.4]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.3...v2.9.4
[2.9.3]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.2...v2.9.3
[2.9.2]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.1...v2.9.2
[2.9.1]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.9.0...v2.9.1
[2.6.1]: https://github.com/sobermh/tokens_DshConnect_code/compare/v2.4.4...v2.6.1
[2.3.0]: https://github.com/xmanrui/dsh-im/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/xmanrui/dsh-im/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/xmanrui/dsh-im/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/xmanrui/dsh-im/compare/v2.0.1...v2.1.0
[2.0.1]: https://github.com/xmanrui/dsh-im/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/xmanrui/dsh-im/compare/v1.5.0...v2.0.0
[1.5.0]: https://github.com/xmanrui/dsh-im/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/xmanrui/dsh-im/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/xmanrui/dsh-im/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/xmanrui/dsh-im/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/xmanrui/dsh-im/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/xmanrui/dsh-im/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/xmanrui/dsh-im/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/xmanrui/dsh-im/compare/v0.19.0...v1.0.0
[0.19.0]: https://github.com/xmanrui/dsh-im/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/xmanrui/dsh-im/compare/v0.17.1...v0.18.0
[0.17.1]: https://github.com/xmanrui/dsh-im/compare/v0.17.0...v0.17.1
[0.17.0]: https://github.com/xmanrui/dsh-im/compare/v0.16.0...v0.17.0
[0.16.0]: https://github.com/xmanrui/dsh-im/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/xmanrui/dsh-im/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/xmanrui/dsh-im/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/xmanrui/dsh-im/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/xmanrui/dsh-im/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/xmanrui/dsh-im/releases/tag/v0.11.0

[2.9.8]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.9.7...v2.9.8

[2.11.0]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.3...v2.11.0
[2.10.3]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.2...v2.10.3
[2.10.2]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.1...v2.10.2
[2.10.1]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.10.0...v2.10.1
[2.10.0]: https://github.com/TokensAPI/tokens_DshConnect_code/compare/v2.9.8...v2.10.0
