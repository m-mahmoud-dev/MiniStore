import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/adminAuth";

export default function AdminLayout({ children }) {
  // Skip auth redirect during static build prerendering.
  // Auth is enforced at request time via cookies().
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return <>{children}</>;
  }

  if (!requireAdmin()) {
    redirect("/admin/login");
  }

  return (
    <div className="flex flex-col h-full">
      <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
        <div className="container flex items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-black text-white font-bold text-xs">
              M
            </span>
            <span className="font-bold text-lg tracking-tight">MiniStore Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <form
              action="/api/admin/logout"
              method="POST"
              className="inline"
            >
              <button className="inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 border border-transparent bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-black">
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </nav>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:w-64 flex-col border-r border-gray-100 bg-white">
          <div className="p-6 space-y-4">
            <a
              href="/admin"
              className="flex items-center gap-3 px-4 py-3 rounded-lg bg-black text-white font-medium"
            >
              Dashboard
            </a>
            <a
              href="/admin/products"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
            >
              Products
            </a>
            <a
              href="/admin/orders"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
            >
              Orders
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="container section">{children}</div>
        </main>
      </div>
    </div>
  );
}
