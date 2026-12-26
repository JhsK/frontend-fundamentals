# @fundamentals/eslint-config

실행 환경별 ESLint Flat Config 조각입니다. 어느 경로에 어떤 조각을 적용할지는 루트 `eslint.config.js`가 정합니다.

| 이름          | 적용 대상                                            |
| ------------- | ---------------------------------------------------- |
| `base`        | 모든 JavaScript·TypeScript 파일                      |
| `browser`     | 브라우저 코드                                        |
| `node`        | 서버, CLI 실험, 설정 파일                            |
| `react`       | 실제 React를 쓰는 앱. React Hooks 규칙 포함          |
| `next`        | Next.js 앱                                           |
| `test`        | 테스트 코드                                          |
| `antipattern` | `*.antipattern.*` 파일. 일부러 나쁘게 쓴 코드용 예외 |
| `prettier`    | Prettier와 충돌하는 규칙 제거. 항상 마지막에 적용    |
