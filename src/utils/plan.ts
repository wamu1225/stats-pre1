// 学習計画（12-04 新設。bold-ideas.md の案C）：試験日と1日の時間から、モジュールを日に割り当てる。
// 最後の14日は模試と復習に充てる。入口の確認テストで「分かっている」とした章は、読む時間を省いて理解度チェックだけにする。
// 記録はこの端末の localStorage だけ。
import { todayStr } from './memory';
import type { QuizQuestion } from '../data/modules';

// math：入口の確認テストで数学の問題を間違えた付録（数学の補習）のモジュール。計画に入れる（12-08）
export interface PlanSettings { exam: string; start: string; minutesPerDay: number; known: number[]; math?: string[]; }
export interface PlanDay { date: string; modules: string[]; kind: 'study' | 'final'; note?: string; }
export interface ModuleCost { id: string; chapter: number; minutes: number; }

const KEY = 'stats-pre1-plan-v1';
export const FINAL_DAYS = 14;

export function loadPlan(): PlanSettings | null {
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && v.exam ? v : null; } catch { return null; }
}
export function savePlan(p: PlanSettings | null) {
  try { if (p) localStorage.setItem(KEY, JSON.stringify(p)); else localStorage.removeItem(KEY); } catch { /* noop */ }
}

export function addDays(s: string, n: number): string {
  const [y, m, d] = s.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + n));
}
export function daysBetween(a: string, b: string): number {
  const [y1, m1, d1] = a.split('-').map(Number), [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

// 1モジュールにかかる時間の見積もり（分）：本文は1分400字で2回読む分＋理解度チェック15分＋本番形式の計算15分（型があるとき）
export const READ_CPM = 400, READ_MIN = 20, QUIZ_MIN = 15, PRACTICE_MIN = 15;
export function moduleMinutes(chars: number, hasPractice: boolean, known: boolean): number {
  if (known) return QUIZ_MIN + (hasPractice ? PRACTICE_MIN : 0);
  return Math.max(READ_MIN, Math.round((chars / READ_CPM) * 2)) + QUIZ_MIN + (hasPractice ? PRACTICE_MIN : 0);
}

export interface BuiltPlan { days: PlanDay[]; needPerDay: number; totalMinutes: number; studyDays: number; tight: boolean; }

export function buildPlan(s: PlanSettings, costs: ModuleCost[]): BuiltPlan {
  const total = costs.reduce((a, c) => a + c.minutes, 0);
  const allDays = Math.max(1, daysBetween(s.start, s.exam));
  const finalDays = Math.min(FINAL_DAYS, Math.max(0, Math.floor(allDays / 4)));
  const studyDays = Math.max(1, allDays - finalDays);
  const needPerDay = Math.ceil(total / studyDays);
  // 1日の時間が足りないときは、必要な時間で割り当てる（足りないことを画面で知らせる）
  const per = Math.max(s.minutesPerDay, needPerDay);
  const days: PlanDay[] = [];
  let i = 0, used = 0, day: PlanDay = { date: s.start, modules: [], kind: 'study' };
  for (const c of costs) {
    if (used > 0 && used + c.minutes > per * 1.15) {
      days.push(day); i++; used = 0;
      day = { date: addDays(s.start, i), modules: [], kind: 'study' };
    }
    day.modules.push(c.id); used += c.minutes;
  }
  if (day.modules.length) days.push(day);
  // 学ぶ期間の7日ごとに、30分の模試でここまでの力を確かめる
  days.forEach((d, k) => { if ((k + 1) % 7 === 0) d.note = '30分の模試（8問）で、ここまでの力を確かめる'; });
  // 最後の期間：模試と復習
  const finalStart = studyDays; // 最後の期間は試験日の前日で終わるように置く
  for (let k = 0; k < finalDays; k++) {
    const left = finalDays - k;
    const note = left === 1 ? '前日：使い分けガイドの式の一覧と付表の引き方を見直し、早めに休む' : k % 3 === 0 ? '模試（90分・25問）と、間違えた型の練習' : '今日の復習と、苦手な分野の本番形式の練習';
    days.push({ date: addDays(s.start, finalStart + k), modules: [], kind: 'final', note });
  }
  return { days, needPerDay, totalMinutes: total, studyDays, tight: needPerDay > s.minutesPerDay };
}

// refresher：付録（数学の補習）のモジュール。before は、そのモジュールへ最初にリンクする統計のページ
export interface PlanModule { id: string; title: string; chapter: number; chars: number; hasPractice: boolean; quiz: QuizQuestion[]; refresher?: boolean; before?: string; }

// 計画に並べるモジュール：統計のページは全部、付録は math に入っているものだけを、それを初めて使う統計のページの直前に置く
export function planOrder(mods: PlanModule[], math: string[]): PlanModule[] {
  const extra = mods.filter(m => m.refresher && math.includes(m.id));
  const out: PlanModule[] = extra.filter(r => !r.before || !mods.some(m => m.id === r.before));
  for (const m of mods) {
    if (m.refresher) continue;
    out.push(...extra.filter(r => r.before === m.id), m);
  }
  return out;
}

export function costsFor(mods: PlanModule[], known: number[]): ModuleCost[] {
  return mods.map(m => ({ id: m.id, chapter: m.chapter, minutes: moduleMinutes(m.chars, m.hasPractice, known.includes(m.chapter)) }));
}
