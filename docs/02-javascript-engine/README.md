# 02주차: JavaScript Engine 및 V8

## 학습 목표

- 소스 코드가 실행되기까지의 과정을 설명할 수 있다.
- V8 출력 로그를 근거로 최적화 여부를 판단할 수 있다.

## 학습 범위

- [ ] Parsing과 AST
- [ ] Bytecode와 인터프리터
- [ ] JIT 컴파일
- [ ] 객체의 내부 표현
- [ ] Deoptimization

## 교재

- [`textbook.html`](./textbook.html): 22장 분량의 2주차 교재. GitHub에서는 소스만 보이므로 내려받거나 clone한 뒤 Chrome에서 직접 엽니다.

## 실습

**AST, Bytecode, 최적화 분석**

- 관련 프로젝트: [`javascript-engine`](../../experiments/javascript-engine/README.md), [`v8`](../../experiments/v8/README.md), [`ast`](../../experiments/ast/README.md)

```bash
pnpm --filter @fundamentals/v8 start src/index.js
```

## 참고 자료

- [V8 문서](https://v8.dev/docs)
- [V8 블로그](https://v8.dev/blog)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
