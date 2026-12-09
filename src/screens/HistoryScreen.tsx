import { CATEGORY_INFO } from '../types/mz';
import { useAppStore } from '../store/appStore';

export default function HistoryScreen() {
  const results = useAppStore((s) => s.results);
  const navigate = useAppStore((s) => s.navigate);

  return (
    <div className="max-w-md mx-auto px-5 pt-6 pb-24">
      <div className="flex items-center justify-between mb-5">
        <button
          type="button"
          onClick={() => navigate({ name: 'home' })}
          className="text-gray-500 text-sm font-medium"
        >
          ← 홈
        </button>
        <h1 className="text-base font-extrabold">내 기록</h1>
        <div className="w-10" />
      </div>

      {results.length === 0 ? (
        <div className="text-center py-16 text-gray-500 text-sm">
          아직 기록이 없어요. 첫 테스트를 시작해보세요 ✨
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((r) => {
            const cat = CATEGORY_INFO[r.category];
            const date = new Date(r.createdAt).toLocaleDateString('ko-KR', {
              month: '2-digit',
              day: '2-digit',
            });
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => navigate({ name: 'result', resultId: r.id })}
                className="w-full text-left bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 hover:shadow-sm transition"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: cat.bg }}
                >
                  {r.range.emoji ?? cat.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] text-gray-400">{date}</div>
                  <div className="font-bold text-sm text-gray-900 truncate">
                    {r.testTitle}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {r.range.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
