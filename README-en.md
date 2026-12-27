# dsh-source-cnki

[![npm version](https://img.shields.io/npm/v/dsh-source-cnki?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-source-cnki)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-source-cnki?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-source-cnki?ref=badge)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

**Local Chinese-literature bibliography tooling for DeepSeek Harness: imports user-provided RIS, EndNote, and labeled text exports into stable records, formats GB/T 7714-2015 or APA 7 citations, validates metadata, and stores REP evidence.**

<!-- automd:compat -->
> Compatibility: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0`
<!-- /automd:compat -->

> Community plugin maintained by PerryLink (not affiliated with DeepSeek).

## Quick Start

1. Install in your DSH profile:

```bash
dsh plugin --profile <name> add dsh-source-cnki
```

2. Verify the plugin is mounted:

```bash
# macOS / Linux
dsh --profile <name> --dump-config | grep -A4 'perrylink-source-cnki'
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String 'perrylink-source-cnki' -Context 0,4
```

3. Uninstall anytime:

```bash
dsh plugin --profile <name> remove dsh-source-cnki
```

### Try this first after install

> Use dsh-source-cnki to run a quick dry-run check on my current workspace and summarize the results.

### Install from DSH Desktop Marketplace

Browse all PerryLink plugins inside DSH Desktop: **Marketplace -> Sources -> Add Source -> paste** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **-> Select**. Installation still goes through npm identity verification and your confirmation.

## Tools & Capabilities

| Tool | Permission / Risk | Purpose |
| --- | --- | --- |
| `cnki_import` | Import local RIS/EndNote or Chinese labeled CNKI exports | Normalized records with stable `recordId` + REP evidence |
| `cnki_cite` | Format imported records as citations | GB/T 7714-2015 (numbered or unnumbered) or APA 7 reference list |
| `cnki_check` | Audit imported CNKI records for bibliographic defects | Missing fields, implausible years, malformed DOIs, non-numeric pages, duplicates |

## Permissions & Security Boundary

- **Declared Capabilities**: `tools:register`
- **Local-First Execution**: Runs inside your local DeepSeek Harness runtime with zero telemetry sent to PerryLink.
- **Compatibility**: DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `>=24.9.0 <25 || >=26.13.1`.

## Development & License

```bash
pnpm install
pnpm test
```

Released under the Apache-2.0 License.

## DSH Compatibility

- Verified compatible with **DeepSeek Harness `0.4.0-rc.1`** (Cordis 4.x lifecycle & plugin contract, `engines.dsh`: `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`).
