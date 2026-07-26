import { notFound } from "next/navigation";
import { QuestionScreen } from "@/components/QuestionScreen";
import { getQuestionByStep, QUESTIONS } from "@/lib/questions";

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ step: String(q.id) }));
}

export default async function JourneyStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = await params;
  const stepNumber = Number(step);
  const question = getQuestionByStep(stepNumber);

  if (!question) {
    notFound();
  }

  return <QuestionScreen question={question} />;
}
