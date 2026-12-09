import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TestResult } from '../types/mz';

export type Route =
  | { name: 'home' }
  | { name: 'test'; testId: string }
  | { name: 'result'; resultId: string }
  | { name: 'history' }
  | { name: 'mission' };

interface AppState {
  route: Route;
  results: TestResult[];
  streak: number;
  lastVisitDate: string;
  dailyAnswers: Record<string, string>;
  xpPoints: number;
  shareCount: number;

  navigate: (route: Route) => void;
  addResult: (result: TestResult) => void;
  checkAndUpdateStreak: () => void;
  saveDailyAnswer: (dateKey: string, answer: string) => void;
  addXP: (points: number) => void;
  incrementShareCount: () => void;
  reset: () => void;
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function diffDays(from: string, to: string): number {
  const a = new Date(from + 'T00:00:00').getTime();
  const b = new Date(to + 'T00:00:00').getTime();
  return Math.round((b - a) / 86400000);
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      route: { name: 'home' },
      results: [],
      streak: 0,
      lastVisitDate: '',
      dailyAnswers: {},
      xpPoints: 0,
      shareCount: 0,

      navigate: (route) => set({ route }),

      addResult: (result) =>
        set((state) => ({ results: [result, ...state.results].slice(0, 50) })),

      checkAndUpdateStreak: () => {
        const today = todayKey();
        const { lastVisitDate, streak } = get();
        if (lastVisitDate === today) return;
        let next = 1;
        if (lastVisitDate) {
          const d = diffDays(lastVisitDate, today);
          if (d === 1) next = streak + 1;
          else if (d === 0) next = streak;
        }
        set({ streak: next, lastVisitDate: today });
      },

      saveDailyAnswer: (dateKey, answer) =>
        set((state) => ({ dailyAnswers: { ...state.dailyAnswers, [dateKey]: answer } })),

      addXP: (points) => set((state) => ({ xpPoints: state.xpPoints + points })),

      incrementShareCount: () => set((state) => ({ shareCount: state.shareCount + 1 })),

      reset: () =>
        set({
          route: { name: 'home' },
          results: [],
          streak: 0,
          lastVisitDate: '',
          dailyAnswers: {},
          xpPoints: 0,
          shareCount: 0,
        }),
    }),
    {
      name: 'mz-soulcard-storage',
      partialize: (state) => ({
        results: state.results,
        streak: state.streak,
        lastVisitDate: state.lastVisitDate,
        dailyAnswers: state.dailyAnswers,
        xpPoints: state.xpPoints,
        shareCount: state.shareCount,
      }),
    },
  ),
);
