import { createClient } from "@/lib/supabase/client";
import { AnswersMap } from "@/types";
import { TOTAL_QUESTIONS } from "@/lib/questions";

export interface ResponseRow {
  question_1: string | null;
  question_2: string | null;
  question_3: string | null;
  question_4: string | null;
  question_5: string | null;
  question_6: string | null;
  question_7: string | null;
  question_8: string | null;
  question_9: string | null;
  question_10: string | null;
}

export function answersToRow(answers: AnswersMap): ResponseRow {
  const row = {} as ResponseRow;
  for (let i = 1; i <= TOTAL_QUESTIONS; i++) {
    const key = `question_${i}` as keyof ResponseRow;
    row[key] = answers[i]?.optionLabel ?? null;
  }
  return row;
}

export async function saveCompletedJourney(
  answers: AnswersMap
): Promise<{ ok: boolean; error?: string }> {
  try {
    const supabase = createClient();
    const row = answersToRow(answers);
    const { error } = await supabase.from("responses").insert(row);
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
