export const quizDifficultyModes = ["easy", "medium", "hard", "normal"] as const;

export type QuizDifficultyMode = (typeof quizDifficultyModes)[number];

export const quizDifficultyLabels: Record<QuizDifficultyMode, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  normal: "Mixed",
};

export function isQuizDifficultyMode(value: unknown): value is QuizDifficultyMode {
  return typeof value === "string" && quizDifficultyModes.some((mode) => mode === value);
}

export function questionsForQuizDifficulty<T extends { difficulty?: string | null }>(
  questions: T[],
  mode: QuizDifficultyMode,
) {
  return mode === "normal" ? questions : questions.filter((question) => question.difficulty === mode);
}
