# @fundamentals/mini-event-loop

Event Loop 시뮬레이터입니다. 핵심 로직은 비어 있고 실행과 테스트 환경만 준비되어 있습니다.

- 학습 문서: [03주차](../../docs/03-event-loop/README.md)
- 실험하는 앱: [`@fundamentals/event-loop-playground`](../../apps/event-loop-playground/README.md)
- 테스트 환경: Node.js

## 실행

```bash
pnpm --filter @fundamentals/mini-event-loop test
pnpm --filter @fundamentals/mini-event-loop test:watch
```

빌드 없이 `src/index.ts`를 바로 내보내므로, 저장하면 앱에 곧바로 반영됩니다.

## 직접 구현할 것

- [ ] 비동기 코드의 실행 순서를 재현하는 시뮬레이터

공개 API와 타입도 직접 설계합니다.
