<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-tool-card-2026-12-13.png" width="100%" alt="dsh-source-cnki का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में cnki_cite कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और संरचनात्मक सत्यापन परिणाम (3 रिकॉर्ड, 1 में जर्नल फ़ील्ड अनुपस्थित — नाम गढ़ने के बजाय missing_journal दर्ज) और GB/T 7714-2015 顺序编码制 की तीन संदर्भ प्रविष्टियाँ (चीनी व पश्चिमी लेखक नियम)">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>cnki_cite</code> टूल-परिणाम का Web UI रेंडर — इनपुट टूल schema और README फ़ॉर्मैट तालिका से बनाए गए तीन RIS निर्यात रिकॉर्ड (दो चीनी, एक अंग्रेज़ी; एक में जान-बूझकर जर्नल फ़ील्ड छोड़ा गया है) है और आउटपुट संरचनात्मक सत्यापन परिणाम (3 रिकॉर्ड, 1 में जर्नल फ़ील्ड अनुपस्थित — नाम गढ़ने के बजाय missing_journal दर्ज) और GB/T 7714-2015 顺序编码制 की तीन संदर्भ प्रविष्टियाँ (चीनी व पश्चिमी लेखक नियम)। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-source-cnki

वर्तमान संस्करण `0.1.18`।

**चीनी साहित्य के रिकॉर्ड: अपना निर्यात आयात करें, GB/T 7714 में उद्धृत करें, मेटाडेटा जाँचें — CNKI को स्क्रैप किए बिना।**

*कोई लॉगिन नहीं, कोई स्क्रैपिंग नहीं, कोई CNKI API नहीं (इस उद्देश्य के लिए कोई सार्वजनिक API नहीं है)। प्लगइन RIS/EndNote-शैली या लेबल किए गए टेक्स्ट निर्यात पढ़ता है, स्थिर रिकॉर्ड ids देता है, GB/T 7714-2015 (顺序编码制) या APA 7 में फ़ॉर्मैट करता है, और संरचनात्मक सत्यापन चलाता है।*

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,694** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-source-cnki); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## दायरा निर्णय (पहले पढ़ें)

CNKI के पास इस उद्देश्य के लिए कोई सार्वजनिक API नहीं है। इसलिए यह प्लगइन लॉगिन नहीं करता, स्क्रैप नहीं करता और किसी एक्सेस नियंत्रण को बायपास नहीं करता। रिकॉर्ड आप स्वयं निर्यात करते हैं (RIS/EndNote-शैली टैग टेक्स्ट, या `题名：`/`作者：`/`来源：` वाला लेबल टेक्स्ट), और प्लगइन उसी निर्यात पर काम करता है। अगर निर्यात में कोई फ़ील्ड नहीं है, तो प्लगइन "missing" कहता है — वह कभी पत्रिका, वर्ष, वॉल्यूम, पृष्ठ-सीमा या DOI नहीं गढ़ता।

## यह क्या करता है

- **`cnki_import`** — RIS/EndNote-शैली और लेबल टेक्स्ट निर्यात पार्स करता है, स्थिर `recordId` देता है (DOI हो तो उस पर आधारित, वरना शीर्षक+वर्ष), भाषा पहचानता है और संरचना सत्यापित करता है। `persist` चालू होने पर निर्यात REP एविडेंस बन जाता है।
- **`cnki_cite`** — GB/T 7714-2015 顺序编码制 (`[1] 作者. 题名[J]. 刊名, 年, 卷(期): 页码.`), वही बिना क्रमांकन के, या APA 7। लेखक नियम: GB/T में 3 तक सभी, वरना पहले 3 + `等`/`et al`; पश्चिमी नाम `SURNAME I` बनते हैं; APA में `Surname, I.` बनता है।
- **`cnki_check`** — संरचनात्मक सत्यापन: शीर्षक/पत्रिका/वर्ष/लेखक अनुपस्थित, असंभाव्य वर्ष, विकृत DOI, ग़ैर-संख्यात्मक पृष्ठ, डुप्लिकेट, बिना वॉल्यूम या अंक वाली पत्रिका।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-flow-v5-light.svg" width="100%" alt="dsh-source-cnki संरचना: RIS या लेबल किया गया निर्यात स्थिर ids वाले रिकॉर्ड में पार्स होता है, GB/T 7714-2015 या APA 7 उद्धरणों में फ़ॉर्मैट होता है, और संरचनात्मक रूप से सत्यापित होता है — अनुपस्थित फ़ील्ड रिपोर्ट होते हैं, कभी गढ़े नहीं जाते, और कोई नेटवर्क उपयोग नहीं होता">
</picture>

