# dsh-source-cnki

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**離線匯入使用者自行匯出的知網（CNKI）文獻紀錄，格式化 GB/T 7714-2015 或 APA 7 引文，並稽核中繼資料品質。**

![dsh-source-cnki tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）· Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 零執行期依賴
<!-- /automd:compat -->

### 首次體驗

> 使用 `cnki_import` 匯入 `./cnki-export.ris`，以 `cnki_check` 稽核中繼資料品質，再以 `cnki_cite` 產出 GB/T 7714-2015 引文。

## 概覽

`dsh-source-cnki` 專門處理使用者已自行下載至本機的 CNKI 書目匯出檔（RIS/EndNote 檔案或 `题名：` / `作者：` / `来源：` 等中文標籤文字）。外掛會分配確定性 `recordId`、輸出 REP 證據條目、按 GB/T 7714-2015（順序編碼制或非編號）或 APA 7 排版引文，並標出缺欄、異常年份、無效 DOI、非數字頁碼與重複條目——全程離線，不登入亦不抓取 CNKI。

## 快速上手

安裝本外掛與 `dsh-research-core`：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

於 DeepSeek Harness 中設定：

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

從 CNKI 匯出 RIS、EndNote 或標籤文字後，在對話中執行 `cnki_import`、`cnki_check` 與 `cnki_cite`。

> **純離線邊界**：本外掛絕不登入 CNKI 或爬取網頁，僅解析使用者本機提供的書目檔案或文字。

## 核心能力

- **離線 CNKI 紀錄匯入（`cnki_import`）**：解析 RIS/EndNote 與中文標籤欄位（`题名：`、`作者：`、`来源：` 等），賦予穩定 `recordId` 並於本機留存 REP 證據。
- **標準引文排版（`cnki_cite`）**：支援 GB/T 7714-2015 順序編碼制（`gbt7714-numeric`）、無編號 GB/T 7714 與 APA 7。
- **中繼資料品質稽核（`cnki_check`）**：投稿前自動揪出缺少核心欄位、不合理年份、格式錯誤 DOI、非數字頁碼區間與重複條目。
- **零網路架構**：完全基於本機匯出檔案運作，無需帳號憑證、無瀏覽器自動化、無外部請求。

## 運作原理

![dsh-source-cnki offline import, quality check, and citation formatting workflow](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import` 將 RIS/EndNote 或中文標籤書目正規化為具穩定 `recordId` 雜湊的結構化紀錄，並在啟用 `persist` 時將 REP 證據寫入 `.source-cnki`；`cnki_check` 驗證欄位完整性、年份範圍、DOI 語法、頁碼與去重鍵；`cnki_cite` 依設定格式輸出引文清單。

## 指令、工具與介面

| 工具 | 用途 | 核心輸出 |
|---|---|---|
| `cnki_import` | 匯入本機 RIS/EndNote 或中文標籤 CNKI 匯出檔 | 附穩定 `recordId` 的正規化紀錄 + REP 證據 |
| `cnki_cite` | 將已匯入紀錄排版為標準引文 | GB/T 7714-2015（含/不含編號）或 APA 7 文獻清單 |
| `cnki_check` | 稽核 CNKI 紀錄的書目缺陷 | 缺欄、異常年份、錯誤 DOI、非數字頁碼、重複條目 |

## 設定

支援 `enabled`（`true`）、`root`（`.source-cnki`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`2000000`）、`persist`（`true`）與 `style`（`gbt7714-numeric`）。完整設定請見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **零網路與零爬蟲**：不登入 CNKI、不抓網頁、不呼叫外部 API，所有輸入均來自使用者本機檔案或文字。
- **輸入長度上限**：單次匯入超過 `maxChars`（預設 `2,000,000` 字元）將被拒絕。
- **工作區範圍儲存**：啟用 `persist` 時僅寫入 `workspaceRoot` 下的 `root` 目錄。
- **匯出格式範圍**：支援標準 CNKI RIS/EndNote 與中文標籤文字；專有二進位全文格式（如 `.caj`）不在範圍內。

## 相容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer 依賴**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`、`@perrylink/dsh-core`
- **執行期依賴**：無（零依賴）

## 擴充與進階用法

- **搭配 `dsh-retraction-watch` 與 `dsh-cite-verify`**：將抽出的 DOI 交由撤稿監測與 Crossref 中繼資料核驗。
- **匯入 `dsh-sr-ledger`**：將同一份 RIS 匯出檔納入系統綜述帳本，執行 PRISMA 2020 追蹤。

## 常見問題

**`dsh-source-cnki` 會自動下載論文或登入我的知網帳號嗎？**
不會。本外掛 100% 離線，只解析您已儲存在本機的書目匯出檔。

**內建哪些引文格式？**
支援 GB/T 7714-2015 順序編碼制（`gbt7714-numeric`）、無編號 GB/T 7714 與 APA 7。

**如何偵測重複文獻？**
`cnki_check` 會比對標題、DOI 與正規化書目特徵，協助於引用前清理重複紀錄。

## 生態與互通性

`dsh-source-cnki` 產出的 REP 證據與 `dsh-research-core`、`dsh-sr-ledger`、`dsh-cite-verify` 及 `dsh-research-report` 互通。完整目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
pnpm install
pnpm test
pnpm run build
```

採用 [Apache-2.0](LICENSE) 授權條款。
