// 本番形式の演習場の問題生成器（12-04 新設。設計：study-apps-pipeline/site-docs/stats-pre1/feature-practice.md）
// 1つの型ごとに、乱数の種から数値を選び、問題文・答え・5つの選択肢・解き方を返す。
// 表の値は tables.ts から引く（表を引いて解いた答えと一致させるため）。exp・log は問題文で値を与える（普通電卓で解けるように）。
// 答えの検算は scripts/practice-check.ts → tmp-tools/stats-pre1-practice-check.py（scipy で別に計算して照合）。
import { NORMAL_UPPER, T_TABLE, T_ALPHAS, CHI2_TABLE, CHI2_ALPHAS, F025, F05 } from './tables';

export type TableKind = 'z' | 't' | 'chi2' | 'F';
export interface Problem {
  gid: string;
  seed: number;
  stem: string;              // 問題文（$...$ の数式を含む）
  answer: number;            // 正解の値
  digits: number;            // 数値入力で求める小数の桁数
  unitNote?: string;         // 数値入力の注意（「％ではなく小数で」など）
  choices: string[];         // 5肢（表示用の文字列）
  correct: number;           // 正解の選択肢の位置
  choiceOnly?: boolean;      // 数値入力に向かない問題（判断を選ぶ問題など）
  steps: string[];           // 解き方（1行ずつ）
  tables?: TableKind[];      // 使う付表
  params: Record<string, number | string>; // 検算用の入力
}
export interface Generator {
  id: string;
  title: string;
  moduleId: string;
  area: Area;
  gen: (seed: number) => Problem;
}
export type Area = '確率と分布' | '推定' | '検定' | '回帰と分散分析' | '多変量・ベイズ・時系列' | '数学の補習';
export const TABLE_NAMES: Record<TableKind, string> = { z: '付表1 正規分布', t: '付表2 t 分布', chi2: '付表3 χ² 分布', F: '付表4 F 分布' };
export const AREAS: Area[] = ['確率と分布', '推定', '検定', '回帰と分散分析', '多変量・ベイズ・時系列', '数学の補習'];
// 本番の分野（模試と力の見込みに使う）。「数学の補習」は付録の計算の練習で、本番では各分野の問題の中で使われるので入れない（12-08）
export const EXAM_AREAS: Area[] = AREAS.filter(a => a !== '数学の補習');

// ── 道具 ─────────────────────────────
export function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type R = () => number;
const pick = <T,>(r: R, xs: readonly T[]): T => xs[Math.floor(r() * xs.length)];
const randint = (r: R, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
// 四捨五入（2進の誤差で 0.125 が 0.12 にならないよう、わずかに足してから丸める）
export const roundTo = (x: number, d: number) => {
  const f = 10 ** d;
  return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f;
};
export const fmt = (x: number, d: number) => roundTo(x, d).toFixed(d);
const qz = (z: number) => NORMAL_UPPER[Math.round(Math.abs(z) * 100)] ?? 0; // P(Z > |z|)、z は小数第2位まで
const tPoint = (df: number, a: number) => T_TABLE[String(df)][T_ALPHAS.indexOf(a)];
const chiPoint = (df: number, a: number) => CHI2_TABLE[String(df)][CHI2_ALPHAS.indexOf(a)];
const comb = (n: number, k: number) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1); return c; };

// 正解と誤りの候補から5肢を作る。表示が同じになる候補は捨て、足りなければ正解を少しずらした値で埋める
// 範囲：'prob' は 0 より大きく 1 より小さい値、'pos' は 0 より大きい値だけを誤りに使う（値だけで捨てられる誤りを作らない）
type Range = 'prob' | 'pos' | 'any';
const inRange = (w: number, d: number, range: Range) => {
  const z = roundTo(w, d);
  if (range === 'prob') return z > 0 && z < 1;
  if (range === 'pos') return z > 0;
  return true;
};
function makeChoices(r: R, correct: number, wrongs: number[], d: number, range: Range = 'any'): { choices: string[]; correct: number } {
  const unit = 10 ** -d;
  const shown = new Set<string>([fmt(correct, d)]);
  const opts: string[] = [];
  // 正解との差が最後の桁で2単位未満の誤りは使わない（数値入力で紛れ、5肢でも区別しにくい）
  const farEnough = (w: number) => Math.abs(roundTo(w, d) - roundTo(correct, d)) >= 2 * unit - 1e-9;
  for (const w of wrongs) {
    if (!isFinite(w) || !inRange(w, d, range) || !farEnough(w)) continue;
    const s = fmt(w, d);
    if (shown.has(s) || (w < 0 && correct >= 0 && s === fmt(-correct, d))) continue;
    shown.add(s); opts.push(s);
    if (opts.length === 4) break;
  }
  const step = Math.max(3 * unit, Math.abs(correct) * 0.15);
  let k = 1;
  while (opts.length < 4 && k < 200) {
    const w = correct + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step * (range === 'prob' ? Math.min(1, (1 - correct) / (3 * step) + 0.2) : 1);
    const s = fmt(w, d);
    if (!shown.has(s) && inRange(w, d, range) && farEnough(w) && !(correct >= 0 && w < 0)) { shown.add(s); opts.push(s); }
    k++;
  }
  if (opts.length < 4) throw new Error('選択肢が足りない');
  const pos = Math.floor(r() * 5);
  opts.splice(pos, 0, fmt(correct, d));
  return { choices: opts, correct: pos };
}
function textChoices(r: R, correctText: string, wrongs: string[]): { choices: string[]; correct: number } {
  const opts = [...new Set(wrongs.filter(w => w !== correctText))].slice(0, 4);
  if (opts.length < 4) throw new Error('選択肢が足りない：' + correctText);
  const pos = Math.floor(r() * 5);
  opts.splice(pos, 0, correctText);
  return { choices: opts, correct: pos };
}
const num = (x: number, d: number) => fmt(x, d);
const pn = (x: number) => (x < 0 ? `(${x})` : `${x}`); // 式の中の負の数は括弧で包む

// ── 生成器 ─────────────────────────────
export const GENERATORS: Generator[] = [];
const def = (g: Generator) => { GENERATORS.push(g); };

// 確率と分布
def({ id: 'bayes-test', title: '検査の陽性的中率（ベイズの定理）', moduleId: '1.3-total-prob', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const p = pick(r, [0.01, 0.02, 0.05, 0.1]);
  const se = pick(r, [0.9, 0.95, 0.99]);
  const sp = pick(r, [0.9, 0.95, 0.98, 0.99]);
  const tp = p * se, fp = (1 - p) * (1 - sp);
  const ans = tp / (tp + fp);
  const d = 3;
  const c = makeChoices(r, ans, [se, tp, tp / (tp + (1 - p) * sp), 1 - sp, p], d, 'prob');
  return { gid: 'bayes-test', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`ある病気の有病率は $${p}$ です。検査は、病気の人を $${se}$ の確率で陽性と判定し、病気でない人を $${sp}$ の確率で陰性と判定します。陽性と判定された人が実際に病気である確率を求めてください。`,
    steps: [
      String.raw`病気で陽性：$${p} \times ${se} = ${num(tp, 5)}$`,
      String.raw`病気でないのに陽性：$${num(1 - p, 2)} \times ${num(1 - sp, 2)} = ${num(fp, 5)}$`,
      String.raw`陽性のうち病気の割合：$${num(tp, 5)} / (${num(tp, 5)} + ${num(fp, 5)}) = ${num(ans, 4)}$`,
    ],
    params: { p, se, sp } };
} });

def({ id: 'binom-pmf', title: '二項分布の確率', moduleId: '1.6-binomial', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const n = randint(r, 5, 10), p = pick(r, [0.1, 0.2, 0.3, 0.4, 0.5]), k = randint(r, 1, 3);
  const ans = comb(n, k) * p ** k * (1 - p) ** (n - k);
  const d = 3;
  const c = makeChoices(r, ans, [p ** k * (1 - p) ** (n - k), comb(n, k) * p ** k, comb(n, k) * p ** (n - k) * (1 - p) ** k, n * p * (1 - p)], d, 'prob');
  return { gid: 'binom-pmf', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`不良品の割合が $${p}$ の工程から製品を $${n}$ 個取り出します。各製品が不良かどうかは独立とします。不良品がちょうど $${k}$ 個である確率を求めてください。`,
    steps: [
      String.raw`不良品の個数 $X$ は二項分布 $B(${n},\ ${p})$ に従います`,
      String.raw`$P(X = ${k}) = {}_{${n}}\mathrm{C}_{${k}}\,(${p})^{${k}}(${num(1 - p, 1)})^{${n - k}} = ${comb(n, k)} \times ${num(p ** k, 6)} \times ${num((1 - p) ** (n - k), 6)} = ${num(ans, 4)}$`,
    ],
    params: { n, p, k } };
} });

def({ id: 'poisson-cdf', title: 'ポアソン分布の確率', moduleId: '1.7-poisson', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const lam = pick(r, [1, 1.5, 2, 2.5, 3]), k = randint(r, 1, 3);
  const e = roundTo(Math.exp(-lam), 4);
  let s = 0, term = 1; const terms: string[] = [];
  for (let i = 0; i <= k; i++) { if (i > 0) term = term * lam / i; s += term; terms.push(num(term, 4)); }
  const ans = e * s;
  const d = 3;
  const c = makeChoices(r, ans, [e * term, 1 - e * s, e * (s - term), e * (s + term * lam / (k + 1))], d, 'prob');
  return { gid: 'poisson-cdf', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`1時間あたりの問い合わせ件数は、平均 $${lam}$ 件のポアソン分布に従うとします。ある1時間の件数が $${k}$ 件以下である確率を求めてください。必要なら $e^{-${lam}} = ${num(e, 4)}$ を使ってください。`,
    steps: [
      String.raw`$P(X = i) = e^{-\lambda}\lambda^i / i!$ を $i = 0, \ldots, ${k}$ について足します`,
      String.raw`$\lambda^i / i!$ は順に $${terms.join(',\\ ')}$ で、合計 $${num(s, 4)}$`,
      String.raw`$${num(e, 4)} \times ${num(s, 4)} = ${num(ans, 4)}$`,
    ],
    params: { lam, k, e } };
} });

def({ id: 'var-linear', title: '和の分散（共分散を含む）', moduleId: '1.4b-mean-variance', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const vx = pick(r, [4, 9, 16, 25]), vy = pick(r, [1, 4, 9, 16]);
  const rho = pick(r, [-0.5, -0.3, 0.2, 0.4, 0.5]);
  const a = pick(r, [1, 2, 3]), b = pick(r, [-2, -1, 1, 2]);
  const cov = rho * Math.sqrt(vx * vy);
  const ans = a * a * vx + b * b * vy + 2 * a * b * cov;
  const d = 1;
  const c = makeChoices(r, ans, [a * a * vx + b * b * vy, a * vx + b * vy + 2 * a * b * cov, a * a * vx + b * b * vy - 2 * a * b * cov, a * a * vx + b * b * vy + a * b * cov], d, 'pos');
  const sb = b < 0 ? `- ${b === -1 ? '' : -b}` : `+ ${b === 1 ? '' : b}`;
  return { gid: 'var-linear', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`$V[X] = ${vx}$、$V[Y] = ${vy}$、$X$ と $Y$ の相関係数は $${rho}$ です。$${a === 1 ? '' : a}X ${sb}Y$ の分散を求めてください。`,
    steps: [
      String.raw`共分散は $\rho\sqrt{V[X]V[Y]} = ${rho} \times \sqrt{${vx} \times ${vy}} = ${num(cov, 1)}$`,
      String.raw`$V[aX + bY] = a^2V[X] + b^2V[Y] + 2ab\,\mathrm{Cov}(X, Y)$`,
      String.raw`$= ${a * a} \times ${vx} + ${b * b} \times ${vy} + 2 \times ${a} \times (${b}) \times (${num(cov, 1)}) = ${num(ans, 1)}$`,
    ],
    params: { vx, vy, rho, a, b } };
} });

