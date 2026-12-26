# @fundamentals/network-playground

요청 한 번에 걸리는 시간을 단계별로 나눠 분석합니다.

- 학습 문서: [05주차](../../docs/05-network/README.md)
- 주소: <http://localhost:5104>
- 실습 서버: [`@fundamentals/network-server`](../../servers/network-server/README.md)

## 실행

```bash
pnpm dev:network
```

앱과 서버가 함께 실행됩니다. 앱만 실행하려면 `pnpm --filter @fundamentals/network-playground dev`를 씁니다.

서버 주소를 바꾸려면 `.env.example`을 `.env`로 복사해 `VITE_NETWORK_SERVER_URL` 값을 고칩니다.

## 직접 구현할 것

- [ ] 요청 한 번에 걸리는 시간을 단계별로 나눠 분석한다.
