# 04주차: 메모리 및 Garbage Collection

## 학습 목표

- 메모리 누수를 재현하고 DevTools로 원인을 찾을 수 있다.
- 객체가 회수되지 않는 이유를 설명할 수 있다.

## 학습 범위

- [ ] Stack과 Heap
- [ ] 도달 가능성
- [ ] Garbage Collection 방식
- [ ] 메모리 누수 유형
- [ ] Heap Snapshot 분석

## 실습

**메모리 누수 재현 및 분석**

- 관련 프로젝트: [`memory-playground`](../../apps/memory-playground/README.md)

```bash
pnpm dev:memory
```

## 참고 자료

- [MDN: Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
- [Chrome DevTools: Memory problems](https://developer.chrome.com/docs/devtools/memory-problems)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
