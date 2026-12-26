# 11주차: React Fiber 및 동시성

## 학습 목표

- Fiber가 필요한 이유를 설명할 수 있다.
- 긴 렌더링 작업이 입력 반응에 주는 영향을 비교할 수 있다.

## 학습 범위

- [ ] Fiber
- [ ] Render와 Commit 단계
- [ ] 우선순위
- [ ] Time Slicing
- [ ] 동시성 기능

## 실습

**Mini Fiber 및 Scheduler 구현**

- 관련 프로젝트: [`mini-react`](../../packages/mini-react/README.md), [`mini-scheduler`](../../packages/mini-scheduler/README.md), [`react-playground`](../../apps/react-playground/README.md)

```bash
pnpm dev:react
```

## 참고 자료

- [GitHub: React Scheduler](https://github.com/react/react/tree/main/packages/scheduler)
- [React: useTransition](https://react.dev/reference/react/useTransition)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
