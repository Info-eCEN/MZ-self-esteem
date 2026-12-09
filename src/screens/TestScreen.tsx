import { useEffect, useMemo, useRef, useState } from 'react';
import { getTestById } from '../data/tests';
import { CATEGORY_INFO } from '../types/mz';
import type { Choice, MzTest, TestQuestion } from '../types/mz';
import { computeResult } from '../lib/scoring';
import { useAppStore } from '../store/appStore';

interface Props {
  testId: string;
}

export default function TestScreen({ testId }: Props) {
  const test = useMemo(() => getTestById(testId), [testId]);
  const navigate = useAppStore((s) => s.navigate);
  const addResult = useAppStore((s) => s.addResult);
  const addXP = useAppStore((s) => s.addXP);

  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Choice>>({});

  if (!test) {
    return (
      <div className="max-w-md mx-auto p-6">
        <p className="text-gray-700">테스트를 찾을 수 없어요.</p>
        <button type="button" onClick={() => navigate({ name: 'home' })} className="btn-primary mt-4">
          홈으로
        </button>
      </div>
    );
  }

  const cat = CATEGORY_INFO[test.category];
  const q = test.questions[index];
  const isLast = index === test.questions.length - 1;
  const progress = ((index + (answers[q.id] ? 1 : 0)) / test.questions.length) * 100;

  const handleSelect = (choice: Choice) => {
    const next = { ...answers, [q.id]: choice };
    setAnswers(next);
    setTimeout(() => {
      if (isLast) {
        const result = computeResult(test, next);
        addResult(result);
        addXP(20);
        navigate({ name: 'result', resultId: result.id });
      } else {
        setIndex((i) => i + 1);
      }
    }, 220);
  };

  const handleBack = () => {
    if (index === 0) navigate({ name: 'home' });
    else setIndex((i) => i - 1);
  };

  return (
    <div className="max-w-md mx-auto px-5 pt-6 pb-10 min-h-svh flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <button type="button" onClick={handleBack} className="text-gray-500 text-sm font-medium">← 뒤로</button>
        <div
          className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
          style={{ background: cat.bg, color: cat.color }}
        >
          {cat.emoji} {cat.label}
        </div>
      </div>

      <div className="axis-bar mb-2">
        <div className="axis-fill" style={{ width: `${progress}%`, background: cat.gradient }} />
      </div>
      <div className="text-[11px] text-gray-500 mb-6">
        {index + 1} / {test.questions.length}
      </div>

      <QuestionRenderer
        key={q.id}
        test={test}
        question={q}
        selected={answers[q.id]}
        onSelect={handleSelect}
        catGradient={cat.gradient}
      />
    </div>
  );
}

function QuestionRenderer({
  test,
  question,
  selected,
  onSelect,
  catGradient,
}: {
  test: MzTest;
  question: TestQuestion;
  selected?: Choice;
  onSelect: (choice: Choice) => void;
  catGradient: string;
}) {
  if (question.type === 'swipe') return <SwipeQuestion question={question} onSelect={onSelect} />;
  if (question.type === 'chat') return <ChatQuestion test={test} question={question} onSelect={onSelect} />;
  return <ChoiceQuestion question={question} selected={selected} onSelect={onSelect} catGradient={catGradient} />;
}

