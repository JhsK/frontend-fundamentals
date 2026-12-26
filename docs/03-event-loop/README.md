# 03주차: Event Loop 및 비동기 처리

## 학습 목표

- 비동기 코드의 실행 순서를 예측하고 근거를 설명할 수 있다.
- 직접 만든 시뮬레이터의 결과를 실제 브라우저와 비교할 수 있다.

## 학습 범위

- [ ] Call Stack
- [ ] Task와 Microtask
- [ ] Promise와 async/await
- [ ] 렌더링 시점
- [ ] 브라우저와 Node.js의 차이

## 실습

**Mini Event Loop 구현**

- 관련 프로젝트: [`mini-event-loop`](../../packages/mini-event-loop/README.md), [`event-loop-playground`](../../apps/event-loop-playground/README.md), [`node-runtime`](../../experiments/node-runtime/README.md)

```bash
pnpm dev:event-loop
```

## 참고 자료

- [HTML Standard: Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [Node.js: The Node.js Event Loop](https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
