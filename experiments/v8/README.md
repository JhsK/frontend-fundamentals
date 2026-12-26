# @fundamentals/v8

V8 Bytecode와 최적화 관찰을 위한 CLI 실험 공간입니다.

- 학습 문서: [02주차](../../docs/02-javascript-engine/README.md)

## 실행

```bash
pnpm --filter @fundamentals/v8 start src/index.js
pnpm --filter @fundamentals/v8 bytecode src/index.js
pnpm --filter @fundamentals/v8 trace:opt src/index.js
pnpm --filter @fundamentals/v8 trace:deopt src/index.js
```

타입 제거 과정이 결과에 섞이지 않도록 일반 JavaScript로 작성합니다. 다른 V8 옵션은 `node --v8-options`로 찾아 이 폴더에서 `node <옵션> src/<파일>.js`로 실행합니다.

## 직접 구현할 것

- [ ] V8이 만드는 Bytecode와 최적화, Deoptimization을 관찰한다.
