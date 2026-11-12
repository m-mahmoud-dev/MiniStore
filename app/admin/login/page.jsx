"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid password");
        setIsLoading(false);
        return;
      }

      // Reload to apply the session cookie and access admin area
      window.location.href = "/admin";
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
          <div className="mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white mb-3">
              <Lock className="size-5" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-black">Admin Login</h2>
            <p className="text-sm text-gray-500">
              Sign in to manage your store.
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg bg-red-50 p-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 size-4 text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-black">
                Admin Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-xs text-gray-400 text-center">
            Simple admin authentication for development only. Not for production use.
          </p>
        </div>

        <div className="mt-6 flex justify-center">
          <Link href="/" className="text-sm text-gray-500 hover:text-black transition-colors">
            ← Return to store
          </Link>
        </div>
      </div>
    </div>
  );
}
