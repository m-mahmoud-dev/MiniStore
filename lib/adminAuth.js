import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_SECONDS = 60 * 60 * 24; // 24 hours

/**
 * Simple admin authentication for a learning project.
 *
 * - One shared admin password, read from the ADMIN_PASSWORD env variable.
 * - The session cookie holds an expiry time signed with that password, so it
 *   cannot be made up by a visitor, and changing the password ends all sessions.
 * - No user accounts, roles or login rate limiting. Use a full auth system
 *   before running a real store.
 */
function sign(value) {
  return createHmac("sha256", process.env.ADMIN_PASSWORD).update(value).digest("hex");
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
}

export function isAdminPassword(password) {
  return safeEqual(password, process.env.ADMIN_PASSWORD);
}

export function createAdminSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return { value: `${expires}.${sign(expires)}`, maxAge: SESSION_SECONDS };
}

export async function isAdmin() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const cookieStore = await cookies();
  const [expires, signature] = (cookieStore.get(ADMIN_SESSION_COOKIE)?.value ?? "").split(".");
  if (!expires || !signature) return false;
  return safeEqual(signature, sign(expires)) && Number(expires) > Date.now();
}

/** For API routes: returns a 401 response to send back, or null for an admin. */
export async function rejectNonAdmin() {
  if (await isAdmin()) return null;
  return Response.json({ error: "Admin login required" }, { status: 401 });
}

export { ADMIN_SESSION_COOKIE };
