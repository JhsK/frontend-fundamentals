import './style.css';

const serverUrl = import.meta.env.VITE_CACHE_SERVER_URL ?? 'http://localhost:4103';
const serverLink = document.querySelector<HTMLAnchorElement>('#server-link');

if (serverLink) {
  serverLink.href = `${serverUrl}/health`;
  serverLink.textContent = serverUrl;
}

// TODO(07주차): 캐시 정책별로 브라우저 요청이 어떻게 달라지는지 비교한다.
