import './style.css';

const serverUrl = import.meta.env.VITE_NETWORK_SERVER_URL ?? 'http://localhost:4101';
const serverLink = document.querySelector<HTMLAnchorElement>('#server-link');

if (serverLink) {
  serverLink.href = `${serverUrl}/health`;
  serverLink.textContent = serverUrl;
}

// TODO(05주차): 요청 한 번에 걸리는 시간을 단계별로 나눠 분석한다.
