import { NextResponse } from "next/server";
import { checkCredentials, makeToken, SESSION_COOKIE } from "../../../../lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  const { user, password } = await req.json().catch(() => ({}));
  if (!user || !password || !checkCredentials(String(user), String(password))) {
    return NextResponse.json({ error: "Wrong username or password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, makeToken(String(user)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
  return res;
}
