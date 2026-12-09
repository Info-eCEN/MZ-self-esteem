import type { MzTest } from '../types/mz';
import { CATEGORY_INFO } from '../types/mz';

interface Props {
  test: MzTest;
  onClick: () => void;
}

export default function TestCard({ test, onClick }: Props) {
  const cat = CATEGORY_INFO[test.category];
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md active:scale-[0.99] transition"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: cat.bg }}
        >
          {test.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
              style={{ background: cat.bg, color: cat.color }}
            >
              {cat.emoji} {cat.label}
            </span>
            <span className="text-[11px] text-gray-400">·</span>
            <span className="text-[11px] text-gray-500">{test.durationMin}분 · {test.questionCount}문항</span>
          </div>
          <h3 className="font-bold text-gray-900 text-base leading-snug truncate">
            {test.title}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5 truncate">{test.subtitle}</p>
        </div>
      </div>
    </button>
  );
}
