<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Oneul Haru (오늘 하루)

A PWA where one person (a partner) watches your study-session livestream from a cute, tamagotchi-styled home-screen app. Full plan in `plan.md`.

## Architecture
- **Next.js PWA** (this repo) — install-to-home-screen, standalone. Hosted on Vercel.
- **Owncast** (separate server) — receives RTMP from OBS, serves HLS. ~15-30s latency.
- The PWA never processes video; it embeds the Owncast player and the viewer's device only decodes/plays.

## Folder structure
- `app/` — routing only. `page.tsx` (home), `layout.tsx`, `manifest.ts` (PWA), `api/status/route.ts` (Owncast status proxy).
- `components/` — UI. `Stage.tsx` (root shell), `video/`, `room/` (offline tamagotchi), `status/`.
- `hooks/` — `useBroadcastStatus.ts` (client polling of `/api/status`).
- `lib/` — `config.ts` (env), `owncast.ts` (server status fetch + types), `auth.ts` (invite gate).

## Key invariants
- The real Owncast origin (`OWNCAST_URL`) is **server-only**. Client code talks only to `/api/status` and `NEXT_PUBLIC_EMBED_URL`.
- Broadcast online/offline is decided **solely** by polling `/api/status`; it drives the video ↔ room switch.
- Real access control lives at the video server (reverse-proxy auth). `lib/auth.ts` is a soft app-layer gate only.
- UI tone: affectionate couple/tamagotchi app, not a tech dashboard. v1 excludes chat, hearts, push.
