# 中文文献来源（`dsh-source-cnki`）

> 面向 DeepSeek Harness 的本地离线中文文献导入与引文工具：解析用户自行导出的 CNKI RIS、EndNote 与中文标签文本，分配稳定 `recordId`，按 GB/T 7714-2015 或 APA 7 生成引文并核查元数据缺陷。

## 适用人群与场景

- **中文期刊与学位论文撰写**：把本地导出的知网书目一键整理为 GB/T 7714-2015（顺序编码制/无编号）或 APA 7 参考文献列表。
- **投稿前书目质检**：用 `cnki_check` 批量揪出缺失期刊/卷期、异常年份、格式错误 DOI、非数字页码与重复条目。
- **系统综述与科研留痕**：自动生成不可变 REP 证据，并可直接衔接 `dsh-sr-ledger` 与 `dsh-retraction-watch`。

## 核心工具

- `cnki_import`：解析本地 RIS/EndNote 或中文标签文本（`题名：`、`作者：`、`来源：` 等），生成稳定 `recordId` 与 REP 证据。
- `cnki_cite`：输出 GB/T 7714-2015（`gbt7714-numeric` / 无编号）或 APA 7 引文。
- `cnki_check`：核验缺栏、异常年份、错误 DOI、非数字页码与重复记录。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

## 安全与权限边界

- 100% 离线本地运行，绝不登录 CNKI、绝不抓取网页、零网络外联、零运行时依赖。
- 单次输入受 `maxChars`（默认 `2,000,000` 字符）保护；启用 `persist` 时仅写入工作区内的 `.source-cnki`。
- 兼容 DSH `>=0.4.0-rc.1 <0.5.0-0` 与 Node `^24.22.3 || >=26.13.1`；Apache-2.0 开源协议。