def({ id: 'normal-interval', title: '正規分布の確率（標準化と付表1）', moduleId: '1.10-normal-dist', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const mu = pick(r, [50, 60, 100, 170]), sd = pick(r, [4, 5, 8, 10]);
  const z1 = -roundTo(randint(r, 20, 150) / 100, 2), z2 = roundTo(randint(r, 30, 200) / 100, 2);
  const a = mu + z1 * sd, b = mu + z2 * sd;
  const ans = 1 - qz(z1) - qz(z2);
  const d = 4;
  const c = makeChoices(r, ans, [qz(z2) - qz(z1), 1 - qz(z2), qz(z1) + qz(z2), 1 - 2 * qz(z2)], d, 'prob');
  return { gid: 'normal-interval', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['z'],
    stem: String.raw`$X$ は平均 $${mu}$、標準偏差 $${sd}$ の正規分布に従います。$P(${num(a, 2)} < X < ${num(b, 2)})$ を、付表1を使って求めてください。`,
    steps: [
      String.raw`標準化：$z_1 = (${num(a, 2)} - ${mu})/${sd} = ${num(z1, 2)}$、$z_2 = (${num(b, 2)} - ${mu})/${sd} = ${num(z2, 2)}$`,
      String.raw`付表1：$P(Z > ${num(-z1, 2)}) = ${num(qz(z1), 4)}$、$P(Z > ${num(z2, 2)}) = ${num(qz(z2), 4)}$`,
      String.raw`左右の裾を除いて $1 - ${num(qz(z1), 4)} - ${num(qz(z2), 4)} = ${num(ans, 4)}$`,
    ],
    params: { mu, sd, a: roundTo(a, 2), b: roundTo(b, 2) } };
} });

def({ id: 'clt-mean', title: '標本平均の確率（中心極限定理）', moduleId: '1.11-lln-clt', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  // 標準誤差が割り切れる組だけを使い、境目を小数第2位までで表せるようにする（z が表の行にちょうど乗る）
  const [n, sd] = pick(r, [[36, 6], [64, 8], [100, 10], [25, 6], [100, 12], [25, 8], [16, 8], [25, 10], [36, 12]] as const);
  const mu = pick(r, [20, 50, 80]);
  const se = sd / Math.sqrt(n);
  const zz = roundTo(randint(r, 10, 50) * 0.05, 2);
  const cval = roundTo(mu + zz * se, 2);
  const ans = qz(zz);
  const d = 4;
  const zw = roundTo((cval - mu) / sd, 2);
  const c = makeChoices(r, ans, [qz(zw), 1 - ans, 2 * ans, qz(roundTo((cval - mu) / (sd / n), 2))], d, 'prob');
  return { gid: 'clt-mean', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['z'],
    stem: String.raw`平均 $${mu}$、標準偏差 $${sd}$ の母集団から、大きさ $${n}$ の標本を無作為に取ります。標本平均 $\bar{X}$ が $${num(cval, 2)}$ を超える確率を、正規分布で近似して求めてください。`,
    steps: [
      String.raw`$\bar{X}$ は近似的に $N(${mu},\ ${sd}^2/${n})$ に従い、標準誤差は $${sd}/\sqrt{${n}} = ${num(se, 2)}$`,
      String.raw`$z = (${num(cval, 2)} - ${mu}) / ${num(se, 2)} = ${num(zz, 2)}$`,
      String.raw`付表1：$P(Z > ${num(zz, 2)}) = ${num(ans, 4)}$`,
    ],
    params: { n, mu, sd, c: cval } };
} });

def({ id: 'exp-memoryless', title: '指数分布の確率と無記憶性', moduleId: '1.8-continuous', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const mean = pick(r, [2, 4, 5, 10]), s = pick(r, [1, 2, 3, 5]), t = pick(r, [1, 2, 4]);
  const lam = 1 / mean;
  const e = roundTo(Math.exp(-lam * t), 4);
  const ans = e;
  // s と t が同じだと同じ値が2回並ぶので、重なりを外す
  const hint = [...new Set([s, t, s + t].map(x => String.raw`$e^{-${num(lam * x, 2)}} = ${num(Math.exp(-lam * x), 4)}$`))].join('、');
  const d = 4;
  const c = makeChoices(r, ans, [roundTo(Math.exp(-lam * (s + t)), 4), 1 - e, roundTo(Math.exp(-lam * s), 4), lam * t], d, 'prob');
  return { gid: 'exp-memoryless', seed, digits: d, answer: ans, ...c,
    stem: String.raw`ある部品の寿命（年）は、平均 $${mean}$ 年の指数分布に従います。すでに $${s}$ 年使えている部品が、さらに $${t}$ 年以上使える確率を求めてください。必要なら ${hint} を使ってください。`,
    steps: [
      String.raw`指数分布は無記憶性 $P(X > s + t \mid X > s) = P(X > t)$ をもちます`,
      String.raw`$P(X > ${t}) = e^{-${t}/${mean}} = e^{-${num(lam * t, 2)}} = ${num(e, 4)}$`,
    ],
    params: { mean, s, t } };
} });

// 推定
def({ id: 'ci-mean-t', title: '母平均の信頼区間（t 分布）', moduleId: '1.16-ci', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [6, 8, 10, 12, 16, 20, 25]), xbar = roundTo(randint(r, 400, 800) / 10, 1), s = pick(r, [2, 3, 4, 5, 6]);
  const conf = pick(r, [95, 99]);
  const a = conf === 95 ? 0.025 : 0.005;
  const tp = tPoint(n - 1, a);
  const half = tp * s / Math.sqrt(n);
  const ans = xbar + half;
  const d = 2;
  const zp = conf === 95 ? 1.96 : 2.576;
  const c = makeChoices(r, ans, [xbar + zp * s / Math.sqrt(n), xbar + tPoint(n - 1, conf === 95 ? 0.05 : 0.01) * s / Math.sqrt(n), xbar + tp * s / n, xbar + (T_TABLE[String(n)] ? T_TABLE[String(n)][T_ALPHAS.indexOf(a)] : tp) * s / Math.sqrt(n)], d);
  return { gid: 'ci-mean-t', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['t'],
    stem: String.raw`正規母集団から大きさ $${n}$ の標本を取り、標本平均 $${num(xbar, 1)}$、不偏分散の平方根 $s = ${s}$ を得ました。母平均の ${conf}% 信頼区間の上限を求めてください。`,
    steps: [
      String.raw`母分散が未知なので $t$ 分布を使い、自由度は $n - 1 = ${n - 1}$`,
      String.raw`付表2：$t_{${a}}(${n - 1}) = ${num(tp, 3)}$`,
      String.raw`上限 $= \bar{x} + t\,s/\sqrt{n} = ${num(xbar, 1)} + ${num(tp, 3)} \times ${s}/\sqrt{${n}} = ${num(ans, 2)}$`,
    ],
    params: { n, xbar, s, conf } };
} });

def({ id: 'ci-var', title: '母分散の信頼区間（χ² 分布）', moduleId: '1.16b-ci-proportion-variance', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [8, 10, 12, 15, 20, 25]), s2 = pick(r, [4, 6.5, 9, 12, 16, 25]);
  const lowPt = chiPoint(n - 1, 0.025), hiPt = chiPoint(n - 1, 0.975);
  const which = pick(r, ['下限', '上限'] as const);
  const ans = which === '下限' ? (n - 1) * s2 / lowPt : (n - 1) * s2 / hiPt;
  const other = which === '下限' ? (n - 1) * s2 / hiPt : (n - 1) * s2 / lowPt;
  const d = 2;
  const c = makeChoices(r, ans, [other, n * s2 / (which === '下限' ? lowPt : hiPt), (n - 1) * s2 / chiPoint(n, which === '下限' ? 0.025 : 0.975), (n - 1) * s2 / chiPoint(n - 1, which === '下限' ? 0.05 : 0.95)], d, 'pos');
  return { gid: 'ci-var', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['chi2'],
    stem: String.raw`正規母集団から大きさ $${n}$ の標本を取り、不偏分散 $s^2 = ${s2}$ を得ました。母分散 $\sigma^2$ の 95% 信頼区間の${which}を求めてください。`,
    steps: [
      String.raw`$(n-1)s^2/\sigma^2$ は自由度 $${n - 1}$ の $\chi^2$ 分布に従います`,
      String.raw`付表3：上側 2.5% 点 $${num(lowPt, 3)}$、上側 97.5% 点 $${num(hiPt, 3)}$`,
      which === '下限'
        ? String.raw`下限は大きい方の点で割ります：$${n - 1} \times ${s2} / ${num(lowPt, 3)} = ${num(ans, 2)}$`
        : String.raw`上限は小さい方の点で割ります：$${n - 1} \times ${s2} / ${num(hiPt, 3)} = ${num(ans, 2)}$`,
    ],
    params: { n, s2, which } };
} });

def({ id: 'ci-prop', title: '母比率の信頼区間', moduleId: '1.16b-ci-proportion-variance', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [100, 200, 400, 500, 1000]), ph = pick(r, [0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const x = n * ph;
  const half = 1.96 * Math.sqrt(ph * (1 - ph) / n);
  const ans = ph - half;
  const d = 3;
  const c = makeChoices(r, ans, [ph - 1.645 * Math.sqrt(ph * (1 - ph) / n), ph - 1.96 * ph * (1 - ph) / Math.sqrt(n), ph - 1.96 * Math.sqrt(ph * (1 - ph)) / n, ph - 2.576 * Math.sqrt(ph * (1 - ph) / n)], d, 'prob');
  return { gid: 'ci-prop', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['z'],
    stem: String.raw`$${n}$ 人に聞いたところ、$${x}$ 人が「はい」と答えました。母比率の 95% 信頼区間の下限を、正規近似で求めてください。`,
    steps: [
      String.raw`$\hat{p} = ${x}/${n} = ${ph}$`,
      String.raw`標準誤差 $\sqrt{\hat{p}(1-\hat{p})/n} = \sqrt{${ph} \times ${num(1 - ph, 2)} / ${n}} = ${num(Math.sqrt(ph * (1 - ph) / n), 4)}$`,
      String.raw`下限 $= ${ph} - 1.96 \times ${num(Math.sqrt(ph * (1 - ph) / n), 4)} = ${num(ans, 3)}$`,
    ],
    params: { n, x } };
} });

def({ id: 'sample-size', title: '必要な標本の大きさ', moduleId: '1.16-ci', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const sd = pick(r, [5, 8, 10, 12, 15, 20]), E = pick(r, [1, 1.5, 2, 2.5, 3]);
  const conf = pick(r, [95, 99]);
  const zp = conf === 95 ? 1.96 : 2.58;
  const ans = Math.ceil((zp * sd / E) ** 2 - 1e-9);
  const d = 0;
  const c = makeChoices(r, ans, [Math.ceil(zp * sd / E), Math.ceil((zp * sd / (2 * E)) ** 2), Math.ceil(((conf === 95 ? 1.645 : 1.96) * sd / E) ** 2), Math.floor((zp * sd / E) ** 2)], d, 'pos');
  return { gid: 'sample-size', seed, digits: d, answer: ans, ...c, tables: ['z'],
    stem: String.raw`母標準偏差が $${sd}$ と分かっている母集団の平均を推定します。${conf}% 信頼区間の片側の幅（推定値から端までの距離）を $${E}$ 以下にするには、標本の大きさは最小でいくつ必要ですか。標準正規分布の上側 ${conf === 95 ? '2.5' : '0.5'}% 点は ${zp} を使ってください。`,
    steps: [
      String.raw`片側の幅は $z\,\sigma/\sqrt{n}$ なので、$z\,\sigma/\sqrt{n} \le ${E}$ を $n$ について解きます`,
      String.raw`$n \ge (z\sigma/E)^2 = (${zp} \times ${sd} / ${E})^2 = ${num((zp * sd / E) ** 2, 2)}$`,
      String.raw`整数に切り上げて $n = ${ans}$`,
    ],
    params: { sd, E, conf } };
} });

