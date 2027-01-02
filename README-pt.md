<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-tool-card-2026-12-13.png" width="100%" alt="Cartão real do resultado de dsh-source-cnki: a chamada cnki_cite expandida na interface web do DeepSeek Harness, com os argumentos de entrada e o resultado da validação estrutural (3 registos, 1 sem campo da revista, reportado como missing_journal em vez de inventar um nome) e as três referências GB/T 7714-2015 顺序编码制 (regras de autor chinesas e ocidentais)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): renderização da interface web do resultado de <code>cnki_cite</code> — a entrada são três registos de exportação RIS construídos a partir do esquema da ferramenta e da tabela de formatos do README (dois em chinês, um em inglês; um omite deliberadamente o campo da revista) e a saída é resultado da validação estrutural (3 registos, 1 sem campo da revista, reportado como missing_journal em vez de inventar um nome) e as três referências GB/T 7714-2015 顺序编码制 (regras de autor chinesas e ocidentais). A sessão é um fixture construído a partir da saída real da ferramenta e carregado pelo host, não um mockup.</sub>

# dsh-source-cnki

Versão atual `0.1.18`.

**Registros de literatura chinesa: importe sua exportação, cite em GB/T 7714, verifique os metadados — sem fazer scraping do CNKI.**

*Sem login, sem scraping, sem API do CNKI (não há nenhuma pública para este uso). O plugin lê exportações RIS/estilo EndNote ou texto rotulado, atribui ids de registro estáveis, formata GB/T 7714-2015 (顺序编码制) ou APA 7, e executa validação estrutural.*

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **3,694** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-source-cnki); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Decisão de escopo (leia primeiro)

O CNKI não tem API pública para este propósito. Por isso este plugin **não** faz login, não faz scraping e não contorna nenhum controle de acesso. Você exporta os registros (texto rotulado RIS/estilo EndNote, ou texto rotulado com `题名：`/`作者：`/`来源：`), e o plugin trabalha sobre essa exportação. Se a exportação não tiver um campo, o plugin diz "missing" — nunca inventa periódico, ano, volume, intervalo de páginas ou DOI.

## O que faz

- **`cnki_import`** — analisa exportações RIS/estilo EndNote e de texto rotulado, atribui um `recordId` estável (baseado em DOI quando presente, senão título+ano), detecta o idioma e valida a estrutura. A exportação vira evidência REP quando `persist` está ligado.
- **`cnki_cite`** — GB/T 7714-2015 顺序编码制 (`[1] 作者. 题名[J]. 刊名, 年, 卷(期): 页码.`), o mesmo sem numeração, ou APA 7. Regras de autores: GB/T até 3 todos, senão os 3 primeiros + `等`/`et al`; nomes ocidentais viram `SURNAME I`; APA vira `Surname, I.`.
- **`cnki_check`** — validação estrutural: título/periódico/ano/autores ausentes, ano implausível, DOI malformado, páginas não numéricas, duplicatas, periódico sem volume nem número.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-light.svg" width="100%" alt="dsh-source-cnki estrutura: uma exportação RIS ou rotulada é analisada em registros com ids estáveis, formatada como citações GB/T 7714-2015 ou APA 7, e validada estruturalmente — campos ausentes são reportados, nunca inventados, e nenhuma rede é usada">
</picture>

*Estrutura: analisar → formatar → validar; `records[]` e `citations[]` são as duas saídas, `validateRecords` reporta problemas estruturais, e nada é inventado quando um campo falta. Os rótulos de token dentro do diagrama são os nomes reais de funções e campos, então a mesma imagem serve aos cinco idiomas.*

