"use client";

import { useEffect, useState } from "react";
import { publicConfig } from "@/lib/publicConfig";
import type { BroadcastStatus } from "@/lib/owncast";

const OFFLINE: BroadcastStatus = {
  online: false,
  viewerCount: 0,
  lastConnectTime: null,
};

/** Status plus a `ready` flag that flips true once the first poll resolves. */
export type BroadcastState = BroadcastStatus & { ready: boolean };

/**
 * Polls our own /api/status proxy on an interval. This single value drives the
 * online-video <-> offline-tamagotchi screen switch (see plan.md). `ready` lets
 * the UI show the warming-up loading screen until we actually know the state.
 */
export function useBroadcastStatus(enabled = true): BroadcastState {
  const [status, setStatus] = useState<BroadcastState>({
    ...OFFLINE,
    ready: false,
  });

  useEffect(() => {
    if (!enabled) return;
    let active = true;

    async function poll() {
      try {
        const res = await fetch("/api/status", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as BroadcastStatus;
        if (active) setStatus({ ...data, ready: true });
      } catch {
        if (active) setStatus({ ...OFFLINE, ready: true });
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
