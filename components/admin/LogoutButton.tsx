"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 rounded-sm border border-white/10 px-4 py-2 font-terminal text-xs uppercase tracking-widest text-bone/60 transition hover:border-bloodrose/50 hover:text-bone"
    >
      <LogOut size={14} />
      Sign out
    </button>
  );
}
