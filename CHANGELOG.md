# Changelog

## v1.5.1 - MQTT, WebSocket and HTTP security updates

- Updated [`mqtt` from `5.17.0` to `5.18.0`](https://github.com/mqttjs/MQTT.js/releases/tag/v5.18.0) to fix handling of oversized fields, malformed MQTT 5 connection acknowledgments and rejected QoS 1 messages.
- Updated [`ws` from `8.23.1` to `8.23.2`](https://github.com/websockets/ws/releases/tag/8.23.2) to fix two denial-of-service issues in WebSocket frame handling.
- Updated [`undici` from `6.29.1` to `6.29.2`](https://github.com/nodejs/undici/releases/tag/v6.29.2) for fixes to response parsing, TLS verification and proxy credential handling in the HTTP client used by Discord.js.
- Updated `js-yaml` from `5.5.0` to `5.6.0`, including the parser fixes from [#39](https://github.com/yellowcooln/meshcore-discord-relay/pull/39). Channel and webhook YAML files now reject stray content on the same line as the document end marker (`...`).
- Refreshed `@babel/runtime` to `7.29.20`, `@types/node` to `26.6.12` and `discord-api-types` to `0.38.64`.
- Docker builds now apply Alpine package updates and remove npm and npx after installing the relay. Image publishing pulls a fresh Node.js 24 base and reruns the package upgrades on every build.

## v1.5.0 - multi-topic MQTT subscriptions and dependency updates

- Added comma-separated `MQTT_TOPIC` subscriptions so the broker can send only the selected regions, contributed by [matkam](https://github.com/matkam) in [#36](https://github.com/yellowcooln/meshcore-discord-relay/pull/36).
- Topic filters are trimmed and deduplicated. Invalid entries are skipped with a warning when valid filters remain; a nonempty list with no valid filters stops startup before connecting to the broker. Missing or blank values retain the `meshcore/#` default, and `MQTT_TOPIC_WHITELIST` remains an additional client-side filter.
- Quoted example `.env` topic values so `#` wildcards are preserved when running directly with Node.js, and documented multi-region subscription setup.
- Updated `mqtt` from `5.16.1` to `5.17.0`, including secure-transport handling and malformed-packet connection fixes. Malformed packets now close the MQTT connection before reconnecting.
- Updated transitive `ws` from `8.22.0` to `8.23.1`, including the automatic-Pong memory-exhaustion fix and WebSocket parsing/redirect corrections.
- Updated `dotenv` from `18.0.9` to `18.0.10` via Dependabot (#37).
- Refreshed compatible transitive dependencies, including `ip-address` (`10.7.7`), `socks` (`2.8.11`), Discord API types, Node.js type declarations, Babel runtime, string decoding, TypeScript helpers, and worker timers. Kept upstream dependency constraints and the supported Node.js 24 runtime.
- Refreshed the README and deployment guide with prebuilt-image setup, configuration, development, and update instructions.
- Changed the project license to `GPL-3.0-only` and updated license documentation and package metadata.

## v1.4.9 - scope display and Discord dependency update

- Added optional `RELAY_SHOW_SCOPE` display for scoped MeshCore transport messages. Simple bot/webhook output uses a blank line then compact metadata, e.g. `` `#northbridge` · [`97`] ``, without a `Scope:` prefix; either scope or path can appear alone. Detailed bot embeds retain a separate Scope field; delayed sends and path edits retain the scope.
- Kept compact metadata within the description limit and made embedded backticks display-safe without changing scope matching.
- Added `RELAY_SCOPE_NAMES` candidate matching using payload-specific MeshCore region transport codes, with unknown-code fallback and explicit ambiguous matches; return/home codes are not scope labels.
- Separated scoped/unscoped dedupe and path state while preserving dedupe across return-code and transport-route changes.

- Updated `discord.js` from `14.27.0` to `14.28.1` and its builders dependency from `1.14.1` to `1.15.0`.
- Retained the MQTT, dotenv, YAML, and transitive security updates introduced in v1.4.8.

## v1.4.8 - dependency and security updates

- Updated `mqtt` to `5.16.1`, `js-yaml` to `5.5.0`, and `dotenv` to `18.0.9`, incorporating all pending Dependabot updates and the newer dotenv patch.
- Updated transitive `undici` to `6.29.1`, fixing denial-of-service advisories in EventSource parsing and excessive HTTP content encodings.
- Updated transitive `ip-address` to `10.7.4`, fixing excessive processing time for long IPv6 zone identifiers.
- Refreshed compatible transitive dependencies, including Discord API types, Node.js type declarations, and `readable-stream`, without overriding upstream version constraints.
- Retained Node.js 24 LTS, existing YAML routing-template behavior, and bot/webhook delivery configuration.

## v1.4.7 - Dependabot dependency updates

- Upgraded `mqtt` from `5.15.2` to `5.16.0` via Dependabot (#20).
- Upgraded transitive HTTP client `undici` from `6.28.0` to `6.29.0` via Dependabot (#21).
- Upgraded transitive `ip-address` from `10.4.0` to `10.7.3`, incorporating Dependabot (#22) and the latest patch release.
- Upgraded `dotenv` from `17.4.2` to `18.0.6`, incorporating Dependabot (#23) and subsequent parsing/performance fixes while retaining explicit quiet `.env` loading. Dotenv 18 removes `.env.vault` support and legacy preloading; the relay continues to use `dotenv.config()`.
- Upgraded `js-yaml` from `5.4.2` to `5.4.3`, fixing whitespace-only block scalar parsing.
- Refreshed compatible transitive dependencies, including `ws` (`8.21.0` to `8.22.0`), `socks` (`2.8.7` to `2.8.10`), Babel runtime, Discord API types, file-signature detection, worker timer packages, and TypeScript declarations.
- Retained Node.js 24 LTS for Docker and CI rather than adopting the end-of-life Node.js 25 runtime proposed in #18. Dependabot now ignores Docker Node major-version upgrades once this configuration reaches `main`; minor and patch updates remain enabled.

## v1.4.6 - runtime, dependency, and CI updates

- Upgraded `js-yaml` from `4.3.1` to `5.4.2`, including the fix for excessive CPU usage from YAML merge sequences containing empty mappings (GHSA-2883-xcg3-v3hh).
- Migrated configuration loading to the js-yaml 5 API, retaining YAML merge-key routing templates and defaults for empty files. YAML now uses the YAML 1.2 core schema with merge support; YAML 1.1-specific tags such as `!!timestamp` are no longer supported.
- Added regression tests for YAML channel/webhook routing, merge keys, empty files, and invalid or multi-document input.
- Moved Docker and CI to Node.js 24 LTS and raised the minimum supported Node.js version to 24.
- Updated GitHub Actions to their current major versions and made CI installs reproducible with `npm ci`.
- Added weekly Dependabot version-update configuration for npm, Docker, and GitHub Actions targeting `dev` (activated when the configuration reaches `main`).

## v1.4.5 - dependency and security updates

- Upgraded `discord.js` from `14.26.2` to `14.27.0` and transitive `undici` from `6.24.1` to `6.28.0`.
- Upgraded `js-yaml` from `4.2.0` to `4.3.1`, including parser security fixes.
- Upgraded transitive `ip-address` from `10.2.0` to `10.4.0`, resolving the outstanding npm security advisories.
- Upgraded `dotenv` from `16.4.5` to `17.4.2` while preserving quiet startup behavior.
- Upgraded `mqtt` from `5.10.1` to `5.15.2`.

## v1.4.4 - topic whitelist and dependency updates

- Added optional `MQTT_TOPIC_WHITELIST` filtering for comma-separated MQTT topic patterns.
- Topic whitelist patterns support MQTT `+` and `#` wildcards.
- Invalid MQTT topic whitelist filters are ignored with a config warning.
- Messages from non-whitelisted MQTT topics are skipped before packet decoding or Discord relay.
- Added topic whitelist parsing and matcher regression tests.
- Upgraded transitive WebSocket dependency `ws` from `8.20.0` to `8.21.0` via Dependabot.
- Upgraded YAML parser dependency `js-yaml` from `4.1.1` to `4.2.0` via Dependabot.

## v1.4.2 - path width display fix

- Dedicated path display helper in `src/path-display.js`.
- Regression tests for path display formatting across 1-byte, 2-byte, and 3-byte hop widths.
- Bot path output now preserves the decoded hop width for repeater paths.
- 2-byte networks now display 2-byte path hops instead of collapsing to 1-byte prefixes.
- 3-byte decoded paths are now preserved in bot output as full 3-byte hop values.
- Path formatting behavior is now shared between simple bot messages and detailed embed path fields.
- Upgraded `lodash` from `4.17.23` to `4.18.1`.
- Upgraded `discord.js` from `^14.16.1` to `^14.26.2`.
- Upgraded `undici` from `6.21.3` to `6.24.1`.

## v1.4.1 - multibyte decoder compatibility

### Added

- Multibyte decoder regression tests covering:
  - 1-byte path encoding
  - 2-byte path encoding with multibyte UTF-8 sender/message text
  - 3-byte path encoding with GroupText decryption
- Local decoder compatibility wrapper in `src/meshcore-decoder.js` for relay-safe packet decoding on Node 18.
- `package-lock.json` for reproducible installs and CI dependency setup.

### Changed

- Upgraded decoder dependency to `@michaelhart/meshcore-decoder@^0.3.0`.
- Relay runtime now uses the local compatibility wrapper instead of the package top-level import.
- Config and tests now use safe decoder submodule imports for channel hash/decryption support.
- GroupText decoding now supports UTF-8 multibyte sender names and messages in relay processing.
- Multi-byte repeater path decoding is now covered for 1-byte, 2-byte, and 3-byte hop formats.

## v1.4.0 - detailed bot mode

### Added

- Node unit test baseline using the built-in `node --test` runner.
- Initial tests for `extractPacketHex` payload parsing paths (hex, base64, JSON, binary, invalid input).
- Initial tests for `loadConfig` covering YAML/JSON parsing, bot/webhook routing behavior, and relay/env normalization.
- CI workflow at `.github/workflows/tests.yml` to run tests on pushes and pull requests.
- Bot output mode toggle: `RELAY_BOT_MESSAGE_MODE=simple|detailed`.
- Detailed bot embeds now include structured relay details:
  - Title: sender name
  - Description: message body
  - Fields: `Receiver Node`, `RSSI`, `SNR`, `Hops`, `Path`
  - `Channel` field appears only when `DISCORD_ROUTE_MODE=master`
- Removed live map embed integration from detailed mode.

### Changed

- Detailed bot embed layout now uses sender as title and message as description.
- Detailed mode now shows `Channel` only when `DISCORD_ROUTE_MODE=master`.
- Bumped changelog release version to `v1.4.0`.

## v1.3.0 - webhook upgrade

### Added

- Configurable Discord delivery mode via `DISCORD_DELIVERY_MODE` with `bot` and `webhook` options.
- Per-channel webhook routing via `WEBHOOKS_FILE` with `name`, `secret`, or `hash` channel matching.
- Webhook sender identity support using per-message webhook `username` from Mesh sender name.
- Deterministic webhook robot avatars using RoboHash (`set1`) via webhook `avatar_url`.
- YAML config support for channel and webhook files (`.yaml` / `.yml`) while keeping JSON support.
- Added webhook example files: `webhooks.json.example` and `webhooks.yaml.example`.
- Added channel example files: `channels.json.example` and `channels.yaml.example`.
- Added local YAML runtime files: `channels.yaml` and `webhooks.yaml`.

### Changed

- Webhook mode no longer requires Discord bot login; populated `DISCORD_TOKEN` is ignored in webhook delivery mode.
- Webhook mode now uses pre-send hop collection (`RELAY_PATH_WAIT_MS`) and disables post-send edit updates.
- Webhook channel secrets now contribute to decryption key loading, enabling webhook-only deployments.
- `src/config.js` now parses channel/webhook config as JSON or YAML based on file extension.
- Default config paths now point to YAML (`CHANNELS_FILE=channels.yaml`, `WEBHOOKS_FILE=webhooks.yaml`).
- Docker Compose now mounts YAML config files by default.
- Docker Compose now defines a named bridge network (`meshcore-relay`) and maps `host.docker.internal` to the host gateway for same-host MQTT connectivity.
- Docker image now includes YAML example files for first-run setup.
- README, how-to docs, env examples, and changelog were updated for webhook mode and YAML-first config.
- Upgrade compatibility note: JSON config files still work if you keep these values:
  - In `.env`: `CHANNELS_FILE=channels.json` and `WEBHOOKS_FILE=webhooks.json`
  - In `docker-compose.yaml`:
    - `CHANNELS_FILE: /data/channels.json`
    - `WEBHOOKS_FILE: /data/webhooks.json`
    - `- ./channels.json:/data/channels.json:ro`
    - `- ./webhooks.json:/data/webhooks.json:ro`

## v1.2.1 - 2026-03-01

### Added

- Optional post-send path edits (throttled and time-bounded) so relay messages can update when later repeats are heard.
- New relay settings:
  - `RELAY_PATH_EDIT_UPDATES`
  - `RELAY_PATH_EDIT_WINDOW_MS`
  - `RELAY_PATH_EDIT_MIN_INTERVAL_MS`

### Changed

- Updated README and `.env.example` with the new path edit behavior and configuration details.
- Bumped app version to `0.1.1`.

## v1.2 - 2026-02-28

### Added

- Discord routing mode toggle:
  - `DISCORD_ROUTE_MODE=per_channel` for channel-hash-based routing
  - `DISCORD_ROUTE_MODE=master` for one master Discord channel
- Master channel setting `DISCORD_MASTER_CHANNEL_ID`.
- Path display toggle and controls:
  - `RELAY_SHOW_PATH`
  - `RELAY_PATH_WAIT_MS`
  - `RELAY_PATH_MAX_OBSERVERS`
- Configurable embed color via `RELAY_EMBED_COLOR` (default `#1e2938`).

### Changed

- Relay message format now uses `**NodeName**: message`.
- Path formatting now uses a second-line bracket format like `[22,97,25,01]`.
- Relay output now sends Discord embeds instead of plain text messages.
- Path generation now prefers decoded packet repeater path bytes, with observer fallback.
- Observer allowlist behavior now holds messages until a whitelisted observer sees them, while still collecting earlier non-whitelisted hops for path output.
- README and `.env.example` expanded/cleaned up for routing modes, message format, embed color, and path controls.

## v1.1 - 2026-02-27

### Added

- Multi-channel Discord fanout per Mesh channel mapping.
- Support for `discord_channel_ids` arrays in `channels.json` (with backward-compatible `discord_channel_id` support).
- Observer allowlist filtering via `MQTT_OBSERVER_ALLOWLIST`.

### Changed

- Observer filtering now matches names from MQTT topic metadata and JSON payload fields (for example `origin`/`observer`).
- Observer matching is case-insensitive and normalization-based (for example `DeputyDawg` matches `DeputyDawg - Observer`).
- Updated `.env.example` and README documentation for observer filtering.
- Expanded README with a full `.env` variable breakdown.
- Updated `channels.json.example` to document multi-channel fanout format.

## v1 - 2026-01-05 (`a0f4e53`)

- Baseline release snapshot.
- Added repository agent guidelines.
