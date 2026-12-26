# @fundamentals/rsc-playground

Next.js App Router에서 RSC, SSR, Streaming을 실험합니다.

- 학습 문서: [12주차](../../docs/12-rsc/README.md)
- 주소: <http://localhost:3101>

## 실행

```bash
pnpm dev:rsc
```

프로덕션 동작을 볼 때는 빌드한 뒤 실행합니다.

```bash
pnpm --filter @fundamentals/rsc-playground build
pnpm --filter @fundamentals/rsc-playground start
```

## 직접 구현할 것

- [ ] RSC Payload를 분석하고 SSR, Streaming과 비교하는 실험 페이지
