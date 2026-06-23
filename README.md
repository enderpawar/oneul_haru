# Oneul Haru

오늘 하루는 한 명의 파트너가 공부 방송을 지켜보는 작은 PWA입니다.
OBS가 Owncast로 송출을 시작하면 앱은 `/api/status`를 polling해서 자동으로 라이브 화면으로 전환합니다.

## Stack

- Next.js 16 App Router
- React 19
- Tailwind CSS v4
- Owncast embed + OBS RTMP

## Local Owncast Setup

호스팅 컴퓨터에서 Owncast를 실행하고, OBS에서 아래 값으로 설정하면 됩니다.

```txt
OBS 서비스: 사용자 지정
OBS 서버: rtmp://localhost/live
OBS 스트림 키: Owncast 관리자 화면의 Stream Key
Owncast 시청 화면: http://localhost:8080
앱 로컬 주소: http://localhost:3000
```

로컬 테스트용 `.env.local`은 이 저장소에 만들어져 있습니다.

```env
OWNCAST_URL=http://localhost:8080
OWNCAST_STATUS_TIMEOUT_MS=4000
NEXT_PUBLIC_EMBED_URL=http://localhost:8080/embed/video
INVITE_TOKEN=
NEXT_PUBLIC_STATUS_POLL_MS=5000
```

이 상태에서는 같은 컴퓨터에서 Owncast와 Next.js를 같이 띄우고, OBS에서 송출 시작만 누르면 앱이 자동으로 방송 상태를 감지합니다.

## Production Setup

파트너가 외부에서 보려면 호스팅 컴퓨터의 Owncast를 HTTPS 공개 주소로 열어야 합니다. 추천 흐름은 Cloudflare Tunnel입니다.

```txt
https://stream.example.com -> http://localhost:8080
```

Vercel 환경변수는 공개 주소로 설정합니다.

```env
OWNCAST_URL=https://stream.example.com
OWNCAST_STATUS_TIMEOUT_MS=4000
NEXT_PUBLIC_EMBED_URL=https://stream.example.com/embed/video
INVITE_TOKEN=change-me
NEXT_PUBLIC_STATUS_POLL_MS=12000
```

중요: Vercel 배포 환경에서 `OWNCAST_URL=http://localhost:8080`을 쓰면 안 됩니다. 그 `localhost`는 호스팅 컴퓨터가 아니라 Vercel 서버 자신을 의미합니다.

영상 URL 보안도 별도로 설정해야 합니다. `NEXT_PUBLIC_EMBED_URL`은 브라우저에 노출되는 공개 embed 주소이므로, 실제 시청 차단은 Cloudflare Access, Caddy/Nginx Basic Auth, 또는 Owncast 앞단 reverse proxy에서 처리합니다. 앱의 `INVITE_TOKEN`은 친근한 진입 화면용 soft gate일 뿐입니다.

## Run

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## Build

```bash
npm run lint
npm run build
```

## OBS Recommended Settings

다이소 FHD 웹캠 기준 시작값입니다.

```txt
해상도: 1920x1080
FPS: 30
비트레이트: 4500-6000 Kbps
키프레임 간격: 2초
인코더: 하드웨어 인코더 우선
오디오 비트레이트: 128 Kbps
```

끊기면 먼저 비트레이트를 `3500 Kbps`로 낮추고, 그래도 불안정하면 `1280x720 30fps`로 낮춥니다.

## Behavior

- 방송 상태는 `/api/status`만 보고 판단합니다.
- `/api/status`는 서버에서 Owncast `/api/status`를 호출하므로 실제 `OWNCAST_URL`은 브라우저에 노출되지 않습니다.
- Owncast status 호출이 잠깐 실패하면 바로 오프라인으로 바꾸지 않고 재연결 상태를 먼저 보여줍니다.
- 온라인이면 모니터 안에 Owncast embed를 보여주고, 오프라인이면 타마고치 방을 보여줍니다.
- iOS 자동재생 제한 때문에 라이브 상태에서도 사용자가 한 번 화면을 눌러야 영상 iframe이 붙습니다.
- 이 앱은 P2P/E2EE 스트리밍이 아니라 Owncast 기반 비공개 중계형 스트리밍입니다.

## User Test Checklist

사용자가 실제 기기와 방송 장비에서 확인할 항목입니다.

- OBS 방송 시작 후 앱이 다음 polling 때 라이브 화면으로 전환되는지 확인합니다.
- OBS 방송 종료 후 앱이 오프라인 방으로 자연스럽게 돌아오는지 확인합니다.
- Owncast 서버를 잠시 중단했을 때 재연결 문구가 먼저 보이는지 확인합니다.
- iPhone/Android에서 홈 화면에 설치한 PWA로 접속해 첫 탭 후 영상이 재생되는지 확인합니다.
- LTE/5G 환경에서 30분 이상 시청하며 버퍼링, 발열, 배터리 소모를 확인합니다.
- 인증 없이 `https://stream.example.com/embed/video` 또는 HLS URL에 직접 접근했을 때 차단되는지 확인합니다.
