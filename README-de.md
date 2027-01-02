# dsh-source-cnki

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Importiert lokal exportierte CNKI-Literaturdaten offline, formatiert Zitationen nach GB/T 7714-2015 oder APA 7 und prüft die Metadatenqualität.**

![dsh-source-cnki tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Keine Laufzeitabhängigkeiten
<!-- /automd:compat -->

### Zuerst ausprobieren

> Importiere `./cnki-export.ris` mit `cnki_import`, prüfe die Metadatenqualität mit `cnki_check` und formatiere GB/T 7714-2015-Zitationen mit `cnki_cite`.

## Überblick

`dsh-source-cnki` verarbeitet lokal gespeicherte CNKI-Literatur-Exporte (RIS/EndNote-Dateien oder chinesisch gelabelten Text wie `题名：` / `作者：` / `来源：`). Das Plugin vergibt deterministische `recordId`-Werte, erzeugt REP-Nachweise, formatiert Zitationen nach GB/T 7714-2015 (nummeriert oder unnummeriert) bzw. APA 7 und markiert fehlende Felder, unplausible Jahre, fehlerhafte DOIs, nicht-numerische Seitenangaben sowie Duplikate — vollständig offline ohne CNKI-Login oder Scraping.

## Schnellstart

Plugin gemeinsam mit `dsh-research-core` installieren:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

In DeepSeek Harness konfigurieren:

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

Exportieren Sie Einträge aus CNKI als RIS, EndNote oder gelabelten Text und führen Sie `cnki_import`, `cnki_check` und `cnki_cite` aus.

> **Reiner Offline-Betrieb**: Dieses Plugin meldet sich niemals bei CNKI an und führt kein Scraping durch; es verarbeitet ausschließlich lokal exportierte Dateien oder Texte.

## Kernfunktionen

- **Offline-CNKI-Import (`cnki_import`)**: Parst RIS/EndNote-Exporte und chinesische Feldlabels (`题名：`, `作者：`, `来源：` usw.), vergibt stabile `recordId`-Kennungen und speichert REP-Nachweise lokal.
- **Standardisierte Zitationsformatierung (`cnki_cite`)**: Formatiert nach GB/T 7714-2015 fortlaufend nummeriert (`gbt7714-numeric`), unnummeriertem GB/T 7714 oder APA 7.
- **Metadaten-Qualitätsprüfung (`cnki_check`)**: Erkennt fehlende Kernfelder, unplausible Erscheinungsjahre, ungültige DOIs, nicht-numerische Seitenbereiche und Duplikate.
- **Netzwerkfreie Architektur**: Keine CNKI-Zugangsdaten, keine Browser-Automatisierung, keine externen Anfragen.

## Funktionsweise

![dsh-source-cnki offline import, quality check, and citation formatting workflow](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import` normalisiert RIS/EndNote- oder gelabelte Einträge mit deterministischen `recordId`-Hashes und speichert REP-Nachweise unter `.source-cnki`, sofern `persist` aktiviert ist. `cnki_check` prüft Vollständigkeit, Jahresbereiche, DOI-Syntax, Seitenzahlen und Duplikatschlüssel; `cnki_cite` formatiert die geprüften Datensätze im gewählten Stil.

## Befehle, Tools & UI

| Tool | Zweck | Zentrale Ausgabe |
|---|---|---|
| `cnki_import` | Lokale RIS/EndNote- oder gelabelte CNKI-Exporte importieren | Normalisierte Einträge mit stabiler `recordId` + REP-Nachweise |
| `cnki_cite` | Importierte Einträge als Zitationen formatieren | GB/T 7714-2015 (nummeriert/unnummeriert) oder APA 7 Literaturliste |
| `cnki_check` | Importierte CNKI-Einträge auf Mängel prüfen | Fehlende Felder, unplausible Jahre, ungültige DOIs, nicht-numerische Seiten, Duplikate |

## Konfiguration

Unterstützt `enabled` (`true`), `root` (`.source-cnki`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `persist` (`true`) und `style` (`gbt7714-numeric`). Siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Kein Netzwerkzugriff und kein Scraping**: Kein CNKI-Login, kein Web-Scraping, keine externen APIs.
- **Eingabegrößenlimit**: Einzelimporte über `maxChars` (Standard `2.000.000` Zeichen) werden abgelehnt.
- **Workspace-gebundene Persistenz**: Schreibt bei aktivem `persist` nur unter `root` innerhalb von `workspaceRoot`.
- **Formatabdeckung**: Unterstützt Standard-CNKI-RIS/EndNote und gelabelten Text; proprietäre Binärformate wie `.caj` sind ausgenommen.

## Kompatibilität

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus `0.4.1-alpha.1`)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer-Abhängigkeiten**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Laufzeitabhängigkeiten**: Keine

## Erweiterungen & fortgeschrittene Nutzung

- **Mit `dsh-retraction-watch` und `dsh-cite-verify` kombinieren**: Extrahierte DOIs zur Rückzugs- und Crossref-Prüfung weitergeben.
- **In `dsh-sr-ledger` einspeisen**: Dieselben RIS-Exporte für PRISMA-2020-Reviews in das systematische Review-Ledger übernehmen.

## FAQ

**Lädt `dsh-source-cnki` Artikel herunter oder meldet es sich bei meinem CNKI-Konto an?**
Nein. Es arbeitet 100 % offline und parst ausschließlich lokal gespeicherte Literatur-Exporte.

**Welche Zitationsstile sind eingebaut?**
GB/T 7714-2015 fortlaufend nummeriert (`gbt7714-numeric`), unnummeriertes GB/T 7714 und APA 7.

**Wie werden Duplikate erkannt?**
`cnki_check` markiert doppelte Titel, DOIs und normalisierte bibliografische Einträge.

## Ökosystem & Interoperabilität

`dsh-source-cnki` erzeugt REP-Nachweise kompatibel zu `dsh-research-core`, `dsh-sr-ledger`, `dsh-cite-verify` und `dsh-research-report`. Gesamtkatalog in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm test
pnpm run build
```

Lizenziert unter [Apache-2.0](LICENSE).
