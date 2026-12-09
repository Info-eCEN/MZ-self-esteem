export const DAILY_QUESTIONS: string[] = [
  '오늘 나를 웃게 한 건?',
  '지금 가장 하고 싶은 건?',
  '최근 가장 고마웠던 사람은?',
  '오늘 나에게 해주고 싶은 말은?',
  '한 단어로 오늘을 표현하면?',
  '요즘 가장 빠져있는 건?',
  '내가 자주 듣는 칭찬은?',
  '잠들기 전 떠오르는 생각은?',
  '오늘 가장 잘한 일은?',
  '지금 가장 보고 싶은 사람은?',
  '오늘 만난 작은 행운은?',
  '최근 마음 따뜻해진 순간은?',
  '내가 좋아하는 나의 점은?',
  '요즘 가장 자주 가는 곳은?',
  '내일 기대하는 한 가지는?',
  '오늘 새로 알게 된 것은?',
  '지금 마음에 떠오르는 단어는?',
  '최근 가장 잘 먹은 음식은?',
  '오늘 들은 좋은 노래는?',
  '내가 요즘 자주 쓰는 말은?',
  '지금 내 기분을 색깔로 표현하면?',
  '오늘의 작은 성취는?',
  '나에게 위로가 되는 건?',
  '오늘 받은 가장 좋은 메시지는?',
  '요즘 새롭게 도전하고 있는 건?',
  '내가 좋아하는 시간대는?',
  '오늘 가장 편안했던 순간은?',
  '지금 머릿속을 채우는 것은?',
  '최근 가장 크게 웃은 일은?',
  '오늘의 감사한 일 한 가지는?',
];

export function getTodayQuestion(): { question: string; dateKey: string } {
  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const seed = Math.floor(now.getTime() / 86400000);
  const question = DAILY_QUESTIONS[seed % DAILY_QUESTIONS.length];
  return { question, dateKey };
}

export const QUICK_ANSWERS = [
  '✨ 좋았어',
  '🙂 그럭저럭',
  '🌧️ 별로',
  '🤔 잘 모르겠어',
  '💭 직접 적기',
];
