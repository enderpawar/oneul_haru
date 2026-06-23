import { config } from "./config";

/** Normalized broadcast status, shared between the proxy route and the client. */
export interface BroadcastStatus {
  online: boolean;
  viewerCount: number;
  lastConnectTime: string | null;
  checkedAt: string;
  upstreamStatus: "ok" | "timeout" | "error" | "unconfigured";
}

function status(
  upstreamStatus: BroadcastStatus["upstreamStatus"],
  values: Partial<Omit<BroadcastStatus, "checkedAt" | "upstreamStatus">> = {},
): BroadcastStatus {
  return {
    online: values.online ?? false,
    viewerCount: values.viewerCount ?? 0,
    lastConnectTime: values.lastConnectTime ?? null,
    checkedAt: new Date().toISOString(),
    upstreamStatus,
  };
}

/**
 * Fetch live status from Owncast's GET /api/status.
 * Server-side only so the Owncast origin stays hidden from the client; the
 * browser reaches this indirectly through /api/status. See plan.md.
 */
export async function fetchOwncastStatus(): Promise<BroadcastStatus> {
  if (!config.owncastUrl) return status("unconfigured");

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    config.owncastStatusTimeoutMs,
  );

  try {
    const res = await fetch(`${config.owncastUrl}/api/status`, {
      cache: "no-store", // status is volatile; never cache
      signal: controller.signal,
    });
    if (!res.ok) return status("error");
    const data = (await res.json()) as Partial<{
      online: boolean;
      viewerCount: number;
      lastConnectTime: string | null;
    }>;
    return status("ok", {
      online: Boolean(data.online),
      viewerCount: data.viewerCount ?? 0,
      lastConnectTime: data.lastConnectTime ?? null,
    });
  } catch (error) {
    return status(
      error instanceof DOMException && error.name === "AbortError"
        ? "timeout"
        : "error",
    );
  } finally {
    clearTimeout(timeout);
  }
}
