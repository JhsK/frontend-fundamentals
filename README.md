# frontend-fundamentals

웹과 Computer Science 기본기를 직접 구현하고 측정하며 익히는 개인 학습용 모노레포입니다.

## 학습 목적

AI가 코드를 대신 쓰는 시간이 늘어날수록, 그 코드를 분석하고 검증하는 능력이 중요해집니다. 이 저장소에서는 JavaScript, 브라우저, 네트워크, React의 내부 동작을 다음 순서로 익힙니다.

1. 동작 원리를 공부합니다.
2. 핵심 로직을 직접 구현합니다.
3. 브라우저와 Node.js에서 실험하고 성능을 측정합니다.
4. 실제 오픈소스 구현과 비교합니다.
5. 배운 내용을 문서로 남깁니다.

핵심 로직은 일부러 비워 두었습니다. 구현할 곳은 `TODO(NN주차)`로 찾을 수 있습니다.

## 기술 스택

| 분류            | 기술                                                        |
| --------------- | ----------------------------------------------------------- |
| Runtime         | Node.js 26 LTS                                              |
| Package Manager | pnpm 12, pnpm workspace, catalog                            |
| Language        | TypeScript 6 (strict, ESM)                                  |
| Frontend        | Vite 8, Vanilla TypeScript, React 19, Next.js 16 App Router |
| Backend         | Node.js 내장 모듈. TypeScript 파일을 빌드 없이 직접 실행    |
| Test            | Vitest 5 (Node.js, jsdom), Playwright (Chromium)            |
| Lint, Format    | ESLint 10 Flat Config, Prettier 3                           |

TypeScript 7이 나와 있지만 `typescript-eslint`가 아직 6.0까지만 지원해 6.0을 씁니다.

## 시작 방법

```bash
nvm install                                # .nvmrc의 Node.js 26 설치
nvm use
pnpm install
pnpm exec playwright install chromium      # 브라우저 테스트용, 처음 한 번
pnpm dev:worker                            # 1주차 실습 앱
```

pnpm 버전은 `package.json`의 `packageManager`에 맞춰 자동으로 바뀝니다. Node.js 버전이 낮으면 설치가 중단됩니다.

## 디렉터리 구조

```text
frontend-fundamentals/
├── apps/                  # 브라우저 실험 앱
├── packages/              # 직접 구현할 라이브러리와 공통 설정
├── servers/               # 실습용 서버
├── experiments/           # CLI 실험
├── docs/                  # 주차별 학습 문서와 템플릿
├── e2e/                   # 모든 앱에 공통으로 실행하는 브라우저 테스트
├── AGENTS.md              # AI 활용 원칙과 저장소 규칙
├── eslint.config.js
├── playwright.config.ts
├── vitest.config.ts
└── pnpm-workspace.yaml    # workspace 목록과 의존성 버전
```

## Workspace별 역할

모든 workspace 이름은 `@fundamentals/<디렉터리 이름>`입니다.

### apps

| 프로젝트                                                        | 기술               | 목적                               |
| --------------------------------------------------------------- | ------------------ | ---------------------------------- |
| [worker-playground](apps/worker-playground/README.md)           | Vanilla TS + Vite  | Main Thread와 Web Worker 실험      |
| [event-loop-playground](apps/event-loop-playground/README.md)   | Vanilla TS + Vite  | 비동기 실행 순서와 스케줄링 실험   |
| [memory-playground](apps/memory-playground/README.md)           | React + Vite       | 메모리 누수와 GC 실험              |
| [network-playground](apps/network-playground/README.md)         | Vanilla TS + Vite  | 네트워크 요청과 Timing 분석        |
| [sse-playground](apps/sse-playground/README.md)                 | React + Vite       | SSE 연결과 실시간 통신 실험        |
| [cache-playground](apps/cache-playground/README.md)             | Vanilla TS + Vite  | HTTP 캐시 동작 실험                |
| [rendering-playground](apps/rendering-playground/README.md)     | Vanilla TS + Vite  | 브라우저 렌더링 성능 실험          |
| [performance-playground](apps/performance-playground/README.md) | Vanilla TS + Vite  | Mini RUM SDK 실험                  |
| [react-playground](apps/react-playground/README.md)             | TypeScript + Vite  | Mini React 실험. 실제 React는 없음 |
| [rsc-playground](apps/rsc-playground/README.md)                 | Next.js App Router | RSC, SSR, Streaming 실험           |

### packages

