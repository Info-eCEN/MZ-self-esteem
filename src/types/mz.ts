export type Category = 'self' | 'together' | 'praise' | 'check' | 'vibe' | 'growth';

export type QuestionType = 'likert4' | 'likert5' | 'choice' | 'swipe' | 'slider' | 'chat';

export type ResultStyle =
  | 'donut'
  | 'battery'
  | 'weather'
  | 'receipt'
  | 'playlist'
  | 'persona';

export interface Choice {
  id: string;
  text: string;
  value: number;
}

export interface TestQuestion {
  id: string;
  text: string;
  type: QuestionType;
  choices: Choice[];
  reversed?: boolean;
  /** chat type: bot 발화 톤 */
  botName?: string;
  /** slider type: range labels */
  sliderLabels?: { low: string; high: string };
}

export interface ScoreRange {
  min: number;
  max: number;
  label: string;
  description: string;
  detail: string;
  emoji?: string;
  /** persona 결과용: 매칭되는 캐릭터 라벨 */
  personaLabel?: string;
  /** receipt 결과용: 라인 아이템 */
  receiptItems?: { name: string; level: string; xp: number }[];
  /** playlist 결과용: 트랙 리스트 */
  playlistTracks?: { title: string; artist: string }[];
  /** weather 결과용: 추가 한줄팁 */
  tip?: string;
}

export interface MzTest {
  id: string;
  category: Category;
  title: string;
  subtitle: string;
  emoji: string;
  durationMin: number;
  questionCount: number;
  shareable: boolean;
  scoring: 'sum-percent' | 'choice-bucket' | 'single-positive';
  resultStyle: ResultStyle;
  questions: TestQuestion[];
  scoreRanges: ScoreRange[];
  source?: string;
  introHero?: string;
}

export interface CategoryInfo {
  id: Category;
  label: string;
  emoji: string;
  color: string;
  bg: string;
  gradient: string;
}

export const CATEGORY_INFO: Record<Category, CategoryInfo> = {
  self: {
    id: 'self',
    label: '자존감',
    emoji: '🪞',
    color: '#7C5CBF',
    bg: '#F3EEFF',
    gradient: 'linear-gradient(135deg, #7C5CBF 0%, #9B59B6 100%)',
  },
  together: {
    id: 'together',
    label: '알아가기',
    emoji: '🤝',
    color: '#2D9B8A',
    bg: '#E6F7F4',
    gradient: 'linear-gradient(135deg, #2D9B8A 0%, #27AE60 100%)',
  },
  praise: {
    id: 'praise',
    label: '칭찬',
    emoji: '🌟',
    color: '#E07D3C',
    bg: '#FFF1E2',
    gradient: 'linear-gradient(135deg, #E07D3C 0%, #F39C12 100%)',
  },
  check: {
    id: 'check',
    label: '체크업',
    emoji: '🩺',
    color: '#D65B5B',
    bg: '#FFEAEA',
    gradient: 'linear-gradient(135deg, #D65B5B 0%, #E74C3C 100%)',
  },
  vibe: {
    id: 'vibe',
    label: '바이브 체크',
    emoji: '⚡',
    color: '#FF6B9D',
    bg: '#FFF0F6',
    gradient: 'linear-gradient(135deg, #FF6B9D 0%, #FF8E53 100%)',
  },
  growth: {
    id: 'growth',
    label: '성장 기록',
    emoji: '🌱',
    color: '#4A90D9',
    bg: '#EBF4FF',
    gradient: 'linear-gradient(135deg, #4A90D9 0%, #5DADE2 100%)',
  },
};

export interface TestResult {
  id: string;
  testId: string;
  testTitle: string;
  category: Category;
  createdAt: string;
  rawScore: number;
  percentScore: number;
  range: ScoreRange;
}
