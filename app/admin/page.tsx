import { createClient } from "@/lib/supabase/server";
import { ResponsesTable } from "@/components/admin/ResponsesTable";
import { LogoutButton } from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("responses")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-void px-6 py-10 text-bone sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="font-terminal text-[11px] uppercase tracking-[0.4em] text-bloodrose/70">
              Broken Love — Hiba
            </p>
            <h1 className="mt-1 font-display text-2xl text-bone">
              Recovered archive entries
            </h1>
          </div>
          <LogoutButton />
        </div>

        {error && (
          <p className="font-terminal text-sm text-bloodrose">
            Could not load responses: {error.message}
          </p>
        )}

        {!error && <ResponsesTable initialRows={data ?? []} />}
      </div>
    </main>
  );
}