*संरचना: पार्स → फ़ॉर्मैट → सत्यापन; `records[]` और `citations[]` दो आउटपुट हैं, `validateRecords` संरचनात्मक समस्याएँ रिपोर्ट करता है, और फ़ील्ड अनुपस्थित होने पर कुछ भी नहीं गढ़ा जाता। डायग्राम के अंदर टोकन लेबल असली फ़ंक्शन और फ़ील्ड नाम हैं, इसलिए एक ही चित्र पाँचों भाषाओं के लिए काम आता है।*

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-source-cnki-tool-card-2026-12-13.png`: `cnki_cite` टूल schema और README फ़ॉर्मैट तालिका से बनाए गए तीन RIS निर्यात रिकॉर्ड (दो चीनी, एक अंग्रेज़ी; एक में जान-बूझकर जर्नल फ़ील्ड छोड़ा गया है) पर वास्तव में चलाया गया (स्थानीय रूप से `tool.execute()` + `tool.output.render()`; इनपुट और provider उत्तर रिपॉज़िटरी के टेस्ट fixtures या बंडल संसाधनों से हैं, और इनपुट निर्माण पास के `capture.json` में दर्ज है); इसका आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

## यह क्या नहीं करता

- **CNKI तक कोई पहुँच नहीं।** न लॉगिन, न कुकीज़, न स्क्रैपिंग, न अनौपचारिक एंडपॉइंट।
- **सामग्री का सत्यापन नहीं।** यह नहीं जाँचता कि रिकॉर्ड असली पेपर से मेल खाता है; DOIs के लिए `dsh-cite-verify` उपयोग करें।
- **कोई अर्थपूर्ण फ़ील्ड नहीं।** न उद्धरण-गणना, न इम्पैक्ट फ़ैक्टर, न फ़ंड संख्याएँ।
- **DOCX/PDF नहीं।** RIS/लेबल टेक्स्ट के रूप में निर्यात करें (PDF टेक्स्ट निष्कर्षण: `dsh-doc-anchor`)।
- **GB/T की पूर्णता का दावा नहीं।** इसके रूपांतर मौजूद हैं (著者-出版年制, [EB/OL] वाहक, URL वाला [J/OL]); v0.1 सामान्य पत्रिका/थीसिस/सम्मेलन/पुस्तक मामलों को लागू करता है और यही कहता है।

## फ़ॉर्मैट

| फ़ॉर्मैट | पहचाना जाता है |
|---|---|
| RIS/EndNote | `TY`, `AU`, `TI`, `JO`, `PY`, `VL`, `IS`, `SP`, `EP`, `DO`, `KW`, `AB`, `ER` (प्रति फ़ील्ड पहला टैग जीतता है, लेखक जुड़ते जाते हैं) |
| लेबल टेक्स्ट | `题名`/`标题`/`篇名`, `作者`, `来源`/`刊名`, `年`/`发表时间`, `卷`, `期`, `页码`, `DOI`, `关键词`, `摘要`, `类型`; खाली पंक्ति रिकॉर्ड अलग करती है |

अज्ञात टैग अनदेखे किए जाते हैं, अनुमान नहीं लगाए जाते।

## टूल

### `cnki_import`

`{ text? | path?, format?, persist? }` → `{ ok, records, validation, evidenceId?, recordPath? }`.

### `cnki_cite`

`{ records, style?, startIndex? }` → `{ ok, citations, text }`.

### `cnki_check`

`{ records }` → `{ ok, validation }`.

### त्रुटि कोड

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `NO_RECORDS` · `STORE_ERROR`

## संगतता और इंस्टॉल

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.4.0-rc.1` (2026-12-18 को सत्यापित); `engines.dsh`: `>=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0 \|\| >=0.4.0-rc.1 <0.4.0-0`; DSH peer श्रेणियाँ `package.json` में हैं। |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परीक्षित), केवल ESM |
| Peers | `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
dsh --profile <name> --dump-config | grep dsh-source-cnki
# Windows PowerShell
dsh --profile <name> --dump-config | Select-String dsh-source-cnki
```

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` कुछ भी माउंट नहीं करता |
| `root` | `.source-cnki` | स्टोर/रिकॉर्ड का रूट |
| `workspaceRoot` | `process.cwd()` | पथ इसी के अंदर रिज़ॉल्व होने चाहिए |
| `maxChars` | `2000000` | निर्यात की सीमा (विफल होती है, कभी काटती नहीं) |
| `persist` | `true` | निर्यात को REP एविडेंस + रिकॉर्ड के रूप में संग्रहीत करता है |
| `style` | `gbt7714-numeric` | डिफ़ॉल्ट उद्धरण शैली |

## सुरक्षा सीमाएँ

- कोई नेटवर्क नहीं: न CNKI, न DOI रिज़ॉल्यूशन, न टेलीमेट्री।
- निर्यात पर केवल-पढ़ने की पहुँच; लेखन केवल `root` के अंतर्गत।
- `realpath` के साथ पथ-नियंत्रण; DOCX/PDF रूपांतरण संकेत के साथ अस्वीकृत।
- निर्यात डेटा है। शीर्षक या सार के अंदर निर्देश जैसा टेक्स्ट कभी निष्पादित नहीं होता (कोई निष्पादक नहीं है)।

## मूल्यांकन

![dsh-source-cnki टेस्ट सुइट: आयात, GB/T 7714 और APA 7 फ़ॉर्मैटिंग, और संरचनात्मक सत्यापन पर असली TAP रन — कोई नेटवर्क नहीं और CNKI तक कोई पहुँच नहीं](https://raw.githubusercontent.com/PerryLink/dsh-source-cnki/main/docs/assets/dsh-source-cnki-demo.gif)

*इलस्ट्रेटिव मॉकअप — वास्तविक कमांड आउटपुट से रेंडर किए गए फ़्रेम; यह स्क्रीनशॉट नहीं है।*

*एनिमेटेड: आयात → GB/T 7714 / APA 7 → सत्यापन सुइट का असली `pnpm test --reporter=tap-flat` रन (कोई नेटवर्क नहीं, CNKI तक कोई पहुँच नहीं; 2026-11-21 को फिर से चलाया गया)। हर `ok` पंक्ति सुइट का एक टेस्ट है; समय इसी रन के हैं।*

**24 टेस्ट**: RIS और लेबल टेक्स्ट पार्सिंग (चीनी और अंग्रेज़ी रिकॉर्ड, CRLF/BOM निर्यात, DOI-आधारित ids, भाषा पहचान), स्वतः पहचान और खाली/अपरिचित निर्यात की अस्वीकृति, en-dash पृष्ठों वाला GB/T पत्रिका उद्धरण, ≤3 बनाम >3 लेखक नियम (等 / et al), अनुपस्थित-पत्रिका मार्कर, थीसिस मार्कर, क्रमिक क्रमांकन, APA का लेखक/वर्ष/पत्रिका/वॉल्यूम/DOI, सत्यापन कोड (शीर्षक/पत्रिका अनुपस्थित, दूर-भविष्य सहित असंभाव्य वर्ष, विकृत DOI, विषम पृष्ठ, डुप्लिकेट), रनटाइम (वैध REP रिकॉर्ड, cite/check, traversal/सिमलिंक/DOCX/अति-आकार अस्वीकृति, विकृत रिकॉर्ड और `null` टेक्स्ट अस्वीकृत), टूल स्कीमा, import→cite→check एंड-टू-एंड, विफलता शाखाएँ, प्लगइन अनुबंध, पैकेज अनुबंध।

कोई बेंचमार्क घोषित नहीं है: आधार-सत्य आपका निर्यात है; फ़ॉर्मैटर की सटीकता ऊपर के GB/T नियमों के विरुद्ध fixtures से जाँची जाती है।

## ज्ञात सीमाएँ (v0.1)

- GB/T 7714 著者-出版年制, `[J/OL]`/`[EB/OL]` वाहक और अंग्रेज़ी पत्रिका-संक्षेपण नियम लागू नहीं हैं।
- सम्मेलन और पुस्तक रिकॉर्ड कार्यवाही/प्रकाशक के लिए `journal` फ़ील्ड का पुन: उपयोग करते हैं (निर्यात फ़ॉर्मैट में अलग फ़ील्ड शायद ही होते हैं)।
- पार्सिंग पंक्ति-उन्मुख है; लेबल निर्यात में बहुत मुड़े बहु-पंक्ति सार पिछले फ़ील्ड में मिल सकते हैं।
- निर्यात में मौजूद सामग्री से आगे कोई CNKI रिकॉर्ड id (`CNKI:`/`DBID`) संरक्षित नहीं होता।

## लाइसेंस

Apache-2.0. रनटाइम पर कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