def({ id: 'mle-exp', title: '最尤推定値（指数分布）', moduleId: '1.14-estimation', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [4, 5, 6]);
  const xs = Array.from({ length: n }, () => randint(r, 1, 12));
  const sum = xs.reduce((a, b) => a + b, 0);
  const ans = n / sum;
  const d = 3;
  const c = makeChoices(r, ans, [sum / n, (n - 1) / sum, 1 / Math.max(...xs), n / (sum * sum)], d, 'pos');
  return { gid: 'mle-exp', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`待ち時間が密度 $f(x) = \lambda e^{-\lambda x}\ (x > 0)$ の指数分布に従うとして、$${n}$ 回の観測値 $${xs.join(',\\ ')}$ を得ました。$\lambda$ の最尤推定値を求めてください。`,
    steps: [
      String.raw`対数尤度 $\ell(\lambda) = n\log\lambda - \lambda\sum x_i$`,
      String.raw`$\ell'(\lambda) = n/\lambda - \sum x_i = 0$ より $\hat{\lambda} = n / \sum x_i = 1/\bar{x}$`,
      String.raw`$\hat{\lambda} = ${n} / ${sum} = ${num(ans, 4)}$`,
    ],
    params: { n, sum } };
} });

// 検定
def({ id: 't-test-one', title: '1標本 t 検定の統計量', moduleId: '1.18c-t-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [9, 16, 25]), mu0 = pick(r, [50, 100, 200]), s = pick(r, [6, 8, 10, 12]);
  const diff = roundTo(randint(r, 10, 60) / 10, 1);
  const xbar = mu0 + diff;
  const tval = diff / (s / Math.sqrt(n));
  const d = 2;
  const c = makeChoices(r, tval, [diff / s, diff / (s / n), diff / (s / Math.sqrt(n - 1)), diff * Math.sqrt(n) / (s * s)], d, 'pos');
  return { gid: 't-test-one', seed, digits: d, answer: roundTo(tval, d), ...c, tables: ['t'],
    stem: String.raw`内容量が正規分布に従う製品について、平均が $${mu0}$ かどうかを調べるため、$${n}$ 個を測ったところ、標本平均 $${num(xbar, 1)}$、不偏分散の平方根 $s = ${s}$ でした。$H_0: \mu = ${mu0}$ の $t$ 検定統計量の値を求めてください。`,
    steps: [
      String.raw`$t = (\bar{x} - \mu_0)/(s/\sqrt{n}) = (${num(xbar, 1)} - ${mu0}) / (${s}/\sqrt{${n}}) = ${num(diff, 1)} / ${num(s / Math.sqrt(n), 3)} = ${num(tval, 3)}$`,
      String.raw`両側 5% なら付表2の $t_{0.025}(${n - 1}) = ${num(tPoint(n - 1, 0.025), 3)}$ と比べます`,
    ],
    params: { n, mu0, xbar, s } };
} });

def({ id: 't-test-decision', title: 't 検定の判断（両側と片側）', moduleId: '1.18c-t-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [6, 8, 10, 12, 15, 20]);
  const df = n - 1;
  const t05 = tPoint(df, 0.05), t025 = tPoint(df, 0.025);
  // 片側では棄却・両側では棄却しない値を半分くらいの確率で作る
  const between = r() < 0.5;
  const tval = between ? roundTo(t05 + (t025 - t05) * (0.2 + 0.6 * r()), 2) : roundTo(pick(r, [t025 + 0.3, t05 - 0.3, t025 + 1.0]), 2);
  const oneRej = tval >= t05, twoRej = tval >= t025;
  const label = (o: boolean, t: boolean) => `片側：${o ? '棄却する' : '棄却しない'}、両側：${t ? '棄却する' : '棄却しない'}`;
  const all = [[true, true], [true, false], [false, false], [false, true]].map(([o, t]) => label(o, t));
  const c = textChoices(r, label(oneRej, twoRej), [...all, '自由度が足りないので判断できない']);
  return { gid: 't-test-decision', seed, digits: 2, answer: tval, ...c, choiceOnly: true, tables: ['t'],
    stem: String.raw`大きさ $${n}$ の標本で 1標本 $t$ 検定をしたところ、$t = ${num(tval, 2)}$ でした。有意水準 5% で、片側検定（$H_1: \mu > \mu_0$）と両側検定のそれぞれの判断として正しいものを選んでください。`,
    steps: [
      String.raw`自由度 $${df}$。付表2：片側 5% 点 $t_{0.05}(${df}) = ${num(t05, 3)}$、両側 5% 点 $t_{0.025}(${df}) = ${num(t025, 3)}$`,
      String.raw`片側：$${num(tval, 2)} ${oneRej ? '\\ge' : '<'} ${num(t05, 3)}$ なので${oneRej ? '棄却します' : '棄却しません'}`,
      String.raw`両側：$${num(tval, 2)} ${twoRej ? '\\ge' : '<'} ${num(t025, 3)}$ なので${twoRej ? '棄却します' : '棄却しません'}`,
    ],
    params: { n, t: tval, one: oneRej ? 1 : 0, two: twoRej ? 1 : 0 } };
} });

def({ id: 't-test-pooled', title: '2標本 t 検定（プール分散）', moduleId: '1.18c-t-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n1 = pick(r, [6, 8, 10, 12]), n2 = pick(r, [6, 8, 10, 12]);
  const s1 = pick(r, [3, 4, 5, 6]), s2 = pick(r, [3, 4, 5, 6]);
  const diff = roundTo(randint(r, 15, 60) / 10, 1);
  const sp2 = ((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / (n1 + n2 - 2);
  const se = Math.sqrt(sp2 * (1 / n1 + 1 / n2));
  const tval = diff / se;
  const d = 2;
  const c = makeChoices(r, tval, [diff / Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2), diff / Math.sqrt(sp2), diff / Math.sqrt(sp2 / (n1 + n2)), diff / (Math.sqrt(sp2) * (1 / n1 + 1 / n2)), diff / Math.sqrt((s1 + s2) ** 2 / 4 * (1 / n1 + 1 / n2) * 2)], d, 'pos');
  return { gid: 't-test-pooled', seed, digits: d, answer: roundTo(tval, d), ...c, tables: ['t'],
    stem: String.raw`正規分布に従う2つの独立な群を比べます。群1は $n_1 = ${n1}$、$s_1 = ${s1}$、群2は $n_2 = ${n2}$、$s_2 = ${s2}$ で、標本平均の差は $${num(diff, 1)}$ でした（$s$ は不偏分散の平方根）。母分散が等しいと仮定して、2標本 $t$ 検定の統計量の値を求めてください。`,
    steps: [
      String.raw`プール分散 $s_p^2 = \{(${n1}-1)${s1}^2 + (${n2}-1)${s2}^2\}/(${n1}+${n2}-2) = ${num(sp2, 3)}$`,
      String.raw`標準誤差 $\sqrt{s_p^2(1/${n1} + 1/${n2})} = ${num(se, 3)}$`,
      String.raw`$t = ${num(diff, 1)} / ${num(se, 3)} = ${num(tval, 3)}$（自由度 $${n1 + n2 - 2}$）`,
    ],
    params: { n1, n2, s1, s2, diff } };
} });

def({ id: 'chi2-var-test', title: '母分散の χ² 検定', moduleId: '1.18d-variance-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [8, 10, 12, 15, 20]), s0 = pick(r, [2, 4, 5]), s = roundTo(s0 * (1 + randint(r, 10, 60) / 100), 2);
  const stat = (n - 1) * s * s / (s0 * s0);
  const crit = chiPoint(n - 1, 0.05);
  const rej = stat >= crit;
  const label = (v: number, j: boolean) => `統計量 ${num(v, 2)}、${j ? '棄却する' : '棄却しない'}`;
  const c = textChoices(r, label(stat, rej), [label(stat, !rej), label(n * s * s / (s0 * s0), rej), label((n - 1) * s / s0, rej), label((n - 1) * s * s / (s0 * s0) / (n - 1), !rej)]);
  return { gid: 'chi2-var-test', seed, digits: 2, answer: roundTo(stat, 2), ...c, choiceOnly: true, tables: ['chi2'],
    stem: String.raw`長さが正規分布に従い、標準偏差が $${s0}$ に保たれているはずの工程で $${n}$ 個を測り、不偏分散の平方根 $s = ${num(s, 2)}$ を得ました。「ばらつきが大きくなった」かを有意水準 5% の片側検定で調べるとき、検定統計量と判断の組を選んでください。`,
    steps: [
      String.raw`$\chi^2 = (n-1)s^2/\sigma_0^2 = ${n - 1} \times ${num(s, 2)}^2 / ${s0}^2 = ${num(stat, 3)}$`,
      String.raw`付表3：自由度 $${n - 1}$ の上側 5% 点は $${num(crit, 3)}$`,
      String.raw`$${num(stat, 2)} ${rej ? '\\ge' : '<'} ${num(crit, 3)}$ なので${rej ? '棄却します' : '棄却しません'}`,
    ],
    params: { n, s0, s, rej: rej ? 1 : 0 } };
} });

def({ id: 'f-test', title: '等分散の F 検定', moduleId: '1.18d-variance-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n1 = pick(r, [6, 8, 10, 11, 13, 16]), n2 = pick(r, [6, 8, 10, 11, 13, 16, 21]);
  const v2 = pick(r, [4, 9, 16, 25]);
  const ratio = roundTo(1.5 + randint(r, 0, 30) / 10, 1);
  const v1 = roundTo(v2 * ratio, 1);
  const F = v1 / v2;
  const crit = F025[`${n1 - 1},${n2 - 1}`];
  const rej = F >= crit;
  const label = (j: boolean, cv: number, pct = '2.5') => `F = ${num(F, 2)} を上側 ${pct}% 点 ${num(cv, 3)} と比べて、${j ? '棄却する' : '棄却しない'}`;
  const alt = F025[`${n2 - 1},${n1 - 1}`];
  const f05 = F05[`${n1 - 1},${n2 - 1}`];
  const inv = `F = ${num(v2 / v1, 2)} を下側 2.5% 点と比べて、`;
  const c = textChoices(r, label(rej, crit), [
    label(!rej, crit), label(F >= alt, alt), label(F < alt, alt), label(F >= f05, f05, '5'), label(F < f05, f05, '5'),
    inv + (rej ? '棄却しない' : '棄却する'), '標本の大きさが違うので F 検定は使えない',
  ]);
  return { gid: 'f-test', seed, digits: 2, answer: roundTo(F, 2), ...c, choiceOnly: true, tables: ['F'],
    stem: String.raw`2台の機械で独立に作った部品の長さ（どちらも正規分布に従う）の不偏分散は、機械A（$${n1}$ 個）で $${v1}$、機械B（$${n2}$ 個）で $${v2}$ でした。母分散が等しいかを有意水準 5% の両側検定で調べます。正しい手順と判断を選んでください。`,
    steps: [
      String.raw`大きい方を分子に置き $F = ${v1}/${v2} = ${num(F, 3)}$`,
      String.raw`自由度は（分子 $${n1 - 1}$、分母 $${n2 - 1}$）。両側 5% なので付表4の上側 2.5% 点 $F_{0.025}(${n1 - 1}, ${n2 - 1}) = ${num(crit, 3)}$ と比べます`,
      String.raw`$${num(F, 2)} ${rej ? '\\ge' : '<'} ${num(crit, 3)}$ なので${rej ? '棄却します' : '棄却しません'}`,
    ],
    params: { n1, n2, v1, v2, rej: rej ? 1 : 0 } };
} });

