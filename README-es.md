<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-source-cnki: la llamada cnki_cite expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y el resultado de validación estructural (3 registros, 1 sin campo de revista, reportado como missing_journal en vez de inventar un nombre) y las tres referencias GB/T 7714-2015 顺序编码制 (reglas de autor chinas y occidentales)">

<sub>Captura real (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): representación de la interfaz web del resultado de <code>cnki_cite</code> — la entrada son tres registros de exportación RIS construidos a partir del esquema de la herramienta y la tabla de formatos del README (dos en chino, uno en inglés; uno omite a propósito el campo de revista) y la salida es resultado de validación estructural (3 registros, 1 sin campo de revista, reportado como missing_journal en vez de inventar un nombre) y las tres referencias GB/T 7714-2015 顺序编码制 (reglas de autor chinas y occidentales). La sesión es un fixture construido a partir de la salida real de la herramienta y cargado por el host, no un mockup.</sub>

# dsh-source-cnki

Versión actual `0.1.18`.

**Registros de literatura china: importa tu exportación, cítala en GB/T 7714, comprueba los metadatos — sin hacer scraping de CNKI.**

*Sin inicio de sesión, sin scraping, sin API de CNKI (no hay ninguna pública para este uso). El plugin lee exportaciones RIS/estilo EndNote o texto etiquetado, asigna ids de registro estables, formatea GB/T 7714-2015 (顺序编码制) o APA 7, y ejecuta validación estructural.*

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **3,694** (2026-11-08 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-source-cnki); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Decisión de alcance (léelo primero)

CNKI no tiene una API pública para este propósito. Por eso este plugin **no** inicia sesión, no hace scraping ni sortea ningún control de acceso. Tú exportas los registros (texto etiquetado RIS/estilo EndNote, o texto etiquetado con `题名：`/`作者：`/`来源：`), y el plugin trabaja sobre esa exportación. Si tu exportación carece de un campo, el plugin dice "missing" — nunca inventa una revista, año, volumen, rango de páginas ni DOI.

## Qué hace

- **`cnki_import`** — analiza exportaciones RIS/estilo EndNote y de texto etiquetado, asigna un `recordId` estable (basado en DOI si existe, si no en título+año), detecta el idioma y valida la estructura. La exportación se convierte en evidencia REP cuando `persist` está activo.
- **`cnki_cite`** — GB/T 7714-2015 顺序编码制 (`[1] 作者. 题名[J]. 刊名, 年, 卷(期): 页码.`), lo mismo sin numeración, o APA 7. Reglas de autores: GB/T hasta 3 todos, si no los 3 primeros + `等`/`et al`; los nombres occidentales pasan a `SURNAME I`; APA pasa a `Surname, I.`.
- **`cnki_check`** — validación estructural: título/revista/año/autores ausentes, año implausible, DOI mal formado, páginas no numéricas, duplicados, revista sin volumen ni número.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-light.svg" width="100%" alt="dsh-source-cnki estructura: una exportación RIS o etiquetada se analiza en registros con ids estables, se formatea como citas GB/T 7714-2015 o APA 7, y se valida estructuralmente — los campos ausentes se reportan, nunca se inventan, y no se usa la red">
</picture>

*Estructura: analizar → formatear → validar; `records[]` y `citations[]` son las dos salidas, `validateRecords` reporta problemas estructurales, y no se inventa nada cuando falta un campo. Las etiquetas de token dentro del diagrama son los nombres reales de funciones y campos, así que la misma imagen sirve para los cinco idiomas.*

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-source-cnki-tool-card-2026-12-13.png`: `cnki_cite` se ejecutó de verdad sobre tres registros de exportación RIS construidos a partir del esquema de la herramienta y la tabla de formatos del README (dos en chino, uno en inglés; uno omite a propósito el campo de revista) (ejecución local de `tool.execute()` + `tool.output.render()`; las entradas y respuestas de los proveedores vienen de fixtures del repositorio o recursos incluidos, y la construcción de la entrada está registrada en el `capture.json` contiguo); su salida se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH dsh-v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos y siguen siendo mockups ilustrativos.

## Qué no hace

- **Ningún acceso a CNKI.** Sin inicio de sesión, sin cookies, sin scraping, sin endpoints no oficiales.
- **Sin verificación de contenido.** No comprueba que el registro coincida con el artículo real; usa `dsh-cite-verify` para DOIs.
- **Sin campos semánticos.** Sin recuentos de citas, factores de impacto ni números de financiación.
- **Sin DOCX/PDF.** Exporta como RIS/texto etiquetado (extracción de texto de PDF: `dsh-doc-anchor`).
- **Sin afirmar cobertura completa de GB/T.** Existen variantes (著者-出版年制, portadores [EB/OL], [J/OL] con URL); v0.1 implementa los casos comunes de revista/tesis/conferencia/libro y lo dice.

## Formatos

| Formato | Reconocido |
|---|---|
| RIS/EndNote | `TY`, `AU`, `TI`, `JO`, `PY`, `VL`, `IS`, `SP`, `EP`, `DO`, `KW`, `AB`, `ER` (la primera etiqueta gana por campo, los autores se acumulan) |
| Texto etiquetado | `题名`/`标题`/`篇名`, `作者`, `来源`/`刊名`, `年`/`发表时间`, `卷`, `期`, `页码`, `DOI`, `关键词`, `摘要`, `类型`; una línea en blanco separa registros |

Las etiquetas desconocidas se ignoran, no se adivinan.

## Herramientas

### `cnki_import`

`{ text? | path?, format?, persist? }` → `{ ok, records, validation, evidenceId?, recordPath? }`.

### `cnki_cite`

`{ records, style?, startIndex? }` → `{ ok, citations, text }`.

### `cnki_check`

`{ records }` → `{ ok, validation }`.

### Códigos de error

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `NO_RECORDS` · `STORE_ERROR`

## Compatibilidad e instalación

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.4.0-rc.1` (verificado 2026-12-18); `engines.dsh`: `>=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (probado en `24.22.1`), solo ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| Dependencias en tiempo de ejecución | **cero** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
dsh --profile <name> --dump-config | grep dsh-source-cnki
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-source-cnki
```

