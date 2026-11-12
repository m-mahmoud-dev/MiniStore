import { cookies } from "next/headers";

const ADMIN_SESSION_COOKIE = "admin_session";

/**
 * Simple admin authentication for development.
 *
 * Limitations (documented for developers):
 * - Uses a single shared admin password from the ADMIN_PASSWORD env variable.
 * - Session is a simple cookie, suitable only for development.
 * - No role-based access, no password hashing beyond the cookie secret.
 * - Do NOT use this in production without replacing with a proper auth system.
 */
export function isAdmin() {
  try {
    const cookieStore = cookies();
    const session = cookieStore.get(ADMIN_SESSION_COOKIE);
    return session ? session.value === "authenticated" : false;
  } catch (error) {
    // During static build prerendering, cookies() is unavailable.
    // Allow the build to proceed; auth is enforced at request time.
    return false;
  }
}

export function requireAdmin() {
  return isAdmin();
}

export { ADMIN_SESSION_COOKIE };
