// Values intentionally exposed to browser code.
const statusPollMs = Number(process.env.NEXT_PUBLIC_STATUS_POLL_MS ?? 12000);

export const publicConfig = {
  embedUrl: process.env.NEXT_PUBLIC_EMBED_URL ?? "",
  statusPollMs:
    Number.isFinite(statusPollMs) && statusPollMs > 0 ? statusPollMs : 12000,
} as const;
