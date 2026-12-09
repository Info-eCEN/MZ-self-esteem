import { useState } from 'react';
import { getTodayQuestion, QUICK_ANSWERS } from '../data/dailyQuestions';
import { useAppStore } from '../store/appStore';

export default function DailyQuestionCard() {
  const { question, dateKey } = getTodayQuestion();
  const dailyAnswers = useAppStore((s) => s.dailyAnswers);
  const saveDailyAnswer = useAppStore((s) => s.saveDailyAnswer);
  const addXP = useAppStore((s) => s.addXP);

  const existing = dailyAnswers[dateKey];
  const [customMode, setCustomMode] = useState(false);
  const [customText, setCustomText] = useState('');

  const last7 = (() => {
    const out: { key: string; done: boolean }[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      out.push({ key: k, done: !!dailyAnswers[k] });
    }
    return out;
  })();
  const dayLabel = ['일', '월', '화', '수', '목', '금', '토'][new Date().getDay()];
  const dayNum = last7.filter((x) => x.done).length;

  const dots = (
    <div className="flex items-center justify-between mb-3">
      <div className="text-[11px] font-semibold text-mirror-600">
        Daily Question · Day {dayNum || 1} ({dayLabel})
      </div>
      <div className="flex gap-1">
        {last7.map((d, i) => (
          <span
            key={d.key}
            className={`w-1.5 h-1.5 rounded-full ${d.done ? 'bg-mirror-500' : 'bg-mirror-200'} ${i === 6 ? 'ring-2 ring-mirror-300' : ''}`}
          />
        ))}
      </div>
    </div>
  );

  if (existing) {
    return (
      <div className="rounded-2xl p-5 border border-mirror-200 bg-mirror-50">
        {dots}
        <p className="text-sm text-gray-700 mb-2">{question}</p>
        <div className="text-base font-semibold text-gray-900">→ {existing}</div>
      </div>
    );
  }

  const handlePick = (answer: string) => {
    if (answer === '💭 직접 적기') {
      setCustomMode(true);
      return;
    }
    saveDailyAnswer(dateKey, answer);
    addXP(5);
  };

  const handleSubmitCustom = () => {
    const text = customText.trim();
    if (!text) return;
    saveDailyAnswer(dateKey, text);
    addXP(5);
  };

  return (
    <div className="rounded-2xl p-5 border border-mirror-200 bg-gradient-to-br from-mirror-50 to-white">
      {dots}
      <p className="text-base font-bold text-gray-900 mb-3 leading-snug">{question}</p>

      {customMode ? (
        <div className="space-y-2">
          <input
            autoFocus
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            maxLength={40}
            placeholder="짧게 적어보세요"
            className="w-full px-3 py-2 rounded-xl border border-mirror-200 text-sm focus:outline-none focus:ring-2 focus:ring-mirror-300"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSubmitCustom}
              disabled={!customText.trim()}
              className="btn-primary py-2 px-4 text-sm flex-1"
            >
              저장 📌
            </button>
            <button
              type="button"
              onClick={() => setCustomMode(false)}
              className="text-sm text-gray-500 px-3"
            >
              취소
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {QUICK_ANSWERS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => handlePick(a)}
              className="text-xs font-medium bg-white text-gray-700 border border-gray-200 px-3 py-1.5 rounded-full hover:bg-mirror-50 hover:border-mirror-200 transition"
            >
              {a}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
