export function App() {
  return (
    <>
      <header>
        <p>06주차</p>
        <h1>Server-Sent Events</h1>
        <p>SSE 연결과 종료, 연결이 끊긴 뒤의 복구 과정을 관찰합니다.</p>
        <p>
          실습 서버: <a href={`${serverUrl}/health`}>{serverUrl}</a>
        </p>
      </header>
      <main>
        <section aria-labelledby="experiment-heading">
          <h2 id="experiment-heading">실험</h2>
          {/* TODO(06주차): SSE 연결, 종료, 복구 과정을 화면에서 관찰한다. */}
          <p>아직 작성한 실험이 없습니다.</p>
        </section>
      </main>
    </>
  );
}

const serverUrl = import.meta.env.VITE_SSE_SERVER_URL ?? 'http://localhost:4102';
