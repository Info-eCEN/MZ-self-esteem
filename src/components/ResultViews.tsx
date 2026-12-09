import type { TestResult } from '../types/mz';
import { CATEGORY_INFO } from '../types/mz';

export function DonutResult({ result }: { result: TestResult }) {
  const cat = CATEGORY_INFO[result.category];
  const pct = result.percentScore;
  const circ = 2 * Math.PI * 64;
  const dash = (pct / 100) * circ;

  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-7 text-center shadow-sm">
      <div className="text-[11px] font-semibold text-gray-500 mb-1 tracking-wider">테스트 결과</div>
      <div className="text-xl font-extrabold text-gray-900 mb-4">{result.range.label}</div>

      <div className="relative inline-flex items-center justify-center my-2">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="64" fill="none" stroke="#F1F1F4" strokeWidth="14" />
          <circle
            cx="80"
            cy="80"
            r="64"
            fill="none"
            stroke={cat.color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ - dash}`}
            transform="rotate(-90 80 80)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-[11px] text-gray-500">다소 높은 점수</div>
          <div className="text-4xl font-black" style={{ color: cat.color }}>
            {pct}
          </div>
          <div className="text-xs text-gray-500">/ 100</div>
        </div>
      </div>

      <p className="text-sm text-gray-600 mt-4 leading-relaxed">{result.range.description}</p>
    </div>
  );
}
export function BatteryResult({ result }: { result: TestResult }) {
  const pct = result.percentScore;
  const color = pct >= 75 ? '#22C55E' : pct >= 50 ? '#FACC15' : pct >= 25 ? '#FB923C' : '#EF4444';
  const isLow = pct < 25;

  return (
    <div className="rounded-3xl p-7 text-white relative overflow-hidden text-center"
      style={{ background: 'linear-gradient(160deg, #1F1147 0%, #6B21A8 60%, #C026D3 100%)' }}>
      <div className="text-[11px] font-semibold opacity-80 mb-1">에너지 게이지</div>
      <h2 className="text-2xl font-extrabold mb-5">
        {isLow ? '배터리 부족 ⚠️' : pct >= 75 ? '에너지 풀충전!' : '충전 중...'}
      </h2>

      <div className="mx-auto w-40 h-72 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3 bg-white/40 rounded-t-md" />
        <div className="absolute top-3 inset-x-0 bottom-0 rounded-2xl border-4 border-white/70 p-1.5 overflow-hidden">
          <div className="w-full h-full rounded-lg overflow-hidden flex flex-col-reverse">
            <div
              className="w-full transition-all duration-1000"
              style={{ height: `${pct}%`, background: color, boxShadow: `0 0 24px ${color}` }}
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div>
              <div className="text-5xl font-black">{pct}%</div>
              <div className="text-xs opacity-80 mt-1">{result.range.label}</div>
            </div>
          </div>
        </div>
      </div>

      <p className="text-sm opacity-95 mt-6 leading-relaxed">{result.range.description}</p>
    </div>
  );
}
export function WeatherResult({ result }: { result: TestResult }) {
  const cat = CATEGORY_INFO[result.category];
  return (
    <div
      className="rounded-3xl p-8 text-white text-center"
      style={{ background: 'linear-gradient(170deg, #FFD3E1 0%, #C8A8FF 50%, #8DCFFF 100%)' }}
    >
      <div className="text-[11px] font-semibold text-white/90 mb-2">{cat.emoji} 오늘 내 감정 날씨</div>
      <div className="text-7xl mb-3">{result.range.emoji ?? '🌤️'}</div>
      <h2 className="text-2xl font-extrabold drop-shadow-sm">{result.range.label}</h2>
      <p className="text-sm text-white/95 mt-3 leading-relaxed">{result.range.description}</p>

      <div className="mt-6 mx-auto max-w-xs h-1.5 rounded-full bg-white/40 relative">
        <div
          className="absolute top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white text-base flex items-center justify-center shadow"
          style={{ left: `calc(${result.percentScore}% - 14px)` }}
        >
          {result.range.emoji ?? '☀️'}
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-white/80 mt-2 max-w-xs mx-auto">
        <span>안개</span>
        <span>맑음</span>
      </div>
    </div>
  );
}

export function ReceiptResult({ result }: { result: TestResult }) {
  const items = result.range.receiptItems ?? [];
  const total = items.reduce((s, i) => s + i.xp, 0);
  const date = new Date(result.createdAt);
  const dateStr = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;

  return (
    <div className="bg-white rounded-2xl shadow-md font-mono text-gray-900 max-w-sm mx-auto"
      style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 8px, #fafafa 8px, #fafafa 16px)' }}>
      <div className="px-6 pt-6 pb-2 text-center">
        <div className="text-[11px] tracking-[0.3em] text-gray-500">SOULCARD MZ</div>
        <div className="text-xl font-black mt-1">MY MONTHLY RECEIPT</div>
        <div className="text-[11px] text-gray-500 mt-1">Date {dateStr}</div>
      </div>
      <div className="border-t border-dashed border-gray-300 mx-6" />

      <div className="px-6 py-4 space-y-2 text-sm">
        {items.map((it, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-bold">{it.name}</span>
              <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{it.level}</span>
            </div>
            <div className="font-bold">+{it.xp} XP</div>
          </div>
        ))}
      </div>

      <div className="border-t border-dashed border-gray-300 mx-6" />
      <div className="px-6 py-3 flex items-center justify-between text-base font-extrabold">
        <span>TOTAL</span>
        <span>+{total} XP</span>
      </div>
      <div className="px-6 pb-2 text-center text-xs text-gray-600 italic">{result.range.label}</div>

      <div className="border-t border-dashed border-gray-300 mx-6" />
      <div className="px-6 pt-3 pb-5 text-center">
        <div className="inline-block bg-gray-900 rounded h-10 w-44 mb-1"
          style={{ backgroundImage: 'repeating-linear-gradient(90deg, #111 0 2px, #111 2px, transparent 2px, transparent 4px, #111 4px 7px)' }} />
        <div className="text-[10px] tracking-[0.3em] text-gray-500">THANK YOU 🌿</div>
      </div>
    </div>
  );
}

export function PlaylistResult({ result }: { result: TestResult }) {
  const tracks = result.range.playlistTracks ?? [];

  return (
    <div className="rounded-3xl p-6 text-white"
      style={{ background: 'linear-gradient(160deg, #5A4ABF 0%, #2C1B6E 100%)' }}>
      <div className="text-[10px] tracking-[0.3em] opacity-80 mb-1">MY MONTHLY PLAYLIST</div>
      <h2 className="text-2xl font-black mb-4">{result.range.label}</h2>

      <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative shadow-lg"
        style={{ background: 'linear-gradient(135deg, #FF8DD2 0%, #8B5CF6 50%, #3B82F6 100%)' }}>
        <div className="absolute inset-0 flex items-center justify-center text-7xl">
          {result.range.emoji ?? '🎧'}
        </div>
        <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
          ▶
        </div>
      </div>

      <ul className="space-y-2.5">
        {tracks.map((t, i) => (
          <li key={i} className="flex items-center gap-3 text-sm">
            <span className="opacity-60 w-5 text-right">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="font-bold truncate">{t.title}</div>
              <div className="text-xs opacity-70 truncate">{t.artist}</div>
            </div>
            <span className="opacity-60">♡</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PersonaResult({ result }: { result: TestResult }) {
  const online = result.percentScore;
  const offline = 100 - online;
  const personaLabel = result.range.personaLabel ?? result.range.label;

  return (
    <div className="rounded-3xl p-7 text-white relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1A1033 0%, #5B21B6 50%, #EC4899 100%)' }}>
      <div className="text-[10px] tracking-[0.3em] opacity-80 text-center mb-1">PERSONA MATCH</div>
      <div className="text-center text-2xl font-black mb-5">{personaLabel}</div>

      <div className="flex items-stretch gap-3">
        <div className="flex-1 rounded-2xl bg-white/10 backdrop-blur p-4 text-center">
          <div className="text-3xl mb-1">📱</div>
          <div className="text-[10px] tracking-widest opacity-80">ONLINE ME</div>
          <div className="text-3xl font-black mt-1">{online}%</div>
        </div>
        <div className="flex-1 rounded-2xl bg-white/10 backdrop-blur p-4 text-center">
          <div className="text-3xl mb-1">🪞</div>
          <div className="text-[10px] tracking-widest opacity-80">OFFLINE ME</div>
          <div className="text-3xl font-black mt-1">{offline}%</div>
        </div>
      </div>

      <div className="mt-5 text-center">
        <div className="text-sm opacity-90 mb-2">두 페르소나의 일치도</div>
        <div className="text-5xl font-black">
          {Math.max(online, offline)}<span className="text-2xl opacity-80">%</span>
        </div>
        <div className="text-xs opacity-80 mt-1">{result.range.description}</div>
      </div>
    </div>
  );
}

