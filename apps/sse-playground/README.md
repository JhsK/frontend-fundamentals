# @fundamentals/sse-playground

SSE 연결과 종료, 연결이 끊긴 뒤의 복구 과정을 관찰합니다.

- 학습 문서: [06주차](../../docs/06-http-sse/README.md)
- 주소: <http://localhost:5105>
- 실습 서버: [`@fundamentals/sse-server`](../../servers/sse-server/README.md)

## 실행

```bash
pnpm dev:sse
```

앱과 서버가 함께 실행됩니다. 앱만 실행하려면 `pnpm --filter @fundamentals/sse-playground dev`를 씁니다.

서버 주소를 바꾸려면 `.env.example`을 `.env`로 복사해 `VITE_SSE_SERVER_URL` 값을 고칩니다.

## 직접 구현할 것

- [ ] SSE 연결, 종료, 복구 과정을 화면에서 관찰한다.
