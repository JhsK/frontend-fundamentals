# 07주차: 브라우저 캐시 및 CDN

## 학습 목표

- 리소스 성격에 맞는 캐시 정책을 고르고 이유를 설명할 수 있다.
- 캐시 사용 여부를 네트워크 기록으로 확인할 수 있다.

## 학습 범위

- [ ] Cache-Control
- [ ] ETag와 Last-Modified
- [ ] 재검증
- [ ] 브라우저 캐시와 공유 캐시
- [ ] CDN

## 실습

**캐시 정책별 동작 비교**

- 관련 프로젝트: [`cache-playground`](../../apps/cache-playground/README.md), [`cache-server`](../../servers/cache-server/README.md)

```bash
pnpm dev:cache
```

## 참고 자료

- [MDN: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
- [RFC 9111: HTTP Caching](https://www.rfc-editor.org/rfc/rfc9111.html)

## 진행 체크리스트

- [ ] 학습 전 궁금한 점을 [questions.md](./questions.md)에 적기
- [ ] 개념을 공부하고 [concepts.md](./concepts.md)에 정리하기
- [ ] 가설을 먼저 적고 실습하기
- [ ] 결과를 [experiments.md](./experiments.md)에 기록하기
- [ ] 이해도 검증 질문에 자료 없이 답하기
- [ ] [retrospective.md](./retrospective.md) 작성하기
- [ ] 루트 README의 진행 상황 갱신하기
