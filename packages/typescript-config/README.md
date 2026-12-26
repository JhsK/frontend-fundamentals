# @fundamentals/typescript-config

실행 환경별 공통 TypeScript 설정입니다. 모든 설정은 `strict`를 켜고 타입 검사만 합니다(`noEmit`).

| 파일           | 용도                                                                 |
| -------------- | -------------------------------------------------------------------- |
| `base.json`    | 공통 옵션. DOM과 Node.js 타입이 모두 없는 환경 중립 코드에 사용      |
| `browser.json` | 브라우저 코드. DOM 타입 포함                                         |
| `react.json`   | React 앱. `browser.json`에 JSX 설정 추가                             |
| `next.json`    | Next.js 앱                                                           |
| `node.json`    | Node.js에서 `.ts`를 직접 실행하는 코드. 지워도 되는 타입 문법만 허용 |

```json
{
  "extends": "@fundamentals/typescript-config/browser.json",
  "include": ["src"]
}
```
