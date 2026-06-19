import { fetchOwncastStatus } from "@/lib/owncast";

// Broadcast status is volatile; always run dynamically and never cache.
export const dynamic = "force-dynamic";

/**
 * Public proxy for broadcast status. Hides the Owncast origin and is the single
 * source the client polls to switch between live video and the offline room.
 */
export async function GET() {
  const status = await fetchOwncastStatus();
  return Response.json(status);
}
