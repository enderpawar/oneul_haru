# Oneul Haru PWA 방송 앱 계획

## Summary

- 새 프로젝트로 `Oneul Haru` PWA를 만든다. 현재 `oneul_haru` 폴더는 비어 있고 Git 프로젝트도 아니다.
- 첫 버전 목표는 "연인이 휴대폰 홈 화면에 설치한 귀여운 앱에서, 내가 방송을 켜면 공부하는 모습을 볼 수 있는 것"이다.
- 추천 구조는 `Next.js PWA + Owncast 영상 서버 + OBS 송출`이다.
- Owncast는 RTMP 송출과 웹 임베드를 지원하고, PWA는 HTTPS와 manifest로 홈 화면 설치가 가능하다.
- 단, Owncast는 HLS 기반이라 영상에 약 15~30초 지연이 있다. 감성 상태(공부 중/자리 비움)는 빠르게 표시하고, 영상은 "거의 실시간"으로 기대치를 잡는다.

## Key Changes

- `Next.js` 앱을 새로 스캐폴딩하고 PWA 설정을 추가한다.
- `app/manifest.ts`로 앱 이름, 아이콘, 테마 색상, standalone 표시 설정을 구성한다.
- 모바일 우선 화면으로 구성한다.
  - 온라인일 때 영상 표시
  - 오프라인일 때 다마고치풍 방/캐릭터 상태 표시
- 방송 켜짐/꺼짐 상태는 Owncast `/api/status`(`online: true/false`, 시청자 수, 마지막 송출 시각)를 주기적으로 폴링해서 판단한다.
  - 폴링 주기는 10~15초 정도로 시작
  - 이 상태값이 온라인 영상 ↔ 오프라인 다마고치 화면 전환의 단일 기준
- 영상은 앱이 직접 처리하지 않는다.
  - 내 컴퓨터에서 OBS 또는 유사 송출 도구로 Owncast 서버에 RTMP 송출 (인코딩 부하는 내 PC가 부담)
  - PWA는 Owncast의 `/embed/video` 또는 HLS 플레이어를 감싸서 표시
  - 연인 기기에서는 디코딩/재생만 하도록 해서 연산 부담을 낮게 유지
- 접근은 "초대 1명만" 기준으로 설계한다.
  - 진짜 접근 차단은 영상 서버(Owncast/리버스 프록시) 레벨에서 한다. PWA는 정적 호스팅이라 클라이언트 사이드 PIN/토큰 검증은 우회 가능하므로 보조 수단으로만 본다.
  - 권장: Caddy/Nginx 리버스 프록시에서 토큰 또는 Basic Auth로 Owncast를 보호
  - HLS 특성상 영상 세그먼트 URL은 브라우저 네트워크 탭에 노출된다. "원본 주소 완전 비노출"은 불가능하므로, "1명만 아는 비공개 URL + 서버 인증" 수준으로 기대치를 잡는다.
  - 앱 UI에서는 인증된 사용자만 방송 화면으로 진입시키되, 실제 영상 접근 권한은 서버가 최종 통제
- UI 방향은 테크 대시보드가 아니라 연인 앱/다마고치 느낌으로 만든다.
  - 작은 방, 책상, 공부 상태, "오늘 하루 켜짐/잠시 자리 비움" 같은 감성적 상태 표현
  - 영상은 큰 플레이어가 아니라 휴대폰 속 작은 창/캐릭터 공간처럼 배치
  - 첫 버전에는 채팅, 하트, 푸시 알림은 제외

## Project Structure

Next.js 16 App Router, TypeScript, Tailwind v4. 권장 전략 중 "프로젝트 파일을 루트 최상위 폴더에 두기"를 사용한다 (`app/`은 라우팅 전용).

