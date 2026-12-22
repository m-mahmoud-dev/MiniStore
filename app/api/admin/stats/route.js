import { rejectNonAdmin } from "@/lib/adminAuth";
import { getAdminStats } from "@/lib/adminStats";

export async function GET() {
  const rejected = await rejectNonAdmin();
  if (rejected) return rejected;

  try {
    return Response.json(await getAdminStats());
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return Response.json(
      { error: "Failed to fetch admin stats" },
      { status: 500 }
    );
  }
}
