# dsh-source-cnki

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README.md) | 简体中文

**离线导入用户本地导出的知网（CNKI）题录，生成 GB/T 7714-2015 或 APA 7 参考文献格式并执行元数据质量核查。**

![dsh-source-cnki 在 DeepSeek Harness Web UI 中的工具结果卡片](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-alpha.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**3,694**（2026-11-08 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-source-cnki)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-source-cnki` 面向已在本地导出知网（CNKI）题录文件的科研工作流，支持解析 RIS/EndNote 格式以及中文标签文本（如 `题名：`、`作者：`、`来源：`）。插件为每条记录生成稳定的 `recordId` 并写入 REP 证据，提供 GB/T 7714-2015（顺序编码制/非编号）与 APA 7 格式化输出，并可检查缺失字段、异常年份、错误 DOI、非数字页码及重复题录。全程纯离线运行，无需登录知网，也不执行网页抓取。

## 快速上手

安装插件及 `dsh-research-core`：

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

在 DeepSeek Harness 中配置插件：

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

将知网导出的 RIS、EndNote 或中文标签文本传入工作区，依次运行 `cnki_import`、`cnki_check` 与 `cnki_cite`。

## 核心能力

- **离线题录导入（`cnki_import`）**：解析 RIS/EndNote 导出及中文标签文本（`题名：`、`作者：`、`来源：` 等），分配稳定 `recordId` 并生成本地 REP 证据。
- **规范引文格式化（`cnki_cite`）**：支持 GB/T 7714-2015 顺序编码制（`gbt7714-numeric`）、无编号 GB/T 7714 以及 APA 7 格式输出。
- **元数据质量核查（`cnki_check`）**：自动识别核心字段缺失、不合理出版年份、格式错误的 DOI、非数字页码以及重复记录。
- **纯离线零爬虫设计**：完全在本地处理用户导出文件，不接触账号凭据，不发起任何外部请求。

## 工作原理

![dsh-source-cnki 离线导入、质检与引文格式化流程图](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import` 将 RIS/EndNote 或中文标签文本标准化为结构化题录并计算稳定 `recordId`，开启 `persist` 时将 REP 证据落盘至 `.source-cnki`；`cnki_check` 对字段完整性、年份、DOI、页码与重复项执行静态校验；`cnki_cite` 按选定引文规范输出可直接粘入稿件的参考文献列表。

## 命令、工具与界面

| 工具 | 用途 | 核心输出 |
|---|---|---|
| `cnki_import` | 导入本地 RIS/EndNote 或中文标签格式的知网题录 | 带稳定 `recordId` 的标准化记录 + REP 证据 |
| `cnki_cite` | 按指定规范格式化参考文献列表 | GB/T 7714-2015（顺序编码制/无编号）或 APA 7 引文 |
| `cnki_check` | 核查题录元数据缺陷与重复项 | 缺失字段、异常年份、错误 DOI、非数字页码、重复记录清单 |

## 配置

支持 `enabled`（`true`）、`root`（`.source-cnki`）、`workspaceRoot`（`process.cwd()`）、`maxChars`（`2000000`）、`persist`（`true`）与 `style`（`gbt7714-numeric`）。完整配置说明见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **零网络、零抓取**：不登录知网、不抓取网页、不请求外部服务，仅读取用户本地导出的题录文本或文件。
- **单次输入上限**：超过 `maxChars`（默认 `2,000,000` 字符）的导入会被拒绝。
- **工作区目录隔离**：启用 `persist` 时仅写入 `workspaceRoot` 下的 `root` 目录。
- **格式覆盖范围**：面向 RIS/EndNote 与中文标签题录导出，不解析 `.caj` 等二进制全文文件。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-alpha.1 <0.5.0-0`
- **Node.js**：`^22.19.0 || >=24.9.0`
- **对等依赖**：`dsh-research-core ^0.1.0`、`@deepseek-ai/cordis`、`@deepseek-ai/schemastery`
- **运行时依赖**：无（零依赖）

## 扩展与进阶

- **搭配 `dsh-retraction-watch` 与 `dsh-cite-verify`**：可将导入题录中的 DOI 交给撤稿与元数据核查插件进行交叉核验。
- **接入 `dsh-sr-ledger`**：同一份知网 RIS 导出文件也可直接导入系统综述台账，纳入 PRISMA 2020 流程统计。

## FAQ

**`dsh-source-cnki` 会自动登录知网或下载全文吗？**
不会。本插件 100% 离线运行，仅处理你已经从知网导出的本地题录。

**内置支持哪些参考文献格式？**
支持 GB/T 7714-2015 顺序编码制（`gbt7714-numeric`）、无编号 GB/T 7714 以及 APA 7。

**`cnki_check` 会检查哪些常见题录问题？**
会检查核心字段缺失、不合理年份、非法 DOI、非数字页码以及重复条目。

## 生态与互操作

`dsh-source-cnki` 生成的 REP 证据与 `dsh-research-core`、`dsh-sr-ledger`、`dsh-cite-verify` 及 `dsh-research-report` 兼容互通。完整 PerryLink 插件家族见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm run build
```

基于 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
