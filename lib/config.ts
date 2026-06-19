// Server-only environment access.
// Client code must use lib/publicConfig.ts so the real Owncast origin and invite
// token never enter the browser bundle.
export const config = {
  // Server-only: real Owncast base URL, e.g. https://live.example.com
  owncastUrl: process.env.OWNCAST_URL ?? "",
  // Shared invite secret for the single allowed viewer (soft app-layer gate)
  inviteToken: process.env.INVITE_TOKEN ?? "",
} as const;
