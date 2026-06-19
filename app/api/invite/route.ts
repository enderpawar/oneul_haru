import { INVITE_COOKIE, isValidInvite } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let token = "";

  try {
    const body = (await request.json()) as { token?: unknown };
    token = typeof body.token === "string" ? body.token.trim() : "";
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (!isValidInvite(token)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const response = Response.json({ ok: true });
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.headers.append(
    "Set-Cookie",
    `${INVITE_COOKIE}=1; Path=/; HttpOnly; SameSite=Lax${secure}; Max-Age=31536000`,
  );
  return response;
}