```
app/
  layout.tsx              # 루트 레이아웃 + 메타데이터/manifest/themeColor
  page.tsx                # 홈: <Stage/> 렌더
  manifest.ts             # PWA manifest → /manifest.webmanifest
  globals.css
  api/
    status/route.ts       # Owncast /api/status 프록시 (origin 숨김)
components/
  Stage.tsx               # 루트 셸: 온라인 영상 ↔ 오프라인 방 전환
  video/VideoStage.tsx    # Owncast 임베드 래퍼 (재생만)
  room/RoomScene.tsx      # 오프라인 다마고치 방 (placeholder)
  status/StatusBadge.tsx  # 감성 상태 문구
hooks/
  useBroadcastStatus.ts   # /api/status 폴링 (client)
lib/
  config.ts               # 환경변수 중앙 접근
  owncast.ts              # 서버 상태 fetch + 타입
  auth.ts                 # 초대 토큰 게이트 (soft, 보조)
public/icons/             # PWA 아이콘 (icon-192/512/512-maskable, TODO)
.env.example              # 환경변수 템플릿
CLAUDE.md / AGENTS.md     # 에이전트용 프로젝트 컨텍스트
```

- 환경변수: `OWNCAST_URL`(서버 전용), `NEXT_PUBLIC_EMBED_URL`, `INVITE_TOKEN`, `NEXT_PUBLIC_STATUS_POLL_MS`. 실제 값은 `.env.local`에 두고 커밋하지 않는다.
- 스캐폴딩/타입체크/프로덕션 빌드까지 통과 확인 완료. 남은 건 실제 UI 아트와 인증/임베드 연결.

## Hosting Approach

- PWA는 Vercel 또는 유사 정적/Next.js 호스팅에 배포한다.
- 영상 서버 위치 (결정 필요):
  - 집 PC: 무료지만 PC가 꺼지면 서버도 꺼짐, 공유기 포트포워딩 + DDNS 필요, 가용성 낮음
  - 소형 VPS: 월 $5~6, 안정적, 도메인/HTTPS 설정 쉬움 → **VPS 추천**
- 보안 수준 (결정 필요):
  - 연인 1명 대상이면 리버스 프록시 Basic Auth + 비공개 URL로 충분
- 필수 조건:
  - PWA와 Owncast 모두 HTTPS로 제공
  - OBS 송출(RTMP) 키는 기본값에서 반드시 변경
  - 모바일 안정성을 위해 우선 `720p 30fps`, 약 `2500-3000kbps`부터 시작
- 운영 비용/현실: VPS 월정액, 도메인 비용, 송출 PC 가동 시간이 곧 방송 가능 시간임을 감안

## Test Plan

- 모바일 설치 테스트:
  - iPhone/Android에서 홈 화면 설치 가능 여부 확인
  - standalone 모드에서 주소창 없이 실행되는지 확인
- 방송 테스트:
  - OBS에서 Owncast RTMP로 송출
  - `/api/status` 폴링으로 PWA의 온라인/오프라인 상태가 올바르게 바뀌는지 확인 (방송 시작/종료 시 전환 지연 포함)
  - LTE/5G 환경에서 버퍼링과 발열 확인
  - HLS 지연(약 15~30초)이 감성적으로 거슬리지 않는지 확인
  - iOS Safari standalone PWA에서 영상 재생 확인: `playsinline` 필수, 자동재생 제한으로 "탭하여 재생" 흐름이 필요할 수 있음
- 보안 테스트:
  - 인증(프록시 Basic Auth/토큰) 없이 영상 서버에 직접 접근하면 막히는지 확인 (서버 레벨 차단이 실제로 동작하는지)
  - 비공개 URL/인증 정보 없이 PWA 방송 화면 진입이 막히는지 확인
  - OBS 송출(RTMP) 키가 클라이언트나 PWA 코드에 노출되지 않는지 확인
- UI 테스트:
  - 작은 화면에서 영상, 상태 문구, 버튼이 겹치지 않는지 확인
  - 방송 꺼짐 상태도 귀엽고 자연스럽게 보이는지 확인

## Assumptions

- 첫 버전은 "쉬운 구축"을 우선한다.
- 시청자는 연인 1명이다.
- 첫 출시 범위는 `라이브 영상 + 귀여운 PWA UI + 비공개 접근`이다.
- 푸시 알림, 하트/응원, 채팅, WebRTC 저지연 방송은 v2 후보로 남긴다.

## References

- Owncast embed documentation: <https://owncast.online/docs/embed/>
- Owncast broadcasting documentation: <https://owncast.online/docs/broadcasting/>
- Next.js PWA guide: <https://nextjs.org/docs/app/guides/progressive-web-apps>
