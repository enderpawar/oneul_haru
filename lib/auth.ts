import { config } from "./config";

export const INVITE_COOKIE = "oneul_haru_invite";

/**
 * v1 access model: one shared invite token for the single allowed viewer.
 *
 * NOTE: this is only a soft gate at the app layer. The real block must live at
 * the video server (reverse-proxy Basic Auth / token) because the PWA is
 * statically hosted and client checks are bypassable. See plan.md.
 */
export function isValidInvite(token: string | null | undefined): boolean {
  if (!config.inviteToken) return true;
  return token === config.inviteToken;
}

export function isInviteConfigured(): boolean {
  return Boolean(config.inviteToken);
}
