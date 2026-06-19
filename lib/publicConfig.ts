// Values intentionally exposed to browser code.
export const publicConfig = {
  embedUrl: process.env.NEXT_PUBLIC_EMBED_URL ?? "",
  statusPollMs: Number(process.env.NEXT_PUBLIC_STATUS_POLL_MS ?? 12000),
} as const;
