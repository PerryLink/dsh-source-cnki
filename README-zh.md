<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-tool-card-2026-12-13.png" width="100%" alt="dsh-source-cnki 真实工具结果卡片：DeepSeek Harness Web UI 中 cnki_cite 工具调用展开后的输入参数与工具真实返回的结构校验结果（3 条记录、1 条缺期刊，按实报 missing_journal 而不编造刊名）与 GB/T 7714-2015 顺序编码制的三条参考文献（含中英文姓名规则）">

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：Web UI 对 <code>cnki_cite</code> 工具结果的真实渲染——输入为按工具 schema 与 README 格式表构造的三条 RIS 导出记录（两条中文、一条英文；其中一条故意缺期刊字段），输出是工具真实返回的结构校验结果（3 条记录、1 条缺期刊，按实报 missing_journal 而不编造刊名）与 GB/T 7714-2015 顺序编码制的三条参考文献（含中英文姓名规则）。会话由真实工具输出构造成 fixture 再交给宿主读取并渲染，非示意图。</sub>

# dsh-source-cnki

当前版本 `0.1.13`。

**中文文献记录：导入你自己的导出文件、按 GB/T 7714 引用、检查元数据 —— 全程不抓取 CNKI。**

*不登录、不抓取、不调用 CNKI API（该用途没有公开 API）。插件读取 RIS/EndNote 风格或带标签的文本导出，分配稳定的记录 id，按 GB/T 7714-2015（顺序编码制）或 APA 7 排版，并做结构校验。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## 范围说明（请先阅读）

CNKI 没有面向此用途的公开 API。因此本插件**不会**登录、抓取或绕过任何访问控制。记录由你自行导出（RIS/EndNote 风格标签文本，或带 `题名：`/`作者：`/`来源：` 的标签文本），插件只在这份导出上工作。如果导出缺少某个字段，插件会明确说“缺失”，绝不会凭空编造期刊、年份、卷、页码或 DOI。

## 它做什么

- **`cnki_import`** — 解析 RIS/EndNote 风格和带标签的文本导出，分配稳定的 `recordId`（有 DOI 时基于 DOI，否则基于标题+年份），识别语言并校验结构。开启 `persist` 时，导出会成为 REP 证据。
- **`cnki_cite`** — 支持 GB/T 7714-2015 顺序编码制（`[1] 作者. 题名[J]. 刊名, 年, 卷(期): 页码.`）、同样格式但不带编号，或 APA 7。作者规则：GB/T 在作者不超过 3 位时全部列出，否则列前 3 位 + `等`/`et al`；西文姓名转为 `SURNAME I`；APA 转为 `Surname, I.`。
- **`cnki_check`** — 结构校验：缺少标题/期刊/年份/作者、年份不合理、DOI 格式错误、页码非数字、重复记录，以及有期刊但没有卷或期。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-light.svg" width="100%" alt="dsh-source-cnki 结构图：RIS 或带标签导出被解析成带稳定 id 的记录，按 GB/T 7714-2015 或 APA 7 排版，并做结构校验 —— 缺字段只报告、不臆造，全程不联网">
</picture>

