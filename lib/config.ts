// Server-only environment access.
// Client code must use lib/publicConfig.ts so the real Owncast origin and invite
// token never enter the browser bundle.
export const config = {
  // Server-only: real Owncast base URL, e.g. https://live.example.com
  owncastUrl: process.env.OWNCAST_URL ?? "",
  // Server-only: maximum time to wait for Owncast status before reporting retry state.
  owncastStatusTimeoutMs: numberFromEnv(
    process.env.OWNCAST_STATUS_TIMEOUT_MS,
    4000,
  ),
  // Shared invite secret for the single allowed viewer (soft app-layer gate)
  inviteToken: process.env.INVITE_TOKEN ?? "",
} as const;

function numberFromEnv(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}
