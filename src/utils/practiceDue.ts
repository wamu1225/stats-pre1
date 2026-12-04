// 本番形式の演習で間違えた型を、数値を変えて「今日の復習」に出し直す（12-04）
// 間違えたら翌日、出し直して正解したら1週間後にもう一度、2回続けて正解したら外す。記録はこの端末だけ。
import { todayStr } from './memory';

const DUE_KEY = 'stats-pre1-practice-due-v1';
type DueMap = Record<string, { due: string; streak: number }>;
const load = (): DueMap => { try { return JSON.parse(localStorage.getItem(DUE_KEY) || '{}'); } catch { return {}; } };
const save = (m: DueMap) => { try { localStorage.setItem(DUE_KEY, JSON.stringify(m)); } catch { /* noop */ } };
const plus = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return todayStr(d); };

export function recordTypeDue(gid: string, ok: boolean) {
  const m = load();
  if (!ok) m[gid] = { due: plus(1), streak: 0 };
  else if (m[gid]) {
    const st = m[gid].streak + 1;
    if (st >= 2) delete m[gid]; else m[gid] = { due: plus(7), streak: st };
  }
  save(m);
}

export function dueTypes(today = todayStr()): string[] {
  return Object.entries(load()).filter(([, v]) => v.due <= today).map(([g]) => g);
}
