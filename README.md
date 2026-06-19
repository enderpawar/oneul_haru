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
NEXT_PUBLIC_EMBED_URL=https://stream.example.com/embed/video
INVITE_TOKEN=change-me
NEXT_PUBLIC_STATUS_POLL_MS=12000
```

중요: Vercel 배포 환경에서 `OWNCAST_URL=http://localhost:8080`을 쓰면 안 됩니다. 그 `localhost`는 호스팅 컴퓨터가 아니라 Vercel 서버 자신을 의미합니다.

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
- 온라인이면 모니터 안에 Owncast embed를 보여주고, 오프라인이면 타마고치 방을 보여줍니다.
- iOS 자동재생 제한 때문에 라이브 상태에서도 사용자가 한 번 화면을 눌러야 영상 iframe이 붙습니다.
- `INVITE_TOKEN`은 앱 진입용 soft gate입니다. 실제 영상 접근 제한은 Cloudflare Access, Caddy/Nginx 인증, 또는 Owncast 앞단 프록시에서 처리해야 합니다.