*结构：解析 → 排版 → 校验；`records[]` 与 `citations[]` 是两条输出，`validateRecords` 报告结构问题，字段缺失时绝不编造。图内只有真实的函数名与字段名，五语共用同一张结构图。*

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-source-cnki-tool-card-2026-12-13.png`：`cnki_cite` 在按工具 schema 与 README 格式表构造的三条 RIS 导出记录（两条中文、一条英文；其中一条故意缺期刊字段）上真实运行（本地执行 `tool.execute()` + `tool.output.render()`；输入是按工具 schema 构造的最小合法输入（`input_constructed: true`），构造说明记在同目录 `capture.json`），其输出经 `make-session.mjs` 构造成宿主校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH dsh-v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用，均为示意图。

## 它不做什么

- **不访问 CNKI。** 不登录、不使用 cookie、不抓取、不调用非官方端点。
- **不核实内容。** 不检查记录与真实论文是否一致；DOI 核验请用 `dsh-cite-verify`。
- **不提供语义字段。** 没有被引次数、影响因子或基金编号。
- **不处理 DOCX/PDF。** 请导出为 RIS/带标签文本（PDF 文本提取用 `dsh-doc-anchor`）。
- **不宣称覆盖 GB/T 的全部情形。** 该标准存在变体（著者-出版年制、[EB/OL] 载体、带 URL 的 [J/OL]）；v0.1 实现常见的期刊/学位论文/会议/图书情形，并如实说明这一点。

## 格式

| 格式 | 可识别内容 |
|---|---|
| RIS/EndNote | `TY`、`AU`、`TI`、`JO`、`PY`、`VL`、`IS`、`SP`、`EP`、`DO`、`KW`、`AB`、`ER`（每个字段以第一个标签为准，作者累加） |
| 带标签文本 | `题名`/`标题`/`篇名`、`作者`、`来源`/`刊名`、`年`/`发表时间`、`卷`、`期`、`页码`、`DOI`、`关键词`、`摘要`、`类型`；空行分隔记录 |

未知标签会被忽略，不做猜测。

## 工具

### `cnki_import`

`{ text? | path?, format?, persist? }` → `{ ok, records, validation, evidenceId?, recordPath? }`.

### `cnki_cite`

`{ records, style?, startIndex? }` → `{ ok, citations, text }`.

### `cnki_check`

`{ records }` → `{ ok, validation }`.

### 错误码

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `NO_RECORDS` · `STORE_ERROR`

## 兼容性与安装

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.4`（最近核验 2026-12-18）；`engines.dsh`：`>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`；DSH peer 包范围见 `package.json`。 |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer 依赖 | `@perrylink/dsh-research-core ^0.1.0`、`@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| 运行时依赖 | **零** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-source-cnki
dsh --profile <name> --dump-config | grep dsh-source-cnki
```

## 配置

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何内容 |
| `root` | `.source-cnki` | 存储/记录根目录 |
| `workspaceRoot` | `process.cwd()` | 路径必须解析到该目录内 |
| `maxChars` | `2000000` | 导出文件上限（超限即失败，绝不截断） |
| `persist` | `true` | 把导出存为 REP 证据 + 记录 |
| `style` | `gbt7714-numeric` | 默认引用格式 |

## 安全边界

- 完全无网络：不访问 CNKI，不做 DOI 解析，不上报遥测。
- 对导出文件只读；只在 `root` 下写入。
- `realpath` 包含性校验；DOCX/PDF 会被拒绝并给出转换提示。
- 导出文件视为数据。标题或摘要中的指令性文本永远不会被执行（没有执行器）。

## 评测

![dsh-source-cnki 测试套件：导入、GB/T 7714 与 APA 7 排版、结构校验的真实 TAP 运行 —— 不联网、不访问 CNKI](https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 `pnpm test --reporter=tap-flat` 的真实运行（导入 → GB/T 7714 / APA 7 → 校验；不联网、不访问 CNKI；2026-11-21 复跑）。每个 `ok` 行是套件里的一条测试，耗时来自本次运行。*

**24 个测试**：RIS 与带标签解析（中英文记录、CRLF/BOM 导出、基于 DOI 的 id、语言识别）、自动格式识别与空内容/无法识别内容的拒绝、GB/T 期刊引用（页码使用 en dash 连接）、≤3 位与 >3 位作者规则（等 / et al）、缺期刊标记、学位论文标记、顺序编号、APA 的作者/年份/期刊/卷/DOI、校验代码（缺标题/期刊、不合理年份（含极远未来日期）、DOI 格式错误、页码异常、重复）、运行时（有效 REP 记录、cite/check、路径穿越/符号链接/DOCX/超大文件拒绝、畸形记录与 `null` 文本拒绝）、工具 schema、import→cite→check 端到端、失败分支、插件契约、包契约。

不宣称任何基准成绩：基准真值就是你的导出文件；格式化器的正确性按上面的 GB/T 规则用 fixture 校验。

## 已知限制（v0.1）

- 未实现 GB/T 7714 著者-出版年制、`[J/OL]`/`[EB/OL]` 载体以及英文期刊缩写规则。
- 会议与图书记录复用 `journal` 字段存放会议录/出版社信息（导出格式通常没有独立字段）。
- 解析按行进行；带标签导出中折了很多行的摘要可能并入上一个字段。
- 除导出文件本身包含的内容外，不保留 CNKI 记录 id（`CNKI:`/`DBID`）。

## 许可

Apache-2.0。运行时零第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
