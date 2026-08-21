import type { WritingFeedback, WritingQuestion } from "../types";

const MOCK_DELAY_MS = 700;

function isWritingFeedback(value: unknown): value is WritingFeedback {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Record<string, unknown>;
  return [
    "grammarCorrection",
    "grammarExplanation",
    "naturalVersion",
    "naturalExplanation",
  ].every((key) => typeof candidate[key] === "string" && candidate[key].trim().length > 0);
}

export async function getMockFeedback(
  question: WritingQuestion,
  _userAnswer: string,
): Promise<WritingFeedback> {
  await new Promise((resolve) => window.setTimeout(resolve, MOCK_DELAY_MS));

  if (!isWritingFeedback(question.mockFeedback)) {
    throw new Error("Invalid mock feedback payload");
  }

  return { ...question.mockFeedback };
}
