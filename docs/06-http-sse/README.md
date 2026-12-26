# 06주차: HTTP/1.1, HTTP/2, HTTP/3, SSE

## 학습 목표

- HTTP 버전별 차이를 연결 관점에서 설명할 수 있다.
- SSE 연결이 끊겼을 때의 동작을 실험으로 확인할 수 있다.

## 학습 범위

- [ ] HTTP 버전별 연결 방식
- [ ] Multiplexing
- [ ] Head-of-line blocking
- [ ] QUIC
- [ ] Server-Sent Events

## 실습

**SSE 연결 및 복구 실험**

- 관련 프로젝트: [`sse-playground`](../../apps/sse-playground/README.md), [`sse-server`](../../servers/sse-server/README.md)

```bash
pnpm dev:sse
```

## 참고 자료

- [HTML Standard: Server-sent events](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