## Configuración

| Clave | Valor por defecto | Significado |
|---|---|---|
| `enabled` | `true` | `false` no monta nada |
| `root` | `.source-cnki` | raíz de almacén/registro |
| `workspaceRoot` | `process.cwd()` | las rutas deben resolverse dentro de ella |
| `maxChars` | `2000000` | tope de la exportación (falla, nunca trunca) |
| `persist` | `true` | guarda la exportación como evidencia REP + registro |
| `style` | `gbt7714-numeric` | estilo de cita por defecto |

## Límites de seguridad

- Sin red en absoluto: sin CNKI, sin resolución de DOI, sin telemetría.
- Solo lectura sobre la exportación; escrituras solo bajo `root`.
- Contención con `realpath`; DOCX/PDF se rechazan con una pista de conversión.
- La exportación es dato. El texto con forma de instrucción dentro de un título o resumen nunca se ejecuta (no hay ejecutor).

## Evaluación

![dsh-source-cnki suite de pruebas: la ejecución TAP real sobre importación, formato GB/T 7714 y APA 7, y validación estructural — sin red y sin acceso a CNKI](https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-demo.gif)

*Animado: la mockup ilustrativo (salida real renderizada) de `pnpm test --reporter=tap-flat` de la suite importación → GB/T 7714 / APA 7 → validación (sin red, sin acceso a CNKI; reejecutada el 2026-11-21). Cada línea `ok` es una prueba de la suite; los tiempos son de esta ejecución.*

**24 pruebas**: análisis RIS y de texto etiquetado (registros chinos e ingleses, exportaciones CRLF/BOM, ids basados en DOI, detección de idioma), detección automática y rechazo de vacío/no reconocido, cita de revista GB/T con páginas con guion, reglas de ≤3 vs >3 autores (等 / et al), marcador de revista ausente, marcador de tesis, numeración secuencial, autor/año/revista/volumen/DOI de APA, códigos de validación (título/revista ausentes, año implausible incluido futuro lejano, DOI mal formado, páginas impares, duplicados), runtime (registro REP válido, cite/check, rechazo de travesía/enlace simbólico/DOCX/tamaño excesivo, registros mal formados y texto `null` rechazados), esquemas de herramientas, import→cite→check de extremo a extremo, ramas de fallo, contrato del plugin, contrato del paquete.

No se declara ningún benchmark: la verdad de referencia es tu exportación; la corrección del formateador se comprueba contra las reglas GB/T anteriores con fixtures.

## Limitaciones conocidas (v0.1)

- GB/T 7714 著者-出版年制, portadores `[J/OL]`/`[EB/OL]` y reglas de abreviatura de revistas inglesas no están implementados.
- Los registros de conferencia y libro reutilizan el campo `journal` para actas/editorial (los formatos de exportación rara vez traen campos separados).
- El análisis es línea a línea; los resúmenes de varias líneas muy plegados en exportaciones etiquetadas pueden fusionarse con el campo anterior.
- No se conserva ningún id de registro de CNKI (`CNKI:`/`DBID`) más allá de lo que contenga la exportación.

## Licencia

Apache-2.0. Sin código de terceros en tiempo de ejecución.

## Familia y agradecimientos

<details>
<summary>Desplegar todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
