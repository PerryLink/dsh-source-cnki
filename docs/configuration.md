# Configuration & Tool Reference (`dsh-source-cnki`)

## Plugin Configuration

| Key | Type | Default | Description |
|---|---|---|---|
| `enabled` | `boolean` | `true` | Set to `false` to disable mounting all tools. |
| `root` | `string` | `.source-cnki` | Output directory for REP evidence and records. |
| `workspaceRoot` | `string` | `process.cwd()` | Export file paths must resolve inside this directory. |
| `maxChars` | `number` | `2000000` | Maximum character cap per import (fails loudly rather than truncating). |
| `persist` | `boolean` | `true` | Store imported exports as immutable REP evidence + record. |
| `style` | `string` | `gbt7714-numeric` | Default citation format (`gbt7714-numeric`, unnumbered GB/T 7714, or `apa7`). |

## Supported Export Formats

- **RIS / EndNote**: `TY`, `AU`, `TI`, `JO`, `PY`, `VL`, `IS`, `SP`, `EP`, `DO`, `KW`, `AB`, `ER` (first tag wins per field; authors accumulate).
- **Labeled text**: `题名`/`标题`/`篇名`, `作者`, `来源`/`刊名`, `年`/`发表时间`, `卷`, `期`, `页码`, `DOI`, `关键词`, `摘要`, `类型` (blank line separates records).

## Tools & Error Codes

| Tool | Inputs | Outputs |
|---|---|---|
| `cnki_import` | `{ text? \| path?, format?, persist? }` | `{ ok, records, validation, evidenceId?, recordPath? }` |
| `cnki_cite` | `{ records, style?, startIndex? }` | `{ ok, citations, text }` |
| `cnki_check` | `{ records }` | `{ ok, validation }` |

Error codes: `INVALID_INPUT`, `NOT_FOUND`, `PATH_ESCAPE`, `NOT_A_FILE`, `TOO_LARGE`, `UNSUPPORTED_FILE`, `NO_RECORDS`, `STORE_ERROR`.
