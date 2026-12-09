import { useMemo, useState } from 'react';
import { TESTS } from '../data/tests';
import type { Category } from '../types/mz';
import { CATEGORY_INFO } from '../types/mz';
import TestCard from '../components/TestCard';
import DailyQuestionCard from '../components/DailyQuestionCard';
import StreakBadge from '../components/StreakBadge';
import { useAppStore } from '../store/appStore';

const CATEGORY_TABS: ({ id: 'all'; label: string; emoji: string } | { id: Category; label: string; emoji: string })[] = [
  { id: 'all', label: '전체', emoji: '🌈' },
  { id: 'vibe', label: '바이브 체크', emoji: '⚡' },
  { id: 'growth', label: '성장 기록', emoji: '🌱' },
  { id: 'self', label: '자존감', emoji: '🪞' },
  { id: 'praise', label: '칭찬', emoji: '🌟' },
];

export default function HomeScreen() {
  const navigate = useAppStore((s) => s.navigate);
  const streak = useAppStore((s) => s.streak);
  const xp = useAppStore((s) => s.xpPoints);
  const results = useAppStore((s) => s.results);
  const [tab, setTab] = useState<'all' | Category>('all');

  const filtered = useMemo(
    () => (tab === 'all' ? TESTS : TESTS.filter((t) => t.category === tab)),
    [tab],
  );

  const recent = results[0];

  return (
    <div className="max-w-md mx-auto px-5 pt-6 pb-24">
      <header className="flex items-center justify-between mb-5">
        <div>
          <div className="text-[11px] font-semibold text-mirror-600 tracking-wider">SOULCARD · MZ</div>
          <h1 className="text-xl font-extrabold text-gray-900 mt-0.5">오늘의 나, 짧게 들여다보기</h1>
        </div>
      </header>

      <button
        type="button"
        onClick={() => navigate({ name: 'mission' })}
        className="mb-4 w-full text-left"
      >
        <StreakBadge streak={streak} xp={xp} />
      </button>

      <div className="mb-5">
        <DailyQuestionCard />
      </div>

      {recent && (
        <button
          type="button"
          onClick={() => navigate({ name: 'result', resultId: recent.id })}
          className="w-full mb-5 rounded-2xl p-4 text-left text-white"
          style={{ background: CATEGORY_INFO[recent.category].gradient }}
        >
          <div className="text-[11px] font-semibold opacity-80">최근 결과</div>
          <div className="font-bold text-base mt-0.5">{recent.testTitle}</div>
          <div className="text-sm opacity-90 mt-0.5">→ {recent.range.label}</div>
        </button>
      )}

      <div className="flex gap-2 overflow-x-auto -mx-1 px-1 mb-4 no-scrollbar">
        {CATEGORY_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full transition border ${
              tab === t.id
                ? 'bg-mirror-500 text-white border-mirror-500'
                : 'bg-white text-gray-600 border-gray-200'
            }`}
          >
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((test) => (
          <TestCard
            key={test.id}
            test={test}
            onClick={() => navigate({ name: 'test', testId: test.id })}
          />
        ))}
      </div>

      {results.length > 0 && (
        <button
          type="button"
          onClick={() => navigate({ name: 'history' })}
          className="mt-6 w-full text-sm text-mirror-600 font-semibold py-3"
        >
          내 기록 전체 보기 →
        </button>
      )}
    </div>
  );
}