O hero do README é agora uma **captura real do cartão de resultado da ferramenta**, `docs/assets/dsh-source-cnki-tool-card-2026-12-13.png`: `cnki_cite` foi executada de verdade sobre três registos de exportação RIS construídos a partir do esquema da ferramenta e da tabela de formatos do README (dois em chinês, um em inglês; um omite deliberadamente o campo da revista) (execução local de `tool.execute()` + `tool.output.render()`; as entradas e respostas dos fornecedores vêm de fixtures do repositório ou recursos incluídos, e a construção da entrada está registada no `capture.json` ao lado); a sua saída foi transformada por `make-session.mjs` numa sessão fixture v4 validada pelo host, renderizada pela interface web do DSH dsh-v0.3.0-rc.1 num `DSH_HOME` isolado e capturada com Playwright (2026-12-13; pipeline de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Os banners hero antigos gerados, o diagrama de fluxo e as imagens de demonstração permanecem em `docs/assets/` para ligações externas e continuam a ser mockups ilustrativos.

## O que não faz

- **Nenhum acesso ao CNKI.** Sem login, sem cookies, sem scraping, sem endpoints não oficiais.
- **Sem verificação de conteúdo.** Não confere se o registro corresponde ao artigo real; use `dsh-cite-verify` para DOIs.
- **Sem campos semânticos.** Sem contagens de citações, fatores de impacto ou números de fomento.
- **Sem DOCX/PDF.** Exporte como RIS/texto rotulado (extração de texto de PDF: `dsh-doc-anchor`).
- **Sem alegar cobertura completa do GB/T.** Existem variantes (著者-出版年制, portadores [EB/OL], [J/OL] com URL); a v0.1 implementa os casos comuns de periódico/tese/conferência/livro e diz isso.

## Formatos

| Formato | Reconhecido |
|---|---|
| RIS/EndNote | `TY`, `AU`, `TI`, `JO`, `PY`, `VL`, `IS`, `SP`, `EP`, `DO`, `KW`, `AB`, `ER` (a primeira tag vence por campo, os autores se acumulam) |
| Texto rotulado | `题名`/`标题`/`篇名`, `作者`, `来源`/`刊名`, `年`/`发表时间`, `卷`, `期`, `页码`, `DOI`, `关键词`, `摘要`, `类型`; uma linha em branco separa registros |

Tags desconhecidas são ignoradas, não adivinhadas.

## Ferramentas

### `cnki_import`

`{ text? | path?, format?, persist? }` → `{ ok, records, validation, evidenceId?, recordPath? }`.

### `cnki_cite`

`{ records, style?, startIndex? }` → `{ ok, citations, text }`.

### `cnki_check`

`{ records }` → `{ ok, validation }`.

### Códigos de erro

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `NO_RECORDS` · `STORE_ERROR`

## Compatibilidade e instalação

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.4.0-rc.1` (verificado em 2026-12-18); `engines.dsh`: `>=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0`; as faixas de peers DSH estão em `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (testado em `24.22.1`), somente ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Dependências em tempo de execução | **zero** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
dsh --profile <name> --dump-config | grep dsh-source-cnki
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-source-cnki
```

## Configuração

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | `false` não monta nada |
| `root` | `.source-cnki` | raiz de armazenamento/registro |
| `workspaceRoot` | `process.cwd()` | os caminhos devem resolver dentro dela |
| `maxChars` | `2000000` | limite da exportação (falha, nunca trunca) |
| `persist` | `true` | armazena a exportação como evidência REP + registro |
| `style` | `gbt7714-numeric` | estilo de citação padrão |

## Limites de segurança

- Nenhuma rede: sem CNKI, sem resolução de DOI, sem telemetria.
- Somente leitura sobre a exportação; escritas apenas sob `root`.
- Contenção com `realpath`; DOCX/PDF rejeitados com uma dica de conversão.
- A exportação é dado. Texto com aparência de instrução dentro de um título ou resumo nunca é executado (não há executor).

## Avaliação

![dsh-source-cnki suíte de testes: a execução TAP real sobre importação, formatação GB/T 7714 e APA 7, e validação estrutural — sem rede e sem acesso ao CNKI](https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-demo.gif)

*Animado: a mockup ilustrativo (saída real renderizada) de `pnpm test --reporter=tap-flat` da suíte importação → GB/T 7714 / APA 7 → validação (sem rede, sem acesso ao CNKI; reexecutada em 2026-11-21). Cada linha `ok` é um teste da suíte; os tempos são desta execução.*

**24 testes**: análise RIS e de texto rotulado (registros chineses e ingleses, exportações CRLF/BOM, ids baseados em DOI, detecção de idioma), detecção automática e rejeição de vazio/não reconhecido, citação de periódico GB/T com páginas em travessão, regras de ≤3 vs >3 autores (等 / et al), marcador de periódico ausente, marcador de tese, numeração sequencial, autor/ano/periódico/volume/DOI da APA, códigos de validação (título/periódico ausentes, ano implausível incluindo futuro distante, DOI malformado, páginas ímpares, duplicatas), runtime (registro REP válido, cite/check, rejeição de travessia/link simbólico/DOCX/tamanho excessivo, registros malformados e texto `null` rejeitados), esquemas de ferramentas, import→cite→check de ponta a ponta, ramos de falha, contrato do plugin, contrato do pacote.

Nenhum benchmark é alegado: a verdade de referência é a sua exportação; a correção do formatador é verificada contra as regras GB/T acima com fixtures.

## Limitações conhecidas (v0.1)

- GB/T 7714 著者-出版年制, portadores `[J/OL]`/`[EB/OL]` e regras de abreviação de periódicos ingleses não estão implementados.
- Registros de conferência e livro reutilizam o campo `journal` para anais/editora (os formatos de exportação raramente trazem campos separados).
- A análise é linha a linha; resumos de várias linhas muito dobrados em exportações rotuladas podem se fundir com o campo anterior.
- Nenhum id de registro do CNKI (`CNKI:`/`DBID`) é preservado além do que a exportação contém.

## Licença

Apache-2.0. Sem código de terceiros em tempo de execução.

## Família e agradecimentos

<details>
<summary>Expandir todos os plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver o README do repositório |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver o README do repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver o README do repositório |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver o README do repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver o README do repositório |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
