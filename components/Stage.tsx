"use client";

import { useEffect, useRef, useState } from "react";
import { useBroadcastStatus } from "@/hooks/useBroadcastStatus";
import { PhoneFrame } from "@/components/PhoneFrame";
import { GateScreen } from "@/components/gate/GateScreen";
import { LoadingScreen } from "@/components/LoadingScreen";
import { RoomScene } from "@/components/room/RoomScene";

const MIN_LOADING_MS = 2200;

/**
 * Root experience shell and screen state machine:
 * gate -> loading -> room. Broadcast online/offline is driven only by
 * /api/status polling. Tap-to-play satisfies iOS autoplay restrictions.
 */
export function Stage({ initialAuthorized }: { initialAuthorized: boolean }) {
  const [entered, setEntered] = useState(initialAuthorized);
  const [warmedUp, setWarmedUp] = useState(initialAuthorized);
  const [playedSession, setPlayedSession] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const warmTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { online, lastConnectTime, ready, connectionState } =
    useBroadcastStatus(entered);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  function enter() {
    setEntered(true);
    warmTimer.current = setTimeout(() => setWarmedUp(true), MIN_LOADING_MS);
  }

  useEffect(() => {
    return () => {
      if (warmTimer.current) clearTimeout(warmTimer.current);
    };
  }, []);

  const sessionKey = lastConnectTime ?? "live";
  const playing = online && playedSession === sessionKey;
  const inRoom = entered && warmedUp && ready;

  return (
    <main
      style={{
        minHeight: "100dvh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "28px 15px",
        background:
          "radial-gradient(circle at 50% 46%, rgba(236,234,229,.92), rgba(229,226,219,.98) 45%, #e5e2db 100%)",
      }}
    >
      <PhoneFrame>
        {!entered ? (
          <GateScreen onEnter={enter} />
        ) : !inRoom ? (
          <LoadingScreen />
        ) : (
          <RoomScene
            online={online}
            connectionState={connectionState}
            playing={playing}
            onPlay={() => setPlayedSession(sessionKey)}
            studyLabel={studyLabel(lastConnectTime, now)}
            awayLabel={awayLabel(lastConnectTime, now)}
          />
        )}
      </PhoneFrame>
    </main>
  );
}

function studyLabel(from: string | null, now: number): string {
  const ms = elapsed(from, now);
  if (ms === null) return "공부 중";
  const h = Math.floor(ms / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  return h > 0 ? `${h}시간 ${m}분` : `${m}분`;
}

function awayLabel(from: string | null, now: number): string {
  const ms = elapsed(from, now);
  if (ms === null) return "잠시 자리 비움";
  const min = Math.floor(ms / 60_000);
  if (min < 1) return "방금 전";
  if (min < 60) return `${min}분 전`;
  return `${Math.floor(min / 60)}시간 전`;
}

function elapsed(from: string | null, now: number): number | null {
  if (!from) return null;
  const t = new Date(from).getTime();
  if (Number.isNaN(t)) return null;
  const d = now - t;
  return d >= 0 ? d : null;
}
