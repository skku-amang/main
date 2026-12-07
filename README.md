# AMANG

[![CI](https://github.com/skku-amang/main/actions/workflows/ci.yml/badge.svg)](https://github.com/skku-amang/main/actions/workflows/ci.yml)
[![docs-lint](https://github.com/skku-amang/main/actions/workflows/docs-lint.yml/badge.svg)](https://github.com/skku-amang/main/actions/workflows/docs-lint.yml)

성균관대학교 밴드 동아리 **아망**의 공연 팀 모집과 동아리방 예약을 처리하는 웹 서비스입니다. 2026년 1월부터 부원들이 실제로 쓰고 있고, 2026년 정기공연 두 번의 팀 모집을 이 서비스로 치렀습니다.

[manamana32321](https://github.com/manamana32321)이 2024년에 팀을 만들어 시작했고, 2026년 4월부터는 AI 코딩 에이전트와 함께 혼자 개발·운영합니다 ([만든 사람들](#만든-사람들)).

**<https://amang.json-server.win>**: 가입 후 운영진 승인이 필요해 부원만 들어갈 수 있습니다. 화면은 아래 스크린샷으로 대신합니다.

<p>
  <img src="docs/images/readme/home.webp" alt="홈: 내 동아리방 예약, 모집 중인 공연, 내 팀" width="250">
  <img src="docs/images/readme/teams.webp" alt="공연 팀 목록: 팀마다 아직 비어 있는 세션" width="250">
  <img src="docs/images/readme/reservation.webp" alt="동아리방 예약: 30분 칸을 누르고, 이미 찬 칸은 못 누름" width="250">
</p>

<sub>스크린샷은 로컬 시드 데이터로 찍었습니다. 실제 부원 정보는 없습니다.</sub>

## 실제로 쓰이는 정도

운영 DB 기준, 2026-12-05.

| 항목          | 값                                                       |
| ------------- | -------------------------------------------------------- |
| 가입한 부원   | 105명 (첫 가입 2026-01-26)                               |
| 공연 팀       | 74개 (2026년 1학기 35, 2학기 39) · 팀에 참여한 부원 75명 |
| 동아리방 예약 | 574건 · 예약한 부원 70명 · 최근 한 달(2026-11) 105건     |

## 만든 이유

- 공연 팀 모집과 동아리방 예약이 구글 시트와 단체 카톡방으로 돌아갔고, 간부가 매년 바뀌면서 운영 방식도 매년 처음부터 다시 만들어졌습니다.
- 2024년 첫 버전(Next.js + Django)은 배포까지 가지 못해 아무도 쓰지 못했습니다.
- 그래서 "부원이 실제로 쓰는 것"을 기준으로 다시 만들어 2026년 1월부터 운영하고 있습니다.

## 주요 기능

**부원**

- 공연 팀 모집: 곡과 세션(보컬·기타·베이스·드럼·신디 등)별 빈자리를 보고 지원하거나 팀을 만듭니다
- 동아리방 예약: 달력에서 날짜별 예약 양을 보고, 30분 칸을 눌러 시간을 고릅니다
- 알림: 내 팀 변경·공연 소식을 사이트 안 알림과 웹 푸시로 받습니다
- 녹음본 피드백: 다른 팀의 녹음본을 듣고 점수와 코멘트를 남깁니다
- 로그인 기기 목록: 다른 기기에서 로그아웃할 수 있습니다
- 의견 보내기: 사이트에 대한 버그·건의를 화면 위 버튼으로 바로 보냅니다

**운영진**

- 가입 승인, 공연·팀·기수·세션·장비 관리
- 피드백 현황: 어느 팀이 아직 피드백을 안 했는지 확인

녹음본 피드백과 피드백 현황은 2027년 1학기 정기공연부터 쓸 예정이라 아직 사용 기록이 없습니다.

## 아키텍처

```mermaid
flowchart LR
  B[브라우저] --> W[Next.js 웹]
  W -->|"@repo/api-client"| A[NestJS API]
  A -->|Prisma| P[(PostgreSQL)]
  A --> R[(Redis<br/>기기별 로그인 세션)]
  A --> M[(MinIO<br/>이미지·녹음본)]
  A --> E[Resend<br/>인증 메일]
  A --> N[Web Push]
```

```mermaid
flowchart TB
  G[GitHub main] -->|GitHub Actions| I[GHCR 이미지]
  I --> K[Kargo]
  K -->|자동 승격| S[staging]
  K -->|사람이 승격| PR[production]
  S & PR -->|ArgoCD| C[홈랩 K3s]
  C -.에러·트레이스.-> SE[Sentry]
  C -.지표·로그·트레이스.-> GR[Grafana]
  C -.방문 통계.-> U[Umami]
```

- 웹과 API 이미지는 따로 빌드하지만, 같은 커밋의 이미지를 Kargo가 한 묶음으로 승격합니다. 배포 설정은 [`infra/`](infra/), 클러스터 쪽 정의는 [homelab 레포](https://github.com/manamana32321/homelab)에 있습니다.
- 홈랩을 쓰는 이유: 다른 프로젝트의 서비스도 여럿 돌리고 있었는데, 서비스마다 다른 SaaS에 흩어 두니 관리할 곳이 늘고 학생에게는 요금도 부담이었습니다. 그래서 전부 홈랩 클러스터 하나로 모았고, 아망은 그 위에 올린 서비스 중 하나입니다. 클러스터와 Grafana 같은 관측 도구는 다른 서비스와 같이 씁니다.
- 에러는 Sentry로, 인프라 지표·로그는 홈랩 Grafana로 보내고, API 트레이스는 양쪽에 같이 보내 로그와 trace ID로 잇습니다 ([ADR-0001](docs/explanation/adr/0001-telemetry-routing.md)).

## 무엇을 왜 그렇게 했나

**1. 요청받은 녹음본 피드백을 바로 만들지 않음**

2026년 7월 회의에서 운영진이 구글 폼과 파이썬 스크립트로 하던 녹음본 피드백을 한곳에서 하고 싶다고 했습니다 ([#538](https://github.com/skku-amang/main/pull/538)). 10월에 로드맵을 처음 쓸 때 이 기능에 적힌 근거는 그 회의 하나였고, 개발자가 더는 주 사용자가 아니라 부원이 무엇을 원하는지부터 알아야 했습니다. 그래서 이 기능은 다음 차례로 두고 부원 의견을 모으는 절차를 먼저 만들었습니다 ([#695](https://github.com/skku-amang/main/pull/695)). 10월에 인터뷰한 운영진 2명이 모두 가장 먼저 생겼으면 하는 기능으로 꼽아 만들기로 했고([#890](https://github.com/skku-amang/main/pull/890)), 11월에 피드백 화면([#922](https://github.com/skku-amang/main/pull/922))과 운영진용 현황 화면([#928](https://github.com/skku-amang/main/pull/928))을 만들었습니다. 순위 계산 등 남은 작업은 2027년 1학기 정기공연 피드백 전까지 마칠 계획입니다 ([로드맵](docs/explanation/roadmap.md)).

**2. 로그인을 라이브러리에서 백엔드로 옮김**

"쓰다가 갑자기 로그아웃된다"는 의견이 반복됐습니다. next-auth와 API 클라이언트 등 다섯 곳에서 토큰 갱신이 따로 돌아, 동시에 갱신하면 세션이 사라지는 것이 원인이었습니다. 갱신을 한 곳에서만 맡도록 next-auth를 걷어내고 백엔드가 httpOnly 쿠키로 토큰을 직접 발급·갱신하게 바꿨고([#515](https://github.com/skku-amang/main/pull/515), [ADR-0002](docs/explanation/adr/0002-auth-cookie-migration.md)), 이후 Sentry에서 찾은 로그인 페이지 무한 새로고침도 끊었습니다 ([#630](https://github.com/skku-amang/main/pull/630)).

"폰에서 로그인하면 PC가 튕긴다"는 다음 문제는 Redis 기기별 세션([#661](https://github.com/skku-amang/main/pull/661))과 로그인 기기 목록([#673](https://github.com/skku-amang/main/pull/673))으로 풀었습니다. 요청마다 Redis를 조회하지 않고 토큰 서명만 확인해 Redis가 잠깐 멈춰도 로그인이 유지되게 했고, 그 대가로 다른 기기 로그아웃은 최대 1시간 늦게 반영됩니다. 이렇게 고친 뒤로 같은 증상은 다시 들어오지 않았습니다.

**3. 배포를 사람 손에서 뺌**

혼자 운영하니 배포·백업·점검을 손으로 하면 빠뜨립니다. 그래서 main에 머지하면 GitHub Actions가 이미지를 만들고, Kargo가 staging에는 자동으로, production에는 버튼 한 번으로 승격하고, ArgoCD가 Git에 적힌 대로 클러스터를 맞추게 했습니다 ([`infra/kargo/`](infra/kargo/)). DB는 매일 백업하고([#564](https://github.com/skku-amang/main/pull/564)), staging에는 30분마다 가짜 사용자가 팀을 만들고 예약하는 트래픽을 흘려([#766](https://github.com/skku-amang/main/pull/766)), 사람이 누르지 않아도 깨진 곳이 Sentry에 먼저 드러납니다.

**4. 가끔 뜨던 502 찾기**

간담회 설문에 "가끔 bad gateway가 뜬다"는 답이 하나 있어 접속 기록 30일을 뒤졌더니 502가 3건 나왔고, 모두 저장 요청이었습니다. API 서버가 쉬는 연결을 프록시(Traefik)보다 먼저 끊어서 생기는 문제라, 서버 쪽 유휴 연결 유지 시간을 프록시보다 길게 바꿔 다음 날 고쳤습니다 ([#956](https://github.com/skku-amang/main/pull/956)). 고친 뒤 접속 기록에 502는 0건입니다 (2026-12-05 기준, 약 2주).

**5. 프론트와 백엔드가 같은 타입을 쓰게 함**

첫 버전은 Next.js와 Django가 요청·응답 모양을 따로 관리해, 한쪽만 바뀌면 화면이 조용히 깨졌습니다. 그래서 2025년 7월부터 NestJS 모노레포로 옮기고, zod 스키마([`@repo/shared-types`](packages/shared-types/))를 프론트 폼 검증과 백엔드 요청 검증에 같이 쓰고, 공통 API 클라이언트([`@repo/api-client`](packages/api-client/))가 에러까지 타입으로 돌려주게 했습니다. 이제 요청 모양이 바뀌면 양쪽 검증이 같이 바뀌고, 응답 타입도 한 패키지에서 가져다 써서 정의가 두 곳으로 갈라지지 않습니다. 다만 서버 응답을 실행 중에 검증하지는 않습니다. 팀으로 일하던 때의 일이라, zod 스키마는 주로 백엔드를 맡은 [nhjbest22](https://github.com/nhjbest22)가, API 클라이언트는 둘이 같이 만들었습니다.

운영진 회의에서 나온 말로 작게 고친 것도 있습니다. 모바일에서 그 시간대가 이미 예약됐는지 확인하기 어렵다는 말에는 하단 탭바([#693](https://github.com/skku-amang/main/pull/693)), 날짜별 예약 양 표시([#710](https://github.com/skku-amang/main/pull/710)), 30분 칸 고르기([#964](https://github.com/skku-amang/main/pull/964)) 순으로 예약 화면을 다듬었습니다. 팀 CSV에 세션별 명단이 없어 손으로 다시 채운다는 말에는 어디에 쓰는지(정산, 참여자 명단 대조)를 먼저 확인하고, 운영진이 쓰던 시트와 같은 칸 모양으로 넣었습니다 ([#540](https://github.com/skku-amang/main/pull/540)).

다른 결정 기록: [ADR 목록](docs/explanation/adr/) (웹 푸시, 메일 발송 등) · [설계 문서](docs/explanation/design/) (녹음본 피드백, 알림 등)

## 기술 스택

| 영역            | 기술                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------ |
| **Frontend**    | Next.js 16 (App Router), React 19, Tailwind CSS 3, shadcn/ui (Radix), TanStack Query, nuqs |
| **Backend**     | NestJS 11, Prisma 6, Passport (JWT), zod                                                   |
| **Data**        | PostgreSQL 16, Redis, MinIO (S3 호환)                                                      |
| **외부 서비스** | Resend (메일), Web Push                                                                    |
| **Infra**       | 홈랩 K3s, ArgoCD, Kargo, GitHub Actions, GHCR                                              |
| **관측**        | Sentry, Grafana (Prometheus · Loki · Tempo), Umami                                         |
| **Tooling**     | Turborepo, pnpm                                                                            |

## 만든 사람들

- **2024-08 ~** 4인 팀으로 첫 버전 시작 (Next.js + Django). 융합연구학점제 장려상 (2024-12). 함께한 사람: [youngjjju](https://github.com/youngjjju), [EddieDawn](https://github.com/EddieDawn)
- **2025-07 ~ 2026-04** NestJS 모노레포로 다시 만들고 2026-01 운영 시작. 백엔드 [nhjbest22](https://github.com/nhjbest22), 디자인 [ssukim12](https://github.com/ssukim12), 기획 yungs
- **2026-04 ~** [manamana32321](https://github.com/manamana32321) 혼자 AI 코딩 에이전트와 함께 개발·운영 (기획·디자인·프론트·백엔드·인프라)
- **2026-11 ~** 간담회에서 부원 1명이 합류

2026년 4월 이후 커밋 대부분은 AI 코딩 에이전트(Claude Code)와 같이 썼고, 커밋에 `Co-Authored-By`로 남아 있습니다. 무엇을 만들고 무엇을 미룰지, 설계 결정([ADR](docs/explanation/adr/)), 머지와 production 승격은 사람이 정합니다. AI가 같은 기준으로 일하도록 용어·규칙·설계를 레포 문서([AGENTS.md](AGENTS.md), [`docs/`](docs/))로 관리합니다.

팀 분담 기록은 [docs/explanation/team.md](docs/explanation/team.md)에 있습니다.

## 개발하기

```bash
git clone https://github.com/skku-amang/main.git
cd main
./scripts/setup.sh
pnpm dev
```

자세한 안내는 [처음 시작하기](docs/tutorials/getting-started.md)를 참고하세요.

### 프로젝트 구조

```
apps/
├── web/          # Next.js 프론트엔드
└── api/          # NestJS 백엔드

packages/
├── database/     # Prisma 스키마 및 클라이언트
├── shared-types/ # Zod 스키마 · TypeScript 타입 (프론트/백엔드 공유)
├── api-client/   # API 클라이언트 클래스
├── ui/           # 공유 UI 컴포넌트
├── eslint-config/
└── typescript-config/

infra/            # Kubernetes 매니페스트, Kargo 파이프라인, Terraform
```

### 문서

문서는 [Diátaxis](https://diataxis.fr/) 체계로 [`docs/`](docs/)에 정리되어 있습니다.

- [처음 시작하기](docs/tutorials/getting-started.md): 개발 환경 세팅
- [기여하기](docs/how-to/contributing.md): 이슈 → 브랜치 → PR 워크플로
- [명령어](docs/reference/commands.md) · [도메인 모델](docs/reference/domain-model.md) · [용어집](docs/reference/glossary.md)
- [아키텍처 결정(ADR)](docs/explanation/adr/) · [설계 문서](docs/explanation/design/) · [로드맵](docs/explanation/roadmap.md)

전체 목차는 [docs/README.md](docs/README.md)에 있습니다.

### 소통

- 버그·기능 제안: [GitHub Issues](https://github.com/skku-amang/main/issues)
- 부원 의견: 사이트 안 **의견 보내기** 버튼
