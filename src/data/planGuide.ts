// 学習計画の「計画の立て方」。画面（components/Plan.tsx）と静的HTML（scripts/prerender.ts）で共用
import { buildPlan, costsFor, addDays, FINAL_DAYS, READ_MIN, QUIZ_MIN, PRACTICE_MIN, READ_CPM, type PlanModule } from '../utils/plan';

const hours = (min: number) => `約${Math.round(min / 60)}時間`;

export function planGuide(all: Omit<PlanModule, 'quiz'>[]): string {
  const mods = all.filter(m => !m.refresher);
  const costs = costsFor(mods as PlanModule[], []);
  const total = costs.reduce((a, c) => a + c.minutes, 0);
  const quiz = mods.length * QUIZ_MIN;
  const typed = mods.filter(m => m.hasPractice).length;
  const practice = typed * PRACTICE_MIN;
  const start = '2027-01-01'; // 日数だけを使うので、どの日でも同じ
  const rows = [60, 90, 120, 180].map(d => {
    const b = buildPlan({ exam: addDays(start, d), start, minutesPerDay: 0, known: [] }, costs);
    return `| ${d}日 | ${b.studyDays}日 | 約${b.needPerDay}分 |`;
  });
  return `### 計画の立て方

ひととおり学ぶ時間は、モジュールごとに次の3つを足して見積もっています。

| すること | 見積もり方 | 時間 |
| --- | --- | --- |
| 本文を2回読む | 1分${READ_CPM}字（短いモジュールも${READ_MIN}分） | ${hours(total - quiz - practice)} |
| 理解度チェック | ${mods.length}モジュール × ${QUIZ_MIN}分 | ${hours(quiz)} |
| 計算の練習 | 計算の型がある${typed}モジュール × ${PRACTICE_MIN}分 | ${hours(practice)} |
| 合計 | | **${hours(total)}** |

2級で学んだ章を確認テストで外すと、その章の本文を読む時間が減ります。付録の数学の補習は、確認テストで間違えた分野だけを足します。

#### 試験日までの日数と、1日に要る時間

| 試験まで | 新しく学ぶ日数 | 1日に要る時間 |
| --- | --- | --- |
${rows.join('\n')}

試験の前の${FINAL_DAYS}日は、新しいモジュールを入れずに空けます（試験まで${FINAL_DAYS * 4}日より短いときは、残りの日数の4分の1）。

#### 最後の${FINAL_DAYS}日と、余った日の使い方

- 学ぶ期間は、7日ごとに30分の[模試](/stats-pre1/practice/)（8問）で、ここまでの力を確かめます
- 最後の${FINAL_DAYS}日は、3日に1回が90分25問の模試と間違えた型の練習、ほかの日が復習と苦手な分野の練習です。前日は[使い分けガイド](/stats-pre1/usecase/)の式の一覧と、[付表](/stats-pre1/tables/)の引き方を見直します
- 早く進んで日が余ったら、「今日の復習」と[分野別の例題](/stats-pre1/practice/)に使います。合格者の[体験記](/stats-pre1/guide/)では全体で200〜400時間の人が多く、上の${hours(total)}は1周目の分だけです`;
}
