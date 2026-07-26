"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { formatDateTime } from "@/utils/format";
import { QUESTIONS } from "@/lib/questions";
import { ResponseRow } from "@/lib/responses";

interface Row extends ResponseRow {
  id: string;
  created_at: string;
}

export function ResponsesTable({ initialRows }: { initialRows: Row[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return initialRows;
    const q = query.toLowerCase();
    return initialRows.filter((row) =>
      Object.values(row).some((value) =>
        String(value ?? "").toLowerCase().includes(q)
      )
    );
  }, [initialRows, query]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 rounded-sm border border-white/10 bg-card/50 px-3 py-2 sm:max-w-xs">
        <Search size={14} className="text-bone/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search responses"
          className="w-full bg-transparent font-terminal text-sm text-bone outline-none placeholder:text-bone/30"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="font-terminal text-sm text-bone/40">
          No entries recovered yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-sm border border-white/10">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-card/60">
                <th className="whitespace-nowrap px-4 py-3 font-terminal text-[11px] uppercase tracking-widest text-bone/50">
                  Recovered at
                </th>
                {QUESTIONS.map((q) => (
                  <th
                    key={q.id}
                    className="whitespace-nowrap px-4 py-3 font-terminal text-[11px] uppercase tracking-widest text-bone/50"
                  >
                    Q{q.id}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-white/5 transition hover:bg-card/40"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-terminal text-xs text-bone/60">
                    {formatDateTime(row.created_at)}
                  </td>
                  {QUESTIONS.map((q) => {
                    const key = `question_${q.id}` as keyof ResponseRow;
                    return (
                      <td
                        key={q.id}
                        className="px-4 py-3 font-display text-sm text-bone"
                      >
                        {row[key] ?? "—"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
