import { cookies } from "next/headers";
import { Stage } from "@/components/Stage";
import { INVITE_COOKIE, isInviteConfigured } from "@/lib/auth";

export default async function Home() {
  const cookieStore = await cookies();
  const hasInvite = cookieStore.get(INVITE_COOKIE)?.value === "1";

  return <Stage initialAuthorized={!isInviteConfigured() || hasInvite} />;
}
