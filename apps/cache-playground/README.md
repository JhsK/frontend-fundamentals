# @fundamentals/cache-playground

캐시 정책에 따라 브라우저 요청이 어떻게 달라지는지 비교합니다.

- 학습 문서: [07주차](../../docs/07-cache/README.md)
- 주소: <http://localhost:5106>
- 실습 서버: [`@fundamentals/cache-server`](../../servers/cache-server/README.md)

## 실행

```bash
pnpm dev:cache
```

앱과 서버가 함께 실행됩니다. 앱만 실행하려면 `pnpm --filter @fundamentals/cache-playground dev`를 씁니다.

서버 주소를 바꾸려면 `.env.example`을 `.env`로 복사해 `VITE_CACHE_SERVER_URL` 값을 고칩니다.

## 직접 구현할 것

- [ ] 캐시 정책별로 브라우저 요청이 어떻게 달라지는지 비교한다.
