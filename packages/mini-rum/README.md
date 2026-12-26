# @fundamentals/mini-rum

사용자 환경 성능 측정 SDK입니다. 핵심 로직은 비어 있고 실행과 테스트 환경만 준비되어 있습니다.

- 학습 문서: [09주차](../../docs/09-performance/README.md)
- 실험하는 앱: [`@fundamentals/performance-playground`](../../apps/performance-playground/README.md)
- 테스트 환경: jsdom

## 실행

```bash
pnpm --filter @fundamentals/mini-rum test
pnpm --filter @fundamentals/mini-rum test:watch
```

빌드 없이 `src/index.ts`를 바로 내보내므로, 저장하면 앱에 곧바로 반영됩니다.

jsdom은 화면을 그리지 않아 실제 성능 지표가 나오지 않습니다. 지표 검증은 `apps/performance-playground/e2e`의 Playwright 테스트로 합니다.

## 직접 구현할 것

- [ ] 실제 사용자 환경의 성능 지표를 수집하는 SDK

공개 API와 타입도 직접 설계합니다.
