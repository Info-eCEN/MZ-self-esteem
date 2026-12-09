import { streakEmoji } from '../lib/scoring';

interface Props {
  streak: number;
  xp: number;
}

export default function StreakBadge({ streak, xp }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5 bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
        <span>{streakEmoji(streak)}</span>
        <span>{streak}일 연속</span>
      </div>
      <div className="flex items-center gap-1.5 bg-mirror-50 text-mirror-700 px-3 py-1 rounded-full text-xs font-semibold">
        <span>✨</span>
        <span>{xp} XP</span>
      </div>
    </div>
  );
}
