import { useState } from 'react';
import { CATEGORY_INFO } from '../types/mz';
import { getTestById } from '../data/tests';
import { useAppStore } from '../store/appStore';
import {
  BatteryResult,
  DonutResult,
  PersonaResult,
  PlaylistResult,
  ReceiptResult,
  WeatherResult,
} from '../components/ResultViews';
import ShareModal from '../components/ShareModal';

interface Props {
  resultId: string;
}

export default function ResultScreen({ resultId }: Props) {
  const navigate = useAppStore((s) => s.navigate);
  const result = useAppStore((s) => s.results.find((r) => r.id === resultId));
  const [shareOpen, setShareOpen] = useState(false);

  if (!result) {
    return (
      <div className="max-w-md mx-auto p-6">
        <p className="text-gray-700">결과를 찾을 수 없어요.</p>
        <button type="button" onClick={() => navigate({ name: 'home' })} className="btn-primary mt-4">
          홈으로
        </button>
      </div>
    );
  }

  const test = getTestById(result.testId);
  const cat = CATEGORY_INFO[result.category];
  const style = test?.resultStyle ?? 'donut';

  const visual =
    style === 'battery' ? <BatteryResult result={result} /> :
    style === 'weather' ? <WeatherResult result={result} /> :
    style === 'receipt' ? <ReceiptResult result={result} /> :
    style === 'playlist' ? <PlaylistResult result={result} /> :
    style === 'persona' ? <PersonaResult result={result} /> :
    <DonutResult result={result} />;

  return (
    <div className="max-w-md mx-auto px-5 pt-6 pb-10 min-h-svh flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <button type="button" onClick={() => navigate({ name: 'home' })} className="text-gray-500 text-sm font-medium">
          ← 홈
        </button>
        <div className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: cat.bg, color: cat.color }}>
          {cat.emoji} {cat.label}
        </div>
      </div>

      <div className="text-center mb-4">
        <div className="text-[11px] tracking-[0.3em] text-gray-500">{result.testTitle.toUpperCase()}</div>
      </div>

      <div className="mb-5">{visual}</div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-5">
        <div className="text-xs font-bold text-gray-500 mb-2">자세히 알아보기 ↓</div>
        <p className="text-sm text-gray-700 leading-relaxed">{result.range.detail}</p>
        {test?.source && (
          <div className="mt-3 text-[10px] text-gray-400">출처: {test.source}</div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 mt-auto">
        <button type="button" onClick={() => setShareOpen(true)} className="btn-secondary py-3">
          공유하기 🔗
        </button>
        <button type="button" onClick={() => navigate({ name: 'home' })} className="btn-primary py-3">
          다른 테스트 ✨
        </button>
      </div>

      {shareOpen && <ShareModal result={result} onClose={() => setShareOpen(false)} />}
    </div>
  );
}