def({ id: 'prop-z-test', title: '母比率の検定', moduleId: '1.20d-proportion-poisson', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [100, 200, 400, 900]), p0 = pick(r, [0.1, 0.2, 0.3, 0.5]);
  const x = Math.round(n * p0 + randint(r, 2, 6) * Math.sqrt(n * p0 * (1 - p0)) / 2.5);
  const ph = x / n;
  const z = (ph - p0) / Math.sqrt(p0 * (1 - p0) / n);
  const d = 2;
  const c = makeChoices(r, z, [(ph - p0) / Math.sqrt(ph * (1 - ph) / n), (ph - p0) / Math.sqrt(p0 * (1 - p0)), (x - n * p0) / (n * p0 * (1 - p0)), (ph - p0) / (p0 * (1 - p0) / n) / 100], d);
  return { gid: 'prop-z-test', seed, digits: d, answer: roundTo(z, d), ...c, tables: ['z'],
    stem: String.raw`これまでの割合が $${p0}$ の商品について、$${n}$ 人中 $${x}$ 人が購入しました。$H_0: p = ${p0}$ の検定で、正規近似による検定統計量 $z$ の値を求めてください（分母には $H_0$ の値を使います）。`,
    steps: [
      String.raw`$\hat{p} = ${x}/${n} = ${num(ph, 4)}$`,
      String.raw`$z = (\hat{p} - p_0)/\sqrt{p_0(1-p_0)/n} = (${num(ph, 4)} - ${p0}) / \sqrt{${p0} \times ${num(1 - p0, 1)} / ${n}} = ${num(z, 3)}$`,
    ],
    params: { n, p0, x } };
} });

def({ id: 'gof-die', title: '適合度検定の統計量', moduleId: '1.20-testing-applied', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const N = pick(r, [60, 120]), E = N / 6;
  const dev = [0, 0, 0, 0, 0, 0].map(() => randint(r, -5, 5));
  const shift = Math.round(dev.reduce((a, b) => a + b, 0) / 6);
  const obs = dev.map(v => E + v - shift);
  obs[5] += N - obs.reduce((a, b) => a + b, 0);
  const stat = obs.reduce((a, o) => a + (o - E) ** 2 / E, 0);
  const d = 2;
  const c = makeChoices(r, stat, [obs.reduce((a, o) => a + (o - E) ** 2, 0) / N, obs.reduce((a, o) => a + Math.abs(o - E) / E, 0), obs.reduce((a, o) => a + (o - E) ** 2 / o, 0), stat * 6 / 5], d, 'pos');
  return { gid: 'gof-die', seed, digits: d, answer: roundTo(stat, d), ...c, tables: ['chi2'],
    stem: String.raw`サイコロを $${N}$ 回投げたところ、1から6の目がそれぞれ $${obs.join(',\\ ')}$ 回出ました。公正なサイコロかを調べる適合度検定の $\chi^2$ 統計量の値を求めてください。`,
    steps: [
      String.raw`期待度数はどの目も $${N}/6 = ${E}$`,
      String.raw`$\chi^2 = \sum (O_i - E_i)^2/E_i = (${obs.map(o => `${(o - E) ** 2}`).join(' + ')})/${E} = ${num(stat, 3)}$`,
      String.raw`自由度 $6 - 1 = 5$ の上側 5% 点 $${num(chiPoint(5, 0.05), 3)}$ と比べます`,
    ],
    params: { N, obs: obs.join(',') } };
} });

def({ id: 'indep-2x2', title: '2×2 分割表の独立性の検定', moduleId: '3.4-contingency', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  let a = 0, b = 0, c0 = 0, dd = 0, n = 0;
  // 関連がほとんど無い表（統計量が 0.5 未満）は作り直す
  for (let tries = 0; tries < 50; tries++) {
    a = randint(r, 10, 40); b = randint(r, 10, 40); c0 = randint(r, 10, 40); dd = randint(r, 10, 40); n = a + b + c0 + dd;
    if (n * (a * dd - b * c0) ** 2 / ((a + b) * (c0 + dd) * (a + c0) * (b + dd)) >= 0.5) break;
  }
  const stat = n * (a * dd - b * c0) ** 2 / ((a + b) * (c0 + dd) * (a + c0) * (b + dd));
  const d = 2;
  const yates = n * Math.max(0, Math.abs(a * dd - b * c0) - n / 2) ** 2 / ((a + b) * (c0 + dd) * (a + c0) * (b + dd));
  const c = makeChoices(r, stat, [yates, stat * 2, stat / 2, Math.sqrt(stat)], d, 'pos');
  return { gid: 'indep-2x2', seed, digits: d, answer: roundTo(stat, d), ...c, tables: ['chi2'],
    stem: String.raw`ある広告を見たかどうかと、商品を買ったかどうかを $${n}$ 人に調べました。見て買った $${a}$ 人、見て買わなかった $${b}$ 人、見ずに買った $${c0}$ 人、見ずに買わなかった $${dd}$ 人です。独立性の検定の $\chi^2$ 統計量（連続修正なし）の値を求めてください。`,
    steps: [
      String.raw`2×2 表では $\chi^2 = n(ad - bc)^2 / \{(a+b)(c+d)(a+c)(b+d)\}$`,
      String.raw`$= ${n} \times (${a} \times ${dd} - ${b} \times ${c0})^2 / (${a + b} \times ${c0 + dd} \times ${a + c0} \times ${b + dd}) = ${num(stat, 3)}$`,
      String.raw`自由度 1 の上側 5% 点 $${num(chiPoint(1, 0.05), 3)}$ と比べます`,
    ],
    params: { a, b, c: c0, d: dd } };
} });

def({ id: 'corr-t', title: '無相関の検定', moduleId: '1.20-testing-applied', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [10, 12, 15, 20, 27, 30]), rr = pick(r, [0.3, 0.35, 0.4, 0.45, 0.5, 0.6]);
  const tval = rr * Math.sqrt(n - 2) / Math.sqrt(1 - rr * rr);
  const d = 2;
  const c = makeChoices(r, tval, [rr * Math.sqrt(n) / Math.sqrt(1 - rr * rr), rr * Math.sqrt(n - 2) / (1 - rr * rr), rr * Math.sqrt(n - 1), rr * Math.sqrt(n - 2)], d, 'pos');
  return { gid: 'corr-t', seed, digits: d, answer: roundTo(tval, d), ...c, tables: ['t'],
    stem: String.raw`2変量正規分布に従う $${n}$ 組のデータから、標本相関係数 $r = ${rr}$ を得ました。母相関係数が 0 かを調べる $t$ 検定統計量の値を求めてください。`,
    steps: [
      String.raw`$t = r\sqrt{n-2}/\sqrt{1-r^2} = ${rr} \times \sqrt{${n - 2}} / \sqrt{1 - ${rr}^2} = ${num(tval, 3)}$`,
      String.raw`自由度 $${n - 2}$ の $t$ 分布と比べます（両側 5% 点 $${num(tPoint(n - 2, 0.025), 3)}$）`,
    ],
    params: { n, r: rr } };
} });

def({ id: 'power-z', title: '片側 z 検定の検出力', moduleId: '1.18b-power', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  // 標準誤差が 2 か 4 になる組だけを使い、δ/SE を小数第3位が5の値にする（1.645 − δ/SE が付表1の行にちょうど乗る）
  const [sd, n] = pick(r, [[10, 25], [12, 36], [8, 16], [20, 25], [16, 16]] as const);
  const se = sd / Math.sqrt(n);
  const shift = (2 * randint(r, 50, 165) + 1) / 200;
  const delta = roundTo(se * shift, 2);
  const zcrit = 1.645;
  const zz = roundTo(zcrit - shift, 2);
  const ans = zz >= 0 ? qz(zz) : 1 - qz(zz);
  const d = 4;
  const z2 = roundTo(1.96 - shift, 2);
  const c = makeChoices(r, ans, [1 - ans, z2 >= 0 ? qz(z2) : 1 - qz(z2), qz(roundTo(delta / sd, 2)), 0.05], d, 'prob');
  return { gid: 'power-z', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['z'],
    stem: String.raw`母標準偏差 $${sd}$ が既知の正規母集団で、大きさ $${n}$ の標本を使い、$H_0: \mu = \mu_0$ 対 $H_1: \mu > \mu_0$ を有意水準 5% の $z$ 検定で調べます。本当の平均が $\mu_0 + ${num(delta, 2)}$ のときの検出力を求めてください（上側 5% 点は 1.645）。`,
    steps: [
      String.raw`標準誤差 $${sd}/\sqrt{${n}} = ${num(se, 2)}$。棄却するのは $\bar{X} > \mu_0 + 1.645 \times ${num(se, 2)}$ のとき`,
      String.raw`本当の平均のもとで標準化すると、境目は $z = 1.645 - ${num(delta, 2)}/${num(se, 2)} = 1.645 - ${num(shift, 3)} = ${num(zz, 2)}$`,
      String.raw`検出力 $= P(Z > ${num(zz, 2)}) = ${num(ans, 4)}$${zz < 0 ? '（$1 - P(Z > ' + num(-zz, 2) + ')$）' : ''}`,
    ],
    params: { sd, n, delta } };
} });

def({ id: 'paired-t', title: '対応のある t 検定', moduleId: '1.18c-t-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [9, 16, 25]), sd = pick(r, [3, 4, 5, 6, 8]);
  const dbar = roundTo(randint(r, 10, 50) / 10, 1);
  const tval = dbar / (sd / Math.sqrt(n));
  const d = 2;
  const c = makeChoices(r, tval, [dbar / sd, dbar / (sd / n), dbar / Math.sqrt(2 * sd * sd / n), dbar / (sd / Math.sqrt(n - 1))], d, 'pos');
  return { gid: 'paired-t', seed, digits: d, answer: roundTo(tval, d), ...c, tables: ['t'],
    stem: String.raw`$${n}$ 人に新しい練習法を試してもらい、前後の得点の差（後 − 前）を求めたところ、差の平均は $${num(dbar, 1)}$、差の不偏分散の平方根は $${sd}$ でした。差は正規分布に従うとします。「差の母平均は 0」を調べる対応のある $t$ 検定の統計量の値を求めてください。`,
    steps: [
      String.raw`1人ごとの差を1つのデータとみて、1標本の $t$ 検定をします（自由度 $${n - 1}$）`,
      String.raw`$t = \bar{d}/(s_d/\sqrt{n}) = ${num(dbar, 1)} / (${sd}/\sqrt{${n}}) = ${num(tval, 3)}$`,
      String.raw`両側 5% なら付表2の $t_{0.025}(${n - 1}) = ${num(tPoint(n - 1, 0.025), 3)}$ と比べます`,
    ],
    params: { n, sd, dbar } };
} });

def({ id: 'welch-t', title: 'ウェルチの t 検定の統計量', moduleId: '1.18c-t-tests', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n1 = pick(r, [5, 8, 10, 12]), n2 = pick(r, [15, 20, 25]);
  const s1 = pick(r, [8, 10, 12]), s2 = pick(r, [3, 4, 5]);
  const diff = roundTo(randint(r, 30, 90) / 10, 1);
  const se = Math.sqrt(s1 * s1 / n1 + s2 * s2 / n2);
  const tval = diff / se;
  const sp2 = ((n1 - 1) * s1 * s1 + (n2 - 1) * s2 * s2) / (n1 + n2 - 2);
  const d = 2;
  const c = makeChoices(r, tval, [diff / Math.sqrt(sp2 * (1 / n1 + 1 / n2)), diff / Math.sqrt(s1 / n1 + s2 / n2), diff / (s1 / Math.sqrt(n1) + s2 / Math.sqrt(n2)), diff / Math.sqrt((s1 * s1 + s2 * s2) / (n1 + n2))], d, 'pos');
  return { gid: 'welch-t', seed, digits: d, answer: roundTo(tval, d), ...c, tables: ['t'],
    stem: String.raw`正規分布に従う2つの独立な群で、群1は $n_1 = ${n1}$、$s_1 = ${s1}$、群2は $n_2 = ${n2}$、$s_2 = ${s2}$、標本平均の差は $${num(diff, 1)}$ でした（$s$ は不偏分散の平方根）。母分散が等しいとは限らないので、ウェルチの $t$ 検定を使います。検定統計量の値を求めてください。`,
    steps: [
      String.raw`分散を別々に使った標準誤差 $\sqrt{s_1^2/n_1 + s_2^2/n_2} = \sqrt{${s1 * s1}/${n1} + ${s2 * s2}/${n2}} = ${num(se, 3)}$`,
      String.raw`$t = ${num(diff, 1)} / ${num(se, 3)} = ${num(tval, 3)}$`,
      String.raw`自由度はウェルチ・サタースウェイトの式で求めます（整数でなければ、付表では小さい方の自由度を使うと控えめな判断になります）`,
    ],
    params: { n1, n2, s1, s2, diff } };
} });

