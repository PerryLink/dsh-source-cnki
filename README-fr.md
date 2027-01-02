# dsh-source-cnki

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Importez hors ligne vos exports bibliographiques CNKI, formatez les citations en GB/T 7714-2015 ou APA 7 et auditez la qualité des métadonnées.**

![dsh-source-cnki tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zéro dépendance d'exécution
<!-- /automd:compat -->

### Essayez d'abord ceci

> Importez `./cnki-export.ris` avec `cnki_import`, auditez les métadonnées avec `cnki_check` et formatez les citations GB/T 7714-2015 avec `cnki_cite`.

## Aperçu

`dsh-source-cnki` traite les exports bibliographiques CNKI déjà téléchargés localement (fichiers RIS/EndNote ou texte étiqueté chinois tel que `题名：` / `作者：` / `来源：`). Il attribue des `recordId` déterministes, émet des preuves REP, formate les citations en GB/T 7714-2015 (numéroté ou non) ou APA 7 et signale les champs manquants, années incohérentes, DOI invalides, plages de pages non numériques et doublons — entièrement hors ligne, sans connexion ni scraping CNKI.

## Démarrage rapide

Installez le plugin avec son pair `dsh-research-core` :

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

Configurez le plugin dans DeepSeek Harness :

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

Exportez vos notices depuis CNKI en RIS, EndNote ou texte étiqueté, puis exécutez `cnki_import`, `cnki_check` et `cnki_cite`.

> **Mode strictement hors ligne** : ce plugin ne se connecte jamais à CNKI et ne réalise aucun scraping ; il analyse uniquement vos fichiers ou textes exportés localement.

## Capacités principales

- **Import hors ligne CNKI (`cnki_import`)** : analyse les exports RIS/EndNote et les champs chinois étiquetés (`题名：`, `作者：`, `来源：`, etc.), attribue des `recordId` stables et stocke les preuves REP localement.
- **Formatage normalisé (`cnki_cite`)** : génère les références en GB/T 7714-2015 numéroté (`gbt7714-numeric`), GB/T 7714 non numéroté ou APA 7.
- **Audit qualité des métadonnées (`cnki_check`)** : repère champs manquants, années invraisemblables, DOI mal formés, pages non numériques et doublons avant soumission.
- **Architecture sans réseau** : aucun identifiant CNKI, aucune automatisation de navigateur et aucune requête distante.

## Fonctionnement

![dsh-source-cnki offline import, quality check, and citation formatting workflow](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import` normalise les notices RIS/EndNote ou texte étiqueté avec un `recordId` déterministe et enregistre les preuves REP dans `.source-cnki` si `persist` est actif. `cnki_check` contrôle complétude, années, DOI, pagination et doublons, tandis que `cnki_cite` applique le style bibliographique choisi.

## Commandes, outils et interface

| Outil | Objectif | Sortie clé |
|---|---|---|
| `cnki_import` | Importer des exports locaux RIS/EndNote ou texte étiqueté CNKI | Notices normalisées avec `recordId` stable + preuves REP |
| `cnki_cite` | Formater les notices importées en citations | Liste GB/T 7714-2015 (numérotée ou non) ou APA 7 |
| `cnki_check` | Auditer les défauts bibliographiques des notices CNKI | Champs manquants, années suspectes, DOI invalides, pages non numériques, doublons |

## Configuration

Prend en charge `enabled` (`true`), `root` (`.source-cnki`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `persist` (`true`) et `style` (`gbt7714-numeric`). Voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Aucun accès réseau ni scraping** : aucune connexion CNKI ni appel d'API externe.
- **Plafond de taille** : rejette les imports uniques dépassant `maxChars` (par défaut `2 000 000` caractères).
- **Persistance limitée à l'espace de travail** : écrit uniquement sous `root` dans `workspaceRoot` lorsque `persist` est activé.
- **Formats couverts** : RIS/EndNote standard CNKI et texte étiqueté chinois ; les formats binaires propriétaires (comme `.caj`) sont hors périmètre.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1`
- **Dépendances peer** : `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **Dépendances d'exécution** : aucune (zéro dépendance)

## Extensions et utilisation avancée

- **Combiner avec `dsh-retraction-watch` et `dsh-cite-verify`** : transmettez les DOI extraits pour vérifier rétractations et métadonnées Crossref.
- **Alimenter `dsh-sr-ledger`** : importez les mêmes fichiers RIS dans le registre de revue systématique PRISMA 2020.

## FAQ

**`dsh-source-cnki` télécharge-t-il des articles ou se connecte-t-il à mon compte CNKI ?**
Non. Il fonctionne 100 % hors ligne sur les exports bibliographiques que vous avez déjà enregistrés localement.

**Quels styles de citation sont intégrés ?**
GB/T 7714-2015 numéroté (`gbt7714-numeric`), GB/T 7714 non numéroté et APA 7.

**Comment les doublons sont-ils détectés ?**
`cnki_check` signale les titres, DOI et clés bibliographiques normalisées en double.

## Écosystème et interopérabilité

`dsh-source-cnki` émet des preuves REP compatibles avec `dsh-research-core`, `dsh-sr-ledger`, `dsh-cite-verify` et `dsh-research-report`. Voir le catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm test
pnpm run build
```

Distribué sous licence [Apache-2.0](LICENSE).