| 프로젝트                                                  | 역할                                                  |
| --------------------------------------------------------- | ----------------------------------------------------- |
| [mini-event-loop](packages/mini-event-loop/README.md)     | Event Loop 시뮬레이터                                 |
| [mini-rum](packages/mini-rum/README.md)                   | 사용자 환경 성능 측정 SDK                             |
| [mini-react](packages/mini-react/README.md)               | React Element, Rendering, Reconciliation, Hook, Fiber |
| [mini-scheduler](packages/mini-scheduler/README.md)       | Task Scheduling, Priority, Time Slicing               |
| [eslint-config](packages/eslint-config/README.md)         | 환경별 공통 ESLint 설정                               |
| [typescript-config](packages/typescript-config/README.md) | 환경별 공통 TypeScript 설정                           |

### servers

| 프로젝트                                           | 역할                                    |
| -------------------------------------------------- | --------------------------------------- |
| [network-server](servers/network-server/README.md) | HTTP 요청, 응답, 지연, CORS 실험        |
| [sse-server](servers/sse-server/README.md)         | SSE 연결, 종료, 재연결 실험             |
| [cache-server](servers/cache-server/README.md)     | Cache-Control, ETag, Last-Modified 실험 |

### experiments

| 프로젝트                                                     | 역할                                  |
| ------------------------------------------------------------ | ------------------------------------- |
| [javascript-engine](experiments/javascript-engine/README.md) | JavaScript 실행 과정 분석             |
| [v8](experiments/v8/README.md)                               | Bytecode, 최적화, Deoptimization 관찰 |
| [ast](experiments/ast/README.md)                             | AST 분석                              |
| [node-runtime](experiments/node-runtime/README.md)           | Node.js Runtime 실험                  |

## 실행 방법과 포트

| 명령어                 | 앱                      | 서버                           |
| ---------------------- | ----------------------- | ------------------------------ |
| `pnpm dev:worker`      | <http://localhost:5101> |                                |
| `pnpm dev:event-loop`  | <http://localhost:5102> |                                |
| `pnpm dev:memory`      | <http://localhost:5103> |                                |
| `pnpm dev:network`     | <http://localhost:5104> | <http://localhost:4101/health> |
| `pnpm dev:sse`         | <http://localhost:5105> | <http://localhost:4102/health> |
| `pnpm dev:cache`       | <http://localhost:5106> | <http://localhost:4103/health> |
| `pnpm dev:rendering`   | <http://localhost:5107> |                                |
| `pnpm dev:performance` | <http://localhost:5108> |                                |
| `pnpm dev:react`       | <http://localhost:5109> |                                |
| `pnpm dev:rsc`         | <http://localhost:3101> |                                |

- 서버가 필요한 실습은 명령어 하나로 앱과 서버가 함께 실행됩니다.
- 포트가 이미 쓰이고 있으면 다른 포트로 옮기지 않고 에러를 냅니다.
- 서버 주소는 앱과 서버 각각의 `.env.example`을 `.env`로 복사해 바꿉니다.

workspace 하나만 실행할 수도 있습니다.

```bash
pnpm --filter @fundamentals/worker-playground dev
pnpm --filter @fundamentals/sse-server dev
pnpm --filter @fundamentals/v8 bytecode src/index.js
```

### 검사와 빌드

```bash
pnpm lint            # pnpm lint:fix로 자동 수정
pnpm format:check    # pnpm format으로 자동 수정
pnpm typecheck
pnpm build           # 앱만 빌드. 패키지와 서버는 TypeScript 파일을 그대로 사용
```

## 테스트

| 환경          | 도구           | 위치                                                       |
| ------------- | -------------- | ---------------------------------------------------------- |
| Node.js       | Vitest         | `mini-event-loop`, `mini-scheduler`, `servers/*`의 `tests` |
| DOM           | Vitest + jsdom | `mini-react`, `mini-rum`의 `tests`                         |
| 실제 브라우저 | Playwright     | `e2e`(모든 앱 공통), `apps/<앱>/e2e`(앱별, 직접 추가)      |

```bash
pnpm test                                       # Vitest 전체
pnpm test:watch
pnpm --filter @fundamentals/mini-react test     # 패키지 하나
pnpm test:e2e                                   # 모든 앱
pnpm test:e2e --project=sse-playground          # 앱 하나
```

지금은 환경이 동작하는지 확인하는 smoke test만 있습니다. 학습 대상을 검증하는 테스트는 직접 설계합니다.

## 12주 학습 로드맵

