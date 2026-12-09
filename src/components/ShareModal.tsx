import { useState } from 'react';
import type { TestResult } from '../types/mz';

interface Props {
  result: TestResult;
  onClose: () => void;
}

const SOCIALS: { id: string; label: string; icon: string; color: string }[] = [
  { id: 'instagram', label: 'Instagram', icon: '📸', color: '#E4405F' },
  { id: 'kakao', label: '카카오톡', icon: '💬', color: '#FEE500' },
  { id: 'facebook', label: 'Facebook', icon: 'f', color: '#1877F2' },
  { id: 'link', label: '링크 복사', icon: '🔗', color: '#6B7280' },
];

export default function ShareModal({ result, onClose }: Props) {
  const [copied, setCopied] = useState<string | null>(null);

  const shareText = `[${result.testTitle}]\n나의 결과 → ${result.range.label}\n${result.range.description}\n\n#소울카드MZ #${result.testId}`;

  const handleShare = async (id: string) => {
    if (id === 'instagram' || id === 'kakao' || id === 'facebook') {
      if (navigator.share) {
        try {
          await navigator.share({ title: result.testTitle, text: shareText });
          setCopied(id);
          return;
        } catch {
          /* fall through */
        }
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 animate-fade-in" onClick={onClose}>
      <div
        className="w-full max-w-md bg-white rounded-t-3xl p-6 pb-8 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center mb-4">
          <div className="w-10 h-1.5 rounded-full bg-gray-200" />
        </div>

        <div className="text-center mb-5">
          <div className="text-[11px] font-semibold text-mirror-600 tracking-wider mb-1">SHARE</div>
          <h3 className="text-lg font-extrabold text-gray-900">나의 자존감 점수 {result.percentScore}점!</h3>
          <p className="text-xs text-gray-500 mt-1">친구에게 결과를 공유해보세요</p>
        </div>

        <div className="grid grid-cols-4 gap-3 mb-5">
          {SOCIALS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleShare(s.id)}
              className="flex flex-col items-center gap-1.5 group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shadow-sm group-active:scale-95 transition"
                style={{ background: s.color, color: s.id === 'kakao' ? '#391B1B' : 'white' }}
              >
                {s.icon}
              </div>
              <div className="text-[11px] font-semibold text-gray-600">
                {copied === s.id ? '복사됨 ✓' : s.label}
              </div>
            </button>
          ))}
        </div>

        <div className="text-center text-[11px] text-gray-400 border-t pt-4">🌿 Soulcard MZ</div>

        <button type="button" onClick={onClose} className="mt-3 w-full py-3 text-sm font-semibold text-gray-500">
          닫기
        </button>
      </div>
    </div>
  );
}