def({ id: 'two-prop', title: '2つの母比率の差の検定', moduleId: '1.20d-proportion-poisson', area: '検定', gen: (seed) => {
  const r = mulberry32(seed);
  const n1 = pick(r, [100, 200, 250]), n2 = pick(r, [100, 200, 250]);
  const x1 = Math.round(n1 * pick(r, [0.3, 0.35, 0.4, 0.45])), x2 = Math.round(n2 * pick(r, [0.15, 0.2, 0.25]));
  const p1 = x1 / n1, p2 = x2 / n2, pp = (x1 + x2) / (n1 + n2);
  const z = (p1 - p2) / Math.sqrt(pp * (1 - pp) * (1 / n1 + 1 / n2));
  const d = 2;
  const c = makeChoices(r, z, [(p1 - p2) / Math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2), (p1 - p2) / Math.sqrt(pp * (1 - pp) / (n1 + n2)), (p1 - p2) / Math.sqrt(pp * (1 - pp) * (1 / n1 + 1 / n2)) / 2, (p1 - p2) / Math.sqrt(pp * (1 - pp))], d, 'any');
  return { gid: 'two-prop', seed, digits: d, answer: roundTo(z, d), ...c, tables: ['z'],
    stem: String.raw`広告Aを見た $${n1}$ 人のうち $${x1}$ 人、広告Bを見た $${n2}$ 人のうち $${x2}$ 人が商品を買いました。「2つの購入率は等しい」を調べる検定で、2つの群を合わせた比率を使った検定統計量 $z$ の値を求めてください。`,
    steps: [
      String.raw`$\hat{p}_1 = ${num(p1, 4)}$、$\hat{p}_2 = ${num(p2, 4)}$、合わせた比率 $\hat{p} = (${x1} + ${x2})/(${n1} + ${n2}) = ${num(pp, 4)}$`,
      String.raw`標準誤差 $\sqrt{\hat{p}(1-\hat{p})(1/${n1} + 1/${n2})} = ${num(Math.sqrt(pp * (1 - pp) * (1 / n1 + 1 / n2)), 4)}$`,
      String.raw`$z = (${num(p1, 4)} - ${num(p2, 4)}) / ${num(Math.sqrt(pp * (1 - pp) * (1 / n1 + 1 / n2)), 4)} = ${num(z, 3)}$`,
    ],
    params: { n1, n2, x1, x2 } };
} });

def({ id: 'density-moment', title: '密度関数からの期待値・分散・確率', moduleId: '1.4b-mean-variance', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const k = pick(r, [1, 2, 3, 4]);
  const which = pick(r, ['mean', 'var', 'prob'] as const);
  const a = pick(r, [0.5, 0.6, 0.8]);
  const mean = (k + 1) / (k + 2), ex2 = (k + 1) / (k + 3), v = ex2 - mean * mean;
  const ans = which === 'mean' ? mean : which === 'var' ? v : a ** (k + 1);
  const d = 4;
  const wr = which === 'mean' ? [1 / 2, k / (k + 1), (k + 1) / (k + 3), 1 / (k + 2)] : which === 'var' ? [ex2, 1 / 12, ex2 - mean, mean * (1 - mean)] : [a ** k, 1 - a ** (k + 1), (k + 1) * a ** k, a];
  const c = makeChoices(r, ans, wr, d, 'prob');
  const ask = which === 'mean' ? '期待値 $E[X]$' : which === 'var' ? '分散 $V[X]$' : `確率 $P(X \\le ${a})$`;
  return { gid: 'density-moment', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`確率変数 $X$ の密度関数が $f(x) = ${k + 1}${k === 1 ? 'x' : `x^{${k}}`}\ (0 < x < 1)$、それ以外で 0 です。${ask}を求めてください。`,
    steps: which === 'prob'
      ? [String.raw`$P(X \le ${a}) = \int_0^{${a}} ${k + 1}x^{${k}}\,dx = ${a}^{${k + 1}} = ${num(ans, 4)}$`]
      : [String.raw`$E[X] = \int_0^1 x \cdot ${k + 1}x^{${k}}\,dx = ${k + 1}/${k + 2}$`,
         String.raw`$E[X^2] = \int_0^1 x^2 \cdot ${k + 1}x^{${k}}\,dx = ${k + 1}/${k + 3}$`,
         ...(which === 'var' ? [String.raw`$V[X] = E[X^2] - (E[X])^2 = ${k + 1}/${k + 3} - (${k + 1}/${k + 2})^2 = ${num(v, 4)}$`] : [String.raw`$E[X] = ${num(mean, 4)}$`])],
    params: { k, which, a } };
} });

// 回帰と分散分析
def({ id: 'simple-reg', title: '単回帰の傾きと予測値', moduleId: '2.1-regression', area: '回帰と分散分析', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [10, 12, 20]), xbar = pick(r, [5, 10, 20]), ybar = pick(r, [30, 50, 80]);
  const sxx = pick(r, [40, 50, 80, 100, 125]), b = pick(r, [0.5, 0.8, 1.2, 1.5, 2.4, -0.6, -1.2]);
  const sxy = roundTo(b * sxx, 1);
  const slope = sxy / sxx;
  const x0 = xbar + pick(r, [-3, -2, 2, 3, 4]);
  const ans = ybar + slope * (x0 - xbar);
  const d = 2;
  const c = makeChoices(r, ans, [ybar + (sxx / sxy) * (x0 - xbar), slope * x0, ybar + slope * x0, ybar - slope * (x0 - xbar)], d);
  return { gid: 'simple-reg', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`$${n}$ 組のデータで、$\bar{x} = ${xbar}$、$\bar{y} = ${ybar}$、$S_{xx} = \sum(x_i - \bar{x})^2 = ${sxx}$、$S_{xy} = \sum(x_i - \bar{x})(y_i - \bar{y}) = ${sxy}$ でした。最小二乗法で $y$ を $x$ に回帰したとき、$x = ${x0}$ での予測値を求めてください。`,
    steps: [
      String.raw`傾き $\hat{\beta} = S_{xy}/S_{xx} = ${sxy}/${sxx} = ${num(slope, 3)}$`,
      String.raw`回帰直線は $(\bar{x}, \bar{y})$ を通るので $\hat{y} = ${ybar} + ${num(slope, 3)}(x - ${xbar})$`,
      String.raw`$x = ${x0}$ で $\hat{y} = ${num(ans, 3)}$`,
    ],
    params: { xbar, ybar, sxx, sxy, x0 } };
} });

def({ id: 'r2-from-ss', title: '決定係数と残差の分散', moduleId: '2.1c-model-evaluation', area: '回帰と分散分析', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [20, 25, 30, 40]), p = pick(r, [1, 2, 3]);
  const sst = pick(r, [200, 250, 400, 500]), rss = roundTo(sst * randint(r, 20, 60) / 100, 0);
  const r2 = 1 - rss / sst;
  const adj = 1 - (rss / (n - p - 1)) / (sst / (n - 1));
  const which = pick(r, ['決定係数', '自由度調整済み決定係数'] as const);
  const ans = which === '決定係数' ? r2 : adj;
  const d = 3;
  const c = makeChoices(r, ans, [which === '決定係数' ? adj : r2, rss / sst, 1 - (rss / (n - p)) / (sst / n), 1 - (rss / (n - p)) / (sst / (n - 1))], d, 'prob');
  return { gid: 'r2-from-ss', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`$${n}$ 個のデータに説明変数 $${p}$ 個（切片は別）の線形回帰を当てはめたところ、総平方和 $${sst}$、残差平方和 $${rss}$ でした。${which}を求めてください。`,
    steps: which === '決定係数'
      ? [String.raw`決定係数 $R^2 = 1 - (\text{残差平方和})/(\text{総平方和}) = 1 - ${rss}/${sst} = ${num(r2, 4)}$`]
      : [String.raw`平方和をそれぞれの自由度で割ってから比べます。残差の自由度は $n - p - 1 = ${n - p - 1}$、全体は $n - 1 = ${n - 1}$`,
         String.raw`$\bar{R}^2 = 1 - \{${rss}/${n - p - 1}\} / \{${sst}/${n - 1}\} = ${num(adj, 4)}$`],
    params: { n, p, sst, rss, which } };
} });

def({ id: 'anova-f', title: '一元配置分散分析の F 値', moduleId: '1.21-anova', area: '回帰と分散分析', gen: (seed) => {
  const r = mulberry32(seed);
  const k = pick(r, [3, 4]), m = pick(r, [5, 6, 8]);
  const N = k * m;
  const ssb = pick(r, [24, 36, 48, 60, 90]), ssw = pick(r, [80, 96, 120, 144, 180]);
  const F = (ssb / (k - 1)) / (ssw / (N - k));
  const d = 2;
  const c = makeChoices(r, F, [ssb / ssw, (ssb / k) / (ssw / N), (ssb / (k - 1)) / (ssw / (N - 1)), (ssw / (N - k)) / (ssb / (k - 1))], d, 'pos');
  const crit = F05[`${k - 1},${N - k}`];
  return { gid: 'anova-f', seed, digits: d, answer: roundTo(F, d), ...c, tables: ['F'],
    stem: String.raw`$${k}$ つの肥料を各 $${m}$ 区画で試しました。群間平方和は $${ssb}$、群内平方和は $${ssw}$ です。一元配置分散分析の $F$ 値を求めてください。`,
    steps: [
      String.raw`群間の平均平方 $${ssb}/(${k} - 1) = ${num(ssb / (k - 1), 3)}$、群内の平均平方 $${ssw}/(${N} - ${k}) = ${num(ssw / (N - k), 3)}$`,
      String.raw`$F = ${num(ssb / (k - 1), 3)}/${num(ssw / (N - k), 3)} = ${num(F, 3)}$`,
      String.raw`付表4：$F_{0.05}(${k - 1}, ${N - k}) = ${num(crit, 3)}$ と比べます`,
    ],
    params: { k, m, ssb, ssw } };
} });

def({ id: 'coef-ci', title: '回帰係数の信頼区間', moduleId: '2.1e-regression-inference', area: '回帰と分散分析', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [15, 20, 25, 30]), p = pick(r, [1, 2, 3]);
  const b = roundTo(randint(r, 5, 40) / 10, 1), se = roundTo(randint(r, 10, 80) / 100, 2);
  const df = n - p - 1;
  const tp = tPoint(df, 0.025);
  const ans = b - tp * se;
  const d = 2;
  const c = makeChoices(r, ans, [b - 1.96 * se, b - tPoint(n - 1, 0.025) * se, b - tPoint(df, 0.05) * se, b - tp * se / Math.sqrt(n)], d);
  return { gid: 'coef-ci', seed, digits: d, answer: roundTo(ans, d), ...c, tables: ['t'],
    stem: String.raw`$${n}$ 個のデータに説明変数 $${p}$ 個（切片あり）の重回帰を当てはめました。ある係数の推定値は $${num(b, 1)}$、標準誤差は $${num(se, 2)}$ です。この係数の 95% 信頼区間の下限を求めてください。`,
    steps: [
      String.raw`自由度は $n - p - 1 = ${df}$`,
      String.raw`付表2：$t_{0.025}(${df}) = ${num(tp, 3)}$`,
      String.raw`下限 $= ${num(b, 1)} - ${num(tp, 3)} \times ${num(se, 2)} = ${num(ans, 3)}$`,
    ],
    params: { n, p, b, se } };
} });

