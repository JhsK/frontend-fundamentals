# @fundamentals/mini-scheduler

학습용 Scheduler입니다. 핵심 로직은 비어 있고 실행과 테스트 환경만 준비되어 있습니다.

- 학습 문서: [11주차](../../docs/11-fiber/README.md)
- 테스트 환경: Node.js

## 실행

```bash
pnpm --filter @fundamentals/mini-scheduler test
pnpm --filter @fundamentals/mini-scheduler test:watch
```

빌드 없이 `src/index.ts`를 바로 내보내므로, 저장하면 앱에 곧바로 반영됩니다.

`mini-react`에서 쓰려면 의존성을 추가합니다.

```bash
pnpm --filter @fundamentals/mini-react add @fundamentals/mini-scheduler --workspace
```

## 직접 구현할 것

- [ ] Task Scheduling
- [ ] Priority
- [ ] Time Slicing

공개 API와 타입도 직접 설계합니다.
