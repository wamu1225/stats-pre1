// 本番の力の見込みと、記録の書き出し・読み込み（12-04）
// 見込み：本番形式の演習と模試の型ごとの正答から、分野ごとの正答率を出し、模試の分野配分で重みをつけて100点に直す。
// 付録の「数学の補習」の型は本番の分野ではないので入れない。
// 解いた数が少ない分野は、まだ測れていないとして別に示す（点に入れない）。
import { GENERATORS, MOCK_PLAN, EXAM_AREAS, type Area } from '../data/practice/generators';

const STAT_KEY = 'stats-pre1-practice-v1';
type Stats = Record<string, [number, number]>;
const MIN_PER_AREA = 5;

export interface Readiness { score: number | null; byArea: { area: Area; n: number; rate: number | null }[]; weakest: Area | null; }

export function readiness(): Readiness {
  let st: Stats = {};
  try { st = JSON.parse(localStorage.getItem(STAT_KEY) || '{}'); } catch { /* noop */ }
  const byArea = EXAM_AREAS.map(area => {
    let n = 0, ok = 0;
    for (const g of GENERATORS) if (g.area === area && st[g.id]) { n += st[g.id][0]; ok += st[g.id][1]; }
    return { area, n, rate: n >= MIN_PER_AREA ? ok / n : null };
  });
  const measured = byArea.filter(x => x.rate !== null);
  const wsum = measured.reduce((a, x) => a + MOCK_PLAN[x.area], 0);
  const score = measured.length >= 3 ? Math.round((measured.reduce((a, x) => a + MOCK_PLAN[x.area] * (x.rate as number), 0) / wsum) * 100) : null;
  const weakest = measured.length ? measured.reduce((a, x) => ((x.rate as number) < (a.rate as number) ? x : a)).area : null;
  return { score, byArea, weakest };
}

// このサイトの記録（stats-pre1- で始まるもの）をまとめて書き出す・読み込む
export function exportRecords(): string {
  const out: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('stats-pre1-')) out[k] = localStorage.getItem(k) ?? '';
  }
  return JSON.stringify({ site: 'stats-pre1', exportedAt: new Date().toISOString(), data: out });
}
export function importRecords(text: string): number {
  const j = JSON.parse(text);
  if (!j || j.site !== 'stats-pre1' || typeof j.data !== 'object') throw new Error('このサイトの記録ではありません');
  let n = 0;
  for (const [k, v] of Object.entries(j.data as Record<string, string>)) {
    if (!k.startsWith('stats-pre1-') || typeof v !== 'string') continue;
    localStorage.setItem(k, v); n++;
  }
  return n;
}
