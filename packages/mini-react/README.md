# @fundamentals/mini-react

학습용 React입니다. 핵심 로직은 비어 있고 실행과 테스트 환경만 준비되어 있습니다.

- 학습 문서: [10주차](../../docs/10-react/README.md), [11주차](../../docs/11-fiber/README.md)
- 실험하는 앱: [`@fundamentals/react-playground`](../../apps/react-playground/README.md)
- 테스트 환경: jsdom

## 실행

```bash
pnpm --filter @fundamentals/mini-react test
pnpm --filter @fundamentals/mini-react test:watch
```

빌드 없이 `src/index.ts`를 바로 내보내므로, 저장하면 앱에 곧바로 반영됩니다.

## 직접 구현할 것

- [ ] React Element
- [ ] Rendering
- [ ] Reconciliation
- [ ] Hook
- [ ] Fiber

공개 API와 타입도 직접 설계합니다.