def({ id: 'two-way-anova', title: '二元配置分散分析（交互作用の F 値）', moduleId: '1.21c-two-way-anova', area: '回帰と分散分析', gen: (seed) => {
  const r = mulberry32(seed);
  // 誤差の自由度が付表4にある範囲（30以下）の組だけを使う
  const [a, b, rep] = pick(r, [[2, 2, 3], [2, 2, 4], [2, 2, 5], [2, 3, 3], [2, 3, 4], [2, 3, 5], [2, 4, 3], [2, 4, 4], [3, 3, 3], [3, 3, 4], [3, 4, 3]] as const);
  const dfAB = (a - 1) * (b - 1), dfE = a * b * (rep - 1);
  const ssAB = pick(r, [12, 18, 24, 30, 36]), ssE = pick(r, [60, 72, 90, 108, 120]);
  const F = (ssAB / dfAB) / (ssE / dfE);
  const d = 2;
  const c = makeChoices(r, F, [ssAB / ssE, (ssAB / (a * b - 1)) / (ssE / dfE), (ssAB / dfAB) / (ssE / (a * b * rep - 1)), (ssAB / dfAB) / (ssE / (a * b * rep - a * b + 1))], d, 'pos');
  return { gid: 'two-way-anova', seed, digits: d, answer: roundTo(F, d), ...c, tables: ['F'],
    stem: String.raw`因子A（$${a}$ 水準）と因子B（$${b}$ 水準）のすべての組で $${rep}$ 回ずつ実験し、二元配置分散分析をしました。交互作用の平方和は $${ssAB}$、誤差（残差）の平方和は $${ssE}$ です。交互作用の $F$ 値を求めてください。`,
    steps: [
      String.raw`交互作用の自由度 $(${a} - 1)(${b} - 1) = ${dfAB}$、誤差の自由度 $${a} \times ${b} \times (${rep} - 1) = ${dfE}$`,
      String.raw`$F = (${ssAB}/${dfAB}) / (${ssE}/${dfE}) = ${num(ssAB / dfAB, 3)} / ${num(ssE / dfE, 3)} = ${num(F, 3)}$`,
      String.raw`付表4：$F_{0.05}(${dfAB}, ${dfE}) = ${num(F05[`${dfAB},${dfE}`], 3)}$ と比べます`,
    ],
    params: { a, b, rep, ssAB, ssE } };
} });

def({ id: 'logit-odds', title: 'ロジスティック回帰のオッズ比と確率', moduleId: '2.6-glm', area: '回帰と分散分析', gen: (seed) => {
  const r = mulberry32(seed);
  const beta = pick(r, [0.2, 0.3, 0.4, 0.5, 0.7]), k = pick(r, [2, 3]);
  const which = pick(r, ['or', 'prob'] as const);
  const e1 = roundTo(Math.exp(beta), 4), ek = roundTo(Math.exp(beta * k), 4);
  const eta = pick(r, [-1, -0.5, 0.5, 1]);
  const eeta = roundTo(Math.exp(eta), 4);
  const ans = which === 'or' ? ek : eeta / (1 + eeta);
  const d = which === 'or' ? 3 : 4;
  const wr = which === 'or' ? [e1 * k, e1, beta * k, roundTo(Math.exp(beta), 4) + k - 1] : [eeta, 1 / (1 + eeta), eta, eeta / (2 + eeta)];
  const c = makeChoices(r, ans, wr, d, which === 'or' ? 'pos' : 'prob');
  return { gid: 'logit-odds', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: which === 'or'
      ? String.raw`ロジスティック回帰 $\log\{p/(1-p)\} = \beta_0 + \beta_1 x$ で $\hat{\beta}_1 = ${beta}$ でした。$x$ が $${k}$ 増えると、オッズは何倍になりますか。必要なら $e^{${beta}} = ${num(e1, 4)}$、$e^{${num(beta * k, 1)}} = ${num(ek, 4)}$ を使ってください。`
      : String.raw`ロジスティック回帰で、ある人の線形予測子が $\hat{\beta}_0 + \hat{\beta}_1 x = ${eta}$ でした。この人の $p$（事象が起きる確率）の推定値を求めてください。必要なら $e^{${eta}} = ${num(eeta, 4)}$ を使ってください。`,
    steps: which === 'or'
      ? [String.raw`$x$ が1増えるとオッズは $e^{\beta_1}$ 倍、$${k}$ 増えると $e^{${k}\beta_1}$ 倍`, String.raw`$e^{${k} \times ${beta}} = e^{${num(beta * k, 1)}} = ${num(ek, 4)}$`]
      : [String.raw`$p = e^{\eta}/(1 + e^{\eta})$`, String.raw`$= ${num(eeta, 4)}/(1 + ${num(eeta, 4)}) = ${num(ans, 4)}$`],
    params: { beta, k, which, eta } };
} });

// 多変量・ベイズ・時系列
def({ id: 'pca-contrib', title: '主成分の累積寄与率', moduleId: '2.2-pca', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const k = pick(r, [4, 5]);
  const ev = Array.from({ length: k }, () => roundTo(randint(r, 2, 30) / 10, 1)).sort((a, b) => b - a);
  const tot = ev.reduce((a, b) => a + b, 0);
  const m = 2;
  const ans = (ev[0] + ev[1]) / tot;
  const d = 3;
  const c = makeChoices(r, ans, [ev[0] / tot, (ev[0] + ev[1]) / k, ev[1] / tot, (ev[0] + ev[1]) / (tot - ev[k - 1])], d, 'prob');
  return { gid: 'pca-contrib', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`$${k}$ 変数の分散共分散行列の固有値が $${ev.map(v => v.toFixed(1)).join(',\\ ')}$ でした。第${m}主成分までの累積寄与率を求めてください。`,
    steps: [
      String.raw`固有値の合計（全分散）は $${num(tot, 1)}$`,
      String.raw`累積寄与率 $= (${ev[0]} + ${ev[1]})/${num(tot, 1)} = ${num(ans, 4)}$`,
    ],
    params: { ev: ev.join(',') } };
} });

def({ id: 'beta-binom', title: 'ベータ分布の事後平均', moduleId: '3.1-bayes', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const a = pick(r, [1, 2, 3, 5]), b = pick(r, [1, 2, 3, 5]);
  const n = pick(r, [10, 20, 30]), x = randint(r, 2, n - 2);
  const ans = (a + x) / (a + b + n);
  const d = 3;
  const c = makeChoices(r, ans, [x / n, (a + x - 1) / (a + b + n - 2), (a + x) / (b + n), (a + n - x) / (a + b + n)], d, 'prob');
  return { gid: 'beta-binom', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`成功確率 $p$ の事前分布をベータ分布 $\mathrm{Beta}(${a}, ${b})$ とします。$${n}$ 回の独立な試行で $${x}$ 回成功しました。$p$ の事後平均を求めてください。`,
    steps: [
      String.raw`ベータ分布は二項分布の共役事前分布で、事後分布は $\mathrm{Beta}(${a} + ${x},\ ${b} + ${n - x}) = \mathrm{Beta}(${a + x}, ${b + n - x})$`,
      String.raw`$\mathrm{Beta}(\alpha, \beta)$ の平均は $\alpha/(\alpha + \beta)$ なので $${a + x}/${a + b + n} = ${num(ans, 4)}$`,
    ],
    params: { a, b, n, x } };
} });

def({ id: 'ar1', title: 'AR(1) の自己相関と分散', moduleId: '3.2-timeseries', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const phi = pick(r, [0.5, 0.6, 0.7, 0.8, -0.5, -0.6]), s2 = pick(r, [1, 2, 4, 9]);
  const which = pick(r, ['ac', 'var'] as const);
  const lag = randint(r, 2, 3);
  const ans = which === 'ac' ? phi ** lag : s2 / (1 - phi * phi);
  const d = 3;
  const wr = which === 'ac' ? [phi * lag, Math.abs(phi) ** lag, phi, phi ** (lag + 1)] : [s2 / (1 - phi), s2 * (1 - phi * phi), s2 / (1 + phi * phi), s2 / (1 - Math.abs(phi))];
  const c = makeChoices(r, ans, wr, d);
  return { gid: 'ar1', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: which === 'ac'
      ? String.raw`定常な AR(1) モデル $X_t = ${phi} X_{t-1} + \varepsilon_t$（$\varepsilon_t$ は分散 $${s2}$ のホワイトノイズ）について、ラグ $${lag}$ の自己相関係数を求めてください。`
      : String.raw`定常な AR(1) モデル $X_t = ${phi} X_{t-1} + \varepsilon_t$（$\varepsilon_t$ は分散 $${s2}$ のホワイトノイズ）について、$X_t$ の分散を求めてください。`,
    steps: which === 'ac'
      ? [String.raw`AR(1) のラグ $k$ の自己相関は $\phi^k$`, String.raw`$(${phi})^{${lag}} = ${num(ans, 4)}$`]
      : [String.raw`両辺の分散をとると $\gamma_0 = \phi^2\gamma_0 + \sigma^2$`, String.raw`$\gamma_0 = \sigma^2/(1 - \phi^2) = ${s2}/(1 - ${num(phi * phi, 2)}) = ${num(ans, 4)}$`],
    params: { phi, s2, which, lag } };
} });

def({ id: 'markov2', title: '2状態マルコフ連鎖の定常分布', moduleId: '3.3-markov', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const a = pick(r, [0.1, 0.2, 0.3, 0.4]), b = pick(r, [0.2, 0.3, 0.5, 0.6]);
  const ans = b / (a + b);
  const d = 3;
  const c = makeChoices(r, ans, [a / (a + b), 1 - a, b, (1 - a) / (2 - a - b)], d, 'prob');
  return { gid: 'markov2', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`天気を晴れと雨の2状態とし、晴れの翌日が雨になる確率が $${a}$、雨の翌日が晴れになる確率が $${b}$ であるマルコフ連鎖を考えます。長い目で見た晴れの日の割合（定常分布の晴れの確率）を求めてください。`,
    steps: [
      String.raw`定常分布 $\pi$ では、晴れから雨へ移る量と雨から晴れへ移る量が等しい：$\pi_{\text{晴}} \times ${a} = \pi_{\text{雨}} \times ${b}$`,
      String.raw`$\pi_{\text{晴}} + \pi_{\text{雨}} = 1$ と合わせて $\pi_{\text{晴}} = ${b}/(${a} + ${b}) = ${num(ans, 4)}$`,
    ],
    params: { a, b } };
} });

def({ id: 'aic', title: 'AIC によるモデルの比較', moduleId: '1.23-model-selection', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const l1 = -roundTo(randint(r, 1000, 1400) / 10, 1), k1 = pick(r, [2, 3]);
  const k2 = k1 + pick(r, [1, 2, 3]);
  let l2 = roundTo(l1 + randint(r, 2, 40) / 10, 1);
  if (Math.abs((-2 * l1 + 2 * k1) - (-2 * l2 + 2 * k2)) < 0.25) l2 = roundTo(l2 + 0.7, 1);
  const a1 = -2 * l1 + 2 * k1, a2 = -2 * l2 + 2 * k2;
  const best = a1 <= a2 ? 'モデル1' : 'モデル2';
  const label = (m: string, v1: number, v2: number) => `AIC はモデル1が ${num(v1, 1)}、モデル2が ${num(v2, 1)} で、${m}を選ぶ`;
  const c = textChoices(r, label(best, a1, a2), [
    label(best === 'モデル1' ? 'モデル2' : 'モデル1', a1, a2),
    label(-2 * l1 + k1 <= -2 * l2 + k2 ? 'モデル1' : 'モデル2', -2 * l1 + k1, -2 * l2 + k2),
    label(-l1 + k1 <= -l2 + k2 ? 'モデル1' : 'モデル2', -l1 + k1, -l2 + k2),
    `パラメータの多い${k2 > k1 ? 'モデル2' : 'モデル1'}の方が、データによく当てはまるので選ぶ`,
    `最大対数尤度が大きいので、${l1 >= l2 ? 'モデル1' : 'モデル2'}を選ぶ`,
  ]);
  return { gid: 'aic', seed, digits: 1, answer: roundTo(Math.min(a1, a2), 1), ...c, choiceOnly: true,
    stem: String.raw`同じデータに2つのモデルを最尤法で当てはめました。モデル1はパラメータ $${k1}$ 個で最大対数尤度 $${num(l1, 1)}$、モデル2はパラメータ $${k2}$ 個で最大対数尤度 $${num(l2, 1)}$ です。AIC で比べた結果として正しいものを選んでください。`,
    steps: [
      String.raw`$\mathrm{AIC} = -2 \times (\text{最大対数尤度}) + 2 \times (\text{パラメータ数})$`,
      String.raw`モデル1：$-2(${num(l1, 1)}) + 2 \times ${k1} = ${num(a1, 1)}$、モデル2：$-2(${num(l2, 1)}) + 2 \times ${k2} = ${num(a2, 1)}$`,
      String.raw`小さい方の${best}を選びます`,
    ],
    params: { l1, k1, l2, k2 } };
} });

