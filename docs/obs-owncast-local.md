# OBS + Owncast Local Runbook

이 문서는 호스팅 컴퓨터에서 Owncast를 돌리고 OBS에서 송출 시작만 누르면 오늘 하루 앱이 자동으로 라이브 전환되게 하는 절차입니다.

## 1. Owncast 실행

Owncast를 호스팅 컴퓨터에서 실행합니다.

```txt
시청/관리 주소: http://localhost:8080
OBS RTMP 서버: rtmp://localhost/live
```

Owncast 관리자 화면에서 Stream Key를 확인합니다.

## 2. OBS 설정

```txt
설정 > 방송
서비스: 사용자 지정
서버: rtmp://localhost/live
스트림 키: Owncast 관리자 화면의 Stream Key
```

권장 영상 설정:

```txt
해상도: 1920x1080
FPS: 30
비트레이트: 4500-6000 Kbps
키프레임 간격: 2초
```

## 3. 앱 실행

```bash
npm run dev
```

`http://localhost:3000`을 열어 둡니다. OBS에서 방송 시작을 누르면 Owncast `/api/status`가 online으로 바뀌고, 앱이 다음 polling 때 라이브 화면으로 전환됩니다.

## 4. 외부 시청용 배포

파트너가 외부에서 보려면 `localhost`가 아니라 공개 HTTPS 주소가 필요합니다.

```txt
Cloudflare Tunnel public hostname: https://stream.example.com
Tunnel target: http://localhost:8080
```

Vercel 환경변수:

```env
OWNCAST_URL=https://stream.example.com
NEXT_PUBLIC_EMBED_URL=https://stream.example.com/embed/video
INVITE_TOKEN=원하는-초대말
NEXT_PUBLIC_STATUS_POLL_MS=12000
```
