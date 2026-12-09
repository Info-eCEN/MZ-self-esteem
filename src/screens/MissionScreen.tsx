import { useAppStore } from '../store/appStore';
import { streakEmoji } from '../lib/scoring';

export default function MissionScreen() {
  const navigate = useAppStore((s) => s.navigate);
  const streak = useAppStore((s) => s.streak);
  const xp = useAppStore((s) => s.xpPoints);
  const results = useAppStore((s) => s.results);
  const dailyAnswers = useAppStore((s) => s.dailyAnswers);
  const shareCount = useAppStore((s) => s.shareCount);

  const targetDays = streak >= 7 ? 30 : 7;
  const progress = Math.min(1, streak / targetDays);

  const dots = Array.from({ length: 7 }, (_, i) => i < streak % 7 || (streak >= 7 && i < 7));
  const totalAnswers = Object.keys(dailyAnswers).length;

  return (
    <div className="max-w-md mx-auto px-5 pt-6 pb-24">
      <div className="flex items-center justify-between mb-5">
        <button type="button" onClick={() => navigate({ name: 'home' })} className="text-gray-500 text-sm font-medium">
          ← 홈
        </button>
        <h1 className="text-base font-extrabold">나의 미션 달성판</h1>
        <div className="w-10" />
      </div>

      <div className="rounded-3xl p-7 text-white mb-5"
        style={{ background: 'linear-gradient(160deg, #FF6B9D 0%, #C026D3 60%, #6D28D9 100%)' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] tracking-[0.3em] opacity-80">CURRENT STREAK</div>
          <div className="text-2xl">{streakEmoji(streak)}</div>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-6xl font-black">{streak}</span>
          <span className="text-lg font-bold opacity-90">DAYS STREAK 🔥</span>
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-[10px] opacity-80 mb-1.5">
            <span>{streak} / {targetDays} 일</span>
            <span>+{xp} XP</span>
          </div>
          <div className="h-2 rounded-full bg-white/30 overflow-hidden">
            <div className="h-full rounded-full bg-white transition-all duration-700"
              style={{ width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-5">
        <div className="text-xs font-bold text-gray-500 mb-3">이번 주 출석</div>
        <div className="flex justify-between gap-1">
          {['월', '화', '수', '목', '금', '토', '일'].map((d, i) => {
            const filled = dots[i];
            return (
              <div key={d} className="flex-1 flex flex-col items-center gap-1.5">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition
                  ${filled ? 'bg-orange-400 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  {filled ? '🔥' : d}
                </div>
                <span className="text-[10px] text-gray-400">{d}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-5">
        <StatCard label="테스트 완료" value={results.length} icon="✨" />
        <StatCard label="데일리 답변" value={totalAnswers} icon="☀️" />
        <StatCard label="공유 횟수" value={shareCount} icon="🔗" />
      </div>

      <div className="bg-mirror-50 border border-mirror-200 rounded-2xl p-5">
        <div className="text-xs font-bold text-mirror-700 mb-2">달성 가능한 보상</div>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center justify-between">
            <span>🌱 새싹 — 1일</span>
            <span className={streak >= 1 ? 'text-emerald-600 font-bold' : 'text-gray-400'}>
              {streak >= 1 ? '획득 ✓' : '잠금'}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span>🔥 불꽃 — 3일</span>
            <span className={streak >= 3 ? 'text-emerald-600 font-bold' : 'text-gray-400'}>
              {streak >= 3 ? '획득 ✓' : '잠금'}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span>⚡ 번개 — 7일</span>
            <span className={streak >= 7 ? 'text-emerald-600 font-bold' : 'text-gray-400'}>
              {streak >= 7 ? '획득 ✓' : '잠금'}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span>💎 다이아 — 30일</span>
            <span className={streak >= 30 ? 'text-emerald-600 font-bold' : 'text-gray-400'}>
              {streak >= 30 ? '획득 ✓' : '잠금'}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: string }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-3 text-center">
      <div className="text-xl">{icon}</div>
      <div className="text-2xl font-black text-gray-900 mt-0.5">{value}</div>
      <div className="text-[10px] text-gray-500">{label}</div>
    </div>
  );
}