// ── 12-04 追加：多変量・ベイズ・時系列・漸近・生存時間 ──
def({ id: 'km-survival', title: 'カプラン・マイヤー推定量', moduleId: '3.5-survival', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  // 8人の時間（月）。打ち切りを2〜3人含む。同じ時間は作らない
  const times = [...new Set(Array.from({ length: 14 }, () => randint(r, 1, 24)))].slice(0, 8).sort((a, b) => a - b);
  while (times.length < 8) times.push(times[times.length - 1] + 1);
  const cens = times.map(() => r() < 0.3);
  cens[0] = false; // 最初は必ず死亡（事象）にして、答えが1にならないように
  const t0 = times[Math.min(7, 4 + randint(r, 0, 2))];
  let S = 1, Sbefore = 1; const facs: string[] = []; const lines: string[] = [];
  times.forEach((t, i) => {
    const n = 8 - i;
    if (t <= t0 && !cens[i]) { if (t < t0) Sbefore *= (n - 1) / n; S *= (n - 1) / n; facs.push(`${n - 1}/${n}`); lines.push(`${t}か月：残り${n}人のうち1人が死亡、$\\times ${n - 1}/${n}$`); }
    else if (t <= t0) lines.push(`${t}か月：打ち切り。残り${n}人から外すだけ`);
  });
  const ans = S;
  const d = 3;
  const evN = times.filter((t, i) => t <= t0 && !cens[i]).length;
  const c = makeChoices(r, ans, [Sbefore, 1 - evN / 8, 1 - times.filter(t => t <= t0).length / 8, Math.pow(1 - 1 / 8, evN)], d, 'prob');
  const list = times.map((t, i) => cens[i] ? `${t}+` : `${t}`).join(',\\ ');
  return { gid: 'km-survival', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`8人の生存時間（月）は $${list}$ でした（$+$ は、その時点で追跡が終わった打ち切り）。カプラン・マイヤー法で、$${t0}$ か月を超えて生存する確率 $\hat{S}(${t0})$ を求めてください（$${t0}$ か月ちょうどの死亡も含めて数えます）。`,
    steps: [
      String.raw`事象（死亡）が起きた時点ごとに、その直前に残っていた人数 $n$ で $(n-1)/n$ を掛けます。打ち切りは掛けずに、残っている人数から外すだけです`,
      ...lines,
      String.raw`$\hat{S}(${t0}) = ${facs.join(' \\times ')} = ${num(ans, 4)}$`,
    ],
    params: { times: times.join(','), cens: cens.map(x => (x ? 1 : 0)).join(','), t0 } };
} });

def({ id: 'mahalanobis', title: 'マハラノビス距離', moduleId: '2.3-discriminant', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const a = pick(r, [4, 9, 16]), b = pick(r, [1, 4, 9]);
  const rho = pick(r, [0.5, -0.5, 0.25]);
  const c = roundTo(rho * Math.sqrt(a * b), 2);
  const u = pick(r, [2, 3, 4, -2]), v = pick(r, [1, 2, -1]);
  const det = a * b - c * c;
  const D2 = (b * u * u - 2 * c * u * v + a * v * v) / det;
  const d = 3;
  const ch = makeChoices(r, D2, [u * u / a + v * v / b, u * u + v * v, (b * u * u + 2 * c * u * v + a * v * v) / det, Math.sqrt(D2)], d, 'pos');
  return { gid: 'mahalanobis', seed, digits: d, answer: roundTo(D2, d), ...ch,
    stem: String.raw`2変数の母集団の平均が $(\mu_1, \mu_2)$、分散共分散行列が $\Sigma = \begin{pmatrix} ${a} & ${c} \\ ${c} & ${b} \end{pmatrix}$ です。平均からのずれが $(x_1 - \mu_1,\ x_2 - \mu_2) = (${u},\ ${v})$ の点の、マハラノビス距離の2乗 $D^2$ を求めてください。`,
    steps: [
      String.raw`ずれを縦のベクトル $d = (${u}, ${v})^{\top}$ とみて、$D^2 = d^{\top}\Sigma^{-1}d$。2×2 の逆行列は $\Sigma^{-1} = \dfrac{1}{${a} \times ${b} - ${pn(c)}^2}\begin{pmatrix} ${b} & ${-c} \\ ${-c} & ${a} \end{pmatrix}$（行列式 $${+det.toFixed(4)}$）`,
      String.raw`$D^2 = \{${b} \times ${pn(u)}^2 - 2 \times ${pn(c)} \times ${pn(u)} \times ${pn(v)} + ${a} \times ${pn(v)}^2\} / ${+det.toFixed(4)} = ${num(D2, 4)}$`,
    ],
    params: { a, b, c, u, v } };
} });

def({ id: 'delta-logodds', title: 'デルタ法による標準誤差（対数オッズ）', moduleId: '1.22-asymptotic', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const n = pick(r, [100, 200, 400, 500]), ph = pick(r, [0.2, 0.25, 0.4, 0.5]);
  const x = n * ph;
  const se = 1 / Math.sqrt(n * ph * (1 - ph));
  const d = 4;
  const c = makeChoices(r, se, [Math.sqrt(ph * (1 - ph) / n), se * se, 1 / Math.sqrt(n * ph), Math.sqrt(ph * (1 - ph) / n) / (ph * (1 - ph)) / Math.sqrt(2)], d, 'pos');
  return { gid: 'delta-logodds', seed, digits: d, answer: roundTo(se, d), ...c,
    stem: String.raw`$${n}$ 回の独立な試行で $${x}$ 回成功しました。成功確率の推定値 $\hat{p}$ の対数オッズ $\log\{\hat{p}/(1-\hat{p})\}$（$\log$ は自然対数）の標準誤差を、デルタ法で求めてください。`,
    steps: [
      String.raw`$g(p) = \log\{p/(1-p)\}$ の微分は $g'(p) = 1/\{p(1-p)\}$`,
      String.raw`デルタ法：$V[g(\hat{p})] \approx g'(p)^2 \, p(1-p)/n = 1/\{n\,p(1-p)\}$`,
      String.raw`$p$ を推定値 $\hat{p} = ${ph}$ で置き換えて、標準誤差 $= 1/\sqrt{${n} \times ${ph} \times ${num(1 - ph, 2)}} = ${num(se, 4)}$`,
    ],
    params: { n, x } };
} });

def({ id: 'cr-bound', title: 'クラーメル・ラオの下限', moduleId: '1.15b-efficiency-cramer-rao', area: '推定', gen: (seed) => {
  const r = mulberry32(seed);
  const which = pick(r, ['bern', 'pois'] as const);
  const n = pick(r, [20, 25, 40, 50, 100]);
  const th = which === 'bern' ? pick(r, [0.2, 0.3, 0.4, 0.5]) : pick(r, [2, 3, 4, 5]);
  const info = which === 'bern' ? 1 / (th * (1 - th)) : 1 / th;
  const ans = 1 / (n * info);
  const d = 4;
  const c = makeChoices(r, ans, [1 / info, n * info, 1 / (n * n * info), Math.sqrt(1 / (n * info))], d, 'pos');
  return { gid: 'cr-bound', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: which === 'bern'
      ? String.raw`成功確率 $p = ${th}$ のベルヌーイ分布から大きさ $${n}$ の標本を取ります。$p$ の不偏推定量の分散のクラーメル・ラオの下限を求めてください。`
      : String.raw`平均 $\lambda = ${th}$ のポアソン分布から大きさ $${n}$ の標本を取ります。$\lambda$ の不偏推定量の分散のクラーメル・ラオの下限を求めてください。`,
    steps: which === 'bern'
      ? [String.raw`1個あたりのフィッシャー情報量は $I(p) = 1/\{p(1-p)\}$`, String.raw`下限 $= 1/\{n I(p)\} = p(1-p)/n = ${th} \times ${num(1 - th, 1)} / ${n} = ${num(ans, 4)}$`]
      : [String.raw`1個あたりのフィッシャー情報量は $I(\lambda) = 1/\lambda$`, String.raw`下限 $= 1/\{n I(\lambda)\} = \lambda/n = ${th}/${n} = ${num(ans, 4)}$`],
    params: { which, n, th } };
} });

def({ id: 'normal-posterior', title: '正規分布の事後平均（共役事前分布）', moduleId: '3.1-bayes', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const mu0 = pick(r, [50, 60, 100]), tau2 = pick(r, [4, 9, 16, 25]);
  const s2 = pick(r, [16, 25, 36, 100]), n = pick(r, [4, 9, 16, 25]);
  const xbar = mu0 + pick(r, [-6, -4, 3, 5, 8]);
  const w0 = 1 / tau2, w1 = n / s2;
  const ans = (w0 * mu0 + w1 * xbar) / (w0 + w1);
  const d = 2;
  const c = makeChoices(r, ans, [(mu0 + xbar) / 2, (tau2 * mu0 + (s2 / n) * xbar) / (tau2 + s2 / n), (w0 * mu0 + (1 / s2) * xbar) / (w0 + 1 / s2), xbar], d, 'pos');
  return { gid: 'normal-posterior', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`データは $N(\mu,\ ${s2})$（分散 ${s2} は既知）に従い、$\mu$ の事前分布を平均 ${mu0}、分散 ${tau2} の正規分布 $N(${mu0},\ ${tau2})$ とします。$${n}$ 個のデータの平均が $${xbar}$ でした。$\mu$ の事後平均を求めてください。`,
    steps: [
      String.raw`事後平均は、事前の平均とデータの平均を「分散の逆数（精度）」で重みづけした平均です`,
      String.raw`重みは事前が $1/\tau^2 = 1/${tau2}$、データが $n/\sigma^2 = ${n}/${s2}$。分母を払うと、整数だけで計算できます`,
      String.raw`$\dfrac{\sigma^2\mu_0 + n\tau^2\bar{x}}{\sigma^2 + n\tau^2} = \dfrac{${s2} \times ${mu0} + ${n} \times ${tau2} \times ${xbar}}{${s2} + ${n} \times ${tau2}} = \dfrac{${s2 * mu0 + n * tau2 * xbar}}{${s2 + n * tau2}} = ${num(ans, 3)}$`,
    ],
    params: { mu0, tau2, s2, n, xbar } };
} });

def({ id: 'ma1-acf', title: 'MA(1) の自己相関', moduleId: '3.2-timeseries', area: '多変量・ベイズ・時系列', gen: (seed) => {
  const r = mulberry32(seed);
  const th = pick(r, [0.3, 0.5, 0.6, 0.8, -0.4, -0.7]);
  const ans = th / (1 + th * th);
  const d = 3;
  const c = makeChoices(r, ans, [th, th * th, th / (1 + Math.abs(th)), 1 / (1 + th * th)], d, 'any');
  return { gid: 'ma1-acf', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`MA(1) モデル $X_t = \varepsilon_t ${th < 0 ? '-' : '+'} ${Math.abs(th)}\,\varepsilon_{t-1}$（$\varepsilon_t$ はホワイトノイズ。$X_t = \varepsilon_t + \theta\varepsilon_{t-1}$ の形で $\theta = ${th}$）のラグ1の自己相関係数を求めてください。`,
    steps: [
      String.raw`$\gamma_0 = (1 + \theta^2)\sigma^2$、$\gamma_1 = \theta\sigma^2$（ラグ2以上は0）`,
      String.raw`$\rho_1 = \theta/(1 + \theta^2) = ${th}/(1 + ${num(th * th, 2)}) = ${num(ans, 4)}$`,
    ],
    params: { th } };
} });

