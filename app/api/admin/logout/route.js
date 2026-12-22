import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE } from "@/lib/adminAuth";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);

  // Submitted by a plain form, so send the browser to a page. 303 turns the POST into a GET.
  return new Response(null, { status: 303, headers: { Location: "/admin/login" } });
}
