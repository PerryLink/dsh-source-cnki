# dsh-source-cnki

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**ユーザーが出力した CNKI 書誌データをオフラインで取り込み、GB/T 7714-2015 または APA 7 形式で引用整形し、メタデータ品質を監査します。**

![dsh-source-cnki tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · ランタイム依存なし
<!-- /automd:compat -->

### まずはここから

> `cnki_import` で `./cnki-export.ris` を取り込み、`cnki_check` でメタデータ品質を監査し、`cnki_cite` で GB/T 7714-2015 引用を整形してください。

## 概要

`dsh-source-cnki` は、ローカルに保存済みの CNKI 書誌エクスポート（RIS/EndNote ファイルまたは `题名：` / `作者：` / `来源：` などの中国語ラベルテキスト）を完全にオフラインで処理します。決定的な `recordId` を付与し、REP 証拠を生成し、GB/T 7714-2015（番号付き／番号なし）または APA 7 で引用を整形しつつ、欠損項目・不自然な発行年・不正 DOI・非数値ページ範囲・重複を検出します。CNKI へのログインやスクレイピングは一切行いません。

## クイックスタート

本プラグインと `dsh-research-core` をインストールします。

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

DeepSeek Harness で設定します。

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

CNKI からエクスポートした RIS・EndNote・ラベルテキストを用意し、チャットで `cnki_import`、`cnki_check`、`cnki_cite` を実行してください。

> **完全オフライン設計**：CNKI へのログインや Web スクレイピングは行わず、ユーザーがローカル出力した書誌データのみを解析します。

## 主な機能

- **オフライン CNKI 取り込み（`cnki_import`）**：RIS/EndNote や中国語ラベル形式（`题名：`、`作者：`、`来源：` など）を解析し、安定した `recordId` と REP 証拠を保存します。
- **標準引用フォーマット（`cnki_cite`）**：GB/T 7714-2015 順序番号方式（`gbt7714-numeric`）、番号なし GB/T 7714、APA 7 に対応します。
- **メタデータ品質監査（`cnki_check`）**：必須項目の欠落、不自然な発行年、不正な DOI、非数値ページ範囲、重複レコードを提出前に検出します。
- **ゼロネットワーク構成**：認証情報・ブラウザ自動化・外部通信を一切必要としません。

## 仕組み

![dsh-source-cnki offline import, quality check, and citation formatting workflow](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import` がエクスポート済み書誌データを安定した `recordId` ハッシュ付きの構造化レコードへ正規化し、`persist` 有効時に `.source-cnki` へ REP 証拠を保存します。`cnki_check` が項目欠落・年範囲・DOI 構文・ページ番号・重複を検証し、`cnki_cite` が指定スタイルで引用一覧を生成します。

## コマンド・ツール・UI

| ツール | 用途 | 主な出力 |
|---|---|---|
| `cnki_import` | ローカルの RIS/EndNote または中国語ラベル CNKI 出力を取り込む | 安定 `recordId` 付き正規化レコード + REP 証拠 |
| `cnki_cite` | 取り込んだレコードを引用形式に整形 | GB/T 7714-2015（番号付き／なし）または APA 7 参考文献一覧 |
| `cnki_check` | CNKI レコードの書誌不備を監査 | 欠損項目、異常年、不正 DOI、非数値ページ、重複 |

## 設定

`enabled`（`true`）、`root`（`.source-cnki`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`2000000`）、`persist`（`true`）、`style`（`gbt7714-numeric`）をサポートします。詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ネットワーク通信・スクレイピングなし**：CNKI ログインや外部 API 呼び出しは一切行いません。
- **入力サイズ上限**：`maxChars`（既定 `2,000,000` 文字）を超える単一入力は拒否されます。
- **ワークスペース内永続化**：`persist` 有効時、`workspaceRoot` 配下の `root` にのみ書き込みます。
- **対応フォーマット範囲**：標準 CNKI RIS/EndNote および中国語ラベルテキストに対応し、`.caj` などの独自バイナリ本文は対象外です。

## 互換性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依存**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **ランタイム依存**：なし（ゼロ依存）

## 拡張と高度な使い方

- **`dsh-retraction-watch` / `dsh-cite-verify` と連携**：抽出した DOI を渡して撤回通知や Crossref メタデータを照合できます。
- **`dsh-sr-ledger` への取り込み**：同じ RIS 出力を系統的レビュー台帳に取り込み、PRISMA 2020 追跡を行えます。

## よくある質問

**`dsh-source-cnki` は論文のダウンロードや CNKI アカウントへのログインを行いますか？**
いいえ。100% オフラインで、ローカルに保存済みの書誌エクスポートのみを解析します。

**どの引用スタイルに対応していますか？**
GB/T 7714-2015 順序番号方式（`gbt7714-numeric`）、番号なし GB/T 7714、APA 7 を内蔵しています。

**重複レコードはどのように検出されますか？**
`cnki_check` がタイトル・DOI・正規化書誌キーの重複を検出します。

## エコシステムと相互運用性

`dsh-source-cnki` は `dsh-research-core`、`dsh-sr-ledger`、`dsh-cite-verify`、`dsh-research-report` と互換性のある REP 証拠を生成します。全カタログは [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
