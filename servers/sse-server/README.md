# @fundamentals/sse-server

06주차 실습용 서버입니다. Node.js 내장 모듈만 사용하며, 지금은 `GET /health`만 응답합니다.

- 학습 문서: [06주차](../../docs/06-http-sse/README.md)
- 연결된 앱: [`@fundamentals/sse-playground`](../../apps/sse-playground/README.md)
- 주소: <http://localhost:4102/health>

## 실행

```bash
pnpm dev:sse                                # 앱과 함께 실행
pnpm --filter @fundamentals/sse-server dev      # 서버만 실행, 저장하면 재시작
pnpm --filter @fundamentals/sse-server test
```

주소를 바꾸려면 `.env.example`을 `.env`로 복사해 `HOST`와 `PORT`를 고칩니다. 앱의 `.env`도 함께 맞춥니다.

CORS 헤더는 보내지 않습니다. 앱과 서버의 origin이 다르므로 앱에서 요청하려면 CORS를 직접 처리해야 합니다.

## 직접 구현할 것

- [ ] SSE 연결, 종료, 재연결 실험용 API
- [ ] HTTP 버전 비교 실험용 API
