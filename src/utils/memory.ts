// 問題ごとの正誤の記録と、間隔をあけた復習（12-04 新設。site-docs/stats-pre1/bold-ideas.md の案A）
// 解いた問題は、忘れかけたころに「今日の復習」へ戻ってくる（ライトナー方式）。
// 正解するたびに箱が1つ上がり、次に出す日が 1→3→7→16→35 日後と延びる。間違えたら箱0に戻り、翌日に出す。
// 記録はこの端末の localStorage だけに置く（送らない）。

export interface QRec {
  box: number;     // 0〜5。5 は「ほぼ覚えた」
  due: string;     // 次に出す日（YYYY-MM-DD・端末の日付）
  seen: number;    // 解いた回数
  wrong: number;   // 間違えた回数
  last: string;    // 最後に解いた日
  mod: string;     // モジュールID
}
export type QLog = Record<string, QRec>;

const KEY = 'stats-pre1-qlog-v1';
const INTERVAL = [1, 1, 3, 7, 16, 35]; // 箱ごとの、次に出すまでの日数

export function todayStr(d = new Date()): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
function addDays(s: string, n: number): string {
  const [y, m, d] = s.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + n));
}

export function loadLog(): QLog {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
function saveLog(l: QLog) {
  try { localStorage.setItem(KEY, JSON.stringify(l)); } catch { /* 容量切れ・無効は黙って捨てる */ }
}

export function recordAnswer(qid: string, mod: string, correct: boolean): QRec {
  const log = loadLog();
  const t = todayStr();
  const prev = log[qid];
  let box: number;
  if (!correct) box = 0;
  else if (!prev) box = 2;            // 初見で正解＝3日後に1回確かめる
  else if (prev.last === t) box = prev.box; // 同じ日の解き直しでは上げない（その場の記憶で上がるのを防ぐ）
  else box = Math.min(5, prev.box + 1);
  const rec: QRec = {
    box,
    due: addDays(t, INTERVAL[box]),
    seen: (prev?.seen ?? 0) + 1,
    wrong: (prev?.wrong ?? 0) + (correct ? 0 : 1),
    last: t,
    mod,
  };
  log[qid] = rec;
  saveLog(log);
  return rec;
}

// 今日までに出す日が来た問題（間違いの多い順、期日の古い順）
export function dueIds(log: QLog = loadLog(), today = todayStr()): string[] {
  return Object.entries(log)
    .filter(([, r]) => r.due <= today)
    .sort((a, b) => (a[1].box - b[1].box) || a[1].due.localeCompare(b[1].due) || (b[1].wrong - a[1].wrong))
    .map(([id]) => id);
}

// モジュールの定着度：問題ごとの箱から 0〜1（箱3以上＝1週間後も答えられた問題を「定着」と数える）
export function moduleStrength(questionIds: string[], log: QLog = loadLog()): { tried: number; solid: number; total: number } {
  let tried = 0, solid = 0;
  for (const id of questionIds) {
    const r = log[id];
    if (!r) continue;
    tried++;
    if (r.box >= 3) solid++;
  }
  return { tried, solid, total: questionIds.length };
}
