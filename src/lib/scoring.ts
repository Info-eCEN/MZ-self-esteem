import type { Choice, MzTest, ScoreRange, TestResult } from '../types/mz';

export interface AnswerMap {
  [questionId: string]: Choice;
}

export function maxPossibleScore(test: MzTest): number {
  return test.questions.reduce((sum, q) => {
    const max = Math.max(...q.choices.map((c) => c.value));
    return sum + max;
  }, 0);
}

export function computeResult(test: MzTest, answers: AnswerMap): TestResult {
  const raw = test.questions.reduce((sum, q) => sum + (answers[q.id]?.value ?? 0), 0);
  const max = maxPossibleScore(test);
  const percent = max === 0 ? 0 : Math.round((raw / max) * 100);
  const range = findRange(test.scoreRanges, percent);
  return {
    id: `${test.id}-${Date.now()}`,
    testId: test.id,
    testTitle: test.title,
    category: test.category,
    createdAt: new Date().toISOString(),
    rawScore: raw,
    percentScore: percent,
    range,
  };
}

function findRange(ranges: ScoreRange[], percent: number): ScoreRange {
  return (
    ranges.find((r) => percent >= r.min && percent <= r.max) ??
    ranges[ranges.length - 1]
  );
}

export function streakEmoji(streak: number): string {
  if (streak >= 30) return '💎';
  if (streak >= 7) return '⚡';
  if (streak >= 3) return '🔥';
  if (streak >= 1) return '🌱';
  return '✨';
}
