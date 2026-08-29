import type { CaseStats, PlayerProgress } from "./types";

export const PROGRESS_KEY = "arquivo-arcano-progress-v1";

export const createStats = (): CaseStats => ({
  startedAt: Date.now(), hintsUsed: 0, aiQuestions: 0, attempts: 0,
  discovered: [], important: [],
});

export const defaultProgress = (): PlayerProgress => ({
  completed: [], currentCase: 1, stats: { "1": createStats() },
});

export function isCaseUnlocked(caseId: number, completed: number[]) {
  return caseId === 1 || completed.includes(caseId - 1);
}

export function scoreFor(stats: Pick<CaseStats, "hintsUsed" | "attempts" | "aiQuestions">) {
  return Math.max(35, 100 - stats.hintsUsed * 12 - Math.max(0, stats.attempts - 1) * 8 - Math.floor(stats.aiQuestions / 4) * 2);
}

export function loadProgress(): PlayerProgress {
  if (typeof window === "undefined") return defaultProgress();
  try {
    const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null") as PlayerProgress | null;
    return parsed?.completed && parsed?.stats ? parsed : defaultProgress();
  } catch { return defaultProgress(); }
}

export function saveProgress(progress: PlayerProgress) {
  if (typeof window !== "undefined") localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}
