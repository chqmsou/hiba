"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-void px-6 text-bone">
      <div className="w-full max-w-sm rounded-sm border border-white/10 bg-card/60 p-8">
        <div className="mb-6 flex items-center gap-2 text-bloodrose">
          <Lock size={18} />
          <span className="font-terminal text-xs uppercase tracking-[0.4em]">
            Archive access
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1 block font-terminal text-[11px] uppercase tracking-widest text-bone/50"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-sm border border-white/10 bg-void px-3 py-2 font-terminal text-sm text-bone outline-none focus:border-bloodrose"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block font-terminal text-[11px] uppercase tracking-widest text-bone/50"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-sm border border-white/10 bg-void px-3 py-2 font-terminal text-sm text-bone outline-none focus:border-bloodrose"
            />
          </div>

          {error && (
            <p className="font-terminal text-xs text-bloodrose">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 rounded-sm border border-bloodrose/60 py-2 font-terminal text-xs uppercase tracking-[0.3em] text-bone transition hover:bg-bloodrose/20 disabled:opacity-40"
          >
            {loading ? "Verifying..." : "Enter"}
          </button>
        </form>
      </div>
    </main>
  );
}
