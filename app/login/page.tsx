"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const params = useSearchParams();
  const next = useMemo(() => params.get("next") || "/studio", [params]);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      if (!res.ok) {
        setError("Wrong password.");
        return;
      }
      window.location.href = next;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/40">
        <h2 className="text-xl font-semibold">Admin login</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Studio is private. Log in to publish and syndicate.
        </p>

        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-fuchsia-500/70 dark:border-slate-700 dark:bg-slate-950"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="inline-flex h-10 items-center rounded-md bg-fuchsia-600 px-4 text-sm font-medium text-white hover:bg-fuchsia-500 disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>
      </section>
    </div>
  );
}

