import { Question } from "@/types";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    slug: "chemsou",
    prompt: "💔 Do you miss your Chemsou?",
    options: [
      { id: "a", label: "❤️ Yes, I still think about him" },
      { id: "b", label: "🥀 Sometimes memories come back" },
      { id: "c", label: "🖤 I don't know anymore" },
      { id: "d", label: "✨ No, I moved on" },
    ],
  },
  {
    id: 2,
    slug: "explain",
    prompt: "💭 Why didn't you listen when I tried to explain my feelings?",
    options: [
      { id: "a", label: "💔 I didn't understand you" },
      { id: "b", label: "🌧️ I had my own circumstances" },
      { id: "c", label: "🖤 I thought everything would be okay" },
      { id: "d", label: "❤️‍🩹 I regret not listening" },
    ],
  },
  {
    id: 3,
    slug: "needed-you",
    prompt: "🥀 Why weren't you with me when I needed you?",
    options: [
      { id: "a", label: "🌧️ I had my own problems" },
      { id: "b", label: "💔 I didn't realize how much you needed me" },
      { id: "c", label: "🖤 I was lost too" },
      { id: "d", label: "❤️ I should have been there" },
    ],
  },
  {
    id: 4,
    slug: "why-not-choose",
    prompt: "💌 Why didn't you choose to be with me when I asked?",
    options: [
      { id: "a", label: "🥀 I had difficult circumstances" },
      { id: "b", label: "💭 I was confused" },
      { id: "c", label: "💔 I didn't know what to do" },
      { id: "d", label: "❤️‍🩹 I regret it" },
    ],
  },
  {
    id: 5,
    slug: "distant",
    prompt: "💔 What was the biggest reason we became distant?",
    options: [
      { id: "a", label: "🖤 Lack of communication" },
      { id: "b", label: "🌧️ Distance" },
      { id: "c", label: "🥀 We changed" },
      { id: "d", label: "✨ Bad timing" },
    ],
  },
  {
    id: 6,
    slug: "fixed-things",
    prompt: "❤️ Do you think we could have fixed things?",
    options: [
      { id: "a", label: "❤️ Yes, if we tried harder" },
      { id: "b", label: "💭 Maybe" },
      { id: "c", label: "🖤 I don't know" },
      { id: "d", label: "🥀 No" },
    ],
  },
  {
    id: 7,
    slug: "miss-most",
    prompt: "🌹 What do you miss the most?",
    options: [
      { id: "a", label: "💌 Our conversations" },
      { id: "b", label: "✨ Our memories" },
      { id: "c", label: "❤️ The feeling of being together" },
      { id: "d", label: "🖤 Nothing" },
    ],
  },
  {
    id: 8,
    slug: "return-past",
    prompt: "💔 If you could return to the past...",
    options: [
      { id: "a", label: "✨ I would change everything" },
      { id: "b", label: "❤️ I would do better" },
      { id: "c", label: "💌 I would say sorry" },
      { id: "d", label: "🥀 I would leave things as they were" },
    ],
  },
  {
    id: 9,
    slug: "mistake",
    prompt: "🥀 What was the biggest mistake?",
    options: [
      { id: "a", label: "💭 Not understanding each other" },
      { id: "b", label: "🖤 Not talking enough" },
      { id: "c", label: "💔 Giving up" },
      { id: "d", label: "🌧️ Wrong timing" },
    ],
  },
  {
    id: 10,
    slug: "after-everything",
    prompt: "❤️‍🩹 After everything, what do you feel now?",
    options: [
      { id: "a", label: "💔 Regret" },
      { id: "b", label: "🌧️ Sadness" },
      { id: "c", label: "✨ Peace" },
      { id: "d", label: "❤️ Acceptance" },
    ],
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

export function getQuestionByStep(step: number): Question | undefined {
  return QUESTIONS.find((q) => q.id === step);
}
