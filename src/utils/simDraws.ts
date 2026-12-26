// 操作図（InteractiveGraph・CoverageSim）と、同じ数値で描く静止図（shapeFigures）が共有する乱数の列。
// 種を固定してあるので、頁を開くたびに同じ図になる。
import { normalPDF } from './math';

export function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function standardNormalPairs(count: number, seed: number): { z1: number; z2: number }[] {
  const rand = mulberry32(seed);
  const out: { z1: number; z2: number }[] = [];
  for (let i = 0; i < count; i++) {
    // Box-Muller
    const u1 = Math.max(rand(), 1e-9);
    const u2 = rand();
    const r = Math.sqrt(-2 * Math.log(u1));
    out.push({ z1: r * Math.cos(2 * Math.PI * u2), z2: r * Math.sin(2 * Math.PI * u2) });
  }
  return out;
}

// 平均0・分散1・相関0にそろえた組。y = ρ·z1 + √(1−ρ²)·z2 で作る点の標本相関がちょうど ρ になる
export function whitenedPairs(count: number, seed: number): { z1: number; z2: number }[] {
  const p = standardNormalPairs(count, seed);
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const norm = (a: number[]) => { const m = mean(a), sd = Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length); return a.map((v) => (v - m) / sd); };
  const u = norm(p.map((q) => q.z1)), v = norm(p.map((q) => q.z2));
  const r = u.reduce((s, x, i) => s + x * v[i], 0) / u.length;
  const w = norm(v.map((y, i) => y - r * u[i]));
  return u.map((x, i) => ({ z1: x, z2: w[i] }));
}

// 1.16 信頼区間：仮の本当の効果 μ = 4、σ = 6、1組20本
export const CI_MU = 4, CI_SIGMA = 6, CI_N = 20;
export function drawZ(rand: () => number): number[] {
  return Array.from({ length: CI_N }, () => {
    const u = Math.max(rand(), 1e-12), v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  });
}
// 10人の標本を20組作り、平均と標本標準偏差を返す
export function drawMeanSd(rand: () => number): { m: number; s: number }[] {
  return Array.from({ length: CI_N }, () => {
    const x = Array.from({ length: 10 }, () => {
      const u = Math.max(rand(), 1e-12), v = rand();
      return CI_MU + CI_SIGMA * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    });
    const m = x.reduce((a, b) => a + b, 0) / 10;
    const s = Math.sqrt(x.reduce((a, b) => a + (b - m) ** 2, 0) / 9);
    return { m, s };
  });
}
export const CI_SEED_Z = 1013, CI_SEED_S = 5429;

// 3.1 MCMC：山が2つの目標分布とメトロポリス法。サンプル数を変えるときは先頭から使う個数だけを変える
export function mcmcTarget(x: number): number {
  return 0.5 * normalPDF(x, -2, 0.7) + 0.5 * normalPDF(x, 2, 0.7);
}
export function runMetropolis(steps: number, seed: number): number[] {
  const rand = mulberry32(seed);
  let x = 0;
  const samples: number[] = [];
  for (let i = 0; i < steps; i++) {
    const u1 = Math.max(rand(), 1e-9);
    const u2 = rand();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    const xProp = x + z * 1.2;
    const accept = Math.min(1, mcmcTarget(xProp) / Math.max(mcmcTarget(x), 1e-12));
    if (rand() < accept) x = xProp;
    samples.push(x);
  }
  return samples;
}
