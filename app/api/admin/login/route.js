import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, createAdminSession, isAdminPassword } from "@/lib/adminAuth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { password } = body;

    if (!password) {
      return Response.json({ error: "Password is required" }, { status: 400 });
    }

    if (!process.env.ADMIN_PASSWORD) {
      return Response.json(
        { error: "Admin password not configured" },
        { status: 500 }
      );
    }

    if (!isAdminPassword(password)) {
      return Response.json({ error: "Invalid admin password" }, { status: 401 });
    }

    const session = createAdminSession();
    const cookieStore = await cookies();
    cookieStore.set(ADMIN_SESSION_COOKIE, session.value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: session.maxAge,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Admin login error:", error);
    return Response.json({ error: "Login failed" }, { status: 500 });
  }
}
