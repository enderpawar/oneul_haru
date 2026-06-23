"use client";

import { useEffect, useState } from "react";
import { publicConfig } from "@/lib/publicConfig";
import type { BroadcastStatus } from "@/lib/owncast";

const INITIAL_STATUS: BroadcastStatus = {
  online: false,
  viewerCount: 0,
  lastConnectTime: null,
  checkedAt: "",
  upstreamStatus: "unconfigured",
};

export type ConnectionState = "ok" | "reconnecting" | "unconfigured";

/** Status plus a `ready` flag that flips true once the first poll resolves. */
export type BroadcastState = BroadcastStatus & {
  ready: boolean;
  connectionState: ConnectionState;
};

/**
 * Polls our own /api/status proxy on an interval. This single value drives the
 * online-video <-> offline-tamagotchi screen switch (see plan.md). `ready` lets
 * the UI show the warming-up loading screen until we actually know the state.
 */
export function useBroadcastStatus(enabled = true): BroadcastState {
  const [status, setStatus] = useState<BroadcastState>({
    ...INITIAL_STATUS,
    ready: false,
    connectionState: "unconfigured",
  });

  useEffect(() => {
    if (!enabled) return;
    let active = true;
    let failedPolls = 0;

    async function poll() {
      try {
        const res = await fetch("/api/status", { cache: "no-store" });
        if (!res.ok) throw new Error("Status request failed");
        const data = (await res.json()) as BroadcastStatus;

        if (!active) return;

        if (data.upstreamStatus === "ok") {
          failedPolls = 0;
          setStatus({ ...data, ready: true, connectionState: "ok" });
          return;
        }

        if (data.upstreamStatus === "unconfigured") {
          failedPolls = 0;
          setStatus({
            ...data,
            ready: true,
            connectionState: "unconfigured",
          });
          return;
        }

        failedPolls += 1;
        setStatus((previous) => ({
          ...(failedPolls >= 3 ? data : previous),
          checkedAt: data.checkedAt,
          upstreamStatus: data.upstreamStatus,
          ready: true,
          connectionState: "reconnecting",
        }));
      } catch {
        if (!active) return;
        failedPolls += 1;
        setStatus((previous) => ({
          ...(failedPolls >= 3 ? INITIAL_STATUS : previous),
          checkedAt: new Date().toISOString(),
          upstreamStatus: "error",
          ready: true,
          connectionState: "reconnecting",
        }));
      }
    }

    poll();
    const id = setInterval(poll, publicConfig.statusPollMs);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [enabled]);

  return status;
}
