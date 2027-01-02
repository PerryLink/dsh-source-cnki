# Changelog

## [Unreleased]

## [0.1.20] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.1.19] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.1.18] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.17] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.16] - 2026-12-22

- Migrate peer/dev dependency from scoped `@perrylink/dsh-research-core` to bare `dsh-research-core`.

## [0.1.15] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.14] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.1.13] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.12] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

### Fixed

- Docs: fix the version line in `README.md` — the English edition carried the Chinese sentence — and add the version line to the Chinese, Spanish, Portuguese and Hindi READMEs (`0.1.11`). No code/API change.

## [0.1.11] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-source-cnki-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool result is this plugin's genuine `cnki_cite` output. The session first runs `cnki_import` for real on a constructed three-record RIS export (2 Chinese + 1 English; one record intentionally lacks the journal field so the real validation reports missing_journal) and then formats all three records in GB/T 7714-2015 顺序编码制. `capture.json` / `screenshots.json` (new) record the capture as `real: true` together with the session fixture, generation command, selectors, assertions, sha256 and how the input was constructed (`input_constructed: true`). README version line synced to 0.1.11; `src/version.ts` bumped with `package.json`. Generated banner/flow/demo images stay in docs/assets as illustrative mockups. No code/API change.

## [0.1.10] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.9] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.8] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.7] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.5] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.4] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.3] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

### Fixed

- `cnki_cite`/`cnki_check` now validate imported record objects and return
  `INVALID_INPUT` for malformed JSON payloads instead of throwing a `TypeError`.
- `cnki_import` rejects non-string `text` and unknown `format` values at the
  runtime boundary; `cnki_cite` rejects `startIndex < 1`.
- The implausible-year check used a hard-coded upper bound of 2100; it now
  accepts the current year plus one and rejects genuinely far-future dates.
- RIS and labeled parsers normalize CRLF/CR line endings and strip a leading
  UTF-8 BOM. Windows-authored exports previously produced zero records (RIS) or
  lost the first field (labeled).

### Added

- Tests for malformed records, `null` text, invalid `startIndex`, symlink
  escape, far-future years, CRLF/BOM exports, and the function-plugin mount
  contract (23 tests total).

First release: Chinese-literature export import and citation formatting.

### Added

- `cnki_import`: RIS/EndNote-style and labeled (`题名：`) export parsing,
  stable record ids (DOI-based when available), language detection, and
  structural validation; the export becomes REP evidence when persisted.
- `cnki_cite`: GB/T 7714-2015 顺序编码制 (with or without `[n]`) and APA 7,
  including the ≤3 / >3 author rules and `等` / `et al` handling.
- `cnki_check`: structural issues (missing fields, implausible year, malformed
  DOI, odd pages, duplicates).
- 18 tests.

### Notes

- **No CNKI access of any kind**: no login, no scraping, no CNKI API. The user
  exports; the plugin parses. This is a deliberate scope and licensing decision,
  not a missing feature.
- Missing fields are reported, never invented.
- GB/T 著者-出版年制 and `[J/OL]`/`[EB/OL]` carriers are out of scope in v0.1.
