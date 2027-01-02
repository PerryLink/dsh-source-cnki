# dsh-source-cnki

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**사용자가 내보낸 CNKI 서지 기록을 오프라인으로 가져와 GB/T 7714-2015 또는 APA 7 인용 형식으로 변환하고 메타데이터 품질을 감사합니다.**

![dsh-source-cnki tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-source-cnki-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환) · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · 런타임 의존성 없음
<!-- /automd:compat -->

### 먼저 해보기

> `cnki_import`로 `./cnki-export.ris`를 가져오고, `cnki_check`로 메타데이터 품질을 감사한 뒤, `cnki_cite`로 GB/T 7714-2015 인용을 생성해 주세요.

## 개요

`dsh-source-cnki`는 사용자가 이미 로컬에 저장한 CNKI 서지 내보내기 파일(RIS/EndNote 또는 `题名：` / `作者：` / `来源：` 같은 중문 라벨 텍스트)을 완전 오프라인으로 처리합니다. 결정적 `recordId`를 부여하고 REP 증거를 기록하며, GB/T 7714-2015(번호형/비번호형) 또는 APA 7 인용을 생성하고 누락 필드·비정상 연도·잘못된 DOI·비숫자 페이지 범위·중복 항목을 표시합니다. CNKI 로그인이나 웹 스크래핑은 전혀 수행하지 않습니다.

## 빠른 시작

플러그인과 `dsh-research-core`를 함께 설치합니다.

```bash
dsh plugin --profile <name> add dsh-research-core dsh-source-cnki
```

DeepSeek Harness 설정에 추가합니다.

```yaml
plugins:
  "dsh-source-cnki":
    enabled: true
    root: ".source-cnki"
    style: "gbt7714-numeric"
    persist: true
```

CNKI에서 내보낸 RIS, EndNote 또는 라벨 텍스트를 준비한 뒤 채팅에서 `cnki_import`, `cnki_check`, `cnki_cite`를 실행하세요.

> **오프라인 전용 범위**: CNKI 로그인이나 웹 크롤링을 절대 수행하지 않으며 사용자가 로컬에 저장한 서지 파일과 텍스트만 파싱합니다.

## 핵심 기능

- **오프라인 CNKI 레코드 가져오기 (`cnki_import`)**: RIS/EndNote 및 중문 라벨 필드(`题名：`, `作者：`, `来源：` 등)를 파싱해 안정적인 `recordId`와 REP 증거를 로컬에 저장합니다.
- **표준 인용 포맷팅 (`cnki_cite`)**: GB/T 7714-2015 순차 번호형(`gbt7714-numeric`), 비번호형 GB/T 7714, APA 7을 지원합니다.
- **메타데이터 품질 감사 (`cnki_check`)**: 투고 전 필수 서지 필드 누락, 비정상 출판 연도, 잘못된 DOI, 비숫자 페이지 범위, 중복 항목을 검출합니다.
- **제로 네트워크 아키텍처**: CNKI 계정, 브라우저 자동화, 외부 네트워크 요청 없이 로컬 파일만 처리합니다.

## 동작 방식

![dsh-source-cnki offline import, quality check, and citation formatting workflow](docs/assets/dsh-source-cnki-flow-v5-light.svg)

`cnki_import`가 RIS/EndNote 또는 중문 라벨 기록을 안정적 `recordId` 해시가 부여된 구조화 레코드로 정규화하고 `persist` 활성화 시 `.source-cnki`에 REP 증거를 저장합니다. `cnki_check`는 필드 완전성·연도·DOI 구문·페이지·중복을 검증하고 `cnki_cite`가 설정된 스타일로 참고문헌 목록을 생성합니다.

## 명령어, 도구 및 UI

| 도구 | 용도 | 주요 출력 |
|---|---|---|
| `cnki_import` | 로컬 RIS/EndNote 또는 중문 라벨 CNKI 내보내기 가져오기 | 안정 `recordId` 포함 정규화 레코드 + REP 증거 |
| `cnki_cite` | 가져온 레코드를 표준 인용 형식으로 변환 | GB/T 7714-2015(번호형/비번호형) 또는 APA 7 참고문헌 목록 |
| `cnki_check` | 가져온 CNKI 레코드의 서지 결함 감사 | 누락 필드, 비정상 연도, 잘못된 DOI, 비숫자 페이지, 중복 |

## 설정

`enabled`(`true`), `root`(`.source-cnki`), `workspaceRoot`(`process.cwd()`), `maxChars`(`2000000`), `persist`(`true`), `style`(`gbt7714-numeric`)을 지원합니다. 전체 스키마는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **네트워크 접근 및 스크래핑 없음**: CNKI 로그인, 웹 스크래핑, 외부 API 호출을 전혀 수행하지 않습니다.
- **입력 크기 상한**: `maxChars`(기본 `2,000,000`자)를 초과하는 단일 가져오기는 거부됩니다.
- **워크스페이스 범위 저장**: `persist` 활성화 시 `workspaceRoot` 내부 `root` 경로에만 기록됩니다.
- **지원 형식 범위**: 표준 CNKI RIS/EndNote 및 중문 라벨 텍스트만 지원하며 `.caj` 등 독점 바이너리 원문은 범위 밖입니다.

## 호환성

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 호환)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Peer 의존성**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`, `@perrylink/dsh-core`
- **런타임 의존성**: 없음(제로 의존성)

## 확장 및 고급 사용법

- **`dsh-retraction-watch` 및 `dsh-cite-verify`와 결합**: 추출한 DOI를 전달해 철회 공지 및 Crossref 메타데이터를 교차 검증할 수 있습니다.
- **`dsh-sr-ledger`로 연동**: 동일한 RIS 내보내기 파일을 체계적 문헌고찰 원장에 가져와 PRISMA 2020 추적을 수행할 수 있습니다.

## 자주 묻는 질문

**`dsh-source-cnki`가 논문을 다운로드하거나 CNKI 계정에 로그인하나요?**
아니요. 100% 오프라인이며 로컬에 저장해 둔 서지 내보내기 파일만 파싱합니다.

**어떤 인용 스타일이 내장되어 있나요?**
GB/T 7714-2015 순차 번호형(`gbt7714-numeric`), 비번호형 GB/T 7714, APA 7을 지원합니다.

**중복 레코드는 어떻게 탐지하나요?**
`cnki_check`가 제목, DOI, 정규화된 서지 키의 중복을 표시해 인용 전 정리를 돕습니다.

## 생태계 및 상호운용성

`dsh-source-cnki`는 `dsh-research-core`, `dsh-sr-ledger`, `dsh-cite-verify`, `dsh-research-report`와 호환되는 REP 증거를 생성합니다. 전체 카탈로그는 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm test
pnpm run build
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