function ChoiceQuestion({
  question,
  selected,
  onSelect,
  catGradient,
}: {
  question: TestQuestion;
  selected?: Choice;
  onSelect: (c: Choice) => void;
  catGradient: string;
}) {
  return (
    <div className="flex-1 flex flex-col">
      <h2 className="text-xl font-extrabold text-gray-900 leading-snug mb-6">{question.text}</h2>
      <div className="space-y-2">
        {question.choices.map((c) => {
          const active = selected?.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c)}
              className={`w-full text-left rounded-xl px-4 py-3.5 border text-sm font-medium transition ${
                active ? 'text-white border-transparent' : 'bg-white text-gray-700 border-gray-200 hover:border-mirror-300'
              }`}
              style={active ? { background: catGradient } : undefined}
            >
              {c.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SwipeQuestion({ question, onSelect }: { question: TestQuestion; onSelect: (c: Choice) => void }) {
  const yes = question.choices.find((c) => c.id === 'y') ?? question.choices[0];
  const no = question.choices.find((c) => c.id === 'n') ?? question.choices[1];
  const [dx, setDx] = useState(0);
  const startX = useRef<number | null>(null);
  const [released, setReleased] = useState(false);

  const handleEnd = () => {
    if (Math.abs(dx) > 110) {
      setReleased(true);
      setTimeout(() => onSelect(dx > 0 ? yes : no), 150);
    } else {
      setDx(0);
    }
    startX.current = null;
  };

  const rot = dx / 12;
  const yesOpacity = Math.min(1, Math.max(0, dx / 80));
  const noOpacity = Math.min(1, Math.max(0, -dx / 80));

  return (
    <div className="flex-1 flex flex-col items-center justify-center">
      <div className="text-[11px] font-semibold text-mirror-600 mb-3">스와이프 또는 버튼으로 답하기</div>
      <div className="relative w-full max-w-xs aspect-[3/4] mb-6 select-none">
        <div
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-600 text-white p-6 shadow-xl flex items-center justify-center text-center"
          style={{
            transform: `translateX(${dx}px) rotate(${rot}deg) ${released ? `translateX(${dx > 0 ? 600 : -600}px)` : ''}`,
            transition: startX.current === null ? 'transform 0.25s ease-out' : 'none',
          }}
          onPointerDown={(e) => {
            startX.current = e.clientX;
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (startX.current === null) return;
            setDx(e.clientX - startX.current);
          }}
          onPointerUp={handleEnd}
          onPointerCancel={handleEnd}
        >
          <p className="text-lg font-extrabold leading-snug">{question.text}</p>

          <div
            className="absolute top-5 left-5 rotate-[-12deg] border-2 border-pink-300 text-pink-200 px-3 py-1 rounded-lg font-extrabold tracking-widest"
            style={{ opacity: noOpacity }}
          >
            NO
          </div>
          <div
            className="absolute top-5 right-5 rotate-[12deg] border-2 border-emerald-300 text-emerald-200 px-3 py-1 rounded-lg font-extrabold tracking-widest"
            style={{ opacity: yesOpacity }}
          >
            YES
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <button
          type="button"
          onClick={() => onSelect(no)}
          className="w-14 h-14 rounded-full bg-white border-2 border-pink-200 text-pink-500 text-2xl font-extrabold shadow-sm hover:scale-105 transition"
          aria-label="NO"
        >
          ✕
        </button>
        <button
          type="button"
          onClick={() => onSelect(yes)}
          className="w-14 h-14 rounded-full bg-white border-2 border-emerald-300 text-emerald-500 text-2xl font-extrabold shadow-sm hover:scale-105 transition"
          aria-label="YES"
        >
          ♥
        </button>
      </div>
    </div>
  );
}

function ChatQuestion({
  test,
  question,
  onSelect,
}: {
  test: MzTest;
  question: TestQuestion;
  onSelect: (c: Choice) => void;
}) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    setShown(false);
    const t = setTimeout(() => setShown(true), 250);
    return () => clearTimeout(t);
  }, [question.id]);

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-sm">
          🤖
        </div>
        <div className="text-xs font-bold text-gray-600">{question.botName ?? test.title}</div>
      </div>

      <div className="flex-1 space-y-2.5">
        <div className="flex">
          <div className="bg-gray-100 text-gray-800 text-sm rounded-2xl rounded-tl-md px-4 py-3 max-w-[85%] animate-fade-in">
            {question.text}
          </div>
        </div>

        {shown && (
          <div className="pt-3 grid grid-cols-2 gap-2 animate-slide-up">
            {question.choices.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelect(c)}
                className="text-sm font-semibold bg-white border border-mirror-200 text-mirror-700 rounded-2xl px-3 py-2.5 hover:bg-mirror-50 transition text-center"
              >
                {c.text}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
