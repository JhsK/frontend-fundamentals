# 01주차: 컴퓨터 구조 및 운영체제

## 학습 목표

- 작업이 화면 반응에 주는 영향을 스레드 관점에서 설명할 수 있다.
- Web Worker를 쓸지 말지 근거를 들어 판단할 수 있다.

## 학습 범위

- [ ] 프로세스와 스레드
- [ ] CPU 스케줄링과 컨텍스트 스위칭
- [ ] 동시성과 병렬성
- [ ] 브라우저의 프로세스 구조
- [ ] Main Thread와 Web Worker

## 교재

- [`textbook.html`](./textbook.html): 22장 분량의 1주차 교재. GitHub에서는 소스만 보이므로 내려받거나 clone한 뒤 Chrome에서 직접 엽니다.

## 실습

**Main Thread와 Web Worker 비교**

- 관련 프로젝트: [`worker-playground`](../../apps/worker-playground/README.md)

```bash
pnpm dev:worker
```

## 참고 자료

- [MDN: Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- [Chrome: Inside look at modern web browser](https://developer.chrome.com/blog/inside-browser-part1)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
