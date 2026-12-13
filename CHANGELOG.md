# Changelog

## [Unreleased]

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
