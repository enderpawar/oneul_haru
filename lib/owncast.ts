import { config } from "./config";

/** Normalized broadcast status, shared between the proxy route and the client. */
export interface BroadcastStatus {
  online: boolean;
  viewerCount: number;
  lastConnectTime: string | null;
}

const OFFLINE: BroadcastStatus = {
  online: false,
  viewerCount: 0,
  lastConnectTime: null,
};

/**
 * Fetch live status from Owncast's GET /api/status.
 * Server-side only so the Owncast origin stays hidden from the client; the
 * browser reaches this indirectly through /api/status. See plan.md.
 */
export async function fetchOwncastStatus(): Promise<BroadcastStatus> {
  if (!config.owncastUrl) return OFFLINE;
  try {
    const res = await fetch(`${config.owncastUrl}/api/status`, {
      cache: "no-store", // status is volatile; never cache
    });
    if (!res.ok) return OFFLINE;
    const data = (await res.json()) as Partial<{
      online: boolean;
      viewerCount: number;
      lastConnectTime: string | null;
    }>;
    return {
      online: Boolean(data.online),
      viewerCount: data.viewerCount ?? 0,
      lastConnectTime: data.lastConnectTime ?? null,
    };
  } catch {
    return OFFLINE;
  }
}
