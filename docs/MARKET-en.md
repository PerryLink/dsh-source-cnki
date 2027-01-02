# Chinese Literature Source (`dsh-source-cnki`)

> Offline local bibliography plugin for DeepSeek Harness: imports user-exported CNKI RIS, EndNote, and Chinese labeled text, assigns deterministic `recordId` hashes, formats GB/T 7714-2015 or APA 7 citations, and audits metadata defects.

## Who It Is For

- **Chinese & bilingual manuscripts**: Format locally exported CNKI records into GB/T 7714-2015 (numbered or unnumbered) or APA 7 reference lists.
- **Pre-submission bibliography QC**: Flag missing fields, implausible years, malformed DOIs, non-numeric page ranges, and duplicates via `cnki_check`.
- **Auditable research workflows**: Emit REP evidence records interoperable with `dsh-sr-ledger`, `dsh-cite-verify`, and `dsh-retraction-watch`.

## Core Tools

- `cnki_import`: Parses local RIS/EndNote or Chinese labeled text (`题名：`, `作者：`, `来源：`, etc.) with stable `recordId` and REP evidence.
- `cnki_cite`: Formats verified records as GB/T 7714-2015 (`gbt7714-numeric` or unnumbered) or APA 7.
- `cnki_check`: Audits missing core fields, implausible years, malformed DOIs, non-numeric pages, and duplicates.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

## Security & Compatibility

- 100% offline with zero CNKI login, zero scraping, zero network calls, and zero runtime dependencies.
- Enforces `maxChars` (`2,000,000`) and restricts optional writes to `.source-cnki` inside the workspace root.
- Compatible with DSH `>=0.4.0-rc.1 <0.5.0-0` and Node `^24.22.3 || >=26.13.1`; Apache-2.0 license.
