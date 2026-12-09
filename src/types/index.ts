// ─── Domains & Intents ──────────────────────────────────────────────────────

export type Domain =
  | 'family'
  | 'colleague'
  | 'partner'
  | 'conflict'
  | 'request'
  | 'self';

export type Intent =
  | 'refusal'
  | 'request'
  | 'complaint'
  | 'empathy'
  | 'explanation'
  | 'apology'
  | 'boundary'
  | 'self-expression'
  | 'comfort'
  | 'disagreement';

export const DOMAIN_LABELS: Record<Domain, string> = {
  family: '가족',
  colleague: '동료',
  partner: '연인',
  conflict: '갈등 상황',
  request: '부탁·거절',
  self: '자기표현',
};

export const DOMAIN_ICONS: Record<Domain, string> = {
  family: '🏠',
  colleague: '💼',
  partner: '💑',
  conflict: '⚡',
  request: '🤝',
  self: '🪞',
};

export const DOMAIN_DESCRIPTIONS: Record<Domain, string> = {
  family: '가족과 나누는 일상 대화 속 말 습관',
  colleague: '직장·팀에서 협업하며 쓰는 표현',
  partner: '연인·가까운 사람과의 감정 교류 방식',
  conflict: '의견 충돌이나 불편한 상황에서의 반응',
  request: '부탁하거나 거절해야 할 때의 말투',
  self: '자신의 생각과 감정을 드러내는 방식',
};

// ─── Feature Weights (0–10 scale) ────────────────────────────────────────────

export interface FeatureWeights {
  directness: number;           // 직접성 (0=우회, 10=단도직입)
  emotionalTemperature: number; // 정서 온도 (0=차가움, 10=따뜻함)
  careSignal: number;           // 배려 신호 (0=무심, 10=공감·완충)
  controlTendency: number;      // 통제성 (0=자율존중, 10=지시·교정)
  defensiveness: number;        // 방어성 (0=열려있음, 10=변명·정당화)
  responsibilityAttribution: number; // 책임 귀속 (0=상황중심, 10=상대/자기탓)
  relationshipDistance: number; // 관계 거리감 (0=공식적, 10=친밀)
  clarity: number;              // 명확성 (0=모호함, 10=의도분명)
}

// ─── Relationship Perceptions ────────────────────────────────────────────────

export type RelationshipType = 'family' | 'colleague' | 'partner' | 'self';

export interface RelationshipPerception {
  impression: string;   // 1–2문장 인상 설명
  risk: string;         // 부정적으로 들릴 수 있는 지점
  positive: string;     // 긍정적으로 들릴 수 있는 지점
}

export type RelationshipPerceptions = Record<RelationshipType, RelationshipPerception>;

// ─── Coaching ────────────────────────────────────────────────────────────────

export interface CoachingTemplate {
  whyItSoundsThisWay: string;
  softerVersion: string;
  clearerVersion: string;
  conflictReducingVersion: string;
  keyPrinciple: string;
}

// ─── Question & Option ───────────────────────────────────────────────────────

export interface Option {
  id: string;
  text: string;
  features: FeatureWeights;
  perceivedBy: RelationshipPerceptions;
  coaching: CoachingTemplate;
}

export interface Question {
  id: string;
  domain: Domain;
  intent: Intent;
  context: string;
  question: string;
  options: Option[];
}

// ─── Session & Results ───────────────────────────────────────────────────────

export interface Answer {
  questionId: string;
  optionId: string;
  domain: Domain;
  features: FeatureWeights;
}

export interface AxisScore {
  value: number;   // 0–10
  label: string;
  lowLabel: string;
  highLabel: string;
  color: string;
}

export type AxisScores = Record<keyof FeatureWeights, AxisScore>;

export interface RelationshipProfile {
  type: RelationshipType;
  label: string;
  icon: string;
  headline: string;
  details: string[];
  risk: string;
  tip: string;
}

export interface CoachingItem {
  questionId: string;
  questionContext: string;
  chosen: string;
  whyItSoundsThisWay: string;
  softerVersion: string;
  clearerVersion: string;
  conflictReducingVersion: string;
  keyPrinciple: string;
}

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export interface SessionResult {
  id: string;
  createdAt: string;
  domain: Domain;
  domainLabel: string;
  answers: Answer[];
  axisScores: AxisScores;
  profileHeadline: string;
  profileSub: string;
  relationships: RelationshipProfile[];
  coachingItems: CoachingItem[];
  confidence: ConfidenceLevel;
  overallTone: string;
}

// ─── App State ───────────────────────────────────────────────────────────────

export type AppScreen =
  | 'onboarding'
  | 'domain-select'
  | 'test'
  | 'analyzing'
  | 'report'
  | 'coaching'
  | 'history';
