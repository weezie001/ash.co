// Signed-cookie session for the single admin profile. HMAC(user.exp) with SESSION_SECRET.
import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "ashco_session";

function secret() {
  return process.env.SESSION_SECRET || "dev-secret-change-me";
}

function sign(payload) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function makeToken(user) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7; // 7 days
  const payload = `${user}.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token) {
  if (!token) return null;
  // Parse from the right: the signature (base64url) and exp (digits) never contain
  // dots, but the username can (e.g. "ash.co.admin"), so rejoin everything before them.
  const parts = token.split(".");
  if (parts.length < 3) return null;
  const sig = parts.pop();
  const exp = parts.pop();
  const user = parts.join(".");
  const payload = `${user}.${exp}`;
  const expected = sign(payload);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  if (Number(exp) < Date.now()) return null;
  return { user };
}

export async function getSession() {
  const jar = await cookies();
  return verifyToken(jar.get(COOKIE)?.value);
}

export function checkCredentials(user, password) {
  const U = process.env.ADMIN_USER || "ash";
  const P = process.env.ADMIN_PASSWORD || "";
  if (!P) return false;
  const ok =
    user === U &&
    password.length === P.length &&
    crypto.timingSafeEqual(Buffer.from(password), Buffer.from(P));
  return ok;
}

export const SESSION_COOKIE = COOKIE;