def({ id: 'total-variance', title: '全分散の公式', moduleId: '1.5b-correlation', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const p = pick(r, [0.3, 0.4, 0.5, 0.6]);
  const m1 = pick(r, [10, 20, 30]), m2 = m1 + pick(r, [5, 10, 20]);
  const v1 = pick(r, [4, 9, 16]), v2 = pick(r, [9, 16, 25]);
  const ev = p * v1 + (1 - p) * v2;
  const mean = p * m1 + (1 - p) * m2;
  const vm = p * (m1 - mean) ** 2 + (1 - p) * (m2 - mean) ** 2;
  const ans = ev + vm;
  const d = 2;
  const c = makeChoices(r, ans, [ev, vm, p * p * v1 + (1 - p) * (1 - p) * v2, (v1 + v2) / 2 + vm], d, 'pos');
  return { gid: 'total-variance', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`ある店の客は、確率 $${p}$ で常連、確率 $${num(1 - p, 1)}$ で一見さんです。1回の購入額は、常連なら平均 $${m1}$・分散 $${v1}$、一見さんなら平均 $${m2}$・分散 $${v2}$ です。無作為に選んだ1人の購入額の分散を求めてください。`,
    steps: [
      String.raw`全分散の公式 $V[Y] = E[V[Y \mid X]] + V[E[Y \mid X]]$`,
      String.raw`グループ内の分散の平均：$${p} \times ${v1} + ${num(1 - p, 1)} \times ${v2} = ${num(ev, 2)}$`,
      String.raw`グループの平均のばらつき：全体の平均 $${num(mean, 2)}$ のまわりで $${p}(${m1} - ${num(mean, 2)})^2 + ${num(1 - p, 1)}(${m2} - ${num(mean, 2)})^2 = ${num(vm, 2)}$`,
      String.raw`合計 $${num(ans, 2)}$`,
    ],
    params: { p, m1, m2, v1, v2 } };
} });

def({ id: 'geometric', title: '幾何分布の期待値と分散', moduleId: '1.7b-geometric-multinomial', area: '確率と分布', gen: (seed) => {
  const r = mulberry32(seed);
  const p = pick(r, [0.1, 0.2, 0.25, 0.4, 0.5]);
  const which = pick(r, ['mean', 'var'] as const);
  const ans = which === 'mean' ? 1 / p : (1 - p) / (p * p);
  const d = 2;
  const c = makeChoices(r, ans, which === 'mean' ? [(1 - p) / p, 1 / (1 - p), 1 / (p * p), p] : [1 / (p * p), (1 - p) / p, 1 / p, p * (1 - p)], d, 'pos');
  return { gid: 'geometric', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`当たる確率が $${p}$ のくじを、当たるまで独立に引き続けます。当たりを引いた回も含めた、引く回数の${which === 'mean' ? '期待値' : '分散'}を求めてください。`,
    steps: which === 'mean'
      ? [String.raw`初めて当たるまでの回数（当たった回を含む）は幾何分布に従い、期待値は $1/p$`, String.raw`$1/${p} = ${num(ans, 2)}$`]
      : [String.raw`幾何分布（当たった回を含む）の分散は $(1-p)/p^2$`, String.raw`$${num(1 - p, 2)}/${p}^2 = ${num(ans, 2)}$`],
    params: { p, which } };
} });

// 数学の補習（付録の3ページに1つずつ。12-08。模試と力の見込みには入れない）
def({ id: 'calc-gamma-moment', title: '置換積分とガンマ関数（指数分布）', moduleId: '0.1-calculus', area: '数学の補習', gen: (seed) => {
  const r = mulberry32(seed);
  const lam = pick(r, [0.1, 0.2, 0.25, 0.5, 2]);
  const k = pick(r, [1, 2, 3]);
  const fact = [1, 1, 2, 6][k];
  const ans = fact / lam ** k;
  const d = 2;
  const c = makeChoices(r, ans, [1 / lam ** k, k / lam ** k, [1, 1, 2, 6, 24][k + 1] / lam ** k, fact / lam ** (k + 1), fact * lam ** k], d, 'pos');
  const pw = k === 1 ? '' : `^{${k}}`; // 1乗は指数を書かない
  return { gid: 'calc-gamma-moment', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`待ち時間 $X$ が、密度 $\lambda e^{-\lambda t}$（$\lambda = ${lam}$、$t \ge 0$）の指数分布に従います。$E[X${pw}] = \displaystyle\int_0^\infty t${pw}\,\lambda e^{-\lambda t}\,dt$ を求めてください。`,
    steps: [
      String.raw`$u = \lambda t$ と置き換える（$t = u/\lambda$、$dt = du/\lambda$。$t$ が0から $\infty$ なら $u$ も0から $\infty$ のまま）`,
      String.raw`$t${pw}\,\lambda e^{-\lambda t}\,dt = (u/\lambda)${pw}\,\lambda e^{-u}\,du/\lambda = \dfrac{1}{\lambda${pw}}\,u${pw} e^{-u}\,du$ なので、$E[X${pw}] = \dfrac{1}{\lambda${pw}}\displaystyle\int_0^\infty u${pw} e^{-u}\,du$`,
      String.raw`ガンマ関数は $\displaystyle\int_0^\infty u^{n} e^{-u}\,du = \Gamma(n+1) = n!$。ここでは $n = ${k}$ で $\Gamma(${k + 1}) = ${k}! = ${fact}$`,
      String.raw`$${fact} / ${lam}${pw} = ${num(ans, 2)}$`,
    ],
    params: { lam, k } };
} });

def({ id: 'eigen-2x2', title: '2×2 の分散共分散行列の固有値', moduleId: '0.2-matrix', area: '数学の補習', gen: (seed) => {
  const r = mulberry32(seed);
  let a = 0, b = 0, cv = 0;
  do { a = randint(r, 2, 9); b = randint(r, 1, 8); cv = pick(r, [1, 2, 3]); } while (a * b - cv * cv <= 0 || a === b);
  const which = pick(r, ['large', 'small'] as const);
  const h = (a + b) / 2, rt = Math.sqrt(((a - b) / 2) ** 2 + cv * cv);
  const big = h + rt, small = h - rt;
  const ans = which === 'large' ? big : small;
  const det = a * b - cv * cv;
  const d = 2;
  const c = makeChoices(r, ans, which === 'large' ? [small, a + b, Math.max(a, b) + cv, h + cv, det] : [big, det, h - cv, det / (a + b), Math.min(a, b) - cv], d, 'pos');
  return { gid: 'eigen-2x2', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: String.raw`2つの変数の分散共分散行列が $\Sigma = \begin{pmatrix} ${a} & ${cv} \\ ${cv} & ${b} \end{pmatrix}$ です。$\Sigma$ の2つの固有値のうち、${which === 'large' ? '大きい方（第1主成分の分散）' : '小さい方（第2主成分の分散）'}を求めてください。`,
    steps: [
      String.raw`$\det(\Sigma - \lambda I) = (${a} - \lambda)(${b} - \lambda) - ${cv}^2 = 0$`,
      String.raw`展開すると $\lambda^2 - ${a + b}\lambda + ${det} = 0$（$${a + b}$ は対角の和、$${det}$ は行列式）`,
      String.raw`解の公式で $\lambda = \dfrac{${a + b} \pm \sqrt{${a + b}^2 - 4 \times ${det}}}{2} = \dfrac{${a + b} \pm \sqrt{${(a + b) ** 2 - 4 * det}}}{2} = ${(a + b) % 2 ? num(h, 1) : String(h)} \pm ${num(rt, 3)}$`,
      String.raw`${which === 'large' ? '大きい方' : '小さい方'}は $${num(ans, 2)}$、もう一方は $${num(which === 'large' ? small : big, 2)}$（2つを足すと対角の和 $${a + b}$、掛けると行列式 $${det}$ になることで検算できる）`,
    ],
    params: { a, b, c: cv, which } };
} });

def({ id: 'geo-series-prob', title: '等比級数で求める確率（幾何分布）', moduleId: '0.3-series', area: '数学の補習', gen: (seed) => {
  const r = mulberry32(seed);
  const p = pick(r, [0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const q = 1 - p;
  const which = pick(r, ['tail', 'even'] as const);
  const k = randint(r, 3, 6);
  const ans = which === 'tail' ? q ** (k - 1) : q / (1 + q);
  const d = 3;
  const wr = which === 'tail' ? [q ** k, q ** (k - 2), 1 - q ** (k - 1), p * q ** (k - 1), 1 - q ** k] : [1 / (1 + q), p * q, q * q, q / 2, p / (1 + q)];
  const c = makeChoices(r, ans, wr, d, 'prob');
  const qs = String(roundTo(q, 2));
  return { gid: 'geo-series-prob', seed, digits: d, answer: roundTo(ans, d), ...c,
    stem: which === 'tail'
      ? String.raw`当たる確率が $${p}$ のくじを、当たるまで独立に引き続けます。初めて当たるのが ${k} 回目以降になる確率を求めてください。`
      : String.raw`当たる確率が $${p}$ のくじを、当たるまで独立に引き続けます。初めて当たるのが偶数回目（2回目、4回目、…）になる確率を求めてください。`,
    steps: which === 'tail'
      ? [
        String.raw`$j$ 回目に初めて当たる確率は $${p} \times ${qs}^{\,j-1}$。$j = ${k}, ${k + 1}, \ldots$ を足す`,
        String.raw`初めの項 $a$、比 $r$（$0 < r < 1$）の等比級数の和は $\dfrac{a}{1 - r}$。ここでは $a = ${p} \times ${qs}^{${k - 1}}$、$r = ${qs}$ で、$1 - ${qs} = ${p}$ が分子の $${p}$ と消えて $${qs}^{${k - 1}}$`,
        String.raw`$${qs}^{${k - 1}} = ${num(ans, 3)}$（最初の ${k - 1} 回が全部外れる確率と同じ）`,
      ]
      : [
        String.raw`2回目、4回目、… に初めて当たる確率は $${p} \times ${qs},\ ${p} \times ${qs}^3,\ \ldots$`,
        String.raw`初めの項 $a$、比 $r$（$0 < r < 1$）の等比級数の和は $\dfrac{a}{1 - r}$。ここでは $a = ${p} \times ${qs}$、$r = ${qs}^2$ で、和は $\dfrac{${p} \times ${qs}}{1 - ${qs}^2}$`,
        String.raw`$1 - ${qs}^2 = (1 - ${qs})(1 + ${qs})$ と分けると、$1 - ${qs} = ${p}$ が分子の $${p}$ と消えて $\dfrac{${qs}}{1 + ${qs}} = ${num(ans, 3)}$`,
      ],
    params: { p, k, which } };
} });

export const GENERATOR_BY_ID: Record<string, Generator> = Object.fromEntries(GENERATORS.map(g => [g.id, g]));

// 模試：分野ごとの問題数（25問。出題範囲表の大項目の重みをもとに、推測と検定を厚く）
export const MOCK_PLAN: Record<Area, number> = { '確率と分布': 6, '推定': 5, '検定': 7, '回帰と分散分析': 4, '多変量・ベイズ・時系列': 3, '数学の補習': 0 };
export function drawMock(seed: number, scale = 1): Problem[] {
  const r = mulberry32(seed);
  const out: Problem[] = [];
  for (const area of EXAM_AREAS) {
    const gs = GENERATORS.filter(g => g.area === area);
    const k = Math.max(1, Math.round(MOCK_PLAN[area] * scale));
    // 同じ型が続かないよう、型を並べ替えて順に使う
    const order = [...gs].sort(() => r() - 0.5);
    for (let i = 0; i < k; i++) out.push(order[i % order.length].gen(Math.floor(r() * 2 ** 31)));
  }
  return out;
}
