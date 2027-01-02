# dsh-source-cnki

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](package.json) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

**Import user-exported CNKI bibliographic records offline, format GB/T 7714-2015 or APA 7 citations, and audit metadata quality.**

![dsh-source-cnki tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,694**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-source-cnki)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->


### Try This First

> Import `./cnki-export.ris` with `cnki_import`, audit metadata quality with `cnki_check`, and format GB/T 7714-2015 citations with `cnki_cite`.

## Overview

`dsh-source-cnki` processes CNKI bibliographic exports that you have already downloaded locally (RIS/EndNote files or Chinese labeled text such as `题名：` / `作者：` / `来源：`). It assigns deterministic `recordId` values, emits REP evidence entries, formats citations in GB/T 7714-2015 (numbered or unnumbered) or APA 7, and flags missing fields, implausible years, malformed DOIs, non-numeric page ranges, and duplicates — completely offline with zero CNKI login or scraping.

## Quick Start

Install the plugin and its `dsh-research-core` peer:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

Configure the plugin in DeepSeek Harness:

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

Export records from CNKI as RIS, EndNote, or labeled text, then run `cnki_import`, `cnki_check`, and `cnki_cite` — for example, ask in chat: *"Import `./cnki-export.ris` with `cnki_import`, audit metadata with `cnki_check`, and format GB/T 7714-2015 citations with `cnki_cite`."*

> **Offline-only scope**: This plugin never logs into CNKI or scrapes web pages; it strictly parses bibliographic files or labeled text you export locally.

## Core Capabilities

- **Offline CNKI record import (`cnki_import`)**: Parses RIS/EndNote exports and Chinese labeled fields (`题名：`, `作者：`, `来源：`, etc.), assigns stable `recordId` identifiers, and stores REP evidence records locally.
- **Standardized citation formatting (`cnki_cite`)**: Renders imported records in GB/T 7714-2015 sequential numbering (`gbt7714-numeric`), unnumbered GB/T 7714, or APA 7.
- **Metadata quality audit (`cnki_check`)**: Detects missing core bibliographic fields, implausible publication years, malformed DOIs, non-numeric page ranges, and duplicate entries before submission.
- **Zero-network architecture**: Operates strictly on user-supplied local exports with no CNKI credentials, browser automation, or remote requests.

## How It Works

![dsh-source-cnki offline import, quality check, and citation formatting workflow](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import` normalizes exported RIS/EndNote or Chinese labeled records into structured bibliographic items with stable `recordId` hashes and persists REP evidence under `.source-cnki` when `persist` is enabled. `cnki_check` validates field completeness, year ranges, DOI syntax, page numbers, and deduplication keys, while `cnki_cite` formats the verified records using the configured citation style.

## Commands, Tools & UI

| Tool | Purpose | Key Output |
|---|---|---|
| `cnki_import` | Import local RIS/EndNote or Chinese labeled CNKI exports | Normalized records with stable `recordId` + REP evidence |
| `cnki_cite` | Format imported records as citations | GB/T 7714-2015 (numbered or unnumbered) or APA 7 reference list |
| `cnki_check` | Audit imported CNKI records for bibliographic defects | Missing fields, implausible years, malformed DOIs, non-numeric pages, duplicates |

## Configuration

Supports `enabled` (`true`), `root` (`.source-cnki`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `persist` (`true`), and `style` (`gbt7714-numeric`). See [docs/configuration.md](docs/configuration.md) for the complete schema.

## Security Boundaries, Permissions & Known Limitations

- **Zero network access and no scraping**: Never logs into CNKI, scrapes web pages, or contacts external APIs; all inputs must be user-exported local text or files.
- **Input size ceiling**: Rejects single imports exceeding `maxChars` (default `2,000,000` characters).
- **Workspace-scoped persistence**: Writes only under `root` inside `workspaceRoot` when `persist` is enabled.
- **Export format coverage**: Supports standard CNKI RIS/EndNote exports and labeled Chinese text; proprietary binary exports (such as `.caj` full text) are outside scope.

## Compatibility

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer dependencies**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **Runtime dependencies**: None (zero dependencies)

## Extensions & Advanced Usage

- **Combine with `dsh-retraction-watch` and `dsh-cite-verify`**: Pass DOIs extracted from CNKI imports to cross-check retraction notices and Crossref metadata.
- **Feed into `dsh-sr-ledger`**: Import the same RIS exports into a systematic-review ledger for PRISMA 2020 tracking.

## FAQ

**Does `dsh-source-cnki` download papers or log into my CNKI account?**
No. It is 100% offline and only parses bibliographic exports you already saved locally.

**Which citation styles are built in?**
GB/T 7714-2015 sequential numbering (`gbt7714-numeric`), unnumbered GB/T 7714, and APA 7.

**How are duplicate records detected?**
`cnki_check` flags duplicate titles, DOIs, and normalized bibliographic entries so you can clean your bibliography before citing.

## Ecosystem & Interoperability

`dsh-source-cnki` produces REP evidence compatible with `dsh-research-core`, `dsh-sr-ledger`, `dsh-cite-verify`, and `dsh-research-report`. Explore the full catalog in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm run build
```

Licensed under the [Apache-2.0](LICENSE) license.

<!-- automd:footer -->
<!-- /automd:footer -->

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。