| 주차 | 학습 주제                                                      | 주요 실습                       | 실행                       |
| ---- | -------------------------------------------------------------- | ------------------------------- | -------------------------- |
| 01   | [컴퓨터 구조 및 운영체제](docs/01-operating-system/README.md)  | Main Thread와 Web Worker 비교   | `pnpm dev:worker`          |
| 02   | [JavaScript Engine 및 V8](docs/02-javascript-engine/README.md) | AST, Bytecode, 최적화 분석      | [experiments](experiments) |
| 03   | [Event Loop 및 비동기 처리](docs/03-event-loop/README.md)      | Mini Event Loop 구현            | `pnpm dev:event-loop`      |
| 04   | [메모리 및 Garbage Collection](docs/04-memory/README.md)       | 메모리 누수 재현 및 분석        | `pnpm dev:memory`          |
| 05   | [네트워크 기본 원리](docs/05-network/README.md)                | HTTP 요청 및 연결 과정 분석     | `pnpm dev:network`         |
| 06   | [HTTP/1.1, HTTP/2, HTTP/3, SSE](docs/06-http-sse/README.md)    | SSE 연결 및 복구 실험           | `pnpm dev:sse`             |
| 07   | [브라우저 캐시 및 CDN](docs/07-cache/README.md)                | 캐시 정책별 동작 비교           | `pnpm dev:cache`           |
| 08   | [브라우저 렌더링](docs/08-rendering/README.md)                 | Layout Thrashing 및 렌더링 분석 | `pnpm dev:rendering`       |
| 09   | [웹 성능 및 모니터링](docs/09-performance/README.md)           | Mini RUM SDK 구현               | `pnpm dev:performance`     |
| 10   | [React 내부 동작](docs/10-react/README.md)                     | Mini React 구현                 | `pnpm dev:react`           |
| 11   | [React Fiber 및 동시성](docs/11-fiber/README.md)               | Mini Fiber 및 Scheduler 구현    | `pnpm dev:react`           |
| 12   | [Next.js App Router 및 RSC](docs/12-rsc/README.md)             | RSC Payload 및 렌더링 분석      | `pnpm dev:rsc`             |

## 학습 진행 상황

끝낸 항목은 ⬜를 ✅로 바꿉니다.

| 주차 | 학습 주제                     | 개념 학습 | 실습 | 문서화 | 복습 |
| ---- | ----------------------------- | --------- | ---- | ------ | ---- |
| 01   | 컴퓨터 구조 및 운영체제       | ⬜        | ⬜   | ⬜     | ⬜   |
| 02   | JavaScript Engine 및 V8       | ⬜        | ⬜   | ⬜     | ⬜   |
| 03   | Event Loop 및 비동기 처리     | ⬜        | ⬜   | ⬜     | ⬜   |
| 04   | 메모리 및 Garbage Collection  | ⬜        | ⬜   | ⬜     | ⬜   |
| 05   | 네트워크 기본 원리            | ⬜        | ⬜   | ⬜     | ⬜   |
| 06   | HTTP/1.1, HTTP/2, HTTP/3, SSE | ⬜        | ⬜   | ⬜     | ⬜   |
| 07   | 브라우저 캐시 및 CDN          | ⬜        | ⬜   | ⬜     | ⬜   |
| 08   | 브라우저 렌더링               | ⬜        | ⬜   | ⬜     | ⬜   |
| 09   | 웹 성능 및 모니터링           | ⬜        | ⬜   | ⬜     | ⬜   |
| 10   | React 내부 동작               | ⬜        | ⬜   | ⬜     | ⬜   |
| 11   | React Fiber 및 동시성         | ⬜        | ⬜   | ⬜     | ⬜   |
| 12   | Next.js App Router 및 RSC     | ⬜        | ⬜   | ⬜     | ⬜   |

## AI 활용 원칙

Codex와 Claude Code는 [AGENTS.md](AGENTS.md)의 같은 원칙을 따릅니다.

- 질문하면 정답 대신 힌트와 배경지식을 받습니다.
- 리뷰를 요청하면 수정 없이 분석 결과만 받습니다.
- 핵심 로직은 명시적으로 요청할 때만 AI가 구현합니다.

## 새 프로젝트 추가

1. `apps`, `packages`, `servers`, `experiments` 중 맞는 곳에 폴더를 만듭니다. 네 폴더의 하위 폴더는 자동으로 workspace가 됩니다.
2. 비슷한 프로젝트의 `package.json`과 `tsconfig.json`을 복사하고 이름을 `@fundamentals/<디렉터리 이름>`으로 바꿉니다.
3. `vitest.config.ts`를 두면 `pnpm test`에 자동으로 포함됩니다.
4. 앱이나 서버라면 포트를 정해 이 문서의 포트 표와 `playwright.config.ts`에 추가합니다. 브라우저 코드나 React 코드라면 `eslint.config.js`의 적용 경로도 확인합니다.
