/**
 * 分布の「形」を見せる図（1.1／1.3／1.4／1.6／1.7／1.8／1.10）。
 * 本文に `[[f-<名前>]]` を1行で置くと、App.tsx（ハイドレーション後）と scripts/prerender.ts（静的HTML）が
 * 同じ文字列を出す。図と説明文の数値はすべて式から計算する（手で書き写さない）。
 * 390px 幅で文字が読めるよう、viewBox の幅は 360 以下、文字は 12 が基本。
 */

import { normals, partialCorrStats } from './corrFigures';
import { mulberry32, standardNormalPairs, whitenedPairs, drawZ, drawMeanSd, runMetropolis, mcmcTarget, CI_MU, CI_SIGMA, CI_N, CI_SEED_Z, CI_SEED_S } from '../utils/simDraws';
import { TOKYO_MAX_DAILY_RAIN, TOKYO_2025_RAIN, HEIGHT17, WEIGHT17, ORINGS } from './realData';

const INDIGO = '#4338ca';
const AMBER = '#d97706';
const TEAL = '#0f766e';
const ROSE = '#be123c';
const SLATE = '#64748b';
const INK = '#1e293b';
const f1 = (x: number) => x.toFixed(1);
const f2 = (x: number) => x.toFixed(2);
const pct = (x: number, d = 1) => (x * 100).toFixed(d) + '%';
const num = (x: number) => String(Math.round(x * 10) / 10);

// ---- 数値の道具 ----
function lgamma(z: number): number {
  // Lanczos 近似（g=7, n=9）
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61503916999185, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgamma(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < 9; i++) x += c[i] / (z + i);
  const t = z + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}
const choose = (n: number, k: number) => Math.exp(lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1));
const binom = (n: number, p: number, k: number) => choose(n, k) * p ** k * (1 - p) ** (n - k);
const pois = (lam: number, k: number) => Math.exp(-lam + k * Math.log(lam) - lgamma(k + 1));
const normPdf = (x: number, m = 0, s = 1) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
function erf(x: number): number {
  // Abramowitz–Stegun 7.1.26（誤差 1.5e-7）
  const s = Math.sign(x); x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
const Phi = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2));
const gammaPdf = (k: number) => (x: number) => (x <= 0 ? (k === 1 ? 1 : 0) : Math.exp((k - 1) * Math.log(x) - x - lgamma(k)));
const betaPdf = (a: number, b: number) => (x: number) =>
  x <= 0 || x >= 1 ? 0 : Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - (lgamma(a) + lgamma(b) - lgamma(a + b)));
const lognormPdf = (s: number) => (x: number) => (x <= 0 ? 0 : Math.exp(-0.5 * (Math.log(x) / s) ** 2) / (x * s * Math.sqrt(2 * Math.PI)));
const cauchyPdf = (x: number) => 1 / (Math.PI * (1 + x * x));

// ---- 描画の道具 ----
type Box = { x: number; y: number; w: number; h: number; xMin: number; xMax: number; yMax: number };
const PX = (b: Box, x: number) => b.x + ((x - b.xMin) / (b.xMax - b.xMin)) * b.w;
const PY = (b: Box, y: number) => b.y + b.h - (Math.min(y, b.yMax) / b.yMax) * b.h;
function axes(b: Box, xTicks: number[], yLabel?: string) {
  const base = b.y + b.h;
  return `<line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" stroke-width="1" />
    ${xTicks.map((t) => `<text x="${f1(PX(b, t))}" y="${base + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    ${yLabel ? `<text x="${b.x}" y="${b.y - 4}" font-size="12.4" fill="${SLATE}">${yLabel}</text>` : ''}`;
}
function curve(b: Box, fn: (x: number) => number, color: string, a = b.xMin, z = b.xMax, width = 2, dash = '') {
  const n = 120;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((z - a) * i) / n;
    const y = fn(x);
    if (!isFinite(y)) continue;
    pts.push(`${f1(PX(b, x))},${f1(PY(b, y))}`);
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
}
function area(b: Box, fn: (x: number) => number, a: number, z: number, color: string, op = 0.22) {
  const n = 80;
  const pts = [`${f1(PX(b, a))},${f1(PY(b, 0))}`];
  for (let i = 0; i <= n; i++) {
    const x = a + ((z - a) * i) / n;
    pts.push(`${f1(PX(b, x))},${f1(PY(b, fn(x)))}`);
  }
  pts.push(`${f1(PX(b, z))},${f1(PY(b, 0))}`);
  return `<polygon points="${pts.join(' ')}" fill="${color}" fill-opacity="${op}" />`;
}
function bars(b: Box, ks: number[], ps: number[], color: string, gap = 0.18) {
  const w = (PX(b, 1) - PX(b, 0)) * (1 - gap);
  return ks.map((k, i) => {
    const x = PX(b, k) - w / 2, y = PY(b, ps[i]);
    return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(b.y + b.h - y)}" fill="${color}" fill-opacity="0.75" />`;
  }).join('');
}
// 橙の字は、白い地でも読めるよう線や面より濃い橙にする
const fig = (svg: string, cap: string) => `<figure class="venn-figure">${svg.replace(/(<(?:text|tspan)\b[^>]*\sfill=")#d97706/g, '$1#b45309')}<figcaption class="venn-caption">${cap}</figcaption></figure>`;
const svgOpen = (W: number, H: number, label: string) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" class="venn-svg">`;
const range = (a: number, z: number) => Array.from({ length: z - a + 1 }, (_, i) => a + i);

// ---- 図の共通部品（2026-11-13 追加。新しい図はここから組み立てる。型の見本は _pipeline/exemplars/figures.md） ----
// plane：縦軸に負の値や任意の範囲をとれる座標。X・Y で画面の位置に直し、line で関数の曲線を描く。
type Plane = { x0: number; y0: number; w: number; h: number; xMin: number; xMax: number; yMin: number; yMax: number };
function plane(pl: Plane) {
  const X = (x: number) => pl.x0 + ((x - pl.xMin) / (pl.xMax - pl.xMin)) * pl.w;
  const Y = (y: number) => pl.y0 + pl.h - ((Math.max(pl.yMin, Math.min(pl.yMax, y)) - pl.yMin) / (pl.yMax - pl.yMin)) * pl.h;
  const line = (fn: (x: number) => number, color: string, width = 2, a = pl.xMin, z = pl.xMax, dash = '') => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) { const x = a + ((z - a) * i) / 120, y = fn(x); if (isFinite(y)) pts.push(`${f1(X(x))},${f1(Y(y))}`); }
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  };
  // 横軸の線と目盛り。hi に渡した値だけ色を変える（頂上や真の値の位置を示すとき）
  const xAxis = (ticks: number[], hi?: number, hiColor = ROSE) => `<line x1="${pl.x0}" y1="${pl.y0 + pl.h}" x2="${pl.x0 + pl.w}" y2="${pl.y0 + pl.h}" stroke="${SLATE}" />
    ${ticks.map((v) => `<text x="${f1(X(v))}" y="${pl.y0 + pl.h + 15}" text-anchor="middle" font-size="12" fill="${v === hi ? hiColor : SLATE}">${v}</text>`).join('')}`;
  // 縦軸の目盛り（左に数字、grid が true なら薄い横線）
  const yTicks = (ticks: number[], grid = true) => ticks.map((v) => `<text x="${pl.x0 - 6}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>${grid ? `<line x1="${pl.x0}" y1="${f1(Y(v))}" x2="${pl.x0 + pl.w}" y2="${f1(Y(v))}" stroke="${SLATE}" stroke-opacity="0.18" />` : ''}`).join('');
  return { X, Y, line, xAxis, yTicks, y0: pl.y0, h: pl.h };
}
// halo：線や塗りの上に置いても読める文字（白い縁取り）。曲線の近くに置くラベルはこれを使う
const halo = (x: number, y: number, s: string, color: string, o: { anchor?: 'start' | 'middle' | 'end'; bold?: boolean; size?: number } = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${o.anchor || 'start'}" font-size="${o.size || 12.4}"${o.bold ? ' font-weight="700"' : ''} fill="${color}" stroke="#fff" stroke-width="3" paint-order="stroke">${s}</text>`;
// footLines：図の下の説明行（横軸・縦軸の意味など）。幅に収まらない行は自動で字を詰めず、止める（切れたまま公開しない）
function footLines(W: number, H: number, lines: { s: string; color?: string }[]) {
  const wOf = (s: string) => [...s.replace(/<[^>]+>/g, '')].reduce((a, c) => a + (/[\u3000-ヿ㐀-鿿！-｠]/.test(c) ? 12.4 : 12.4 * 0.56), 0);
  for (const l of lines) if (wOf(l.s) > W - 4) throw new Error(`図の下の説明行が幅 ${W} に収まらない：「${l.s}」＝2行に分けるか短くする`);
  return lines.map((l, i) => `<text x="${W / 2}" y="${H - 6 - (lines.length - 1 - i) * 16}" text-anchor="middle" font-size="12.4" fill="${l.color || SLATE}">${l.s}</text>`).join('');
}

// ============ 0.1 節1：微分は傾き（対数尤度の3点の接線） ============
function calcSlope(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 40, y0: 30, w: 290, h: 170, xMin: 0.3, xMax: 1, yMin: -10.5, yMax: -5.3 });
  const l = (p: number) => 7 * Math.log(p) + 3 * Math.log(1 - p);
  const d = (p: number) => 7 / p - 3 / (1 - p);
  const pts = [
    { p: 0.5, c: TEAL, t: '傾き +8（登り）', dx: 0.02, dy: 22, anchor: 'start' as const },
    { p: 0.7, c: ROSE, t: '傾き 0（頂上）', dx: 0, dy: -16, anchor: 'middle' as const },
    { p: 0.9, c: AMBER, t: '傾き 約−22（下り）', dx: -0.03, dy: 26, anchor: 'end' as const },
  ];
  const tan = (p: number, c: string) => {
    const s = d(p), h = Math.min(0.09, 0.9 / Math.abs(s || 1e-9));
    return `<line x1="${f1(P.X(p - h))}" y1="${f1(P.Y(l(p) - s * h))}" x2="${f1(P.X(p + h))}" y2="${f1(P.Y(l(p) + s * h))}" stroke="${c}" stroke-width="2.4" />`;
  };
  const svg = `${svgOpen(W, H, '対数尤度 ℓ(p)=7log p+3log(1−p) の曲線と、p=0.5・0.7・0.9 での接線。傾きは +8、0、約−22')}
    ${P.yTicks([-10, -8, -6])}
    ${P.line(l, INDIGO, 2, 0.3, 0.965)}
    ${pts.map(({ p, c }) => `${tan(p, c)}<circle cx="${f1(P.X(p))}" cy="${f1(P.Y(l(p)))}" r="3.6" fill="${c}" />`).join('')}
    ${pts.map(({ p, c, t, dx, dy, anchor }) => halo(P.X(p + dx), P.Y(l(p)) + dy, t, c === AMBER ? '#b45309' : c, { anchor, bold: true })).join('')}
    ${P.xAxis([0.3, 0.5, 0.7, 0.9], 0.7)}
    ${halo(P.X(0.33), P.Y(-7.2), 'ℓ(p)', INDIGO, { bold: true })}
    ${footLines(W, H, [{ s: '横軸＝表の確率 p の候補／縦軸＝ℓ(p)' }])}
  </svg>`;
  const cap = `10回中7回表の対数尤度に、3つの点で接線（その点での坂の傾き）を引きました。p = 0.5 では右上がりの +8、p = 0.9 では右下がりの約 −22 で、ちょうど頂上の p = 0.7 で傾きが0になります。`;
  return fig(svg, cap);
}

// ============ 0.1 節3：偏微分＝片方を止めた切り口（正規分布の μ） ============
function calcPartial(): string {
  const W = 344, H = 262;
  const xs = [162, 168, 170, 173, 177];
  const P = plane({ x0: 40, y0: 30, w: 290, h: 170, xMin: 160, xMax: 180, yMin: -32, yMax: -13 });
  const l = (v: number) => (mu: number) => -2.5 * Math.log(2 * Math.PI * v) - xs.reduce((s, x) => s + (x - mu) ** 2, 0) / (2 * v);
  const vs = [{ v: 16, c: AMBER, lab: 'σ² ＝ 16' }, { v: 36, c: INDIGO, lab: 'σ² ＝ 36' }, { v: 64, c: TEAL, lab: 'σ² ＝ 64' }];
  const svg = `${svgOpen(W, H, '5人の身長の正規分布の対数尤度を、σ²を16・36・64に止めてμの関数として描いた3本の曲線。どれもμ=170で頂上')}
    ${P.yTicks([-30, -25, -20, -15])}
    ${vs.map(({ v, c }) => P.line(l(v), c, 2.2)).join('')}
    <line x1="${f1(P.X(170))}" y1="30" x2="${f1(P.X(170))}" y2="${30 + 170}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${vs.map(({ c, lab }, i) => `<line x1="${44 + i * 100}" y1="14" x2="${62 + i * 100}" y2="14" stroke="${c}" stroke-width="3" />${halo(66 + i * 100, 18.5, lab, c === AMBER ? '#b45309' : c, { bold: true })}`).join('')}
    ${halo(P.X(170) + 4, P.Y(-30.5), '頂上 μ ＝ 170（平均）', ROSE, { bold: true })}
    ${P.xAxis([160, 165, 170, 175, 180], 170)}
    ${footLines(W, H, [{ s: '横軸＝μ の候補（cm）／縦軸＝対数尤度' }])}
  </svg>`;
  const cap = `5人の身長（162・168・170・173・177cm）で、σ² を3つの値に止め、対数尤度を μ だけの関数として描きました。σ² をどの値に止めても頂上は平均の μ = 170 で、σ² の最尤推定値（25.2）は σ² の向きの切り口で別に求めます。偏微分は、この1本ずつの切り口で傾きを見る計算です。`;
  return fig(svg, cap);
}

// ============ 0.1 節4：積分は面積（部分積分で E[X] = 20） ============
function calcArea(): string {
  const W = 344, H = 262;
  const lam = 0.05;
  const P = plane({ x0: 40, y0: 30, w: 290, h: 160, xMin: 0, xMax: 100, yMin: 0, yMax: 1.05 });
  const tf = (t: number) => t * lam * Math.exp(-lam * t);
  const sv = (t: number) => Math.exp(-lam * t);
  const fill = (fn: (t: number) => number, c: string, o: number) => {
    const pts: string[] = [`${f1(P.X(0))},${f1(P.Y(0))}`];
    for (let i = 0; i <= 120; i++) { const t = (100 * i) / 120; pts.push(`${f1(P.X(t))},${f1(P.Y(fn(t)))}`); }
    pts.push(`${f1(P.X(100))},${f1(P.Y(0))}`);
    return `<polygon points="${pts.join(' ')}" fill="${c}" fill-opacity="${o}" stroke="none" />`;
  };
  const svg = `${svgOpen(W, H, '待ち時間が平均20分の指数分布で、t×密度 の曲線の下の面積と、e^(−0.05t) の曲線の下の面積は、どちらも20')}
    ${P.yTicks([0, 0.5, 1])}
    ${fill(sv, INDIGO, 0.1)}${fill(tf, TEAL, 0.3)}
    ${P.line(sv, INDIGO, 2, 0, 100, '5 3')}${P.line(tf, TEAL, 2.2)}
    <text x="${f1(P.X(9))}" y="${f1(P.Y(0.86))}" font-size="12.4" font-weight="700" fill="${INDIGO}" stroke="#fff" stroke-width="3" paint-order="stroke">e<tspan dy="-6" font-size="11">−0.05t</tspan><tspan dy="6">：面積 20</tspan></text>
    ${halo(P.X(28), P.Y(0.42), 't × 密度：面積 20 ＝ E[X]', TEAL, { bold: true })}
    <circle cx="${f1(P.X(20))}" cy="${f1(P.Y(sv(20)))}" r="3.4" fill="${INK}" />
    ${halo(P.X(22), P.Y(sv(20)) - 34, `P(X > 20) ＝ ${f2(sv(20))}`, INK, { bold: true })}
    ${P.xAxis([0, 20, 40, 60, 80, 100])}
    ${footLines(W, H, [{ s: '横軸＝待ち時間 t（分）。λ ＝ 0.05' }])}
  </svg>`;
  const cap = `緑の山（t に密度を掛けた曲線）の下の面積が期待値で、20分です。部分積分は、この面積を、紫の点線 e<sup>−0.05t</sup> の下の面積に置き換える計算です。紫の点線は「t 分より長く待つ確率」P(X &gt; t) で、t = 20 では 0.37 です（緑の山の頂上も同じ高さですが、こちらは確率ではありません）。紫の方はそのまま積分でき、同じ20になります。`;
  return fig(svg, cap);
}

// ============ 0.1 節4：置換積分 u = λt（横に1/20に縮めると同じ形） ============
function calcSubst(): string {
  const W = 344, H = 312;
  const T = plane({ x0: 40, y0: 34, w: 290, h: 80, xMin: 0, xMax: 100, yMin: 0, yMax: 1.05 });
  const U = plane({ x0: 40, y0: 184, w: 290, h: 80, xMin: 0, xMax: 100 / 20, yMin: 0, yMax: 1.05 });
  const band = (pl: typeof T, fn: (x: number) => number, a: number, z: number, c: string) => {
    const pts: string[] = [`${f1(pl.X(a))},${f1(pl.Y(0))}`];
    for (let i = 0; i <= 20; i++) { const x = a + ((z - a) * i) / 20; pts.push(`${f1(pl.X(x))},${f1(pl.Y(fn(x)))}`); }
    pts.push(`${f1(pl.X(z))},${f1(pl.Y(0))}`);
    return `<polygon points="${pts.join(' ')}" fill="${c}" fill-opacity="0.45" />`;
  };
  const ft = (t: number) => Math.exp(-0.05 * t), fu = (u: number) => Math.exp(-u);
  const aT = (Math.exp(-1) - Math.exp(-1.5)) * 20, aU = Math.exp(-1) - Math.exp(-1.5);
  const svg = `${svgOpen(W, H, '上は t の目盛りで e^(−0.05t)、下は u=0.05t の目盛りで e^(−u)。同じ形で、横幅が1/20になるので面積も1/20')}
    <text x="40" y="20" font-size="13" font-weight="700" fill="${INDIGO}">t の目盛り：e<tspan dy="-6" font-size="11">−0.05t</tspan><tspan dy="6">（全体の面積 20）</tspan></text>
    ${band(T, ft, 20, 30, AMBER)}${T.line(ft, INDIGO, 2)}${T.yTicks([0, 1], false)}${T.xAxis([0, 20, 30, 50, 100])}
    ${halo(T.X(33), T.Y(0.5), `帯の面積 ${f2(aT)}`, '#b45309', { bold: true })}
    <text x="40" y="170" font-size="13" font-weight="700" fill="${TEAL}">u ＝ 0.05t の目盛り：e<tspan dy="-6" font-size="11">−u</tspan><tspan dy="6">（全体の面積 1）</tspan></text>
    ${band(U, fu, 1, 1.5, AMBER)}${U.line(fu, TEAL, 2)}${U.yTicks([0, 1], false)}${U.xAxis([0, 1, 1.5, 2.5, 5])}
    ${halo(U.X(1.65), U.Y(0.5), `帯の面積 ${f2(aU)}`, '#b45309', { bold: true })}
    ${footLines(W, H, [{ s: '同じ形で横幅が 1/20 → 面積も 1/20（dt ＝ du/λ）' }])}
  </svg>`;
  const cap = `上の t = 20〜30 の帯は、u = λt で目盛りを付け直すと下の u = 1〜1.5 の帯になります。高さは同じで横幅が 1/20 なので、面積も 1/20 です。全体でも、上の面積 20 は下の面積 1 の 20 倍（1/λ 倍）です。`;
  return fig(svg, cap);
}

// ============ 0.2 節1：行列とベクトルの積＝行と列を掛けて足す ============
function matRowCol(): string {
  const W = 344, H = 214;
  const cell = (x: number, y: number, s: string, c = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="15" fill="${c}">${s}</text>`;
  const paren = (x: number, y: number, h: number, left: boolean) => {
    const d = left ? -1 : 1;
    return `<path d="M ${x - d * 4} ${y} Q ${x + d * 4} ${y + h / 2} ${x - d * 4} ${y + h}" fill="none" stroke="${INK}" stroke-width="1.4" />`;
  };
  // 行列 A（左）、ベクトル (2, 1)（中）、答え (3, 1)（右）
  const y1 = 44, y2 = 76;
  const svg = `${svgOpen(W, H, '行列 [[1,1],[1,−1]] にベクトル (2,1) を掛けると、1行目から 1×2+1×1=3（合計）、2行目から 1×2+(−1)×1=1（差）が出る')}
    <rect x="34" y="${y1 - 17}" width="76" height="24" rx="5" fill="${TEAL}" fill-opacity="0.16" stroke="${TEAL}" stroke-width="1.4" />
    <rect x="34" y="${y2 - 17}" width="76" height="24" rx="5" fill="${AMBER}" fill-opacity="0.16" stroke="#b45309" stroke-width="1.4" />
    <rect x="140" y="${y1 - 19}" width="30" height="58" rx="5" fill="${INDIGO}" fill-opacity="0.12" stroke="${INDIGO}" stroke-width="1.4" />
    ${paren(36, y1 - 20, 64, true)}${paren(108, y1 - 20, 64, false)}
    ${cell(55, y1, '1')}${cell(89, y1, '1')}${cell(55, y2, '1')}${cell(89, y2, '−1')}
    ${paren(144, y1 - 20, 64, true)}${paren(166, y1 - 20, 64, false)}
    ${cell(155, y1, '2', INDIGO)}${cell(155, y2, '1', INDIGO)}
    ${cell(190, 60, '＝')}
    ${paren(214, y1 - 20, 64, true)}${paren(236, y1 - 20, 64, false)}
    ${cell(225, y1, '3', TEAL)}${cell(225, y2, '1', '#b45309')}
    <text x="246" y="${y1 + 1}" font-size="12.4" fill="${TEAL}" font-weight="700">合計 x＋y</text>
    <text x="246" y="${y2 + 1}" font-size="12.4" fill="#b45309" font-weight="700">差 x−y</text>
    <text x="72" y="118" text-anchor="middle" font-size="12.4" fill="${SLATE}">行列 A</text>
    <text x="155" y="118" text-anchor="middle" font-size="12.4" fill="${SLATE}">(x, y)</text>
    <text x="16" y="150" font-size="13" fill="${TEAL}" font-weight="700">1行目：1 × 2 ＋ 1 × 1 ＝ 3</text>
    <text x="16" y="174" font-size="13" fill="#b45309" font-weight="700">2行目：1 × 2 ＋ (−1) × 1 ＝ 1</text>
    ${footLines(W, H, [{ s: '左の行と右の列を、端から順に掛けて足す' }])}
  </svg>`;
  const cap = `標準化した数学の点 x = 2、英語の点 y = 1 の例です。行列の1行目（緑の枠）とベクトル（紫の枠）を掛けて足すと合計の3、2行目（橙の枠）からは差の1が出ます。`;
  return fig(svg, cap);
}

// 座標を同じ縮尺で描く平面（縦横の1目盛りが同じ長さ。楕円や正方形の形を崩さない）
function sqPlane(cx: number, cy: number, s: number) {
  const X = (x: number) => cx + x * s, Y = (y: number) => cy - y * s;
  const poly = (pts: [number, number][], fill: string, op: number, stroke: string, dash = '') =>
    `<polygon points="${pts.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const arrow = (x0: number, y0: number, x1: number, y1: number, c: string, w = 2.4, dash = '') => {
    const ang = Math.atan2(-(y1 - y0), x1 - x0), L = 9;
    const hx = X(x1), hy = Y(y1);
    const a1 = `${f1(hx - L * Math.cos(ang - 0.4))},${f1(hy - L * Math.sin(ang - 0.4))}`;
    const a2 = `${f1(hx - L * Math.cos(ang + 0.4))},${f1(hy - L * Math.sin(ang + 0.4))}`;
    return `<line x1="${f1(X(x0))}" y1="${f1(Y(y0))}" x2="${f1(hx - 0.6 * L * Math.cos(ang))}" y2="${f1(hy - 0.6 * L * Math.sin(ang))}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} /><polygon points="${f1(hx)},${f1(hy)} ${a1} ${a2}" fill="${c}" />`;
  };
  // 共分散行列 [[1,r],[r,1]] の d = k の楕円（長軸は 45 度、半径 k√(1+r) と k√(1−r)）
  const ellipse = (k: number, r: number, stroke: string, fill = 'none', op = 0) => {
    const pts: string[] = [];
    for (let i = 0; i <= 96; i++) {
      const t = (2 * Math.PI * i) / 96, a = k * Math.sqrt(1 + r) * Math.cos(t), b = k * Math.sqrt(1 - r) * Math.sin(t);
      pts.push(`${f1(X((a - b) / Math.SQRT2))},${f1(Y((a + b) / Math.SQRT2))}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.6" />`;
  };
  const axis = (a: number, z: number, b: number, t: number) => `<line x1="${f1(X(a))}" y1="${f1(Y(0))}" x2="${f1(X(z))}" y2="${f1(Y(0))}" stroke="${SLATE}" stroke-opacity="0.6" /><line x1="${f1(X(0))}" y1="${f1(Y(b))}" x2="${f1(X(0))}" y2="${f1(Y(t))}" stroke="${SLATE}" stroke-opacity="0.6" />`;
  return { X, Y, poly, arrow, ellipse, axis };
}

// ============ 0.2 節3：行列式＝面積の倍率 ============
function matDet(): string {
  const W = 344, H = 300;
  const S = sqPlane(96, 140, 100);
  const svg = `${svgOpen(W, H, '1辺1の正方形（面積1）を行列 [[1,1],[1,−1]] で写すと、(0,0)(1,1)(2,0)(1,−1) を頂点とする面積2の正方形になる。行列式は −2')}
    ${S.axis(-0.5, 2.3, -1.15, 1.2)}
    ${S.poly([[0, 0], [1, 1], [2, 0], [1, -1]], AMBER, 0.2, '#b45309')}
    ${S.poly([[0, 0], [1, 0], [1, 1], [0, 1]], INDIGO, 0.22, INDIGO)}
    ${S.arrow(0, 0, 1, 1, TEAL)}${S.arrow(0, 0, 1, -1, TEAL)}
    ${halo(S.X(0.5), S.Y(0.5) + 5, '面積 1', INDIGO, { anchor: 'middle', bold: true })}
    ${halo(S.X(1.5), S.Y(0) + 5, '面積 2', '#b45309', { anchor: 'middle', bold: true })}
    ${halo(S.X(1) + 6, S.Y(1) - 2, '(1, 1)', TEAL, { bold: true })}
    ${halo(S.X(1) + 6, S.Y(-1) + 12, '(1, −1)', TEAL, { bold: true })}
    ${halo(S.X(0) - 4, S.Y(1) + 4, '(0, 1)', INDIGO, { anchor: 'end' })}
    ${halo(S.X(1) - 2, S.Y(0) + 16, '(1, 0)', INDIGO, { anchor: 'end' })}
    ${footLines(W, H, [{ s: '紫の正方形 → 橙の正方形。|det A| ＝ 2 倍' }])}
  </svg>`;
  const cap = `(1, 0) は A の1列目 (1, 1) に、(0, 1) は2列目 (1, −1) に写ります。紫の正方形（面積1）は、1辺 √2 の橙の正方形（面積2）になり、面積の倍率は |det A| = 2 です。`;
  return fig(svg, cap);
}

// ============ 0.2 節4：固有ベクトル＝掛けても向きが変わらないベクトル ============
function matEigen(): string {
  const W = 344, H = 330;
  const r = 0.7;
  const S = sqPlane(130, 170, 95);
  const mul = (x: number, y: number): [number, number] => [x + r * y, r * x + y];
  const v: [number, number, string][] = [[1, 0, SLATE], [0.8, 0.8, TEAL], [0.8, -0.8, '#b45309']];
  const [gx, gy] = mul(1, 0), [tx, ty] = mul(0.8, 0.8);
  const svg = `${svgOpen(W, H, '分散共分散行列 [[1,0.7],[0.7,1]] を掛ける前（点線）と後（実線）のベクトル。(1,0) は (1,0.7) に向きが変わり、(1,1) の向きは1.7倍、(1,−1) の向きは0.3倍で向きはそのまま')}
    ${S.axis(-1.1, 2.2, -1.15, 1.3)}
    ${S.ellipse(1, r, INDIGO, INDIGO, 0.07)}
    ${v.map(([x, y, c]) => S.arrow(0, 0, x, y, c, 2, '4 3')).join('')}
    ${v.map(([x, y, c]) => { const [p, q] = mul(x, y); return S.arrow(0, 0, p, q, c, 2.6); }).join('')}
    ${halo(S.X(gx) + 8, S.Y(gy) + 4, '向きが変わる', SLATE, { bold: true })}
    ${halo(S.X(1), S.Y(0) + 18, '(1, 0)', SLATE, { anchor: 'middle' })}
    ${halo(S.X(tx) - 8, S.Y(ty) - 4, '× 1.7（向きはそのまま）', TEAL, { bold: true, anchor: 'end' })}
    ${halo(S.X(0.8) + 8, S.Y(-0.8) + 4, '× 0.3', '#b45309', { bold: true })}
    ${footLines(W, H, [{ s: '点線＝掛ける前／実線＝Σ を掛けた後' }, { s: '薄い紫の楕円＝散布図の形（相関0.7）' }])}
  </svg>`;
  const cap = `点線のベクトルに Σ を掛けると実線になります。灰色の (1, 0) は (1, 0.7) へ向きが変わります。緑の (1, 1) の向き（点線は実線に重なっています）と橙の (1, −1) の向きは、長さが 1.7 倍と 0.3 倍になるだけで、どちらも楕円の軸の向きです。`;
  return fig(svg, cap);
}

// ============ 0.2 節4：向きを回したときの分散（最大＝1.7、最小＝0.3） ============
function matDirVar(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 40, y0: 30, w: 290, h: 170, xMin: 0, xMax: 180, yMin: 0, yMax: 2 });
  const v = (deg: number) => 1 + 0.7 * Math.sin((2 * deg * Math.PI) / 180);
  const svg = `${svgOpen(W, H, '目盛りの向きを0度から180度まで回したときの、その向きの位置の分散。45度で最大1.7、135度で最小0.3、0度と90度では1')}
    ${P.yTicks([0, 0.3, 1, 1.7])}
    ${P.line(v, INDIGO, 2.4)}
    <circle cx="${f1(P.X(45))}" cy="${f1(P.Y(1.7))}" r="4" fill="${TEAL}" />
    <circle cx="${f1(P.X(135))}" cy="${f1(P.Y(0.3))}" r="4" fill="#b45309" />
    <circle cx="${f1(P.X(0))}" cy="${f1(P.Y(1))}" r="3.4" fill="${SLATE}" />
    ${halo(P.X(45) + 8, P.Y(1.7) - 6, '最大 1.7：(1, 1) の向き', TEAL, { bold: true })}
    ${halo(P.X(135) - 8, P.Y(0.3) - 8, '最小 0.3：(1, −1) の向き', '#b45309', { bold: true, anchor: 'end' })}
    ${halo(P.X(0) + 8, P.Y(1) + 16, '(1, 0) の向き：1', SLATE)}
    ${P.xAxis([0, 45, 90, 135, 180])}
    ${footLines(W, H, [{ s: '横軸＝目盛りの向き（度）／縦軸＝その向きの分散' }])}
  </svg>`;
  const cap = `点を1本の向きの目盛りに当てた位置の分散を、向きを回しながら描きました。最大と最小になる向きが2本の固有ベクトルの向きで、そのときの分散が固有値の1.7と0.3です。`;
  return fig(svg, cap);
}

// ============ 0.2 節4：Σ − 1.7I は平面を直線につぶす（行列式0） ============
function matCollapse(): string {
  const W = 344, H = 300;
  const S = sqPlane(150, 150, 105);
  const svg = `${svgOpen(W, H, '行列 Σ−1.7I で写すと、面積1の正方形は (−0.7,0.7) から (0.7,−0.7) までの線分につぶれる。(1,1) は原点に写る')}
    ${S.axis(-1.2, 1.4, -1.0, 1.25)}
    ${S.poly([[0, 0], [1, 0], [1, 1], [0, 1]], INDIGO, 0.18, INDIGO)}
    <line x1="${f1(S.X(-0.7))}" y1="${f1(S.Y(0.7))}" x2="${f1(S.X(0.7))}" y2="${f1(S.Y(-0.7))}" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
    ${S.arrow(1, 1, 0.08, 0.08, ROSE, 2, '5 3')}
    <circle cx="${f1(S.X(1))}" cy="${f1(S.Y(1))}" r="4" fill="${ROSE}" />
    <circle cx="${f1(S.X(0))}" cy="${f1(S.Y(0))}" r="4" fill="${ROSE}" />
    ${halo(S.X(1) + 6, S.Y(1) - 4, '(1, 1)', ROSE, { bold: true })}
    ${halo(S.X(0.5), S.Y(0.5) + 26, '(1, 1) → 原点', ROSE, { bold: true })}
    ${halo(S.X(0.2), S.Y(0.85), '面積 1', INDIGO, { bold: true })}
    ${halo(S.X(-0.7) - 4, S.Y(0.7) - 8, '線分（面積 0）', '#b45309', { bold: true, anchor: 'start' })}
    ${footLines(W, H, [{ s: '紫の正方形 → 橙の線分。det(Σ − 1.7I) ＝ 0' }])}
  </svg>`;
  const cap = `Σ − 1.7I で写すと、紫の正方形は橙の線分につぶれ、面積は0になります。0でない (1, 1) が原点に写るので、(1, 1) の向きが固有値1.7の固有ベクトルです。`;
  return fig(svg, cap);
}

// ============ 0.2 節5：二次形式＝マハラノビス距離（楕円の等高線） ============
function matMahal(): string {
  const W = 344, H = 346;
  const r = 0.7;
  const S = sqPlane(172, 150, 44);
  const P: [number, number] = [1.2, 1.2], Q: [number, number] = [1.2, -1.2];
  const d = ([x, y]: [number, number]) => Math.sqrt((x * x - 2 * r * x * y + y * y) / (1 - r * r));
  const rad = Math.hypot(1.2, 1.2);
  const svg = `${svgOpen(W, H, 'マハラノビス距離 d=1,2,3 の楕円と、中心からふつうの距離が同じ1.70の点P(1.2,1.2)とQ(1.2,−1.2)。Pはd=1.30、Qはd=3.10')}
    ${S.axis(-3.3, 3.3, -2.9, 2.9)}
    <line x1="${f1(S.X(-2.8))}" y1="${f1(S.Y(-2.8))}" x2="${f1(S.X(2.8))}" y2="${f1(S.Y(2.8))}" stroke="${TEAL}" stroke-width="1.2" stroke-dasharray="6 3" />
    <line x1="${f1(S.X(-1.9))}" y1="${f1(S.Y(1.9))}" x2="${f1(S.X(1.9))}" y2="${f1(S.Y(-1.9))}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="6 3" />
    ${halo(S.X(2.0) + 4, S.Y(2.5), 'u の向き', TEAL, { bold: true })}
    ${halo(S.X(-1.9) - 4, S.Y(1.9) - 4, 'v の向き', ROSE, { bold: true, anchor: 'end' })}
    ${[3, 2, 1].map((k) => S.ellipse(k, r, INDIGO, INDIGO, 0.06)).join('')}
    <circle cx="${f1(S.X(0))}" cy="${f1(S.Y(0))}" r="${f1(rad * 44)}" fill="none" stroke="${SLATE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${[1, 2, 3].map((k) => halo(S.X(-k * Math.sqrt(1 + r) / Math.SQRT2) - 4, S.Y(-k * Math.sqrt(1 + r) / Math.SQRT2) + 4, `d＝${k}`, INDIGO, { anchor: 'end', size: 12 })).join('')}
    <circle cx="${f1(S.X(P[0]))}" cy="${f1(S.Y(P[1]))}" r="4.4" fill="${TEAL}" />
    <circle cx="${f1(S.X(Q[0]))}" cy="${f1(S.Y(Q[1]))}" r="3.2" fill="${ROSE}" />
    ${halo(S.X(P[0]) + 8, S.Y(P[1]) - 4, `P：d ＝ ${f2(d(P))}`, TEAL, { bold: true })}
    ${halo(S.X(Q[0]) + 8, S.Y(Q[1]) + 14, `Q：d ＝ ${f2(d(Q))}`, ROSE, { bold: true })}
    ${footLines(W, H, [{ s: '楕円＝マハラノビス距離が等しい点（相関0.7）' }, { s: `灰色の点線の円＝ふつうの距離 ${f2(rad)}` }])}
  </svg>`;
  const cap = `P と Q は点線の円の上にあり、ふつうの距離は同じ ${f2(rad)} です。u の向きの軸の上の P は d = ${f2(d(P))}、v の向きの軸の上の Q は d = ${f2(d(Q))} で、d = 3 の楕円のすぐ外です。`;
  return fig(svg, cap);
}

// ============ 1.4 節1：PMF（サイコロ） ============
function pmfDice(): string {
  const W = 340, H = 190;
  const b: Box = { x: 40, y: 30, w: 286, h: 120, xMin: 0.5, xMax: 6.5, yMax: 0.25 };
  const svg = `${svgOpen(W, H, 'サイコロの確率質量関数：6本の棒の高さがそれぞれ確率1/6')}
    ${axes(b, [1, 2, 3, 4, 5, 6])}
    ${bars(b, [1, 2, 3, 4, 5, 6], Array(6).fill(1 / 6), INDIGO, 0.35)}
    <line x1="${b.x}" y1="${f1(PY(b, 1 / 6))}" x2="${b.x + b.w}" y2="${f1(PY(b, 1 / 6))}" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${b.x - 6}" y="${f1(PY(b, 1 / 6) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">1/6</text>
    <text x="${b.x + b.w / 2}" y="${f1(PY(b, 1 / 6) - 8)}" text-anchor="middle" font-size="13.2" fill="${INK}">P(X = x) ＝ 棒の高さ ＝ 1/6</text>
    <text x="${b.x + b.w / 2}" y="${H - 6}" text-anchor="middle" font-size="13.2" fill="${INDIGO}">横軸 ＝ 出た目 x　6本の高さの合計 ＝ 1</text>
  </svg>`;
  const cap = `サイコロの目の確率質量関数です。とりうる値（1〜6）ごとに棒が1本立ち、その<strong>高さ</strong>がそのまま確率 P(X = x) です。6本の高さを足すと 6 × 1/6 = 1 になります。`;
  return fig(svg, cap);
}

// ============ 1.4 節1：PDF（身長） ============
function pdfHeight(): string {
  const W = 340, H = 210;
  const m = 170, s = 6;
  const b: Box = { x: 14, y: 34, w: 312, h: 130, xMin: 152, xMax: 188, yMax: 0.075 };
  const f = (x: number) => normPdf(x, m, s);
  const a = 170, z = 172;
  const prob = Phi((z - m) / s) - Phi((a - m) / s);
  const svg = `${svgOpen(W, H, '身長の確率密度関数：170から172cmに入る確率は曲線の下の塗った面積')}
    ${axes(b, [155, 160, 165, 170, 175, 180, 185])}
    ${area(b, f, a, z, AMBER, 0.55)}
    ${curve(b, f, AMBER)}
    <line x1="${f1(PX(b, a))}" y1="${f1(PY(b, 0))}" x2="${f1(PX(b, a))}" y2="${f1(PY(b, f(a)) - 10)}" stroke="${INK}" stroke-width="1" />
    <line x1="${f1(PX(b, z))}" y1="${f1(PY(b, 0))}" x2="${f1(PX(b, z))}" y2="${f1(PY(b, f(a)) - 10)}" stroke="${INK}" stroke-width="1" />
    <text x="${f1(PX(b, 171))}" y="${b.y - 14}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">170〜172cm の面積 ＝ ${f2(prob)}</text>
    <text x="${f1(PX(b, 179))}" y="${f1(PY(b, f(179)) - 18)}" font-size="13.2" fill="${INK}">曲線 f(x)</text>
    <text x="${b.x + b.w / 2}" y="${H - 6}" text-anchor="middle" font-size="13.2" fill="${SLATE}">横軸 ＝ 身長 x（cm）　曲線の下の面積の合計 ＝ 1</text>
  </svg>`;
  const cap = `身長の分布を、平均 ${m}cm・標準偏差 ${s}cm の正規分布（左右対称の釣鐘形の分布。<a href="/stats-pre1/1.10-normal-dist/">正規分布の性質</a>で詳しく学びます）と仮定して描いた確率密度関数です。「170〜172cm に入る確率」は、その区間で曲線の下を塗った<strong>面積</strong>で、約 ${f2(prob)} です。`;
  return fig(svg, cap);
}

// ============ 1.4 節1：密度は1を超えてよい ============
function densityOver1(): string {
  const W = 340, H = 180;
  const b: Box = { x: 40, y: 30, w: 286, h: 110, xMin: -0.25, xMax: 1.25, yMax: 2.4 };
  const svg = `${svgOpen(W, H, '0から0.5の一様分布では密度の高さが2になるが、面積は1')}
    ${axes(b, [0, 0.5, 1])}
    <rect x="${f1(PX(b, 0))}" y="${f1(PY(b, 2))}" width="${f1(PX(b, 0.5) - PX(b, 0))}" height="${f1(PY(b, 0) - PY(b, 2))}" fill="${AMBER}" fill-opacity="0.35" stroke="${AMBER}" stroke-width="2" />
    <line x1="${b.x}" y1="${f1(PY(b, 1))}" x2="${b.x + b.w}" y2="${f1(PY(b, 1))}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${b.x - 6}" y="${f1(PY(b, 1) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">1</text>
    <text x="${b.x - 6}" y="${f1(PY(b, 2) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">2</text>
    <text x="${f1(PX(b, 0.25))}" y="${f1(PY(b, 0.45))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">面積 1</text>
    <text x="${f1(PX(b, 0.58))}" y="${f1(PY(b, 1.45))}" font-size="13.2" fill="#b45309">幅 0.5 × 高さ 2 ＝ 1</text>
    <text x="${f1(PX(b, 0.55))}" y="${f1(PY(b, 2) + 4)}" font-size="13.2" fill="${INK}">高さ 2（1を超える）</text>
    <text x="${b.x + b.w / 2}" y="${H - 6}" text-anchor="middle" font-size="13.2" fill="${SLATE}">0〜0.5 の一様分布</text>
  </svg>`;
  const cap = `0〜0.5 のどこかに一様に出る値の確率密度関数です。幅が 0.5 しかないので、面積を1にするには高さが2必要です。高さ（密度）は1を超えていますが、確率はどの区間でも面積で測るので1を超えることはありません。`;
  return fig(svg, cap);
}

// ============ 1.4 節2：CDF と生存関数 ============
function survival(): string {
  const W = 340, H = 210;
  const b: Box = { x: 34, y: 20, w: 290, h: 150, xMin: 0, xMax: 3, yMax: 1.05 };
  const F = (x: number) => 1 - Math.exp(-x);
  const S = (x: number) => Math.exp(-x);
  const med = Math.log(2), x2 = 2;
  const svg = `${svgOpen(W, H, '累積分布関数と生存関数は足すと常に1になり、中央値で交わる')}
    ${axes(b, [0, 1, 2, 3])}
    <text x="${b.x - 6}" y="${f1(PY(b, 1) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">1</text>
    <text x="${b.x - 6}" y="${f1(PY(b, 0.5) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">0.5</text>
    ${curve(b, F, AMBER)}
    ${curve(b, S, TEAL)}
    <line x1="${f1(PX(b, x2))}" y1="${f1(PY(b, 0))}" x2="${f1(PX(b, x2))}" y2="${f1(PY(b, 1))}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${f1(PX(b, x2) + 5)}" y="${f1(PY(b, F(x2)) + 14)}" font-size="13.2" fill="#b45309">F(2) = ${f2(F(x2))}</text>
    <text x="${f1(PX(b, x2) + 5)}" y="${f1(PY(b, S(x2)) - 6)}" font-size="13.2" fill="${TEAL}">S(2) = ${f2(S(x2))}</text>
    <circle cx="${f1(PX(b, med))}" cy="${f1(PY(b, 0.5))}" r="3.5" fill="${INK}" />
    ${halo(PX(b, med) + 8, PY(b, 0.5) - 6, `中央値 ${f2(med)}`, INK, { size: 13.2 })}
    <text x="${f1(PX(b, 2.55))}" y="${f1(PY(b, F(2.55)) - 6)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">F(x)</text>
    <text x="${f1(PX(b, 0.35))}" y="${f1(PY(b, S(0.35)) - 6)}" font-size="13.2" font-weight="700" fill="${TEAL}">S(x)</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 x（指数分布。例：故障までの年数）</text>
  </svg>`;
  const cap = `指数分布 F(x) = 1 − e<sup>−x</sup> で、<strong>F(x)</strong>（x 以下で終わる確率）と<strong>S(x)</strong>（x を超えて続く確率）を重ねました。どの x でも2本の高さを足すと1です（x = 2 なら ${f2(F(x2))} + ${f2(S(x2))} = 1）。F は0から1へ上がり、S は1から0へ下がり、両者は確率がちょうど半々になる中央値 x = ${f2(med)} で交わります。`;
  return fig(svg, cap);
}

// ============ 1.4 節3：同じ平均・分散で形が違う ============
function sameMomentsDifferentShape(): string {
  const W = 340, H = 210;
  const b: Box = { x: 30, y: 24, w: 294, h: 146, xMin: -3, xMax: 4, yMax: 1.05 };
  const norm = (x: number) => normPdf(x);
  const sexp = (x: number) => (x < -1 ? 0 : Math.exp(-(x + 1))); // Y = X - 1, X ~ Exp(1)
  const svg = `${svgOpen(W, H, '平均0・分散1が同じでも、歪度が違う2つの分布')}
    ${axes(b, [-3, -2, -1, 0, 1, 2, 3, 4])}
    <line x1="${f1(PX(b, 0))}" y1="${b.y}" x2="${f1(PX(b, 0))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    ${area(b, norm, -3, 4, INDIGO, 0.12)}
    ${curve(b, norm, INDIGO)}
    ${curve(b, sexp, AMBER, -1, 4)}
    <line x1="${f1(PX(b, -1))}" y1="${f1(PY(b, 0))}" x2="${f1(PX(b, -1))}" y2="${f1(PY(b, 1))}" stroke="${AMBER}" stroke-width="2" />
    <text x="${f1(PX(b, -2.25))}" y="${f1(PY(b, 0.5))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">正規分布</text>
    <text x="${f1(PX(b, -2.25))}" y="${f1(PY(b, 0.5) + 15)}" text-anchor="middle" font-size="13.2" fill="${INDIGO}">歪度 0・尖度 3</text>
    <text x="${f1(PX(b, 1.3))}" y="${f1(PY(b, 0.42))}" font-size="13.2" font-weight="700" fill="#b45309">右に裾が長い分布</text>
    <text x="${f1(PX(b, 1.3))}" y="${f1(PY(b, 0.42) + 15)}" font-size="13.2" fill="#b45309">歪度 2・尖度 9</text>
    <text x="${f1(PX(b, 0) + 4)}" y="${b.y + 10}" font-size="12.4" fill="${SLATE}">平均 0</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">どちらも 平均 0・分散 1（1次と2次のモーメントが同じ）</text>
  </svg>`;
  const cap = `青は正規分布、橙は指数分布を1だけ左にずらしたものです（どちらも後で学びます）。どちらも<strong>平均 0・分散 1</strong>ですが、橙は右に長く裾を引き、形が違います。`;
  return fig(svg, cap);
}

// ============ 1.4b 節3：aX+b（くじBをずらす場合と2倍の場合。12-04 くじの例にそろえた） ============
function linearTransform(): string {
  const W = 340, H = 300;
  const ticks = [0, 500, 1000, 1500, 2000];
  const sd = Math.sqrt(lotVar(LOT_B));
  const rows = [
    { xs: [0, 1000], name: `くじB X（標準偏差 ${yen(sd)}円）`, color: AMBER, gap: '間隔 1000' },
    { xs: [-100, 900], name: `X − 100（標準偏差 ${yen(sd)}円）`, color: TEAL, gap: '間隔 1000（同じ）' },
    { xs: [0, 2000], name: `2X（標準偏差 ${yen(2 * sd)}円）`, color: ROSE, gap: '間隔 2000（2倍）' },
  ];
  const parts = rows.map((r, k) => {
    const bx: Box = { x: 24, y: 30 + k * 84, w: 300, h: 40, xMin: -200, xMax: 2100, yMax: 1 };
    const w = PX(bx, 60) - PX(bx, 0), base = bx.y + bx.h;
    const bars = r.xs.map((x, i) => { const y = PY(bx, [0.9, 0.1][i]); return `<rect x="${f1(PX(bx, x) - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(base - y)}" fill="${r.color}" fill-opacity="0.8" />`; }).join('');
    const ay = base - 22;
    return `${axes(bx, ticks)}${bars}
      <line x1="${f1(PX(bx, r.xs[0]) + w / 2 + 3)}" y1="${ay}" x2="${f1(PX(bx, r.xs[1]) - w / 2 - 3)}" y2="${ay}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="4 3" />
      ${halo((PX(bx, r.xs[0]) + PX(bx, r.xs[1])) / 2, ay - 5, r.gap, SLATE, { anchor: 'middle' })}
      <text x="${bx.x}" y="${bx.y - 8}" font-size="13.2" font-weight="700" fill="${r.color}">${r.name}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, 'くじBの賞金から100円を引くと棒がずれるだけ、2倍すると間隔も2倍になる')}
    ${parts}
    ${footLines(W, H, [{ s: '横軸 ＝ 金額（円）　棒の高さ ＝ 確率（9/10 と 1/10）' }])}
  </svg>`;
  const cap = `くじBの賞金から100円を引くと、2本の棒は左へ100ずれるだけで、間隔は変わりません。分散も標準偏差もそのままです。2倍すると0円と2000円の間隔が2倍になり、標準偏差は ${yen(sd)}円から ${yen(2 * sd)}円、分散は 2² = 4 倍になります。`;
  return fig(svg, cap);
}

// ============ 1.6：二項分布 ============
function binomialShapes(): string {
  const W = 350, H = 350;
  const cases = [
    { n: 10, p: 0.2 }, { n: 10, p: 0.5 },
    { n: 10, p: 0.8 }, { n: 50, p: 0.2 },
  ];
  const cell = (i: number): Box => {
    const col = i % 2, row = Math.floor(i / 2);
    return cases[i].n === 50
      ? { x: 194, y: 44 + row * 162, w: 146, h: 100, xMin: -0.5, xMax: 25.5, yMax: 0.32 }
      : { x: 18 + col * 176, y: 44 + row * 162, w: 146, h: 100, xMin: -0.5, xMax: 10.5, yMax: 0.32 };
  };
  const parts = cases.map((c, i) => {
    const b = cell(i);
    const ks = c.n === 50 ? range(0, 25) : range(0, 10);
    const ps = ks.map((k) => binom(c.n, c.p, k));
    const mean = c.n * c.p, sd = Math.sqrt(c.n * c.p * (1 - c.p));
    const ticks = c.n === 50 ? [0, 5, 10, 15, 20, 25] : [0, 2, 4, 6, 8, 10];
    return `<text x="${b.x}" y="${b.y - 22}" font-size="13.2" font-weight="700" fill="${INK}">B(${c.n}, ${c.p})</text>
      <text x="${b.x}" y="${b.y - 7}" font-size="12.4" fill="${SLATE}">期待値 ${mean}・標準偏差 ${f2(sd)}</text>
      ${axes(b, ticks)}
      ${bars(b, ks, ps, c.n === 50 ? TEAL : INDIGO, c.n === 50 ? 0.25 : 0.3)}
      <line x1="${f1(PX(b, mean))}" y1="${b.y}" x2="${f1(PX(b, mean))}" y2="${b.y + b.h}" stroke="${AMBER}" stroke-width="1.4" stroke-dasharray="3 2" />`;
  }).join('');
  const svg = `${svgOpen(W, H, '二項分布の形：p が小さいと右に裾、p=0.5 で左右対称、p が大きいと左に裾、n を大きくすると釣鐘形に近づく')}${parts}
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">棒の高さ ＝ P(X = k)。橙の点線 ＝ 期待値 np</text>
  </svg>`;
  const p0 = binom(10, 0.2, 0), p2 = binom(10, 0.2, 2), pmax50 = Math.max(...range(0, 50).map((k) => binom(50, 0.2, k)));
  const cap = `B(10, 0.2) は2個のところがいちばん高く、右へなだらかに裾を引きます。不良の確率が0.5なら左右対称、0.8なら逆に左へ裾を引きます。n を 50 に増やすと（緑の図）、山は期待値10のあたりで左右がほぼ対称の釣鐘形になります。`;
  return fig(svg, cap);
}

// ============ 1.7：1時間を短い区間に区切る ============
function poissonSlice(): string {
  const W = 340, H = 196;
  const x0 = 14, w = 312;
  const events = [17.5, 19.5];
  const row = (y: number, n: number, title: string, note: string) => {
    const cw = w / n;
    const hit = new Set(events.map((t) => Math.floor(t / (60 / n))));
    const cells = range(0, n - 1).map((i) => `<rect x="${f1(x0 + i * cw)}" y="${y}" width="${f1(cw)}" height="26" fill="${hit.has(i) ? AMBER : '#ffffff'}" fill-opacity="${hit.has(i) ? 0.45 : 1}" stroke="${SLATE}" stroke-width="${n > 20 ? 0.5 : 1}" />`).join('');
    const marks = events.map((t) => `<circle cx="${f1(x0 + (t / 60) * w)}" cy="${y + 13}" r="3.4" fill="${ROSE}" />`).join('');
    return `<text x="${x0}" y="${y - 7}" font-size="13.2" font-weight="700" fill="${INK}">${title}</text>
      <text x="${x0 + w}" y="${y - 7}" text-anchor="end" font-size="12.4" fill="${n > 20 ? TEAL : '#b45309'}">${note}</text>
      ${cells}${marks}`;
  };
  const svg = `${svgOpen(W, H, '1時間を5分ごとの12区間と1分ごとの60区間に区切った図。17分台と19分台にかかってきた2件の電話が、12区間では同じ区間に入り、60区間では別々の区間に分かれる')}
    ${row(40, 12, '5分ごとに 12 区間', '2件が同じ区間に入る')}
    ${row(112, 60, '1分ごとに 60 区間', '別々の区間に分かれる')}
    ${[0, 15, 30, 45, 60].map((t) => `<text x="${f1(x0 + (t / 60) * w)}" y="156" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}分</text>`).join('')}
    <circle cx="${x0 + 4}" cy="${H - 14}" r="3.4" fill="${ROSE}" />
    <text x="${x0 + 12}" y="${H - 10}" font-size="12.4" fill="${INK}">＝ 電話　</text>
    <rect x="${x0 + 70}" y="${H - 21}" width="12" height="12" fill="${AMBER}" fill-opacity="0.45" stroke="${SLATE}" stroke-width="1" />
    <text x="${x0 + 88}" y="${H - 10}" font-size="12.4" fill="${INK}">＝「来た」と数える区間</text>
  </svg>`;
  const cap = `1時間のうち、17分台と19分台に電話が2件かかってきた例です。5分ごとの12区間に区切ると、2件とも同じ区間（15〜20分）に入ってしまい、区間ごとの「来た／来ない」で数えると1件になってしまいます。1分ごとの60区間なら別々の区間に分かれ、2件と正しく数えられます。`;
  return fig(svg, cap);
}

// ============ 1.7：区間を細かくすると二項分布がポアソン分布に近づく ============
function poissonFromBinom(): string {
  const W = 340, H = 262;
  const b: Box = { x: 18, y: 72, w: 312, h: 150, xMin: -0.5, xMax: 12.5, yMax: 0.3 };
  const ks = range(0, 12);
  const coarse = ks.map((k) => (k <= 8 ? binom(8, 0.5, k) : 0));
  const fine = ks.map((k) => binom(100, 0.04, k));
  const dots = ks.map((k, i) => `<circle cx="${f1(PX(b, k))}" cy="${f1(PY(b, coarse[i]))}" r="3.4" fill="${AMBER}" />`).join('');
  const rings = ks.map((k, i) => `<circle cx="${f1(PX(b, k))}" cy="${f1(PY(b, fine[i]))}" r="3.6" fill="none" stroke="${INK}" stroke-width="1.4" />`).join('');
  const svg = `${svgOpen(W, H, 'ポアソン分布 λ=4 の棒に、二項分布 B(8,0.5) と B(100,0.04) を点で重ねた図。100区間の方が棒の頭にほぼ重なる')}
    ${axes(b, [0, 2, 4, 6, 8, 10, 12])}
    ${bars(b, ks, ks.map((k) => pois(4, k)), INDIGO, 0.35)}
    ${dots}${rings}
    <rect x="${b.x + 60}" y="${b.y - 60}" width="10" height="10" fill="${INDIGO}" fill-opacity="0.75" />
    <text x="${b.x + 76}" y="${b.y - 51}" font-size="12.4" fill="${INK}">ポアソン分布 λ = 4：分散 4</text>
    <circle cx="${b.x + 65}" cy="${b.y - 38}" r="3.4" fill="${AMBER}" />
    <text x="${b.x + 76}" y="${b.y - 34}" font-size="12.4" fill="#b45309">B(8, 0.5)：8 区間・分散 ${f2(8 * 0.5 * 0.5)}</text>
    <circle cx="${b.x + 65}" cy="${b.y - 21}" r="3.6" fill="none" stroke="${INK}" stroke-width="1.4" />
    <text x="${b.x + 76}" y="${b.y - 17}" font-size="12.4" fill="${INK}">B(100, 0.04)：100 区間・分散 ${f2(100 * 0.04 * 0.96)}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 k（1時間の件数）／高さ ＝ P(X = k)</text>
  </svg>`;
  const maxDiff = Math.max(...ks.map((k, i) => Math.abs(fine[i] - pois(4, k))));
  const cap = `棒は平均4件のポアソン分布です。橙の点は1時間を8区間に区切った二項分布 B(8, 0.5)、○ は100区間に区切った B(100, 0.04) で、どちらも平均は4件です。8区間では山が高く細く（4件の確率が ${f2(coarse[4])}、ポアソン分布では ${f2(pois(4, 4))}）、区間が8つしかないので9件以上は起こりえません。100区間にすると ○ は棒の頭とほぼ重なり（差は最大でも約 ${maxDiff.toFixed(3)}）、分散も 2 → 3.84 と λ = 4 に近づきます。`;
  return fig(svg, cap);
}

// ============ 1.7：ポアソン分布 ============
function poissonShapes(): string {
  const W = 350, H = 300;
  const b: Box = { x: 26, y: 26, w: 312, h: 160, xMin: -0.5, xMax: 18.5, yMax: 0.4 };
  const lams = [{ l: 1, c: INDIGO }, { l: 4, c: AMBER }, { l: 10, c: TEAL }];
  const ks = range(0, 18);
  const w = (PX(b, 1) - PX(b, 0)) * 0.26;
  const groups = lams.map(({ l, c }, j) => ks.map((k) => {
    const y = PY(b, pois(l, k));
    const x = PX(b, k) - 1.5 * w + j * w;
    return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(b.y + b.h - y)}" fill="${c}" fill-opacity="0.8" />`;
  }).join('')).join('');
  const sdBars = lams.map(({ l, c }, j) => {
    const sd = Math.sqrt(l), y = 216 + j * 20, x1 = PX(b, l - sd), x2 = PX(b, l + sd);
    const col = c === AMBER ? '#b45309' : c;
    const lab = `平均${l}±${Number(sd.toFixed(2))}`;
    return `<line x1="${f1(x1)}" y1="${y}" x2="${f1(x2)}" y2="${y}" stroke="${c}" stroke-width="3" />
      <circle cx="${f1(PX(b, l))}" cy="${y}" r="3.4" fill="${c}" />
      ${l === 10 ? `<text x="${f1(x1 - 6)}" y="${y + 4}" text-anchor="end" font-size="12" fill="${col}">${lab}</text>` : `<text x="${f1(x2 + 6)}" y="${y + 4}" font-size="12" fill="${col}">${lab}</text>`}`;
  }).join('');
  const svg = `${svgOpen(W, H, 'ポアソン分布の形：λ が大きいほど山が右に移り、低く広がる')}
    ${axes(b, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18])}
    ${groups}
    <text x="${f1(PX(b, 1) + 6)}" y="${f1(PY(b, pois(1, 0)) + 2)}" font-size="13.2" font-weight="700" fill="${INDIGO}">λ = 1</text>
    <text x="${f1(PX(b, 4) + 8)}" y="${f1(PY(b, pois(4, 4)) - 8)}" font-size="13.2" font-weight="700" fill="#b45309">λ = 4</text>
    <text x="${f1(PX(b, 10) + 6)}" y="${f1(PY(b, pois(10, 10)) - 8)}" font-size="13.2" font-weight="700" fill="${TEAL}">λ = 10</text>
    ${sdBars}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 k（一定時間に起きる回数）／棒の高さ ＝ P(X = k)</text>
  </svg>`;
  const cap = `λ = 1 では0件と1件が同じ高さ（どちらも ${f2(pois(1, 0))}）で、そこから急に減ります。λ = 4、10 と大きくなるにつれて、山は右へ移り、低く横に広がって、左右対称の形に近づきます。山の位置は平均 λ のあたりです。下の横棒は平均±標準偏差で、λ が 4→10 と増えても、幅は ±2→±3.16 にしか広がりません。`;
  return fig(svg, cap);
}


// ============ 1.7 計算してみる：Po(2) を0件から λ/k を掛けて順に出し、3件以上＝1−(0〜2件) ============
function poissonTail(): string {
  const W = 350, H = 286, lam = 2;
  const b: Box = { x: 14, y: 96, w: 322, h: 124, xMin: -0.5, xMax: 8.5, yMax: 0.29 };
  const ks = range(0, 8), ps = ks.map((k) => pois(lam, k));
  const w = (PX(b, 1) - PX(b, 0)) * 0.72;
  const head = ps.slice(0, 3).reduce((a, v) => a + Number(v.toFixed(3)), 0);
  const tail = 1 - ps.slice(0, 3).reduce((a, v) => a + v, 0);
  if (Math.abs(head - 0.677) > 1e-9 || Math.abs(tail - 0.323) > 5e-4) throw new Error('poissonTail: 0.677／0.323 が式と合わない');
  const rects = ks.map((k) => {
    const y = PY(b, ps[k]);
    return `<rect x="${f1(PX(b, k) - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(b.y + b.h - y)}" fill="${k < 3 ? SLATE : AMBER}" fill-opacity="${k < 3 ? 0.55 : 0.85}" />`;
  }).join('');
  const vals = ks.slice(0, 6).map((k) => `<text x="${f1(PX(b, k))}" y="${f1(PY(b, ps[k]) - 5)}" text-anchor="middle" font-size="12" fill="${INK}">${ps[k].toFixed(3).slice(1)}</text>`).join('');
  const arcY = 66;
  const arcs = range(0, 4).map((k) => {
    const x1 = PX(b, k) + 3, x2 = PX(b, k + 1) - 3, xm = (x1 + x2) / 2;
    const r = lam / (k + 1), c = r > 1 ? INDIGO : r === 1 ? SLATE : ROSE;
    return `<path d="M${f1(x1)},${arcY} Q${f1(xm)},${arcY - 16} ${f1(x2)},${arcY}" fill="none" stroke="${c}" stroke-width="1.4" />
      <path d="M${f1(x2 - 5)},${arcY - 4} L${f1(x2)},${arcY} L${f1(x2 - 6)},${arcY + 1}" fill="none" stroke="${c}" stroke-width="1.4" />
      <text x="${f1(xm)}" y="${arcY - 14}" text-anchor="middle" font-size="12" fill="${c}">×2/${k + 1}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '平均2件のポアソン分布の棒。0件0.135から、2/1、2/2、2/3、2/4 を順に掛けて 0.271、0.271、0.180、0.090。0〜2件（灰）の合計0.677を1から引くと、3件以上（橙）は0.323')}
    <text x="${b.x}" y="18" font-size="12.4" font-weight="700" fill="${INK}">平均2件（λ = 2）の1時間の件数</text>
    <text x="${b.x}" y="36" font-size="12" fill="${SLATE}">矢印 ＝ 1つ前の確率に掛ける数 λ/k</text>
    ${arcs}${rects}${vals}
    ${axes(b, ks)}
    ${footLines(W, H, [{ s: '横軸 k（1時間の件数）／高さ ＝ P(X = k)' }, { s: `灰 0〜2件：0.135＋0.271＋0.271 ＝ ${head.toFixed(3)}` }, { s: `橙 3件以上：1 − ${head.toFixed(3)} ＝ ${tail.toFixed(3)}`, color: '#b45309' }])}
  </svg>`;
  const cap = `棒の上の数は確率（0.135 を .135 と書いています。掛け算は丸める前の値で）。掛ける数 λ/k が1より大きい間（青）は増え、ちょうど1で横ばい、1より小さくなる（赤）と減っていきます。`;
  return fig(svg, cap);
}

// ============ 1.7 期待値と分散：平均2件のまま分散が5になる件数（ふだんの日 Po(1)・セールの日 Po(5) を3:1） ============
function poissonOverdisp(): string {
  const W = 350, H = 316;
  const b: Box = { x: 14, y: 110, w: 322, h: 136, xMin: -0.5, xMax: 10.5, yMax: 0.3 };
  const ks = range(0, 10);
  const po = ks.map((k) => pois(2, k));
  const mx = ks.map((k) => 0.75 * pois(1, k) + 0.25 * pois(5, k));
  const K = range(0, 60), mixAll = K.map((k) => 0.75 * pois(1, k) + 0.25 * pois(5, k));
  const m = K.reduce((a, k) => a + k * mixAll[k], 0), v = K.reduce((a, k) => a + k * k * mixAll[k], 0) - m * m;
  if (Math.abs(m - 2) > 1e-6 || Math.abs(v - 5) > 1e-6) throw new Error('poissonOverdisp: 混ぜた件数の平均2・分散5が合わない');
  const tailP = 1 - range(0, 4).reduce((a, k) => a + po[k], 0), tailM = 1 - range(0, 4).reduce((a, k) => a + mx[k], 0);
  const w = (PX(b, 1) - PX(b, 0)) * 0.36;
  const grp = (vs: number[], c: string, dx: number) => ks.map((k) => {
    const y = PY(b, vs[k]);
    return `<rect x="${f1(PX(b, k) + dx)}" y="${f1(y)}" width="${f1(w)}" height="${f1(b.y + b.h - y)}" fill="${c}" fill-opacity="0.8" />`;
  }).join('');
  const x5 = PX(b, 4.5);
  const svg = `${svgOpen(W, H, '平均2件をそろえた2つの件数の分布。ポアソン分布 Po(2) は分散2、ふだんの日 Po(1) とセールの日 Po(5) を3対1で混ぜた件数は分散5で、0件の日が0.135から0.278に、5件以上の日が0.053から0.143に増える')}
    <rect x="${b.x}" y="8" width="10" height="10" fill="${INDIGO}" fill-opacity="0.8" />
    <text x="${b.x + 15}" y="17" font-size="12.4" fill="${INK}">ポアソン分布 Po(2)：平均2・分散2</text>
    <rect x="${b.x}" y="28" width="10" height="10" fill="${ROSE}" fill-opacity="0.8" />
    <text x="${b.x + 15}" y="37" font-size="12.4" fill="${INK}">ふだん Po(1)・セール Po(5) を3:1：平均2・分散5</text>
    <rect x="${b.x + 15}" y="48" width="10" height="10" fill="${ROSE}" fill-opacity="0.35" />
    <text x="${b.x + 30}" y="57" font-size="12" fill="${INK}">ふだんの日の分</text>
    <rect x="${b.x + 128}" y="48" width="10" height="10" fill="${ROSE}" fill-opacity="0.9" />
    <text x="${b.x + 143}" y="57" font-size="12" fill="${INK}">セールの日の分</text>
    <text x="${b.x}" y="78" font-size="12" fill="${ROSE}">0件 ${po[0].toFixed(3)}→${mx[0].toFixed(3)}／5件以上 ${tailP.toFixed(3)}→${tailM.toFixed(3)}</text>
    <line x1="${f1(x5)}" y1="${b.y - 22}" x2="${f1(x5)}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    ${halo(x5 + 6, b.y - 10, '5件以上', ROSE, { size: 12 })}
    ${grp(po, INDIGO, -w)}${ks.map((k) => {
      const sun = 0.75 * pois(1, k), yt = PY(b, mx[k]), ym = PY(b, sun), x = PX(b, k);
      return `<rect x="${f1(x)}" y="${f1(ym)}" width="${f1(w)}" height="${f1(b.y + b.h - ym)}" fill="${ROSE}" fill-opacity="0.35" /><rect x="${f1(x)}" y="${f1(yt)}" width="${f1(w)}" height="${f1(ym - yt)}" fill="${ROSE}" fill-opacity="0.9" />`;
    }).join('')}
    ${axes(b, ks)}
    ${footLines(W, H, [{ s: '横軸 1時間の件数／高さ ＝ その件数になる割合' }, { s: '0件はふだんの日、5件以上はセールの日が増やす' }])}
  </svg>`;
  const cap = `ふだんの日とセールの日の分散（ポアソン分布なので平均と同じ1と5）の平均は 0.75×1＋0.25×5＝2 です。平均が1と5に分かれることによるばらつき 0.75×(1−2)²＋0.25×(5−2)²＝3 を足すと5になります（全分散の法則）。`;
  return fig(svg, cap);
}
// ============ 1.7c：再生性（窓口A 平均2件＋窓口B 平均3件＝平均5件） ============
function poissonSum(): string {
  const W = 340, H = 346;
  const small = (x: number, lam: number, c: string, name: string) => {
    const b: Box = { x, y: 46, w: 146, h: 90, xMin: -0.5, xMax: 10.5, yMax: 0.3 };
    const ks = range(0, 10);
    return `${axes(b, [0, 5, 10])}${bars(b, ks, ks.map((k) => pois(lam, k)), c, 0.25)}
    <text x="${x}" y="20" font-size="12.4" font-weight="700" fill="${c === AMBER ? '#b45309' : c}">${name}</text>
    <text x="${x}" y="37" font-size="12.4" fill="${SLATE}">0件の確率 ${pois(lam, 0).toFixed(3)}</text>`;
  };
  const b: Box = { x: 14, y: 214, w: 316, h: 100, xMin: -0.5, xMax: 14.5, yMax: 0.2 };
  const ks = range(0, 14);
  const conv = ks.map((k) => range(0, k).reduce((s, i) => s + pois(2, i) * pois(3, k - i), 0));
  const rings = ks.map((k) => `<circle cx="${f1(PX(b, k))}" cy="${f1(PY(b, pois(5, k)))}" r="3.6" fill="none" stroke="${INK}" stroke-width="1.4" />`).join('');
  const maxDiff = Math.max(...ks.map((k, i) => Math.abs(conv[i] - pois(5, k))));
  const svg = `${svgOpen(W, H, '窓口Aの件数 Po(2) と窓口Bの件数 Po(3) を組み合わせて合計の件数の確率を出すと、平均5件のポアソン分布 Po(5) の確率と一致する')}
    ${small(14, 2, INDIGO, 'A：平均2件')}${small(184, 3, AMBER, 'B：平均3件')}
    <text x="170" y="180" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">↓ 組み合わせを足し上げる</text>
    <text x="14" y="${b.y - 8}" font-size="12.4" font-weight="700" fill="${TEAL}">A＋B の合計（棒）</text>
    <circle cx="150" cy="${b.y - 12}" r="3.6" fill="none" stroke="${INK}" stroke-width="1.4" />
    <text x="158" y="${b.y - 8}" font-size="12.4" fill="${INK}">＝ Po(5) の式の値</text>
    ${axes(b, [0, 2, 4, 6, 8, 10, 12, 14])}
    ${bars(b, ks, conv, TEAL, 0.25)}${rings}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 k（1時間の件数）／高さ ＝ P(件数 = k)</text>
  </svg>`;
  const cap = `上の2つは窓口Aと窓口Bの1時間の件数の分布です。下の棒は、Aが i 件・Bが k−i 件となる組み合わせの確率（積）を足し上げた、合計 k 件の確率です。例えば合計0件は両方0件のときだけで ${pois(2, 0).toFixed(3)} × ${pois(3, 0).toFixed(3)} ≈ ${pois(5, 0).toFixed(4)}（＝ e⁻⁵）です。○ の平均5件のポアソン分布の値と、どの k でも一致します。`;
  if (maxDiff > 1e-6) throw new Error('poissonSum: 畳み込みと Po(5) が一致しない');
  return fig(svg, cap);
}

// ============ 1.7c：確率母関数の積＝組み合わせの足し上げ（A Po(2) の係数 × B Po(3) の係数） ============
function pgfGrid(): string {
  const W = 340, H = 300;
  const n = 4, x0 = 74, y0 = 62, cw = 64, ch = 34;
  const pa = range(0, n - 1).map((k) => pois(2, k)), pb = range(0, n - 1).map((k) => pois(3, k));
  const f4 = (v: number) => v.toFixed(4);
  const DIAG = [SLATE, INDIGO, ROSE, TEAL];
  const cells = range(0, n - 1).map((i) => range(0, n - 1).map((j) => {
    const d = i + j, on = d === 2;
    const c = d < n ? DIAG[d] : SLATE;
    return `<rect x="${x0 + j * cw}" y="${y0 + i * ch}" width="${cw}" height="${ch}" fill="${c}" fill-opacity="${d < n ? (on ? 0.32 : 0.12) : 0.04}" stroke="${on ? ROSE : '#ffffff'}" stroke-width="${on ? 2 : 1}" />
    <text x="${x0 + j * cw + cw / 2}" y="${y0 + i * ch + 21}" text-anchor="middle" font-size="12.4" fill="${INK}"${on ? ' font-weight="700"' : ''}>${f4(pa[i] * pb[j])}</text>`;
  }).join('')).join('');
  const colHead = range(0, n - 1).map((j) => `<text x="${x0 + j * cw + cw / 2}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" fill="#b45309">${f4(pb[j])}${j ? `s${j > 1 ? '²³'[j - 2] : ''}` : ''}</text>`).join('');
  const rowHead = range(0, n - 1).map((i) => `<text x="${x0 - 6}" y="${y0 + i * ch + 21}" text-anchor="end" font-size="12.4" fill="${INDIGO}">${f4(pa[i])}${i ? `s${i > 1 ? '²³'[i - 2] : ''}` : ''}</text>`).join('');
  const d2 = [[0, 2], [1, 1], [2, 0]].map(([i, j]) => pa[i] * pb[j]);
  const sum2 = d2.reduce((a, b) => a + b, 0);
  if (Math.abs(sum2 - pois(5, 2)) > 1e-9) throw new Error('pgfGrid: s² の係数が Po(5) の P(2) と一致しない');
  const svg = `${svgOpen(W, H, '窓口Aの確率母関数の係数を行に、Bの係数を列に並べ、掛けたマスを s の同じべきごとに色分けした格子。s² の3マスの和 0.0842 が Po(5) の P(2) に一致する')}
    <text x="${x0 + 2 * cw}" y="20" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">B：平均3件の係数（0件, 1件, 2件, 3件）</text>
    ${colHead}${rowHead}
    <text x="8" y="40" font-size="12.4" font-weight="700" fill="${INDIGO}">A：平均2件</text>
    ${cells}
    <text x="8" y="${y0 + n * ch + 26}" font-size="12.4" fill="${INK}">同じ色 ＝ 合計の件数が同じマス（s のべきが同じ）</text>
    <text x="8" y="${y0 + n * ch + 48}" font-size="12.4" font-weight="700" fill="${ROSE}">合計2件（s² の係数）：</text>
    <text x="8" y="${y0 + n * ch + 68}" font-size="12.4" font-weight="700" fill="${ROSE}">${d2.map(f4).join(' ＋ ')} ＝ ${f4(sum2)}</text>
    <text x="8" y="${y0 + n * ch + 88}" font-size="12.4" fill="${INK}">＝ 平均5件のポアソン分布の P(2)</text>
  </svg>`;
  const cap = `Aの確率母関数（行）とBの確率母関数（列）を掛け算すると、各マスはAが i 件・Bが j 件となる確率の積で、s の i＋j 乗の係数になります。同じ色のマスを足すことは、上の図で合計の件数ごとに組み合わせを足し上げたことと同じです。合計2件の3マスの和 ${f4(sum2)} は、上の図の合計2件の棒の高さです。`;
  return fig(svg, cap);
}

// ============ 1.11：Po(1) を足していくと正規分布に近づく（再生性＋中心極限定理） ============
function poissonToNormal(): string {
  const W = 340, H = 330;
  const rows = [{ l: 1, c: INDIGO, t: 'Po(1)：平均1件の1時間分' }, { l: 4, c: AMBER, t: 'Po(4)：Po(1) を4個足したもの' }, { l: 16, c: TEAL, t: 'Po(16)：16個足したもの' }];
  const parts = rows.map(({ l, c, t }, r) => {
    const b: Box = { x: 14, y: 22 + r * 100, w: 316, h: 64, xMin: -0.5, xMax: 30.5, yMax: l === 1 ? 0.4 : l === 4 ? 0.21 : 0.105 };
    const ks = range(0, 30);
    return `${axes(b, r === 2 ? [0, 5, 10, 15, 20, 25, 30] : [])}${bars(b, ks, ks.map((k) => pois(l, k)), c, 0.2)}
    <text x="${l === 16 ? 14 : 120}" y="${b.y + (l === 16 ? 0 : 14)}" font-size="12.4" font-weight="700" fill="${c === AMBER ? '#b45309' : c}">${t}</text>
    ${l === 16 ? curve(b, (x) => normPdf(x, 16, 4), ROSE, 0, 30.5, 2) + `<text x="${f1(PX(b, 22.5))}" y="${f1(PY(b, normPdf(21, 16, 4)))}" font-size="12.4" font-weight="700" fill="${ROSE}">N(16, 16)</text>` : ''}`;
  }).join('');
  const svg = `${svgOpen(W, H, '平均1件のポアソン分布を4個、16個と足すと、山が右へ移って左右対称に近づき、16個の和は平均16・分散16の正規分布の曲線とほぼ重なる')}
    ${parts}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 k（件数）／縦の目盛りは段ごとに違う</text>
  </svg>`;
  const cap = `平均1件の Po(1) は0件と1件が高く、右に裾を引く形です。再生性から、4個足すと Po(4)、16個足すと Po(16) になり、足すほど左右対称の釣鐘形に近づきます。16個の和は、平均16・分散16の正規分布の曲線（赤）とほぼ重なります。`;
  return fig(svg, cap);
}

// ============ 1.11（元は1.7）：連続修正（ポアソン分布 λ=16 を正規分布で近似） ============
function continuityCorrection(): string {
  const W = 340, H = 236;
  const lam = 16, sd = 4, cut = 20;
  const b: Box = { x: 14, y: 40, w: 316, h: 150, xMin: 5.5, xMax: 27.5, yMax: 0.11 };
  const ks = range(6, 27);
  const bw = PX(b, 1) - PX(b, 0);
  const barsSvg = ks.map((k) => {
    const y = PY(b, pois(lam, k));
    const on = k <= cut;
    return `<rect x="${f1(PX(b, k - 0.5))}" y="${f1(y)}" width="${f1(bw)}" height="${f1(b.y + b.h - y)}" fill="${on ? INDIGO : SLATE}" fill-opacity="${on ? 0.55 : 0.2}" stroke="#ffffff" stroke-width="0.8" />`;
  }).join('');
  const g = (x: number) => normPdf(x, lam, sd);
  const exact = range(0, cut).reduce((s, k) => s + pois(lam, k), 0);
  const withCc = Phi((cut + 0.5 - lam) / sd), noCc = Phi((cut - lam) / sd);
  const vline = (x: number, c: string, dash: string) => `<line x1="${f1(PX(b, x))}" y1="${b.y - 4}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="1.6"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const svg = `${svgOpen(W, H, 'ポアソン分布 λ=16 の棒に正規分布の曲線を重ねた図。20件の棒は19.5から20.5までの幅を持つので、20件以下は20.5までの面積で近似する')}
    ${axes(b, [8, 12, 16, 20, 24])}
    ${barsSvg}
    ${curve(b, g, AMBER, b.xMin, b.xMax, 2.2)}
    ${vline(cut, ROSE, '4 3')}${vline(cut + 0.5, TEAL, '')}
    <text x="${f1(PX(b, cut) - 4)}" y="${b.y - 22}" text-anchor="end" font-size="12.4" fill="${ROSE}">20 で切る</text>
    <text x="${f1(PX(b, cut) - 4)}" y="${b.y - 8}" text-anchor="end" font-size="12.4" fill="${ROSE}">→ ${f2(noCc)}</text>
    <text x="${f1(PX(b, cut + 0.5) + 4)}" y="${b.y - 22}" font-size="12.4" font-weight="700" fill="${TEAL}">20.5 で切る</text>
    <text x="${f1(PX(b, cut + 0.5) + 4)}" y="${b.y - 8}" font-size="12.4" font-weight="700" fill="${TEAL}">→ ${f2(withCc)}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">濃い棒 ＝ 20件以下（${f2(exact)}）／灰 ＝ 21件以上</text>
  </svg>`;
  const cap = `平均16件のポアソン分布（棒）に、平均16・標準偏差4の正規分布（橙の曲線）を重ねました。20件以下の確率（濃い棒の合計 ${f2(exact)}）を曲線の下の面積で近似するとき、20 で切ると20件の棒の右半分が入らず ${f2(noCc)} と小さく出ます。20.5 で切れば棒が丸ごと入り、${f2(withCc)} とほぼ一致します。`;
  return fig(svg, cap);
}

// ============ 1.7：幾何分布の形 ============
function geometricShape(): string {
  const W = 340, H = 220;
  const p = 1 / 6;
  const b: Box = { x: 14, y: 30, w: 316, h: 150, xMin: 0.5, xMax: 20.5, yMax: 0.18 };
  const ks = range(1, 20);
  const ps = ks.map((k) => (1 - p) ** (k - 1) * p);
  const tail = (1 - p) ** 10;
  const svg = `${svgOpen(W, H, 'サイコロで初めて6が出る回数の分布。1回目が最も高く、そこから5/6倍ずつ低くなる。平均は6回目')}
    ${axes(b, [1, 5, 10, 15, 20])}
    ${bars(b, ks.slice(0, 10), ps.slice(0, 10), INDIGO, 0.3)}${bars(b, ks.slice(10), ps.slice(10), SLATE, 0.3)}
    <line x1="${f1(PX(b, 6))}" y1="${b.y}" x2="${f1(PX(b, 6))}" y2="${b.y + b.h}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 6) + 5)}" y="${b.y + 10}" font-size="12.4" font-weight="700" fill="#b45309">平均 1/p ＝ 6 回目</text>
    <text x="${f1(PX(b, 1) + 8)}" y="${f1(PY(b, ps[0]) + 4)}" font-size="12.4" fill="${INDIGO}">1回目 ${f2(ps[0])}</text>
    <text x="${f1(PX(b, 15))}" y="${f1(PY(b, ps[10]) - 26)}" text-anchor="middle" font-size="12.4" fill="${SLATE}">灰色（11回目以降）の合計 ${f2(tail)}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 k（初めて6が出る回）／高さ ＝ P(X = k)</text>
  </svg>`;
  const cap = `サイコロで初めて6が出る回の分布（p = 1/6）です。山の頂上は1回目で、平均の6回目より左にあります。灰色の棒（11回目以降）の合計が、10回振っても出ない確率で、約${Math.round(tail * 100)}%です。`;
  return fig(svg, cap);
}

// ============ 1.8：連続型分布（分布ごとに1枚。本文の例と同じ数字で描く） ============
// 指数分布：1時間に平均3件の電話＝1分あたり 0.05 件。次の電話までの待ち時間（分）
const RATE = 0.05;
const expPdf = (t: number) => (t < 0 ? 0 : RATE * Math.exp(-RATE * t));
function exponentialShape(): string {
  const W = 340, H = 226;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 100, yMax: 0.055 };
  const over20 = Math.exp(-RATE * 20);
  const svg = `${svgOpen(W, H, '指数分布：次の電話までの待ち時間。0分のところが最も高く、右へなだらかに下がる。20分より長く待つ確率は約0.37')}
    ${axes(b, [0, 20, 40, 60, 80, 100])}
    ${area(b, expPdf, 20, 100, INDIGO, 0.2)}
    ${curve(b, expPdf, INDIGO, 0, 100, 2.2)}
    <line x1="${f1(PX(b, 20))}" y1="${b.y}" x2="${f1(PX(b, 20))}" y2="${b.y + b.h}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 20) + 5)}" y="${b.y + 10}" font-size="12.4" font-weight="700" fill="#b45309">平均 20分</text>
    <text x="${f1(PX(b, 52))}" y="${f1(PY(b, expPdf(40)) - 12)}" font-size="12.4" fill="${INDIGO}">20分より長く待つ確率</text>
    <text x="${f1(PX(b, 52))}" y="${f1(PY(b, expPdf(40)) + 4)}" font-size="12.4" font-weight="700" fill="${INDIGO}">＝ 塗った面積 ${f2(over20)}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 t（次の電話までの待ち時間・分）／高さ ＝ 密度</text>
  </svg>`;
  const cap = `1時間に平均3件の電話が来る窓口で、次の電話までの待ち時間の分布です。密度は0分で最も高く、待つほど下がります。`;
  return fig(svg, cap);
}

// ガンマ分布：同じ窓口で、1件目・2件目・3件目の電話が来るまでの待ち時間
const gammaRate = (k: number) => (t: number) => RATE * gammaPdf(k)(RATE * t);
function gammaShape(): string {
  const W = 340, H = 226;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 150, yMax: 0.055 };
  const ks = [{ k: 1, c: INDIGO, lx: 6, ly: 0.046, t: '1件目（指数分布）' }, { k: 2, c: AMBER, lx: 22, ly: 0.024, t: '2件目' }, { k: 3, c: TEAL, lx: 62, ly: 0.0165, t: '3件目' }];
  const svg = `${svgOpen(W, H, 'ガンマ分布：1件目・2件目・3件目の電話が来るまでの待ち時間。件数が増えるほど山が右へ移り、低く広がる。平均は20分・40分・60分')}
    ${axes(b, [0, 30, 60, 90, 120, 150])}
    ${ks.map(({ k, c }) => curve(b, gammaRate(k), c, 0.01, 150, 2.2)).join('')}
    ${ks.map(({ k, c }) => `<line x1="${f1(PX(b, 20 * k))}" y1="${f1(PY(b, gammaRate(k)(20 * k)))}" x2="${f1(PX(b, 20 * k))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 3" />`).join('')}
    ${ks.map(({ c, lx, ly, t }) => `<text x="${f1(PX(b, lx))}" y="${f1(PY(b, ly))}" font-size="12.4" font-weight="700" fill="${c === AMBER ? '#b45309' : c}">${t}</text>`).join('')}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 t（分）／点線 ＝ 平均（20分・40分・60分）</text>
  </svg>`;
  const cap = `同じ窓口で、1件目・2件目・3件目の電話が来るまでの待ち時間です。待つ件数 α が増えるほど山は右へ移り、低く横に広がります。平均は 20分 × α です。`;
  return fig(svg, cap);
}

// ベータ分布：0〜1の割合
function betaShape(): string {
  const W = 340, H = 226;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 1, yMax: 2.7 };
  const svg = `${svgOpen(W, H, 'ベータ分布：0から1の値の分布。(2,5) は左寄り、(5,2) は右寄り、(2,2) は真ん中、(1,1) は平らな一様分布')}
    ${axes(b, [0, 0.25, 0.5, 0.75, 1])}
    ${curve(b, () => 1, SLATE, 0, 1, 1.5, '4 3')}
    ${curve(b, betaPdf(2, 5), INDIGO, 0.001, 0.999, 2.2)}${curve(b, betaPdf(5, 2), AMBER, 0.001, 0.999, 2.2)}${curve(b, betaPdf(2, 2), TEAL, 0.001, 0.999, 2.2)}
    ${[{ m: 2 / 7, c: INDIGO }, { m: 0.5, c: TEAL }, { m: 5 / 7, c: AMBER }].map(({ m, c }) => `<path d="M${f1(PX(b, m) - 5)},${b.y + b.h - 9} L${f1(PX(b, m) + 5)},${b.y + b.h - 9} L${f1(PX(b, m))},${b.y + b.h - 1} Z" fill="${c}" />`).join('')}
    <text x="${f1(PX(b, 0.1))}" y="${f1(PY(b, 2.55))}" font-size="12.4" font-weight="700" fill="${INDIGO}">(2, 5)</text>
    <text x="${f1(PX(b, 0.83))}" y="${f1(PY(b, 2.55))}" font-size="12.4" font-weight="700" fill="#b45309">(5, 2)</text>
    <text x="${f1(PX(b, 0.5))}" y="${f1(PY(b, 1.62))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">(2, 2)</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">▼＝期待値（0.29・0.5・0.71）／点線 (1, 1) ＝ 一様分布</text>
  </svg>`;
  const cap = `α が β より大きいと山は右寄り、小さいと左寄りになり、等しいと真ん中で左右対称になります。(2, 5) の期待値 2/7 ≈ 0.29 は、右に裾を引くぶん山の頂点 0.2 より右にあります。`;
  return fig(svg, cap);
}

// 対数正規分布：ln X ~ N(0, σ²)。中央値 1、平均 e^{σ²/2}
function lognormalShape(): string {
  const W = 340, H = 226;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 5, yMax: 0.95 };
  const mean1 = Math.exp(0.5);
  const svg = `${svgOpen(W, H, '対数正規分布：0より大きい値だけをとり、右に長い裾を引く。σ=1 では中央値1、平均1.65で、平均が中央値より右にある')}
    ${axes(b, [0, 1, 2, 3, 4, 5])}
    ${curve(b, lognormPdf(0.5), TEAL, 0.01, 5, 1.8, '5 3')}
    ${curve(b, lognormPdf(1), INDIGO, 0.01, 5, 2.2)}
    <line x1="${f1(PX(b, 1))}" y1="${f1(PY(b, lognormPdf(1)(1)))}" x2="${f1(PX(b, 1))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1.4" />
    <line x1="${f1(PX(b, mean1))}" y1="${f1(PY(b, lognormPdf(1)(mean1)))}" x2="${f1(PX(b, mean1))}" y2="${b.y + b.h}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, mean1) + 5)}" y="${f1(PY(b, 0.42))}" font-size="12.4" font-weight="700" fill="#b45309">平均 ${f2(mean1)}</text>
    <text x="${f1(PX(b, 2.3))}" y="${f1(PY(b, 0.22))}" font-size="12.4" font-weight="700" fill="${INDIGO}">σ = 1</text>
    <text x="${f1(PX(b, 1.25))}" y="${f1(PY(b, 0.82))}" font-size="12.4" font-weight="700" fill="${TEAL}">σ = 0.5</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">灰の線 ＝ 中央値 1／橙の点線 ＝ 平均（σ = 1）</text>
  </svg>`;
  const cap = `ln X が平均0の正規分布に従うときの X の分布です。0より大きい値だけをとり、右に長い裾を引きます。σ が大きいほど裾は長くなります。`;
  return fig(svg, cap);
}

// コーシー分布と標準正規分布：|X| > 3 の面積を比べる
function cauchyShape(): string {
  const W = 340, H = 226;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: -6, xMax: 6, yMax: 0.42 };
  const tailN = 2 * (1 - Phi(3)), tailC = 1 - (2 / Math.PI) * Math.atan(3);
  const svg = `${svgOpen(W, H, 'コーシー分布と標準正規分布：コーシー分布は山が低く裾が重い。3より外に出る確率は正規分布0.27%、コーシー分布20.5%')}
    ${axes(b, [-6, -3, 0, 3, 6])}
    ${area(b, cauchyPdf, -6, -3, ROSE, 0.25)}${area(b, cauchyPdf, 3, 6, ROSE, 0.25)}
    ${curve(b, (x) => normPdf(x), INDIGO, -6, 6, 2.2)}${curve(b, cauchyPdf, ROSE, -6, 6, 2.2)}
    <text x="${f1(PX(b, 0.6))}" y="${f1(PY(b, 0.39))}" font-size="12.4" font-weight="700" fill="${INDIGO}">標準正規</text>
    <text x="${f1(PX(b, 1.2))}" y="${f1(PY(b, 0.2))}" font-size="12.4" font-weight="700" fill="${ROSE}">コーシー</text>
    <text x="${f1(PX(b, 4.2))}" y="${f1(PY(b, 0.13))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">3 より外</text>
    <text x="${f1(PX(b, 4.2))}" y="${f1(PY(b, 0.13) + 15)}" text-anchor="middle" font-size="12.4" fill="${ROSE}">（両側で ${pct(tailC)}）</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">塗った面積 ＝ |X| が3を超える部分（6より外へも続く）</text>
  </svg>`;
  const cap = `コーシー分布は真ん中の山が低く、そのぶん裾がゆっくりとしか下がりません。|X| が3を超える確率は、標準正規分布では ${pct(tailN, 2)} ですが、コーシー分布では図の外の部分も合わせて ${pct(tailC)} もあります。`;
  return fig(svg, cap);
}

// コーシー分布の期待値の積分：∫_{-M}^{M} |x| f(x) dx を M を広げながら見る（正規は頭打ち、コーシーは増え続ける）
function cauchyIntegral(): string {
  const W = 340, H = 236;
  const b: Box = { x: 40, y: 30, w: 290, h: 150, xMin: 0, xMax: 4, yMax: 6 };
  const C = (M: number) => Math.log(1 + M * M) / Math.PI;
  const Nn = (M: number) => (2 / Math.sqrt(2 * Math.PI)) * (1 - Math.exp(-M * M / 2));
  const line = (fn: (M: number) => number, c: string) => `<polyline points="${Array.from({ length: 121 }, (_, i) => { const t = (i / 120) * 4; return `${f1(PX(b, t))},${f1(PY(b, fn(10 ** t)))}`; }).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" />`;
  const pts = [10, 100, 1000];
  const svg = `${svgOpen(W, H, '|x| f(x) を −M から M まで積分した値。標準正規分布は約0.80で頭打ちになるが、コーシー分布は M を10倍にするごとに約1.47ずつ増え続ける')}
    ${[0, 2, 4, 6].map((v) => `<text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>
      <line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#eef2f7" />`).join('')}
    ${line(Nn, INDIGO)}${line(C, ROSE)}
    ${pts.map((M) => `<circle cx="${f1(PX(b, Math.log10(M)))}" cy="${f1(PY(b, C(M)))}" r="3.2" fill="${ROSE}" /><text x="${f1(PX(b, Math.log10(M)) - 4)}" y="${f1(PY(b, C(M)) - 8)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">${f2(C(M))}</text>`).join('')}
    <text x="${f1(PX(b, 2.6))}" y="${f1(PY(b, 5.3))}" font-size="12.4" font-weight="700" fill="${ROSE}">コーシー</text>
    <text x="${f1(PX(b, 2.3))}" y="${f1(PY(b, Nn(1000)) - 8)}" font-size="12.4" font-weight="700" fill="${INDIGO}">標準正規 → 0.80</text>
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[[0, '1'], [1, '10'], [2, '100'], [3, '1000'], [4, '1万']].map(([v, t]) => `<text x="${f1(PX(b, v as number))}" y="${b.y + b.h + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝M（10倍ごと）／縦軸＝|x| f(x) の積分</text>
  </svg>`;
  const cap = `期待値が決まるかを見る積分 ∫|x| f(x) dx を −M から M までで止めて、M を広げていきました。正規分布は約0.80で止まりますが、コーシー分布は M を10倍にするたびに約1.47ずつ増え、どこまでも止まりません。`;
  return fig(svg, cap);
}

// ============ 1.10：正規分布の面積 ============
function normalAreas(): string {
  const W = 350, H = 250;
  const mu = 170, sd = 6;
  const b: Box = { x: 14, y: 46, w: 322, h: 140, xMin: mu - 3.6 * sd, xMax: mu + 3.6 * sd, yMax: normPdf(mu, mu, sd) * 1.08 };
  const pdf = (x: number) => normPdf(x, mu, sd);
  const ks = [3, 2, 1];
  const cols = ['#e0e7ff', '#a5b4fc', '#6366f1'];
  const p = (k: number) => 2 * Phi(k) - 1;
  const svg = `${svgOpen(W, H, '身長が平均170cm・標準偏差6cmの正規分布で、平均から1σ・2σ・3σの範囲に入る割合')}
    ${ks.map((k, i) => area(b, pdf, mu - k * sd, mu + k * sd, cols[i], 0.9)).join('')}
    ${curve(b, pdf, INDIGO)}
    ${axes(b, [152, 158, 164, 170, 176, 182, 188])}
    <text x="${f1(PX(b, mu))}" y="${f1(PY(b, pdf(mu) * 0.35))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#fff">±1σ ${pct(p(1))}</text>
    <text x="${f1(PX(b, mu - 1.5 * sd))}" y="${f1(PY(b, pdf(mu) * 0.08))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">±2σ</text>
    <text x="${f1(PX(b, mu + 2.55 * sd))}" y="${f1(PY(b, pdf(mu) * 0.2))}" text-anchor="middle" font-size="12.4" fill="${INK}">±3σ</text>
    <text x="${W / 2}" y="14" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">±1σ：${pct(p(1))}　±2σ：${pct(p(2))}　±3σ：${pct(p(3))}</text>
    <text x="${W / 2}" y="31" text-anchor="middle" font-size="13.2" fill="${ROSE}">ちょうど95%になるのは ±1.96σ（158.2〜181.8cm）</text>
    <line x1="${f1(PX(b, mu - 1.96 * sd))}" y1="${b.y}" x2="${f1(PX(b, mu - 1.96 * sd))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="3 2" />
    <line x1="${f1(PX(b, mu + 1.96 * sd))}" y1="${b.y}" x2="${f1(PX(b, mu + 1.96 * sd))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="3 2" />
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">身長（cm）。平均 170・標準偏差 6</text>
  </svg>`;
  const cap = `身長を平均 170cm・標準偏差 6cm に丸めて、色の濃い順に ±1σ・±2σ・±3σ の範囲です。赤の点線は ±1.96σ で、この内側がちょうど 95% です。どの正規分布も (X − μ)/σ で標準正規分布にそろうので、この割合は平均や標準偏差の値によらず同じです。`;
  return fig(svg, cap);
}

// ============ 1.10：平均と標準偏差で形がどう変わるか ============
function normalParams(): string {
  const W = 344, H = 330;
  const yMax = normPdf(0, 0, 4) * 1.08;
  const top: Box = { x: 14, y: 40, w: 316, h: 92, xMin: 146, xMax: 194, yMax };
  const bot: Box = { x: 14, y: 198, w: 316, h: 92, xMin: 146, xMax: 194, yMax };
  const ticks = [150, 160, 170, 180, 190];
  const mus = [{ m: 164, c: TEAL }, { m: 170, c: INDIGO }, { m: 176, c: AMBER }];
  const sds = [{ s: 4, c: TEAL, lx: 158.5, ly: 0.088, t: 'σ = 4' }, { s: 6, c: INDIGO, lx: 177.5, ly: 0.058, t: 'σ = 6' }, { s: 9, c: AMBER, lx: 185, ly: 0.03, t: 'σ = 9' }];
  const lab = (c: string) => (c === AMBER ? '#b45309' : c);
  const svg = `${svgOpen(W, H, '上は標準偏差6のまま平均を164・170・176と変えた正規分布で、形は同じまま左右に動く。下は平均170のまま標準偏差を4・6・9と変えたもので、大きいほど低く横に広がる')}
    <text x="${top.x}" y="${top.y - 22}" font-size="13.2" font-weight="700" fill="${INK}">平均を変える（標準偏差は 6）</text>
    ${mus.map(({ m, c }) => curve(top, (x) => normPdf(x, m, 6), c)).join('')}
    ${mus.map(({ m, c }) => `<text x="${f1(PX(top, m))}" y="${f1(PY(top, normPdf(m, m, 6)) - 5)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${lab(c)}">${m}</text>`).join('')}
    ${axes(top, ticks)}
    <text x="${bot.x}" y="${bot.y - 22}" font-size="13.2" font-weight="700" fill="${INK}">標準偏差を変える（平均は 170）</text>
    ${sds.map(({ s: sd, c }) => curve(bot, (x) => normPdf(x, 170, sd), c)).join('')}
    ${sds.map(({ c, lx, ly, t }) => `<text x="${f1(PX(bot, lx))}" y="${f1(PY(bot, ly))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${lab(c)}">${t}</text>`).join('')}
    ${axes(bot, ticks)}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 身長 cm</text>
  </svg>`;
  const cap = `上の3本は標準偏差を6cmに固定し、平均だけを164・170・176cmと変えたものです。下の3本は平均を170cmに固定し、標準偏差を4・6・9cmと変えたものです。面積は1のままなので、σ = 4 の山の高さは σ = 9 の${num(9 / 4)}倍です。`;
  return fig(svg, cap);
}

// ============ 1.10：標準化（身長180cm以上の割合） ============
function standardizeTail(): string {
  const W = 344, H = 236;
  const mu = 170.6, sd = 5.99, cut = 180, z = (cut - mu) / sd, tail = 1 - Phi(z);
  const b: Box = { x: 14, y: 40, w: 316, h: 120, xMin: 152, xMax: 188, yMax: normPdf(mu, mu, sd) * 1.08 };
  const pdf = (x: number) => normPdf(x, mu, sd);
  const base = b.y + b.h;
  const zs = [-3, -2, -1, 0, 1, 2, 3];
  const svg = `${svgOpen(W, H, '身長が平均170.6cm・標準偏差5.99cmの正規分布で、180cm以上の部分に色を付けた図。下に標準化した Z の目盛りを並べてある')}
    ${area(b, pdf, cut, b.xMax, ROSE, 0.45)}
    ${curve(b, pdf, INDIGO)}
    <line x1="${f1(PX(b, cut))}" y1="${b.y - 4}" x2="${f1(PX(b, cut))}" y2="${base}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, cut))}" y="${b.y - 10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">180cm（Z ≈ ${f2(z)}）</text>
    <text x="${f1(PX(b, 184.5))}" y="${f1(PY(b, 0.024))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">約${(tail * 100).toFixed(1)}%</text>
    ${axes(b, [152, 158, 164, 170, 176, 182, 188])}
    ${zs.map((t) => `<text x="${f1(PX(b, mu + t * sd))}" y="${base + 32}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">${t}</text>`).join('')}
    <text x="${W / 2}" y="${base + 56}" text-anchor="middle" font-size="12.4" fill="${SLATE}">灰＝身長 cm、藍＝Z ＝（身長 − 170.6）÷ 5.99</text>
  </svg>`;
  const cap = `同じ山に、身長の目盛り（灰）と標準化した Z の目盛り（藍）を並べました。180cm は平均から 9.4cm、標準偏差5.99cmで割ると Z ≈ ${f2(z)} の位置です。色を付けた180cm以上の面積は、標準正規分布の Z ≥ ${f2(z)} の面積と同じで、約${(tail * 100).toFixed(1)}%です。`;
  return fig(svg, cap);
}

// ============ 1.10：1次変換（点数を2倍して10点足す） ============
function normalAffine(): string {
  const W = 344, H = 196;
  const b: Box = { x: 14, y: 44, w: 316, h: 104, xMin: 0, xMax: 180, yMax: normPdf(0, 0, 10) * 1.1 };
  const X = (x: number) => normPdf(x, 50, 10);
  const Y = (x: number) => normPdf(x, 110, 20);
  const svg = `${svgOpen(W, H, '平均50点・標準偏差10点の点数を2倍して10点足すと、山の中心は110点へ動き、幅は2倍に広がって高さは半分になる')}
    ${area(b, X, 30, 70, INDIGO, 0.18)}
    ${area(b, Y, 70, 150, AMBER, 0.18)}
    ${curve(b, X, INDIGO)}
    ${curve(b, Y, AMBER)}
    <text x="${f1(PX(b, 50))}" y="${f1(PY(b, X(50)) - 20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">X</text>
    <text x="${f1(PX(b, 50))}" y="${f1(PY(b, X(50)) - 6)}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">N(50, 10²)</text>
    <text x="${f1(PX(b, 110))}" y="${f1(PY(b, Y(110)) - 20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">2X + 10</text>
    <text x="${f1(PX(b, 110))}" y="${f1(PY(b, Y(110)) - 6)}" text-anchor="middle" font-size="12.4" fill="#b45309">N(110, 20²)</text>
    ${axes(b, [10, 30, 50, 70, 90, 110, 130, 150, 170])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 点数。色の帯＝平均 ± 2標準偏差</text>
  </svg>`;
  const cap = `平均50点・標準偏差10点の山（藍）を、全員2倍して10点足すと橙の山になります。中心は 50 × 2 + 10 = 110 点へ動き、幅は2倍、面積は1のままなので高さは半分です。色の帯（平均 ± 2標準偏差）も 30〜70点から 70〜150点へ、幅が40点から80点に伸びています。形は正規分布のまま変わりません。`;
  return fig(svg, cap);
}

// ============ 1.10：和と差（数学＋英語・数学−英語。SDを足した18点は誤り） ============
function normalSum(): string {
  const W = 344, H = 250;
  const sd = Math.sqrt(164);
  const b: Box = { x: 14, y: 52, w: 316, h: 148, xMin: -40, xMax: 160, yMax: normPdf(0, 0, 8) * 1.12 };
  const M = (x: number) => normPdf(x, 60, 10);
  const E = (x: number) => normPdf(x, 55, 8);
  const S = (x: number) => normPdf(x, 115, sd);
  const D = (x: number) => normPdf(x, 5, sd);
  const bad = (x: number) => normPdf(x, 115, 18);
  const svg = `${svgOpen(W, H, '数学 N(60,100) と英語 N(55,64) の山、その合計 N(115,164) と点差 N(5,164) の山。合計と点差は同じ幅で、どちらも元の2科目より広い。標準偏差を足した18点の山は破線で、実際の合計より広すぎる')}
    ${curve(b, E, SLATE, b.xMin, b.xMax, 1.6)}
    ${curve(b, M, TEAL, b.xMin, b.xMax, 1.6)}
    ${curve(b, bad, ROSE, b.xMin, b.xMax, 1.6, '5 3')}
    ${curve(b, D, AMBER)}
    ${curve(b, S, INDIGO)}
    <text x="${f1(PX(b, 41))}" y="${f1(PY(b, E(55)) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${SLATE}">英語</text>
    <text x="${f1(PX(b, 73))}" y="${f1(PY(b, M(60)) + 4)}" font-size="12.4" font-weight="700" fill="${TEAL}">数学</text>
    <text x="${f1(PX(b, 5))}" y="${f1(PY(b, D(5)) - 20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">点差</text>
    <text x="${f1(PX(b, 5))}" y="${f1(PY(b, D(5)) - 6)}" text-anchor="middle" font-size="12.4" fill="#b45309">N(5, 164)</text>
    <text x="${f1(PX(b, 115))}" y="${f1(PY(b, S(115)) - 20)}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">合計</text>
    <text x="${f1(PX(b, 115))}" y="${f1(PY(b, S(115)) - 6)}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">N(115, 164)</text>
    <line x1="196" y1="22" x2="218" y2="22" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5 3" />
    <text x="222" y="26" font-size="12.4" fill="${ROSE}">SD 18点の山（誤り）</text>
    ${axes(b, [-40, -20, 0, 20, 40, 60, 80, 100, 120, 140, 160])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 点数</text>
  </svg>`;
  const cap = `数学（緑・標準偏差10点）と英語（灰・8点）を足した合計（藍）は、中心が115点、標準偏差は約${f1(sd)}点です。点差（橙）は中心が5点に動くだけで、幅は合計とまったく同じです。どちらも元の2科目より広がっています。破線は標準偏差どうしを足した18点の山で、実際の合計より明らかに広すぎます。`;
  return fig(svg, cap);
}

// ============ 1.11：中心極限定理（コイン100回の表の枚数。棒＝二項分布の確率、曲線＝N(50, 25)） ============
function cltCoin(): string {
  const W = 344, H = 262;
  const b: Box = { x: 14, y: 40, w: 316, h: 168, xMin: 29.5, xMax: 70.5, yMax: 0.088 };
  const ks = range(30, 70);
  const ps = ks.map((k) => binom(100, 0.5, k));
  const mid = PY(b, normPdf(55, 50, 5));
  const in5 = ks.filter((k) => k >= 45 && k <= 55).reduce((a, k) => a + binom(100, 0.5, k), 0);
  // 左上の小さな枠：1回分のコイン（0 と 1 が 1/2 ずつ）
  const ib = { x: 22, y: 44, w: 92, h: 66 };
  const ibar = (cx: number) => `<rect x="${cx - 11}" y="${ib.y + 20}" width="22" height="${ib.h - 34}" fill="${SLATE}" fill-opacity="0.6" />`;
  const svg = `${svgOpen(W, H, 'コインを100回投げたときの表の枚数の確率。0と1の2本の棒しかない1回分の分布から、平均50・標準偏差5の釣鐘形になる')}
    ${axes(b, [30, 40, 50, 60, 70])}
    ${bars(b, ks, ps, INDIGO, 0.25)}
    ${curve(b, (x) => normPdf(x, 50, 5), ROSE, 29.5, 70.5, 2)}
    <line x1="${f1(PX(b, 50))}" y1="${b.y - 4}" x2="${f1(PX(b, 50))}" y2="${b.y + b.h}" stroke="${AMBER}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 50))}" y="${b.y - 10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">平均 50</text>
    <line x1="${f1(PX(b, 45))}" y1="${f1(mid)}" x2="${f1(PX(b, 55))}" y2="${f1(mid)}" stroke="${INK}" stroke-width="1.2" />
    <text x="${f1(PX(b, 56))}" y="${f1(mid + 4)}" font-size="12.4" fill="${INK}">±5＝標準偏差</text>
    <rect x="${ib.x}" y="${ib.y}" width="${ib.w}" height="${ib.h}" fill="#fff" stroke="${SLATE}" stroke-width="0.8" rx="4" />
    <text x="${ib.x + ib.w / 2}" y="${ib.y + 14}" text-anchor="middle" font-size="12.1" fill="${INK}">1回分のコイン</text>
    ${ibar(ib.x + 28)}${ibar(ib.x + 64)}
    <text x="${ib.x + 28}" y="${ib.y + ib.h - 2}" text-anchor="middle" font-size="12.1" fill="${SLATE}">裏 0</text>
    <text x="${ib.x + 64}" y="${ib.y + ib.h - 2}" text-anchor="middle" font-size="12.1" fill="${SLATE}">表 1</text>
    <text x="${W - 8}" y="${b.y + 30}" text-anchor="end" font-size="12.4" fill="${INDIGO}">棒＝実際の確率</text>
    <text x="${W - 8}" y="${b.y + 48}" text-anchor="end" font-size="12.4" fill="${ROSE}">曲線＝N(50, 25)</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝100回のうち表が出た枚数</text>
  </svg>`;
  const cap = `左上が1回分のコイン（棒2本）。100回投げたときの表の枚数の確率（青い棒）は、正規分布の曲線（赤）にほぼ重なります。45〜55枚に入る確率は約${pct(in5, 0)}です。`;
  return fig(svg, cap);
}

// ============ 1.3 節1：全確率の定理の樹形図（工場A・B の製品1000個） ============
function factoryTree(): string {
  const W = 350, H = 250;
  const N = 1000, shareA = 0.6, defA = 0.02, defB = 0.05;
  const nA = Math.round(N * shareA), nB = N - nA;
  const dA = Math.round(nA * defA), dB = Math.round(nB * defB);
  const box = (x: number, y: number, w: number, t1: string, t2: string, c: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="40" rx="4" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="1.2" />
     <text x="${x + w / 2}" y="${y + 17}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${t1}</text>
     <text x="${x + w / 2}" y="${y + 33}" text-anchor="middle" font-size="13.2" fill="${INK}">${t2}</text>`;
  const ln = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${SLATE}" stroke-width="1.2" />`;
  const lab = (x: number, y: number, s: string) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12.4" fill="${SLATE}" stroke="#fff" stroke-width="4" paint-order="stroke">${s}</text>`;
  const svg = `${svgOpen(W, H, '製品1000個を工場ごとに分け、不良品を数えて足す樹形図')}
    ${box(125, 4, 100, '製品', `${N}個`, SLATE)}
    ${ln(150, 44, 80, 80)}${ln(200, 44, 270, 80)}${lab(78, 62, `シェア ${pct(shareA, 0)}`)}${lab(272, 62, `シェア ${pct(1 - shareA, 0)}`)}
    ${box(20, 80, 110, '工場A', `${nA}個`, INDIGO)}${box(220, 80, 110, '工場B', `${nB}個`, TEAL)}
    ${ln(55, 120, 40, 160)}${ln(95, 120, 110, 160)}${lab(75, 146, `不良率 ${pct(defA, 0)}`)}
    ${ln(255, 120, 240, 160)}${ln(295, 120, 310, 160)}${lab(275, 146, `不良率 ${pct(defB, 0)}`)}
    ${box(4, 160, 72, '不良', `${dA}個`, ROSE)}${box(80, 160, 62, '良品', `${nA - dA}個`, SLATE)}
    ${box(206, 160, 72, '不良', `${dB}個`, ROSE)}${box(282, 160, 64, '良品', `${nB - dB}個`, SLATE)}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">不良品の合計 ${dA} ＋ ${dB} ＝ ${dA + dB}個</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${ROSE}">P(不良) ＝ ${dA + dB} ÷ ${N} ＝ ${((dA + dB) / N).toFixed(3)}</text>
  </svg>`;
  const cap = `赤い枠が不良品の枝。どの不良品もAかBのどちらか一方から来るので、2本の枝を足すと全体の不良品になります。`;
  return fig(svg, cap);
}

// ============ 1.3：ベイズの樹形図（1000人） ============
function bayesTree(): string {
  const W = 350, H = 250;
  const N = 1000, prev = 0.01, sens = 0.95, spec = 0.9;
  const sick = Math.round(N * prev), healthy = N - sick;
  const tp = Math.round(sick * sens * 10) / 10, fn = Math.round((sick - tp) * 10) / 10, fp = Math.round(healthy * (1 - spec) * 10) / 10, tn = Math.round((healthy - fp) * 10) / 10;
  const pos = Math.round((tp + fp) * 10) / 10;
  const post = tp / (tp + fp);
  const box = (x: number, y: number, w: number, t1: string, t2: string, c: string) =>
    `<rect x="${x}" y="${y}" width="${w}" height="40" rx="4" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="1.2" />
     <text x="${x + w / 2}" y="${y + 17}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${t1}</text>
     <text x="${x + w / 2}" y="${y + 33}" text-anchor="middle" font-size="13.2" fill="${INK}">${t2}</text>`;
  const ln = (x1: number, y1: number, x2: number, y2: number, t: string) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${SLATE}" stroke-width="1.2" /><text x="${(x1 + x2) / 2 + (x2 > x1 ? 4 : -4)}" y="${(y1 + y2) / 2}" text-anchor="${x2 > x1 ? 'start' : 'end'}" font-size="12.4" fill="${SLATE}" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;
  const svg = `${svgOpen(W, H, '1000人の検査を樹形図で数える')}
    ${box(125, 4, 100, '検査を受ける', `${N}人`, SLATE)}
    ${ln(150, 44, 80, 80, `有病率 ${pct(prev, 0)}`)}${ln(200, 44, 270, 80, '')}
    ${box(20, 80, 110, '病気', `${sick}人`, ROSE)}${box(220, 80, 110, '健康', `${healthy}人`, TEAL)}
    ${ln(55, 120, 40, 160, '')}${ln(95, 120, 110, 160, '')}<text x="75" y="146" text-anchor="middle" font-size="12.4" fill="${SLATE}" stroke="#fff" stroke-width="4" paint-order="stroke">感度 ${pct(sens, 0)}</text>
    ${ln(255, 120, 240, 160, '')}${ln(295, 120, 310, 160, '')}<text x="275" y="146" text-anchor="middle" font-size="12.4" fill="${SLATE}" stroke="#fff" stroke-width="4" paint-order="stroke">特異度 ${pct(spec, 0)}</text>
    ${box(4, 160, 72, '陽性', `${num(tp)}人`, ROSE)}${box(80, 160, 62, '陰性', `${num(fn)}人`, SLATE)}
    ${box(206, 160, 72, '陽性', `${num(fp)}人`, AMBER)}${box(282, 160, 64, '陰性', `${num(tn)}人`, SLATE)}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">陽性 ${num(pos)}人のうち、病気は ${num(tp)}人</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${ROSE}">P(病気 ∣ 陽性) = ${num(tp)} ÷ ${num(pos)} ≈ ${pct(post)}</text>
  </svg>`;
  const cap = `健康な${healthy}人の${pct(1 - spec, 0)}という小さな誤りでも、陽性のほとんどを占めます。`;
  return fig(svg, cap);
}

// ============ 1.2 節1：合格者だけに絞ると女子の割合が変わる（条件付き確率） ============
function passGrid(): string {
  const W = 340, H = 262;
  const t = (x: number, y: number, s: string, col = INK, w = 400, fs = 13) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}">${s}</text>`;
  // 男子20人（合格12）・女子20人（合格18）。1行10人×4行（上2行が男子、下2行が女子）
  const panel = (x0: number, onlyPass: boolean) => {
    let out = '';
    for (let g = 0; g < 2; g++) {
      const pass = g === 0 ? 12 : 18;
      const col = g === 0 ? INDIGO : AMBER;
      for (let k = 0; k < 20; k++) {
        const cx = x0 + 8 + (k % 10) * 14, cy = 62 + (g * 2 + Math.floor(k / 10)) * 16;
        const isPass = k < pass;
        if (isPass) out += `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${col}" />`;
        else out += onlyPass ? `<circle cx="${cx}" cy="${cy}" r="5" fill="none" stroke="#cbd5e1" stroke-width="1" />` : `<circle cx="${cx}" cy="${cy}" r="5" fill="#ffffff" stroke="${col}" stroke-width="1.4" />`;
      }
    }
    return out;
  };
  const svg = `${svgOpen(W, H, '40人のうち合格者30人だけに絞ると、女子の割合が 20/40 から 18/30 に変わる')}
    ${t(83, 22, '全体 40人', INK, 700, 13)}${t(257, 22, '合格者だけ 30人', INK, 700, 13)}
    ${t(83, 40, '上が男子・下が女子', SLATE, 400, 12.5)}${t(257, 40, '不合格は数えない', SLATE, 400, 12.5)}
    ${panel(13, false)}${panel(187, true)}
    <rect x="183" y="50" width="148" height="72" rx="6" fill="none" stroke="${INK}" stroke-width="1.6" />
    ${t(83, 150, '女子 20/40 ＝ 50%', '#b45309', 700, 14)}${t(257, 150, '女子 18/30 ＝ 60%', '#b45309', 700, 14)}
    ${t(83, 170, 'P(女子)', SLATE, 400, 12.5)}${t(257, 170, 'P(女子 | 合格)', SLATE, 400, 12.5)}
    <circle cx="70" cy="196" r="5.5" fill="${SLATE}" /><text x="80" y="200" font-size="12.5" fill="${INK}">合格</text>
    <circle cx="130" cy="196" r="5" fill="#ffffff" stroke="${SLATE}" stroke-width="1.4" /><text x="140" y="200" font-size="12.5" fill="${INK}">不合格</text>
    <rect x="200" y="190" width="11" height="11" fill="${INDIGO}" /><text x="215" y="200" font-size="12.5" fill="${INK}">男子</text>
    <rect x="254" y="190" width="11" height="11" fill="${AMBER}" /><text x="269" y="200" font-size="12.5" fill="${INK}">女子</text>
    ${t(W / 2, 230, 'P(女子 | 合格) ＝ P(合格∩女子) ÷ P(合格)', INK, 700, 13)}
    ${t(W / 2, 250, '＝ (18/40) ÷ (30/40) ＝ 18/30', INK, 700, 13)}
  </svg>`;
  const cap = `「合格」とわかると、考える世界が右の枠の30人に縮みます。`;
  return fig(svg, cap);
}

// ============ 1.1：3事象の包除原理 ============
// ============ 1.1 節2：サイコロの目で見る包除原理と補事象 ============
function diceVenn(): string {
  const W = 340, H = 262;
  const face = (x: number, y: number, s: string) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="18" font-weight="700" fill="${INK}">${s}</text>`;
  const t = (x: number, y: number, s: string, col = INK, w = 400, fs = 13) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}">${s}</text>`;
  const svg = `${svgOpen(W, H, 'サイコロの目のベン図：偶数 A と3の倍数 B、どちらでもない目は 1 と 5')}
    <rect x="8" y="8" width="324" height="186" rx="8" fill="${SLATE}" fill-opacity="0.16" stroke="${SLATE}" stroke-width="1" />
    <text x="20" y="28" font-size="13" font-weight="700" fill="${SLATE}">Ω（6つの目）</text>
    <circle cx="140" cy="118" r="60" fill="#ffffff" />
    <circle cx="210" cy="118" r="60" fill="#ffffff" />
    <circle cx="140" cy="118" r="60" fill="${INDIGO}" fill-opacity="0.18" stroke="${INDIGO}" stroke-width="1.5" />
    <circle cx="210" cy="118" r="60" fill="${AMBER}" fill-opacity="0.18" stroke="${AMBER}" stroke-width="1.5" />
    ${t(126, 50, 'A 偶数', INDIGO, 700, 13)}${t(224, 50, 'B 3の倍数', '#b45309', 700, 13)}
    ${face(116, 110, '2')}${face(116, 140, '4')}${face(175, 126, '6')}${face(236, 126, '3')}
    ${face(40, 178, '1')}${face(300, 178, '5')}
    <text x="320" y="28" text-anchor="end" font-size="12" fill="${SLATE}">灰色＝どちらでもない</text>
    ${t(W / 2, 220, '包除原理：3 ＋ 2 − 1 ＝ 4 個 → 4/6 ＝ 2/3', INK, 700, 13)}
    ${t(W / 2, 244, '補事象から：6 − 2（灰色の 1, 5）＝ 4 個 → 2/3', INK, 700, 13)}
  </svg>`;
  const cap = `A と B を足すと 6 を2回数えるので1回引きます。灰色は A も B も起きない目です。`;
  return fig(svg, cap);
}

function venn3(): string {
  const W = 340, H = 250;
  const c = [{ x: 140, y: 95, n: 'A', col: INDIGO }, { x: 200, y: 95, n: 'B', col: AMBER }, { x: 170, y: 147, n: 'C', col: TEAL }];
  const r = 62;
  const t = (x: number, y: number, s: string, w = 400) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="12.4" font-weight="${w}" fill="${INK}">${s}</text>`;
  const svg = `${svgOpen(W, H, '3つの事象のベン図：各領域が何回数えられるか')}
    ${c.map((k) => `<circle cx="${k.x}" cy="${k.y}" r="${r}" fill="${k.col}" fill-opacity="0.13" stroke="${k.col}" stroke-width="1.5" />`).join('')}
    ${c.map((k, i) => `<text x="${k.x + [-58, 58, -66][i]}" y="${k.y + [-48, -48, 50][i]}" text-anchor="middle" font-size="16" font-weight="700" fill="${k.col}">${k.n}</text>`).join('')}
    ${t(112, 82, '1')}${t(228, 82, '1')}${t(170, 186, '1')}
    ${t(170, 72, '2−1')}${t(136, 136, '2−1')}${t(204, 136, '2−1')}
    ${t(170, 113, '3−3+1', 700)}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="13.2" fill="${INK}">数字 ＝ 足す・引く・足すで、その領域を何回数えたか</text>
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">最後はどの領域もちょうど1回になる</text>
  </svg>`;
  const cap = `3つを足した時点で、2つの重なりは2回、中心は3回数えられています。`;
  return fig(svg, cap);
}

// ============ 2.1：過学習（同じ10点に直線・2次・9次を当てはめる） ============
function gaussFrom(rnd: () => number) {
  return () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
}
function solve(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n];
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k];
    x[r] = s / M[r][r];
  }
  return x;
}
function polyFit(xs: number[], ys: number[], deg: number): number[] {
  const m = deg + 1;
  const V = xs.map((x) => Array.from({ length: m }, (_, j) => x ** j));
  if (m === xs.length) return solve(V, ys); // 点の数と係数の数が同じ＝全点を通る
  const A = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => V.reduce((s, r) => s + r[i] * r[j], 0)));
  const b = Array.from({ length: m }, (_, i) => V.reduce((s, r, k) => s + r[i] * ys[k], 0));
  return solve(A, b);
}
const polyAt = (c: number[], x: number) => c.reduce((s, a, j) => s + a * x ** j, 0);
const rmse = (c: number[], xs: number[], ys: number[]) => Math.sqrt(xs.reduce((s, x, i) => s + (ys[i] - polyAt(c, x)) ** 2, 0) / xs.length);

function overfitData() {
  const truth = (x: number) => 0.5 + 1.2 * x - 1.5 * x * x;
  const g = gaussFrom(mulberry32(20261011));
  const sd = 0.25;
  const xs = Array.from({ length: 10 }, (_, i) => -0.9 + 0.2 * i);
  const ys = xs.map((x) => truth(x) + sd * g());
  const tx = Array.from({ length: 10 }, (_, i) => -0.85 + (1.7 * i) / 9); // 新しいデータも手元と同じ範囲の中（範囲の外の1点で誤差が決まらないように）
  const ty = tx.map((x) => truth(x) + sd * g());
  return { truth, xs, ys, tx, ty };
}

function overfit(): string {
  const { xs, ys, tx, ty } = overfitData();
  const W = 350, H = 470;
  const cases = [{ d: 1, name: '直線（1次）' }, { d: 2, name: '曲線（2次）' }, { d: 9, name: '9次式（10点すべてを通る）' }];
  const rows = cases.map((c) => {
    const coef = polyFit(xs, ys, c.d);
    return { ...c, coef, tr: rmse(coef, xs, ys), te: rmse(coef, tx, ty) };
  });
  const panel = (r: (typeof rows)[number], i: number) => {
    const b: Box = { x: 26, y: 34 + i * 148, w: 310, h: 96, xMin: -1, xMax: 1, yMax: 1 };
    const yMin = -2.6, yMax = 1.2;
    const py = (y: number) => b.y + b.h - ((Math.max(yMin, Math.min(yMax, y)) - yMin) / (yMax - yMin)) * b.h;
    // 枠の外へ出る所は線を切る（枠の端に沿って描くと、平らになったように見えるため）
    const segs: string[][] = [[]];
    for (let k = 0; k <= 400; k++) {
      const x = -1 + (2 * k) / 400, y = polyAt(r.coef, x);
      if (y < yMin || y > yMax) { if (segs[segs.length - 1].length) segs.push([]); continue; }
      segs[segs.length - 1].push(`${f1(PX(b, x))},${f1(py(y))}`);
    }
    const col = r.te > r.tr * 2.5 ? ROSE : INDIGO;
    return `<text x="${b.x}" y="${b.y - 21}" font-size="13.2" font-weight="700" fill="${INK}">${r.name}</text>
      <text x="${b.x}" y="${b.y - 4}" font-size="12.4" fill="${SLATE}">手元の誤差 ${f2(r.tr)}　新しいデータの誤差 <tspan font-weight="700" fill="${col}">${f2(r.te)}</tspan></text>
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
      ${segs.filter((g) => g.length > 1).map((g) => `<polyline points="${g.join(' ')}" fill="none" stroke="${col}" stroke-width="2" />`).join('')}
      ${xs.map((x, k) => `<circle cx="${f1(PX(b, x))}" cy="${f1(py(ys[k]))}" r="3.4" fill="${INK}" />`).join('')}
      ${tx.map((x, k) => `<circle cx="${f1(PX(b, x))}" cy="${f1(py(ty[k]))}" r="3.4" fill="#fff" stroke="${AMBER}" stroke-width="1.6" />`).join('')}`;
  };
  const svg = `${svgOpen(W, H, '同じ10点に直線・2次式・9次式を当てはめると、9次式は学習データを完全に通るがテストデータで大きく外れる')}
    ${rows.map(panel).join('')}
    <circle cx="40" cy="${H - 14}" r="3.4" fill="${INK}" /><text x="48" y="${H - 10}" font-size="12.4" fill="${INK}">手元の10点（当てはめる）</text>
    <circle cx="212" cy="${H - 14}" r="3.4" fill="#fff" stroke="${AMBER}" stroke-width="1.6" /><text x="220" y="${H - 10}" font-size="12.4" fill="${INK}">新しいデータの10点</text>
  </svg>`;
  const [r1, r2, r9] = rows;
  const cap = `真の関係が2次式の10点（黒）に3つの式を当てはめました。誤差は各点のずれの二乗平均の平方根で、枠の外へ出る線は切っています。2次式は手元 ${f2(r2.tr)}・新しいデータ ${f2(r2.te)} とどちらも小さく、9次式は手元 ${f2(r9.tr)} でも新しいデータ（橙の白抜き）では ${f2(r9.te)} と、2次式の約 ${Math.round(r9.te / r2.te)} 倍外れます。`;
  void r1;
  return fig(svg, cap);
}

// ============ 1.9：2変量正規分布（相関0と0.7） ============
function bivariateNormal(): string {
  const W = 350, H = 230;
  const g = gaussFrom(mulberry32(8));
  const panel = (rho: number, x0: number) => {
    const b: Box = { x: x0, y: 30, w: 150, h: 150, xMin: -3, xMax: 3, yMax: 1 };
    const py = (y: number) => b.y + b.h / 2 - (y / 3) * (b.h / 2);
    const pts = Array.from({ length: 150 }, () => { const z1 = g(), z2 = g(); return [z1, rho * z1 + Math.sqrt(1 - rho * rho) * z2]; });
    // 等確率楕円：x' Σ^{-1} x = c²（c = 1, 2）。Σ の固有値 1±ρ、主軸は 45° 方向
    const ell = (c: number) => {
      const out: string[] = [];
      for (let k = 0; k <= 72; k++) {
        const t = (2 * Math.PI * k) / 72;
        const u = c * Math.sqrt(1 + rho) * Math.cos(t), v = c * Math.sqrt(1 - rho) * Math.sin(t);
        const x = (u - v) / Math.SQRT2, y = (u + v) / Math.SQRT2;
        out.push(`${f1(PX(b, x))},${f1(py(y))}`);
      }
      return `<polygon points="${out.join(' ')}" fill="none" stroke="${INDIGO}" stroke-width="1.6" />`;
    };
    const r = (() => { const n = pts.length; const mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n; let sxy = 0, sxx = 0, syy = 0; pts.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }); return sxy / Math.sqrt(sxx * syy); })();
    return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
      ${pts.filter(([x, y]) => Math.abs(x) < 3 && Math.abs(y) < 3).map(([x, y]) => `<circle cx="${f1(PX(b, x))}" cy="${f1(py(y))}" r="1.8" fill="${SLATE}" fill-opacity="0.55" />`).join('')}
      ${ell(1)}${ell(2)}
      <text x="${b.x + b.w / 2}" y="${b.y - 10}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">相関 ρ = ${rho}</text>
      <text x="${b.x + b.w / 2}" y="${b.y + b.h + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">150点の標本相関 ${f2(r)}</text>`;
  };
  const svg = `${svgOpen(W, H, '2変量正規分布の等確率線：相関0なら円、相関0.7なら右上がりの楕円')}${panel(0, 12)}${panel(0.7, 188)}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">線＝同じ確率密度の点を結んだ等高線（内側 1σ、外側 2σ）</text></svg>`;
  const cap = `左は相関0で等高線は円、右は相関0.7で右上がりの楕円です。X が大きいほど Y も大きくなりやすいことが、楕円の傾きに表れます。`;
  return fig(svg, cap);
}

// ============ 1.9：変数変換（Y = X² で帯の幅と高さが変わる） ============
function transformStrips(): string {
  const W = 344, H = 236;
  const L: Box = { x: 14, y: 40, w: 130, h: 140, xMin: 0, xMax: 1, yMax: 3 };
  const R: Box = { x: 198, y: 40, w: 130, h: 140, xMin: 0, xMax: 1, yMax: 3 };
  const cols = [INDIGO, AMBER, TEAL, ROSE];
  const fy = (y: number) => 1 / (2 * Math.sqrt(y));
  const cuts = [0, 0.25, 0.5, 0.75, 1];
  const left = cuts.slice(0, 4).map((a, i) => `<rect x="${f1(PX(L, a))}" y="${f1(PY(L, 1))}" width="${f1(PX(L, cuts[i + 1]) - PX(L, a))}" height="${f1(PY(L, 0) - PY(L, 1))}" fill="${cols[i]}" fill-opacity="0.35" stroke="${cols[i]}" />`).join('');
  const right = cuts.slice(0, 4).map((a, i) => area(R, fy, Math.max(a * a, 0.004), cuts[i + 1] ** 2, cols[i], 0.35)).join('');
  const svg = `${svgOpen(W, H, '一様分布の X を2乗すると、0に近い側の帯は細く高く、1に近い側の帯は太く低くなる。どの帯も面積は0.25のまま')}
    <text x="${L.x + L.w / 2}" y="${L.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">X（0〜1の一様分布）</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">Y ＝ X²</text>
    ${left}${axes(L, [0, 0.5, 1])}
    ${right}${curve(R, fy, INK, 0.004, 1, 1.6)}${axes(R, [0, 0.5, 1])}
    <text x="${f1(PX(L, 0.5))}" y="${f1(PY(L, 1) - 6)}" text-anchor="middle" font-size="12.4" fill="${SLATE}">高さ 1</text>
    <text x="${f1(PX(R, 0.3))}" y="${f1(PY(R, 2.6))}" font-size="12.4" fill="${INDIGO}">細く高い</text>
    <text x="${f1(PX(R, 0.98))}" y="${f1(PY(R, 0.9))}" text-anchor="end" font-size="12.4" fill="${ROSE}">太く低い</text>
    <text x="${(L.x + L.w + R.x) / 2}" y="${L.y + L.h / 2 + 4}" text-anchor="middle" font-size="18" fill="${SLATE}">→</text>
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">4色の帯は、どれも面積（確率）0.25</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右の曲線 ＝ f(y) ＝ 1/(2√y)</text>
  </svg>`;
  const cap = `左の同じ色の帯が、2乗した後に移る先です。`;
  return fig(svg, cap);
}

// ============ 1.9：条件付き分布（身長と体重・ρ = 0.5） ============
// 1.9：分散共分散行列のどこに何を置くか（行と列に X, Y を割り当てた表）と、図の2例への当てはめ
function covMatrix(): string {
  const W = 344, H = 300;
  const sub = (s: string) => `<tspan baseline-shift="sub" font-size="12.4">${s}</tspan>`;
  const V = '#e0e7ff', C = '#fef3c7';
  const cell = (x: number, y: number, w: number, h: number, fill: string, lines: string[], col: string, fs = 12.4) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${SLATE}" stroke-width="1" />` +
    lines.map((t, i) => `<text x="${x + w / 2}" y="${f1(y + h / 2 + (i - (lines.length - 1) / 2) * 17 + 4.5)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${col}">${t}</text>`).join('');
  // 上：一般形
  const gx = 64, gy = 36, cw = 130, ch = 56;
  const top = `
    <text x="${gx + cw / 2}" y="${gy - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">列 X</text>
    <text x="${gx + cw * 1.5}" y="${gy - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">列 Y</text>
    <text x="${gx - 8}" y="${gy + ch / 2 + 4.5}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INK}">行 X</text>
    <text x="${gx - 8}" y="${gy + ch * 1.5 + 4.5}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INK}">行 Y</text>
    ${cell(gx, gy, cw, ch, V, ['X の分散', `σ${sub('X')}²`], INDIGO)}
    ${cell(gx + cw, gy, cw, ch, C, ['X と Y の共分散', `ρσ${sub('X')}σ${sub('Y')}`], AMBER)}
    ${cell(gx, gy + ch, cw, ch, C, ['Y と X の共分散', `ρσ${sub('X')}σ${sub('Y')}`], AMBER)}
    ${cell(gx + cw, gy + ch, cw, ch, V, ['Y の分散', `σ${sub('Y')}²`], INDIGO)}
    <text x="${W / 2}" y="${gy + ch * 2 + 20}" text-anchor="middle" font-size="12" fill="${SLATE}">行と列の交わるマスに、その2つの組み合わせの値を書く</text>`;
  // 下：図の2例（分散1なので共分散＝ρ）
  const ey = 214, ew = 52, eh = 30;
  const ex = (x0: number, title: string, r: string) => `
    <text x="${x0 + ew}" y="${ey - 10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
    ${cell(x0, ey, ew, eh, V, ['1'], INDIGO, 13)}${cell(x0 + ew, ey, ew, eh, C, [r], AMBER, 13)}
    ${cell(x0, ey + eh, ew, eh, C, [r], AMBER, 13)}${cell(x0 + ew, ey + eh, ew, eh, V, ['1'], INDIGO, 13)}`;
  const svg = `${svgOpen(W, H, '分散共分散行列の並べ方。行と列にXとYを割り当て、対角に分散、右上と左下に共分散を置く。下に相関0と相関0.7の例')}
    ${top}
    ${ex(40, '左の図（相関0）', '0')}${ex(200, '右の図（相関0.7）', '0.7')}
  </svg>`;
  const cap = '藍のマス（左上と右下）が分散、橙のマス（右上と左下）が共分散です。最初の散布図の2つは平均がどちらも0、分散がどちらも1なので、共分散は ρ×1×1 で相関係数そのものになります。';
  return fig(svg, cap);
}

function conditionalNormal(): string {
  const W = 344, H = 262;
  const mx = 170, sx = 6, my = 65, sy = 8, rho = 0.5;
  const b = { x: 36, y: 30, w: 296, h: 186, xMin: 152, xMax: 188, yMin: 41, yMax: 89 };
  const X = (x: number) => b.x + ((x - b.xMin) / (b.xMax - b.xMin)) * b.w;
  const Y = (y: number) => b.y + b.h - ((y - b.yMin) / (b.yMax - b.yMin)) * b.h;
  const ell = (c: number) => {
    const out: string[] = [];
    for (let k = 0; k <= 72; k++) {
      const t = (2 * Math.PI * k) / 72;
      const u = c * Math.sqrt(1 + rho) * Math.cos(t), v = c * Math.sqrt(1 - rho) * Math.sin(t);
      out.push(`${f1(X(mx + sx * (u - v) / Math.SQRT2))},${f1(Y(my + sy * (u + v) / Math.SQRT2))}`);
    }
    return `<polygon points="${out.join(' ')}" fill="none" stroke="#cbd5e1" stroke-width="1.4" />`;
  };
  const cm = (x: number) => my + rho * (sy / sx) * (x - mx);
  const cs = sy * Math.sqrt(1 - rho * rho);
  const slice = (x0: number, col: string) => {
    const m = cm(x0), k = 5 / normPdf(m, m, cs);
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) { const y = m - 2.5 * cs + (5 * cs * i) / 80; pts.push(`${f1(X(x0 + k * normPdf(y, m, cs)))},${f1(Y(y))}`); }
    return `<line x1="${f1(X(x0))}" y1="${b.y}" x2="${f1(X(x0))}" y2="${b.y + b.h}" stroke="${col}" stroke-width="1.2" stroke-dasharray="4 3" />
      <polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2" />
      <circle cx="${f1(X(x0))}" cy="${f1(Y(m))}" r="3.4" fill="${col}" />`;
  };
  const svg = `${svgOpen(W, H, '身長と体重の2変量正規分布。身長を決めると体重は正規分布になり、その中心は右上がりの直線の上にある')}
    <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
    ${ell(1)}${ell(2)}
    <line x1="${f1(X(b.xMin))}" y1="${f1(Y(cm(b.xMin)))}" x2="${f1(X(b.xMax))}" y2="${f1(Y(cm(b.xMax)))}" stroke="${INK}" stroke-width="1.4" />
    ${slice(164, TEAL)}${slice(176, AMBER)}
    ${(() => {
      // 身長を知らないときの体重の分布（標準偏差 8kg）。切った山と面積がそろうよう同じ倍率で描く
      const k = 5 / normPdf(0, 0, cs), x0 = 153;
      const pts: string[] = [];
      for (let i = 0; i <= 80; i++) { const y = my - 2.5 * sy + (5 * sy * i) / 80; if (y < b.yMin || y > b.yMax) continue; pts.push(`${f1(X(x0 + k * normPdf(y, my, sy)))},${f1(Y(y))}`); }
      return `<polyline points="${pts.join(' ')}" fill="none" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="${f1(X(x0) + 4)}" y="${f1(Y(86))}" font-size="12.4" font-weight="700" fill="${SLATE}">全体</text>`;
    })()}
    ${[155, 160, 165, 170, 175, 180, 185].map((v) => `<text x="${f1(X(v))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${[45, 55, 65, 75, 85].map((v) => `<text x="${b.x - 4}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <text x="${b.x - 30}" y="${b.y - 8}" font-size="12.4" fill="${SLATE}">体重kg</text>
    <text x="${f1(X(176))}" y="${b.y - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">176cm</text>
    <text x="${f1(X(164))}" y="${b.y - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">164cm</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 身長 cm／黒の直線 ＝ 身長ごとの体重の平均</text>
  </svg>`;
  const cap = `身長164cmと176cmで縦に切った体重の分布です。点はそれぞれの平均（${num(cm(164))}kg・${num(cm(176))}kg）、左端の灰の点線は身長を知らないときの体重の分布（標準偏差8kg）です。`;
  return fig(svg, cap);
}

// ============ 1.9：最大値の分布（指数分布 n 個の最大値） ============
function maxShift(): string {
  const W = 344, H = 226;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 8, yMax: 1.0 };
  const fmax = (n: number) => (x: number) => (x < 0 ? 0 : n * Math.exp(-x) * (1 - Math.exp(-x)) ** (n - 1));
  const ns = [{ n: 1, c: INDIGO, lx: 0.35, ly: 0.86, t: 'n = 1' }, { n: 10, c: AMBER, lx: 2.6, ly: 0.47, t: 'n = 10' }, { n: 100, c: TEAL, lx: 4.9, ly: 0.47, t: 'n = 100' }];
  const svg = `${svgOpen(W, H, '平均1の指数分布 n 個の最大値の分布。n を10倍にするごとに右へ約2.3ずれ、形はほぼ同じになっていく')}
    ${axes(b, [0, 2, 4, 6, 8])}
    ${ns.map(({ n, c }) => curve(b, fmax(n), c, 0, 8, 2.2)).join('')}
    ${ns.slice(1).map(({ n, c }) => `<line x1="${f1(PX(b, Math.log(n)))}" y1="${f1(PY(b, fmax(n)(Math.log(n))))}" x2="${f1(PX(b, Math.log(n)))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 3" />`).join('')}
    ${ns.map(({ c, lx, ly, t }) => `<text x="${f1(PX(b, lx))}" y="${f1(PY(b, ly))}" font-size="12.4" font-weight="700" fill="${c === AMBER ? '#b45309' : c}">${t}</text>`).join('')}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ n 個の最大値／点線 ＝ ln n（${f2(Math.log(10))}・${f2(Math.log(100))}）</text>
  </svg>`;
  const cap = `n を10倍にするたびに山は右へ ${f2(Math.log(10))} ずれ、形はほぼ同じです。`;
  return fig(svg, cap);
}

// ============ 1.9：マハラノビス距離（中心から同じ距離の2点でも、楕円に沿う点と横切る点で珍しさが違う） ============
function mahalanobis(): string {
  const W = 344, H = 290, rho = 0.7;
  const b: Box = { x: 62, y: 22, w: 220, h: 220, xMin: -3, xMax: 3, yMax: 1 };
  const py = (y: number) => b.y + b.h / 2 - (y / 3) * (b.h / 2);
  const md = (x: number, y: number) => Math.sqrt((x * x - 2 * rho * x * y + y * y) / (1 - rho * rho));
  const ell = (c: number) => {
    const out: string[] = [];
    for (let k = 0; k <= 72; k++) {
      const t = (2 * Math.PI * k) / 72;
      const u = c * Math.sqrt(1 + rho) * Math.cos(t), v = c * Math.sqrt(1 - rho) * Math.sin(t);
      out.push(`${f1(PX(b, (u - v) / Math.SQRT2))},${f1(py((u + v) / Math.SQRT2))}`);
    }
    return `<polygon points="${out.join(' ')}" fill="none" stroke="${INDIGO}" stroke-opacity="${1 - c * 0.22}" stroke-width="1.5" />`;
  };
  const P = [1.2, 1.2], Q = [1.2, -1.2];
  const eu = Math.hypot(P[0], P[1]);
  // 実際の散らばり（相関0.7の200点）と、ふつうの距離が P・Q と同じ円
  const g = gaussFrom(mulberry32(8));
  const pts = Array.from({ length: 200 }, () => { const z1 = g(), z2 = g(); return [z1, rho * z1 + Math.sqrt(1 - rho * rho) * z2]; })
    .filter(([x, y]) => Math.abs(x) < 3 && Math.abs(y) < 3);
  const circle = `<circle cx="${f1(PX(b, 0))}" cy="${f1(py(0))}" r="${f1(PX(b, eu) - PX(b, 0))}" fill="none" stroke="${SLATE}" stroke-width="1.4" stroke-dasharray="5 4" />`;
  const dot = ([x, y]: number[], col: string, name: string) => `<line x1="${f1(PX(b, 0))}" y1="${f1(py(0))}" x2="${f1(PX(b, x))}" y2="${f1(py(y))}" stroke="${col}" stroke-width="1.4" stroke-dasharray="4 3" />
    <circle cx="${f1(PX(b, x))}" cy="${f1(py(y))}" r="4.5" fill="${col}" />
    <text x="${f1(PX(b, x) + 8)}" y="${f1(py(y) + (y > 0 ? -6 : 16))}" font-size="13.2" font-weight="700" fill="${col}">${name}（${f2(md(x, y))}）</text>`;
  const svg = `${svgOpen(W, H, '相関0.7の2変量正規分布で、中心から同じ距離にある2点。楕円に沿った点Pはマハラノビス距離が小さく、楕円を横切る点Qは大きい')}
    <line x1="${b.x}" y1="${f1(py(0))}" x2="${b.x + b.w}" y2="${f1(py(0))}" stroke="#e2e8f0" />
    <line x1="${f1(PX(b, 0))}" y1="${b.y}" x2="${f1(PX(b, 0))}" y2="${b.y + b.h}" stroke="#e2e8f0" />
    ${pts.map(([x, y]) => `<circle cx="${f1(PX(b, x))}" cy="${f1(py(y))}" r="1.7" fill="${SLATE}" fill-opacity="0.35" />`).join('')}
    ${[1, 2, 3].map(ell).join('')}${circle}
    ${dot(P, TEAL, 'P')}${dot(Q, ROSE, 'Q')}
    <text x="${b.x + b.w + 6}" y="${f1(py(0) + 4)}" font-size="12.4" fill="${SLATE}">X</text>
    <text x="${f1(PX(b, 0))}" y="${b.y - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">Y</text>
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">灰の点線の円＝ふつうの距離が P・Q と同じ</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">藍の楕円＝マハラノビス距離 1・2・3（かっこ内は点の値）</text>
  </svg>`;
  const cap = `相関0.7の散らばりで、P と Q は同じ円の上にあり、ふつうの距離はどちらも ${f2(eu)} です。しかし P のまわりには点が多く、Q のまわりにはほとんどありません。`;
  return fig(svg, cap);
}

// ============ 1.9：線形変換（相関0.7の点を U = X + Y、V = X − Y に移す） ============
function linearUV(): string {
  const W = 344, H = 286, rho = 0.7, lim = 4.5;
  const L: Box = { x: 14, y: 44, w: 150, h: 150, xMin: -lim, xMax: lim, yMax: 1 };
  const R: Box = { x: 186, y: 44, w: 150, h: 150, xMin: -lim, xMax: lim, yMax: 1 };
  const yy = (b: Box, v: number) => b.y + b.h / 2 - (v / lim) * (b.h / 2);
  const g = gaussFrom(mulberry32(8));
  const xy = Array.from({ length: 200 }, () => { const z1 = g(), z2 = g(); return [z1, rho * z1 + Math.sqrt(1 - rho * rho) * z2]; });
  const uv = xy.map(([x, y]) => [x + y, x - y]);
  const inside = (p: number[]) => Math.abs(p[0]) < lim && Math.abs(p[1]) < lim;
  const frame = (b: Box) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
    <line x1="${b.x}" y1="${f1(yy(b, 0))}" x2="${b.x + b.w}" y2="${f1(yy(b, 0))}" stroke="#e2e8f0" />
    <line x1="${f1(PX(b, 0))}" y1="${b.y}" x2="${f1(PX(b, 0))}" y2="${b.y + b.h}" stroke="#e2e8f0" />`;
  // 2σ の等高線：左は Σ = [[1, ρ], [ρ, 1]]、右は AΣAᵀ = diag(2 + 2ρ, 2 − 2ρ)
  const ellL = (() => { const o: string[] = []; for (let k = 0; k <= 72; k++) { const t = (2 * Math.PI * k) / 72; const u = 2 * Math.sqrt(1 + rho) * Math.cos(t), v = 2 * Math.sqrt(1 - rho) * Math.sin(t); o.push(`${f1(PX(L, (u - v) / Math.SQRT2))},${f1(yy(L, (u + v) / Math.SQRT2))}`); } return o.join(' '); })();
  const vu = 2 + 2 * rho, vv = 2 - 2 * rho;
  const ellR = (() => { const o: string[] = []; for (let k = 0; k <= 72; k++) { const t = (2 * Math.PI * k) / 72; o.push(`${f1(PX(R, 2 * Math.sqrt(vu) * Math.cos(t)))},${f1(yy(R, 2 * Math.sqrt(vv) * Math.sin(t)))}`); } return o.join(' '); })();
  // 1点を追いかける
  const k = xy.findIndex(([x, y]) => x > 1.1 && x < 1.8 && y > 0.4 && y < 1.2);
  // 表示は小数1桁。読者が足し引きして確かめられるよう、丸めた座標から U・V を作る
  const r1 = (v: number) => Math.round(v * 10) / 10;
  const px = r1(xy[k][0]), py = r1(xy[k][1]), pu = px + py, pv = px - py;
  const svg = `${svgOpen(W, H, '相関0.7の点を1つずつ U=X+Y、V=X−Y に移すと、右上がりの楕円が横長の楕円になる。楕円は楕円のままで、U と V の相関は0')}
    <text x="${L.x + L.w / 2}" y="${L.y - 24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">(X, Y)：相関 0.7</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">(U, V) ＝ (X＋Y, X−Y)</text>
    ${frame(L)}${frame(R)}
    ${xy.filter(inside).map(([x, y]) => `<circle cx="${f1(PX(L, x))}" cy="${f1(yy(L, y))}" r="1.7" fill="${SLATE}" fill-opacity="0.45" />`).join('')}
    ${uv.filter(inside).map(([u, v]) => `<circle cx="${f1(PX(R, u))}" cy="${f1(yy(R, v))}" r="1.7" fill="${SLATE}" fill-opacity="0.45" />`).join('')}
    <polygon points="${ellL}" fill="none" stroke="${INDIGO}" stroke-width="1.6" />
    <polygon points="${ellR}" fill="none" stroke="${INDIGO}" stroke-width="1.6" />
    <circle cx="${f1(PX(L, px))}" cy="${f1(yy(L, py))}" r="4" fill="${ROSE}" />
    <circle cx="${f1(PX(R, pu))}" cy="${f1(yy(R, pv))}" r="4" fill="${ROSE}" />
    <text x="${(L.x + L.w + R.x) / 2}" y="${L.y + L.h / 2 + 5}" text-anchor="middle" font-size="18" fill="${SLATE}">→</text>
    <text x="${L.x + L.w - 2}" y="${f1(yy(L, 0) - 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">X</text>
    <text x="${f1(PX(L, 0) + 4)}" y="${L.y + 12}" font-size="12.4" fill="${SLATE}">Y</text>
    <text x="${R.x + R.w - 2}" y="${f1(yy(R, 0) - 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">U</text>
    <text x="${f1(PX(R, 0) + 4)}" y="${R.y + 12}" font-size="12.4" fill="${SLATE}">V</text>
    <text x="${W / 2}" y="${H - 40}" text-anchor="middle" font-size="12.4" fill="${SLATE}">赤い点＝同じ1点（${f1(px)}, ${f1(py)}）→（${f1(pu)}, ${f1(pv)}）</text>
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">藍の楕円＝2σ の等高線（両方とも同じ目盛り）</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右：U の分散 ${f1(vu)}、V の分散 ${f1(vv)}、相関 0</text>
  </svg>`;
  const cap = `左の点を1つずつ U = X + Y、V = X − Y に移すと右になります。`;
  return fig(svg, cap);
}

// ============ 1.9：相関0なら、どこで切っても同じ分布（身長と体重・ρ = 0 と 0.5 を並べる） ============
function independentSlices(): string {
  const W = 344, H = 262;
  const mx = 170, sx = 6, my = 65, sy = 8;
  const panel = (rho: number, x0: number, title: string) => {
    const b = { x: x0, y: 40, w: 150, h: 170, xMin: 154, xMax: 186, yMin: 41, yMax: 89 };
    const X = (x: number) => b.x + ((x - b.xMin) / (b.xMax - b.xMin)) * b.w;
    const Y = (y: number) => b.y + b.h - ((y - b.yMin) / (b.yMax - b.yMin)) * b.h;
    const cm = (x: number) => my + rho * (sy / sx) * (x - mx);
    const cs = sy * Math.sqrt(1 - rho * rho);
    const k = 3.2 / normPdf(0, 0, sy * Math.sqrt(1 - 0.25));
    const slice = (xc: number, col: string) => {
      const m = cm(xc), pts: string[] = [];
      for (let i = 0; i <= 60; i++) { const y = m - 2.5 * cs + (5 * cs * i) / 60; if (y < b.yMin || y > b.yMax) continue; pts.push(`${f1(X(xc + k * normPdf(y, m, cs)))},${f1(Y(y))}`); }
      return `<line x1="${f1(X(xc))}" y1="${b.y}" x2="${f1(X(xc))}" y2="${b.y + b.h}" stroke="${col}" stroke-width="1" stroke-dasharray="3 3" />
        <polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="1.9" />
        <circle cx="${f1(X(xc))}" cy="${f1(Y(m))}" r="3" fill="${col}" />`;
    };
    return `<text x="${b.x + b.w / 2}" y="${b.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${title}</text>
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
      <line x1="${f1(X(b.xMin))}" y1="${f1(Y(cm(b.xMin)))}" x2="${f1(X(b.xMax))}" y2="${f1(Y(cm(b.xMax)))}" stroke="${INK}" stroke-width="1.3" />
      ${slice(160, TEAL)}${slice(170, INDIGO)}${slice(180, AMBER)}
      ${[160, 170, 180].map((v) => `<text x="${f1(X(v))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
      <text x="${b.x + b.w / 2}" y="${b.y - 7}" text-anchor="middle" font-size="12.4" fill="${SLATE}">体重の平均 ${num(cm(160))}・${num(cm(170))}・${num(cm(180))}kg</text>`;
  };
  const svg = `${svgOpen(W, H, '身長160・170・180cmで縦に切った体重の分布。相関0では3つとも同じ、相関0.5では身長が高いほど上にずれる')}
    ${panel(0, 12, '相関 0')}${panel(0.5, 186, '相関 0.5')}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝身長 cm　縦軸＝体重 41〜89kg</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">身長160・170・180cmで切った体重の分布</text>
  </svg>`;
  const cap = `相関0では、どの身長で切っても体重の分布は同じ（平均65kg・標準偏差8kg）で、身長を知っても体重の予想は変わりません。これが独立です。`;
  return fig(svg, cap);
}

// ============ 1.9：それぞれは正規分布で無相関なのに、独立でない例（Y = SX） ============
function uncorrelatedDependent(): string {
  const W = 344, H = 280;
  const b: Box = { x: 62, y: 22, w: 220, h: 220, xMin: -3, xMax: 3, yMax: 1 };
  const py = (y: number) => b.y + b.h / 2 - (y / 3) * (b.h / 2);
  const g = gaussFrom(mulberry32(91)), r = mulberry32(19);
  const all = Array.from({ length: 200 }, () => { const x = g(); return [x, (r() < 0.5 ? -1 : 1) * x]; });
  const n = all.length, mx = all.reduce((s, p) => s + p[0], 0) / n, my = all.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  all.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
  const rr = sxy / Math.sqrt(sxx * syy);
  const pts = all.filter(([x]) => Math.abs(x) < 3);
  const svg = `${svgOpen(W, H, 'X は標準正規分布、Y は X に確率1/2で+1か−1を掛けた値。点は y=x と y=−x の2本の線の上にしかない')}
    <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
    <line x1="${b.x}" y1="${f1(py(0))}" x2="${b.x + b.w}" y2="${f1(py(0))}" stroke="#e2e8f0" />
    <line x1="${f1(PX(b, 0))}" y1="${b.y}" x2="${f1(PX(b, 0))}" y2="${b.y + b.h}" stroke="#e2e8f0" />
    ${pts.map(([x, y]) => `<circle cx="${f1(PX(b, x))}" cy="${f1(py(y))}" r="2.4" fill="${y * x >= 0 ? TEAL : ROSE}" fill-opacity="0.6" />`).join('')}
    <text x="${b.x + b.w + 6}" y="${f1(py(0) + 4)}" font-size="12.4" fill="${SLATE}">X</text>
    <text x="${f1(PX(b, 0))}" y="${b.y - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">Y</text>
    <text x="${f1(PX(b, 2.1))}" y="${f1(py(2.7))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}">y = x</text>
    <text x="${f1(PX(b, 2.1))}" y="${f1(py(-2.8))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">y = −x</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">200点・標本相関 ${f2(rr)}</text>
  </svg>`;
  const cap = `X も Y も N(0, 1) で相関もほぼ0なのに、点は2本の線の上にしかなく、X が分かれば Y は2通りに絞られます。`;
  return fig(svg, cap);
}

// ============ 1.9：単調でない変換（Y = X² で左右2つの帯が同じ場所に重なる） ============
function foldSquare(): string {
  const W = 344, H = 240;
  const L: Box = { x: 10, y: 44, w: 150, h: 140, xMin: -3, xMax: 3, yMax: 0.45 };
  const R: Box = { x: 190, y: 44, w: 144, h: 140, xMin: 0, xMax: 4, yMax: 0.85 };
  const fy = (y: number) => Math.exp(-y / 2) / Math.sqrt(2 * Math.PI * y);
  const half = (y: number) => fy(y) / 2;
  // 右の帯：下半分＝橙（−1.5〜−1 から）、上半分＝藍（1〜1.5 から）
  const n = 40, lo = 1, hi = 2.25;
  const xs = Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);
  const top = `<polygon points="${[...xs.map((y) => `${f1(PX(R, y))},${f1(PY(R, fy(y)))}`), ...[...xs].reverse().map((y) => `${f1(PX(R, y))},${f1(PY(R, half(y)))}`)].join(' ')}" fill="${INDIGO}" fill-opacity="0.35" />`;
  // 曲線は密度が枠の上端を超えない所から描く（0の近くで無限大に発散する）
  const y0 = 0.2;
  const one = Phi(1.5) - Phi(1);
  const svg = `${svgOpen(W, H, '標準正規分布の X の、1〜1.5 と −1.5〜−1 の2つの帯は、2乗すると同じ 1〜2.25 に移り、積み重なる')}
    <text x="${L.x + L.w / 2}" y="${L.y - 24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">X（標準正規分布）</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">Y ＝ X²</text>
    ${area(L, (x) => normPdf(x), -1.5, -1, AMBER, 0.45)}${area(L, (x) => normPdf(x), 1, 1.5, INDIGO, 0.35)}
    ${curve(L, (x) => normPdf(x), INK, -3, 3, 1.6)}${axes(L, [-2, -1, 0, 1, 2])}
    ${area(R, half, lo, hi, AMBER, 0.45)}${top}
    ${curve(R, fy, INK, y0, 4, 1.6)}${curve(R, half, SLATE, lo, hi, 1, '3 2')}${axes(R, [0, 1, 2, 3, 4])}
    <text x="${(L.x + L.w + R.x) / 2}" y="${L.y + L.h / 2 + 4}" text-anchor="middle" font-size="18" fill="${SLATE}">→</text>
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">橙：−1.5〜−1 から　藍：1〜1.5 から</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右の曲線＝自由度1のカイ二乗分布</text>
  </svg>`;
  const cap = `左右2つの帯（各 ${pct(one)}）が同じ 1〜2.25 に移り、積み重なって ${pct(2 * one)} になります。`;
  return fig(svg, cap);
}

// ============ 1.9：指数分布2つの和（組み合わせの数 × 1点の密度） ============
function expSum(): string {
  const W = 344, H = 250;
  const L: Box = { x: 46, y: 40, w: 110, h: 110, xMin: 0, xMax: 3, yMax: 3 };
  const R: Box = { x: 186, y: 40, w: 150, h: 120, xMin: 0, xMax: 6, yMax: 1 };
  const LY = (y: number) => L.y + L.h - (y / 3) * L.h;
  // 線分のラベルは縦軸の左（線分の左端の高さ）に置き、隣の線分と重ねない
  const segs = [{ u: 0.5, c: TEAL }, { u: 1.5, c: INDIGO }, { u: 2.5, c: ROSE }];
  const svg = `${svgOpen(W, H, '左：和が u になる (X, Y) の組は線分 x+y=u の上に並び、u が大きいほど線分が長い。右：和の密度 u e^(−u) は u=1 で最大')}
    <text x="${L.x + L.w / 2}" y="${L.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">和が u になる組</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">和 U の密度</text>
    <rect x="${L.x}" y="${L.y}" width="${L.w}" height="${L.h}" fill="none" stroke="#e2e8f0" />
    ${segs.map(({ u, c }) => `<line x1="${f1(PX(L, 0))}" y1="${f1(LY(u))}" x2="${f1(PX(L, u))}" y2="${f1(LY(0))}" stroke="${c}" stroke-width="2.4" />
      <text x="${f1(PX(L, 0) - 4)}" y="${f1(LY(u) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${c}">u=${u}</text>`).join('')}
    ${[0, 1, 2, 3].map((v) => `<text x="${f1(PX(L, v))}" y="${L.y + L.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <text x="${L.x + L.w + 4}" y="${L.y + L.h + 4}" font-size="12.4" fill="${SLATE}">X</text>
    <text x="${L.x}" y="${L.y - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">Y</text>
    ${curve(R, (x) => Math.exp(-x), SLATE, 0, 6, 1.4, '4 3')}
    ${curve(R, (x) => x * Math.exp(-x), INDIGO, 0, 6, 2.2)}
    ${axes(R, [0, 2, 4, 6])}
    <text x="${f1(PX(R, 1.9))}" y="${f1(PY(R, 0.66))}" font-size="12.4" fill="${SLATE}">X 1つ e⁻ˣ</text>
    <text x="${f1(PX(R, 1.9))}" y="${f1(PY(R, 0.38))}" font-size="12.4" font-weight="700" fill="${INDIGO}">和 u e⁻ᵘ</text>
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">線分の上では、どの点も密度は e⁻ᵘ で同じ</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">λ = 1 の場合</text>
  </svg>`;
  const cap = `和が u になる組は線分の上に並び、u が大きいほど線分が長くなります。`;
  return fig(svg, cap);
}

// ============ 1.9：2変数のヤコビアン＝面積の倍率（x = v、y = u − v で小さな正方形を移す） ============
function shearArea(): string {
  return shearFig((u, v) => [v, u - v], 'x = v、y = u − v で移す', '(u, v) の小さな正方形を x = v、y = u − v で移すと平行四辺形になるが、面積は変わらない', `正方形は傾いた平行四辺形に変わりますが、面積は同じです。`);
}
// 和と差 x = (u + v)/2、y = (u − v)/2：正方形が傾いた小さな正方形になり、面積は半分
function shearHalf(): string {
  return shearFig((u, v) => [(u + v) / 2, (u - v) / 2], 'x = (u + v)/2、y = (u − v)/2 で移す', '(u, v) の小さな正方形を和と差の逆変換で移すと、傾いた正方形になり面積は半分になる', `正方形は45°傾いた正方形に変わり、面積は半分になります。`);
}
function shearFig(map: (u: number, v: number) => number[], how: string, alt: string, cap: string): string {
  const W = 344, H = 250;
  const L: Box = { x: 30, y: 40, w: 130, h: 130, xMin: 0, xMax: 2, yMax: 2 };
  const R: Box = { x: 200, y: 40, w: 130, h: 130, xMin: 0, xMax: 2, yMax: 2 };
  const sq = [[1, 0.3], [1.5, 0.3], [1.5, 0.8], [1, 0.8]];
  const img = sq.map(([u, v]) => map(u, v));
  const poly = (b: Box, ps: number[][], c: string) => `<polygon points="${ps.map(([a, c2]) => `${f1(PX(b, a))},${f1(PY(b, c2))}`).join(' ')}" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="1.6" />`;
  const area = (ps: number[][]) => Math.abs(ps.reduce((s, [x1, y1], i) => { const [x2, y2] = ps[(i + 1) % ps.length]; return s + x1 * y2 - x2 * y1; }, 0)) / 2;
  const frame = (b: Box, xl: string, yl: string) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
    ${[0, 1, 2].map((v) => `<text x="${f1(PX(b, v))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${[1, 2].map((v) => `<text x="${b.x - 5}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <text x="${b.x + b.w + 4}" y="${b.y + b.h + 4}" font-size="12.4" fill="${SLATE}">${xl}</text>
    <text x="${b.x}" y="${b.y - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${yl}</text>`;
  const svg = `${svgOpen(W, H, alt)}
    <text x="${L.x + L.w / 2}" y="${L.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">(u, v) の正方形</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">(x, y) に移した形</text>
    ${frame(L, 'u', 'v')}${frame(R, 'x', 'y')}
    ${poly(L, sq, INDIGO)}${poly(R, img, INDIGO)}
    <text x="${(L.x + L.w + R.x) / 2 - 4}" y="${L.y + 24}" text-anchor="middle" font-size="18" fill="${SLATE}">→</text>
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${how}</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">面積：${+area(sq).toFixed(3)} → ${+area(img).toFixed(3)}（倍率 ${+(area(img) / area(sq)).toFixed(3)}）</text>
  </svg>`;
  return fig(svg, cap);
}

// ============ 1.9：最大値の分布関数 F(x)^n（一様分布） ============
function maxCdf(): string {
  const W = 344, H = 236;
  const b: Box = { x: 40, y: 26, w: 290, h: 160, xMin: 0, xMax: 1, yMax: 1 };
  const set = [{ n: 1, c: SLATE, t: '1個' }, { n: 5, c: INDIGO, t: '5個' }, { n: 20, c: ROSE, t: '20個' }];
  const svg = `${svgOpen(W, H, '0から1の一様分布から n 個とったときの最大値の分布関数 x の n 乗。n が増えると曲線は右下に下がり、最大値は1の近くに寄る')}
    ${[0, 0.5, 1].map((v) => `<text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>
      <line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#eef2f7" />`).join('')}
    <line x1="${f1(PX(b, 0.8))}" y1="${b.y}" x2="${f1(PX(b, 0.8))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1.1" stroke-dasharray="4 3" />
    ${set.map(({ n, c }) => curve(b, (x) => x ** n, c, 0, 1, 2.2)).join('')}
    ${set.map(({ n, c, t }) => `<circle cx="${f1(PX(b, 0.8))}" cy="${f1(PY(b, 0.8 ** n))}" r="3.6" fill="${c}" />
      <text x="${f1(PX(b, 0.8) - 7)}" y="${f1(PY(b, 0.8 ** n) + (n === 20 ? -2 : -5))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${c}">${t} ${(0.8 ** n).toFixed(n === 20 ? 3 : 2)}</text>`).join('')}
    ${axes(b, [0, 0.2, 0.4, 0.6, 0.8, 1])}
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 x／縦軸＝最大値が x 以下になる確率 xⁿ</text>
  </svg>`;
  const cap = `個数が増えるほど曲線は右下に下がり、最大値は1に寄ります。`;
  return fig(svg, cap);
}


// ============ 1.9：極値分布の3つの型（一般極値分布 ξ = −0.5, 0, 0.5） ============
function gevTypes(): string {
  const W = 344, H = 252;
  const b: Box = { x: 14, y: 50, w: 316, h: 150, xMin: -3, xMax: 6, yMax: 0.5 };
  const gev = (xi: number) => (x: number) => {
    if (xi === 0) { const t = Math.exp(-x); return t * Math.exp(-t); }
    const z = 1 + xi * x;
    if (z <= 0) return 0;
    const t = z ** (-1 / xi);
    return t ** (xi + 1) * Math.exp(-t);
  };
  const sf = (xi: number, x: number) => {
    if (xi === 0) return 1 - Math.exp(-Math.exp(-x));
    const z = 1 + xi * x;
    if (z <= 0) return xi < 0 ? 0 : 1;
    return 1 - Math.exp(-(z ** (-1 / xi)));
  };
  const svg = `${svgOpen(W, H, '極値分布の3つの型。ガンベル型は右の裾が指数的に減り、フレシェ型は右の裾が長く、ワイブル型は上限で止まる')}
    ${area(b, gev(0.5), 4, 6, AMBER, 0.3)}${area(b, gev(0), 4, 6, INDIGO, 0.3)}
    <line x1="${f1(PX(b, 2))}" y1="${b.y}" x2="${f1(PX(b, 2))}" y2="${b.y + b.h}" stroke="${TEAL}" stroke-width="1.2" stroke-dasharray="3 3" />
    ${curve(b, gev(-0.5), TEAL, -3, 2, 2.2)}
    ${curve(b, gev(0), INDIGO, -3, 6, 2.2)}
    ${curve(b, gev(0.5), AMBER, -1.95, 6, 2.2)}
    ${axes(b, [-2, 0, 2, 4, 6])}
    <text x="2" y="16" font-size="12.4" font-weight="700" fill="${INDIGO}">ガンベル型 ξ=0</text>
    <text x="${W / 2 - 6}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">フレシェ型 ξ=0.5</text>
    <text x="${W - 2}" y="16" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}">ワイブル型 ξ=−0.5</text>
    <text x="${f1(PX(b, 2) + 4)}" y="${b.y + 12}" font-size="12.4" fill="${TEAL}">上限 2</text>
    <text x="${f1(PX(b, 4.1))}" y="${f1(PY(b, 0.1))}" font-size="12.4" fill="#b45309">長い裾</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">塗り＝4を超える部分（右の裾）</text>
  </svg>`;
  const p = (xi: number) => pct(sf(xi, 4));
  const cap = `4を超える確率は、フレシェ型 ${p(0.5)}、ガンベル型 ${p(0)}、ワイブル型 0 です。裾の長い分布の最大値ほど、とびぬけた値が出ます。`;
  return fig(svg, cap);
}

// ============ 1.9：周辺分布（相関0.7の点を横軸・縦軸に落とすと、どちらも標準正規分布） ============
function marginalNormal(): string {
  const W = 344, H = 262, rho = 0.7;
  const b: Box = { x: 92, y: 14, w: 180, h: 180, xMin: -3, xMax: 3, yMax: 1 };
  const py = (y: number) => b.y + b.h / 2 - (y / 3) * (b.h / 2);
  const g = gaussFrom(mulberry32(8));
  const pts = Array.from({ length: 200 }, () => { const z1 = g(), z2 = g(); return [z1, rho * z1 + Math.sqrt(1 - rho * rho) * z2]; })
    .filter(([x, y]) => Math.abs(x) < 3 && Math.abs(y) < 3);
  const k = 40 / normPdf(0);
  const bottom: string[] = [], left: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const v = -3 + (6 * i) / 80;
    bottom.push(`${f1(PX(b, v))},${f1(b.y + b.h + 44 - k * normPdf(v))}`);
    left.push(`${f1(b.x - 4 - k * normPdf(v))},${f1(py(v))}`);
  }
  const svg = `${svgOpen(W, H, '相関0.7の2変量正規分布の点と、横軸と縦軸に落とした周辺分布。どちらも標準正規分布の形')}
    <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="#e2e8f0" />
    ${pts.map(([x, y]) => `<circle cx="${f1(PX(b, x))}" cy="${f1(py(y))}" r="1.8" fill="${SLATE}" fill-opacity="0.5" />`).join('')}
    <polyline points="${bottom.join(' ')}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    <polyline points="${left.join(' ')}" fill="none" stroke="${TEAL}" stroke-width="2.2" />
    <line x1="${b.x}" y1="${b.y + b.h + 44}" x2="${b.x + b.w}" y2="${b.y + b.h + 44}" stroke="${SLATE}" />
    <line x1="${b.x - 4}" y1="${b.y}" x2="${b.x - 4}" y2="${b.y + b.h}" stroke="${SLATE}" />
    <text x="${b.x + b.w + 6}" y="${b.y + b.h + 40}" font-size="12.4" font-weight="700" fill="${INDIGO}">X だけ</text>
    <text x="${b.x - 50}" y="${b.y + 10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">Y だけ</text>
    <text x="${b.x + b.w + 6}" y="${b.y + 14}" font-size="12.4" fill="${SLATE}">相関</text>
    <text x="${b.x + b.w + 6}" y="${b.y + 30}" font-size="12.4" fill="${SLATE}">0.7</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">藍・緑の曲線＝N(0, 1) の密度</text>
  </svg>`;
  const cap = `相関0.7の点を横軸に落としても縦軸に落としても、標準正規分布の形になります。相関は、2つの値の組み合わせ方にだけ表れます。`;
  return fig(svg, cap);
}

// ============ 1.9：最小値（部品1個と10個のうち最初の故障） ============
function minParts(): string {
  const W = 344, H = 236;
  const b: Box = { x: 40, y: 26, w: 290, h: 160, xMin: 0, xMax: 1500, yMax: 1 };
  const one = (t: number) => Math.exp(-t / 1000), ten = (t: number) => Math.exp(-t / 100);
  const svg = `${svgOpen(W, H, '平均寿命1000時間の部品1個が動き続ける確率と、10個が全部動き続ける確率。10個のほうがずっと早く下がる')}
    ${[0, 0.5, 1].map((v) => `<text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>
      <line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#eef2f7" />`).join('')}
    ${curve(b, one, INDIGO, 0, 1500, 2.2)}${curve(b, ten, ROSE, 0, 1500, 2.2)}
    ${[{ t: 100, c: ROSE, g: ten }, { t: 1000, c: INDIGO, g: one }].map(({ t, c, g }) => `<line x1="${f1(PX(b, t))}" y1="${f1(PY(b, g(t)))}" x2="${f1(PX(b, t))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="1.1" stroke-dasharray="4 3" />`).join('')}
    ${axes(b, [0, 500, 1000, 1500])}
    <text x="${f1(PX(b, 560))}" y="${f1(PY(b, 0.72))}" font-size="12.4" font-weight="700" fill="${INDIGO}">1個（平均1000時間）</text>
    <text x="${f1(PX(b, 240))}" y="${f1(PY(b, 0.3))}" font-size="12.4" font-weight="700" fill="${ROSE}">10個とも（平均100時間）</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 時間／縦軸＝まだ1個も壊れていない確率</text>
  </svg>`;
  const cap = `1個なら1000時間後、10個とも動き続けるのは100時間後に、どちらも ${pct(one(1000))} まで下がります（点線）。`;
  return fig(svg, cap);
}

// ============ 1.9c：ずらした最大値 M − ln n の密度が、ガンベル分布に重なっていく ============
function maxShifted(): string {
  const W = 344, H = 230;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: -3, xMax: 5, yMax: 1.0 };
  const g = (n: number) => (x: number) => (x <= -Math.log(n) ? 0 : (1 - Math.exp(-x) / n) ** (n - 1) * Math.exp(-x));
  const gum = (x: number) => Math.exp(-x - Math.exp(-x));
  const ns = [{ n: 1, c: INDIGO }, { n: 10, c: AMBER }, { n: 100, c: TEAL }];
  const svg = `${svgOpen(W, H, 'n 個の最大値から ln n を引いた値の密度。n=1 はガンベル分布から大きくずれ、n=10 で近づき、n=100 はガンベル分布の点線にほぼ重なる')}
    ${axes(b, [-2, 0, 2, 4])}
    ${ns.map(({ n, c }) => curve(b, g(n), c, -3, 5, 2.2)).join('')}
    ${curve(b, gum, INK, -3, 5, 1.6, '5 4')}
    <text x="${f1(PX(b, -2.9))}" y="${f1(PY(b, 0.9))}" font-size="12.4" font-weight="700" fill="${INDIGO}">n = 1</text>
    <text x="${W - 4}" y="16" text-anchor="end" font-size="12.4" font-weight="700" fill="#b45309">n = 10</text>
    <text x="${W - 4}" y="31" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}">n = 100</text>
    <text x="${f1(PX(b, 1.2))}" y="${f1(PY(b, 0.42))}" font-size="12.4" fill="${INK}">点線＝ガンベル分布</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ M − ln n（最大値を ln n だけ左へずらした値）</text>
  </svg>`;
  const cap = `ずらすと山の位置がそろい、n = 100 ではガンベル分布の点線とほぼ重なります。`;
  return fig(svg, cap);
}

// ============ 1.9c：毎日の雨量から、年ごとの最大値を1つずつ取り出す ============
function annualMax(): string {
  const W = 344, H = 200;
  const r = mulberry32(19011);
  const years = 3, days = 120;
  const L = { x: 30, y: 30, w: 220, h: 126 };
  const vals: number[][] = [];
  for (let y = 0; y < years; y++) { const a: number[] = []; let v = 1.5; for (let d = 0; d < days; d++) { v = 0.85 * v + 0.15 * 1.5 + (r() < 0.04 ? 1.5 + 2 * r() : 0.25 * (r() - 0.5)); v = Math.max(0.6, v); a.push(v); } vals.push(a); }
  const vMax = Math.max(...vals.flat()) * 1.08;
  const X = (y: number, d: number) => L.x + ((y * days + d) / (years * days)) * L.w;
  const Y = (v: number) => L.y + L.h - (v / vMax) * L.h;
  const cols = [INDIGO, AMBER, TEAL];
  const maxes = vals.map((a) => { let k = 0; a.forEach((v, i) => { if (v > a[k]) k = i; }); return { k, v: a[k] }; });
  const hx = 300;
  const svg = `${svgOpen(W, H, '3年分の毎日の雨量の折れ線。各年の最大の点に印を付け、右の列に年最大値として3つ並べる')}
    ${[1, 2].map((y) => `<line x1="${f1(X(y, 0))}" y1="${L.y}" x2="${f1(X(y, 0))}" y2="${L.y + L.h}" stroke="#e2e8f0" />`).join('')}
    ${vals.map((a, y) => `<polyline points="${a.map((v, d) => `${f1(X(y, d))},${f1(Y(v))}`).join(' ')}" fill="none" stroke="${SLATE}" stroke-width="1" />`).join('')}
    ${maxes.map(({ k, v }, y) => `<circle cx="${f1(X(y, k))}" cy="${f1(Y(v))}" r="4" fill="${cols[y]}" />
      <line x1="${f1(X(y, k) + 5)}" y1="${f1(Y(v))}" x2="${hx - 8}" y2="${f1(Y(v))}" stroke="${cols[y]}" stroke-width="1" stroke-dasharray="3 3" />
      <circle cx="${hx}" cy="${f1(Y(v))}" r="4" fill="${cols[y]}" />
      <text x="${f1(X(y, days / 2))}" y="${L.y + L.h + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${y + 1}年目</text>`).join('')}
    <line x1="${L.x}" y1="${L.y + L.h}" x2="${L.x + L.w}" y2="${L.y + L.h}" stroke="${SLATE}" />
    <text x="${L.x}" y="${L.y - 14}" font-size="12.4" fill="${SLATE}">毎日の雨量</text>
    <text x="${hx}" y="${L.y - 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">年最大値</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">1年に1つ取り出した値を何年分も集め、その分布を見る</text>
  </svg>`;
  const cap = `1年の毎日の値から最大値を1つだけ取り出します。この年最大値の分布が、この節の主役です。`;
  return fig(svg, cap);
}

// ============ 1.9c：最大値の密度と期待値（一様分布、n = 1, 5, 20） ============
function maxMean(): string {
  const W = 344, H = 250, yTop = 6;
  const b: Box = { x: 30, y: 34, w: 300, h: 160, xMin: 0, xMax: 1, yMax: yTop };
  const set = [{ n: 1, c: SLATE, t: '1個' }, { n: 5, c: INDIGO, t: '5個' }, { n: 20, c: ROSE, t: '20個' }];
  // 枠の上を超える所は描かない（端に張り付けると高さが一定に見えるため）
  const stop = (n: number) => (n === 1 ? 1 : Math.min(1, (yTop / n) ** (1 / (n - 1))));
  const svg = `${svgOpen(W, H, '0から1の一様分布から n 個とった最大値の密度 n x の n−1 乗。1個は平らで期待値0.5、5個は期待値0.83、20個は期待値0.95で、個数が増えるほど1の近くに集まる')}
    ${[0, 2, 4, 6].map((v) => `<text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>
      <line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#eef2f7" />`).join('')}
    ${set.map(({ n, c }) => curve(b, (x) => n * x ** (n - 1), c, 0, stop(n), 2.2)).join('')}
    ${set.map(({ n, c }) => { const m = n / (n + 1); return `<line x1="${f1(PX(b, m))}" y1="${b.y + b.h}" x2="${f1(PX(b, m))}" y2="${b.y}" stroke="${c}" stroke-width="1.2" stroke-dasharray="4 3" />`; }).join('')}
    ${set.map(({ n, c, t }, i) => `<text x="${b.x + 8}" y="${b.y + 14 + i * 17}" font-size="12.4" font-weight="700" fill="${c}">${t}：期待値 ${(n / (n + 1)).toFixed(2)}</text>`).join('')}
    <text x="${b.x + 8}" y="${b.y + 65}" font-size="12.4" fill="${ROSE}">（20個は x=1 で高さ20 まで上がる）</text>
    ${axes(b, [0, 0.2, 0.4, 0.6, 0.8, 1])}
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 x／縦軸＝最大値の密度 n xⁿ⁻¹／点線＝期待値</text>
  </svg>`;
  const cap = `個数が増えるほど密度は1の近くに集まり、期待値 n/(n+1) も1に近づきます。`;
  return fig(svg, cap);
}

// ============ 1.9c：元の分布の右の裾の減り方（縦軸は対数）と、最大値の3つの型 ============
function tailTypes(): string {
  const W = 344, H = 262;
  const b = { x: 52, y: 30, w: 200, h: 170, xMin: 0, xMax: 10 };
  const lo = -5; // 10^-5 まで
  const py = (p: number) => b.y + (-Math.log10(Math.max(p, 10 ** lo)) / -lo) * b.h;
  const px = (x: number) => b.x + (x / b.xMax) * b.w;
  const line = (fn: (x: number) => number, c: string, a: number, z: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) { const x = a + ((z - a) * i) / 100; const p = fn(x); if (p <= 10 ** lo) break; pts.push(`${f1(px(x))},${f1(py(p))}`); }
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" />`;
  };
  const cau = (x: number) => 0.5 - Math.atan(x) / Math.PI, ex = (x: number) => Math.exp(-x), un = (x: number) => (4 - x) / 4;
  const svg = `${svgOpen(W, H, '元の分布で x を超える確率を対数の縦軸で比べた図。コーシーはゆっくり減ってフレシェ型、指数はまっすぐ速く減ってガンベル型、0から4の一様は4で0に落ちてワイブル型になる')}
    ${[0, -1, -2, -3, -4, -5].map((e) => `<line x1="${b.x}" y1="${f1(py(10 ** e))}" x2="${b.x + b.w}" y2="${f1(py(10 ** e))}" stroke="#eef2f7" />
      <text x="${b.x - 5}" y="${f1(py(10 ** e) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${['1', '0.1', '0.01', '0.001', '10⁻⁴', '10⁻⁵'][-e]}</text>`).join('')}
    ${line(cau, AMBER, 0, 10)}${line(ex, INDIGO, 0, 10)}${line(un, TEAL, 0, 3.999)}
    <line x1="${f1(px(4))}" y1="${f1(py(un(3.999)))}" x2="${f1(px(4))}" y2="${b.y + b.h}" stroke="${TEAL}" stroke-width="2.2" stroke-dasharray="3 3" />
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[0, 2, 4, 6, 8, 10].map((t) => `<text x="${f1(px(t))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${b.x + b.w + 6}" y="${f1(py(cau(10)) - 2)}" font-size="12.4" font-weight="700" fill="#b45309">コーシー</text>
    <text x="${b.x + b.w + 6}" y="${f1(py(cau(10)) + 13)}" font-size="12.4" fill="#b45309">→ フレシェ型</text>
    <text x="${f1(px(8.2))}" y="${f1(py(ex(8.2)) - 30)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">指数</text>
    <text x="${b.x + b.w + 6}" y="${f1(py(2e-5) - 2)}" font-size="12.4" fill="${INDIGO}">→ ガンベル型</text>
    <text x="${f1(px(4) + 5)}" y="${f1(py(1e-4))}" font-size="12.4" font-weight="700" fill="${TEAL}">一様（0〜4）</text>
    <text x="${f1(px(4) + 5)}" y="${f1(py(1e-4) + 15)}" font-size="12.4" fill="${TEAL}">→ ワイブル型</text>
    <text x="${b.x - 46}" y="${b.y - 12}" font-size="12.4" fill="${SLATE}">x を超える確率（目盛りは10倍ずつ）</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 x</text>
  </svg>`;
  const cap = `10 を超える確率は、コーシーで ${cau(10).toFixed(3)}、指数で ${ex(10).toFixed(6)} です。上限のある一様は、4で0になります。`;
  return fig(svg, cap);
}

// ============ 1.9c：通常のワイブル分布（最小値の極限）を0で折り返すと、極値のワイブル型（最大値の極限） ============
function weibullMirror(): string {
  const W = 344, H = 254;
  const b: Box = { x: 14, y: 46, w: 316, h: 130, xMin: -2.6, xMax: 2.6, yMax: 0.9 };
  const wb = (x: number) => (x <= 0 ? 0 : 2 * x * Math.exp(-x * x));
  const svg = `${svgOpen(W, H, '右は0から始まって右に裾をもつ通常のワイブル分布で、最小値の極限。0で左右に折り返すと、0を上限にもつ極値のワイブル型になり、最大値の極限')}
    ${area(b, (x) => wb(-x), -2.6, 0, TEAL, 0.2)}${area(b, wb, 0, 2.6, SLATE, 0.15)}
    ${curve(b, (x) => wb(-x), TEAL, -2.6, 0, 2.2)}${curve(b, wb, SLATE, 0, 2.6, 2.2)}
    <line x1="${f1(PX(b, 0))}" y1="${b.y}" x2="${f1(PX(b, 0))}" y2="${b.y + b.h}" stroke="${INK}" stroke-width="1.1" stroke-dasharray="4 3" />
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">← 0 で左右に折り返す →</text>
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${TEAL}">極値のワイブル型</text>
    <text x="4" y="31" font-size="12.4" fill="${TEAL}">最大値の極限・上限 0</text>
    <text x="${W - 4}" y="16" text-anchor="end" font-size="12.4" font-weight="700" fill="${SLATE}">通常のワイブル分布</text>
    <text x="${W - 4}" y="31" text-anchor="end" font-size="12.4" fill="${SLATE}">最小値の極限・下限 0</text>
    ${axes(b, [-2, -1, 0, 1, 2])}
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右の線：P(X &gt; x) = exp(−x²)（x &gt; 0）の密度</text>
  </svg>`;
  const cap = `通常のワイブル分布を0で左右に折り返すと、極値のワイブル型になります。`;
  return fig(svg, cap);
}

// ============ 1.11：大数の法則（サイコロの累積平均） ============
function lln(): string {
  const W = 350, H = 270;
  const b: Box = { x: 34, y: 30, w: 300, h: 194, xMin: 0, xMax: 3, yMax: 1 };
  // 縦軸は平均がとりうる全範囲 1〜6（切ると最初の数回が軸に張り付き、同じ目が続いたように見える）
  const yMin = 1, yMax = 6;
  const py = (y: number) => b.y + b.h - ((Math.max(yMin, Math.min(yMax, y)) - yMin) / (yMax - yMin)) * b.h;
  const runs = [1101, 2202, 3303].map((seed) => {
    const r = mulberry32(seed);
    let s = 0;
    return Array.from({ length: 1000 }, (_, i) => { s += 1 + Math.floor(r() * 6); return s / (i + 1); });
  });
  const cols = [INDIGO, AMBER, TEAL];
  const lines = runs.map((m, j) => `<polyline points="${m.map((v, i) => `${f1(PX(b, Math.log10(i + 1)))},${f1(py(v))}`).join(' ')}" fill="none" stroke="${cols[j]}" stroke-width="1.6" />`).join('');
  // 灰の帯＝3.5 ± 2σ/√n（σ ≈ 1.708）。平均のほとんどがこの内側に入る
  const sd = Math.sqrt(35 / 12);
  const ns = Array.from({ length: 61 }, (_, i) => 10 ** (i / 20));
  const band = `<polygon points="${[...ns.map((n) => `${f1(PX(b, Math.log10(n)))},${f1(py(3.5 + 2 * sd / Math.sqrt(n)))}`), ...ns.reverse().map((n) => `${f1(PX(b, Math.log10(n)))},${f1(py(3.5 - 2 * sd / Math.sqrt(n)))}`)].join(' ')}" fill="${SLATE}" fill-opacity="0.16" />`;
  const svg = `${svgOpen(W, H, 'サイコロを振る回数を増やすと、3人それぞれの平均が3.5に近づいていく。灰色の帯（平均のほとんどが入る範囲）は回数とともに細くなる')}
    ${band}
    ${[1, 2, 3, 4, 5, 6].map((v) => `<text x="${b.x - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <line x1="${b.x}" y1="${f1(py(3.5))}" x2="${b.x + b.w}" y2="${f1(py(3.5))}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${b.x + b.w}" y="${b.y - 8}" text-anchor="end" font-size="12.4" fill="${ROSE}">赤の点線＝期待値 3.5</text>
    ${lines}
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[[0, '1'], [1, '10'], [2, '100'], [3, '1000']].map(([v, t]) => `<text x="${f1(PX(b, v as number))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${b.x + b.w / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝振った回数（10倍ごと）／縦軸＝目の平均</text>
  </svg>`;
  const at = (k: number) => runs.map((m) => m[k - 1].toFixed(2)).join('・');
  const rg = (n: number) => `${(3.5 - 2 * sd / Math.sqrt(n)).toFixed(2)}〜${(3.5 + 2 * sd / Math.sqrt(n)).toFixed(2)}`;
  const first = (j: number, k: number) => {
    const r = mulberry32([1101, 2202, 3303][j]);
    return Array.from({ length: k }, () => 1 + Math.floor(r() * 6)).join('・');
  };
  const cap = `線は3人それぞれの平均の推移（乱数で振ったシミュレーション）。緑の人は最初の6回が ${first(2, 6)} と偏って平均が2を下回り、10回目でも3人は ${at(10)} とばらばらですが、1000回目は ${at(1000)} です。灰色の帯は平均の約95%が入る範囲で、100回で ${rg(100)} です。`;
  return fig(svg, cap);
}

// ============ 1.11：コーシー分布の平均は落ち着かない（標準正規と比べる） ============
function cauchyMean(): string {
  const W = 350, H = 280;
  const N = 10000;
  // 標準コーシー＝tan(π(U − 0.5))、標準正規＝ボックス・ミュラー法。どちらも期待値（コーシーは中央値）0
  const rc = mulberry32(202), rn = mulberry32(4242);
  let sc = 0, sn = 0, jump = 0, jumpX = 0, before = 0, after = 0;
  const mc: number[] = [], mn: number[] = [];
  for (let i = 1; i <= N; i++) {
    const x = Math.tan(Math.PI * (rc() - 0.5));
    const prev = i > 1 ? sc / (i - 1) : 0;
    sc += x; mc.push(sc / i);
    if (Math.abs(sc / i - prev) > Math.abs(after - before)) { jump = i; jumpX = x; before = prev; after = sc / i; }
    const u1 = rn(), u2 = rn();
    sn += Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); mn.push(sn / i);
  }
  // 縦軸は実際の値の範囲を5刻みで含む（端で止めて描かない）
  const lo = Math.floor(Math.min(...mc, ...mn) / 5) * 5, hi = Math.ceil(Math.max(...mc, ...mn) / 5) * 5;
  const b: Box = { x: 40, y: 34, w: 294, h: 186, xMin: 0, xMax: 4, yMax: 1 };
  const py = (y: number) => b.y + b.h - ((y - lo) / (hi - lo)) * b.h;
  const step = (m: number[]) => m.map((v, i) => (i < 200 || i % 10 === 0 || i === N - 1 ? `${f1(PX(b, Math.log10(i + 1)))},${f1(py(v))}` : '')).filter(Boolean).join(' ');
  const ticks: number[] = []; for (let v = lo; v <= hi; v += 5) ticks.push(v);
  const svg = `${svgOpen(W, H, `コーシー分布と標準正規分布から1万個まで取った平均の動き。正規分布の平均は0に落ち着くが、コーシー分布の平均は${jump}個目の1つの値で${f2(before)}から${f2(after)}へ飛ぶ`)}
    ${ticks.map((v) => `<text x="${b.x - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>
      <line x1="${b.x}" y1="${f1(py(v))}" x2="${b.x + b.w}" y2="${f1(py(v))}" stroke="#eef2f7" />`).join('')}
    <line x1="${b.x}" y1="${f1(py(0))}" x2="${b.x + b.w}" y2="${f1(py(0))}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="4 3" />
    <polyline points="${step(mn)}" fill="none" stroke="${INDIGO}" stroke-width="1.8" />
    <polyline points="${step(mc)}" fill="none" stroke="${ROSE}" stroke-width="1.8" />
    <text x="${f1(PX(b, 0.15))}" y="${b.y - 10}" font-size="12.4" font-weight="700" fill="${ROSE}">赤＝コーシー分布の平均</text>
    <text x="${f1(PX(b, 1.6))}" y="${f1(py(-4))}" font-size="12.4" font-weight="700" fill="${INDIGO}">藍＝標準正規分布の平均</text>
    <text x="${f1(PX(b, Math.log10(jump)) - 4)}" y="${f1(py(after) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">${jump}個目で ${f1(after).replace('-', '−')}</text>
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[[0, '1'], [1, '10'], [2, '100'], [3, '1000'], [4, '1万']].map(([v, t]) => `<text x="${f1(PX(b, v as number))}" y="${b.y + b.h + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${b.x + b.w / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝取った個数（10倍ごと）／縦軸＝それまでの平均</text>
  </svg>`;
  const cap = `どちらも0を中心に左右対称な分布から、乱数で1万個まで取ったシミュレーションです。正規分布の平均（藍）は0に落ち着きます。コーシー分布の平均（赤）は ${jump} 個目に出た約 ${String(Math.round(jumpX / 10000)).replace('-', '−')}万という1つの値で、${f2(before)} から ${f2(after).replace('-', '−')} へ飛び、1万個目でも ${f1(mc[N - 1]).replace('-', '−')} です。`;
  return fig(svg, cap);
}

// ============ 1.11：指数分布から n 個とった平均の分布（幅が縮む＝大数の法則／形が釣鐘になる＝中心極限定理） ============
function meanNarrow(): string {
  const W = 344, H = 250;
  const b: Box = { x: 14, y: 30, w: 316, h: 170, xMin: 0, xMax: 3, yMax: 3.6 };
  // n 個の平均 = Gamma(n,1)/n。密度は n·g_n(n x)
  const dens = (n: number) => (x: number) => (x <= 0 ? (n === 1 ? 1 : 0) : n * gammaPdf(n)(n * x));
  const set = [{ n: 1, c: SLATE, lx: 0.3, t: 'n = 1（元の分布）' }, { n: 4, c: TEAL, lx: 0.75, t: 'n = 4' }, { n: 16, c: AMBER, lx: 0.94, t: 'n = 16' }, { n: 64, c: INDIGO, lx: 0.985, t: 'n = 64' }];
  const lab = (c: string) => (c === AMBER ? '#b45309' : c);
  const svg = `${svgOpen(W, H, '指数分布から n 個とった平均の分布。n が増えると山の幅が縮んで期待値の1に集まり、形は右に歪んだ形から左右対称の釣鐘形に変わる')}
    <line x1="${f1(PX(b, 1))}" y1="${b.y - 6}" x2="${f1(PX(b, 1))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 1) + 4)}" y="${b.y + 4}" font-size="12.4" fill="${ROSE}">期待値 1</text>
    ${set.map(({ n, c }) => curve(b, dens(n), c, 0.001, 3, n === 64 ? 2.2 : 1.8)).join('')}
    <text x="${f1(PX(b, 1.7))}" y="${f1(PY(b, 0.45))}" font-size="12.4" font-weight="700" fill="${SLATE}">${set[0].t}</text>
    <text x="${f1(PX(b, 0.55))}" y="${f1(PY(b, 1.05))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}">${set[1].t}</text>
    <text x="${f1(PX(b, 1.26))}" y="${f1(PY(b, dens(16)(0.94)) + 4)}" font-size="12.4" font-weight="700" fill="${lab(AMBER)}">${set[2].t}</text>
    <text x="${f1(PX(b, 1.13))}" y="${f1(PY(b, dens(64)(0.985)) + 8)}" font-size="12.4" font-weight="700" fill="${INDIGO}">${set[3].t}</text>
    ${axes(b, [0, 0.5, 1, 1.5, 2, 2.5, 3])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝n 個の平均の値</text>
  </svg>`;
  const cap = `灰色が元の指数分布。元の分布は σ = 1 なので、平均の標準偏差は 1/√n で、n = 64 では 0.125 です。`;
  return fig(svg, cap);
}

// 1.12：t・χ²・F が標準正規分布 Z からどう組み立てられるか
function distFamily(): string {
  const W = 344, H = 300;
  const mk = 'df-arrow';
  const box = (cx: number, cy: number, w: number, c: string, title: string, sub: string) =>
    `<rect x="${f1(cx - w / 2)}" y="${f1(cy - 24)}" width="${w}" height="48" rx="8" fill="#fff" stroke="${c}" stroke-width="2" />
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="14" font-weight="700" fill="${c}">${title}</text>
    <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="12.1" fill="${SLATE}">${sub}</text>`;
  const arrow = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.6" marker-end="url(#${mk})" />`;
  const svg = `${svgOpen(W, H, '3つの分布の組み立て。標準正規分布 Z を2乗して k 個足すとカイ二乗分布、Z をカイ二乗分布を自由度で割った値の平方根で割ると t 分布、自由度で割った2つのカイ二乗分布の比が F 分布。t 分布を2乗すると分子の自由度1の F 分布')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${box(172, 32, 190, INK, '標準正規分布 Z', 'N(0, 1)')}
    ${arrow(172, 57, 172, 100)}
    <text x="180" y="83" font-size="12.1" fill="${INK}">2乗して k 個足す</text>
    ${box(172, 126, 190, TEAL, 'カイ二乗分布 χ²(k)', '例：(n−1)s² / σ²')}
    ${arrow(120, 151, 92, 210)}
    ${arrow(224, 151, 252, 210)}
    <path d="M77,40 C14,60 14,170 66,210" fill="none" stroke="${INK}" stroke-width="1.6" marker-end="url(#${mk})" />
    <text x="34" y="120" font-size="12.1" fill="${INK}">Z を</text>
    <text x="34" y="136" font-size="12.1" fill="${INK}">分子に</text>
    <text x="104" y="172" text-anchor="end" font-size="12.1" fill="${INK}">÷ √(χ²/k)</text>
    <text x="242" y="172" font-size="12.1" fill="${INK}">χ²/k の比</text>
    ${box(86, 236, 150, INDIGO, 't 分布 t(k)', '例：平均を s で標準化')}
    ${box(258, 236, 150, AMBER, 'F 分布 F(k₁, k₂)', '例：2つの s² の比')}
    <path d="M86,262 V276 H258 V262" fill="none" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="172" y="295" text-anchor="middle" font-size="12.1" fill="${ROSE}">t(k)² = F(1, k)</text>
  </svg>`;
  const cap = `3つとも Z から作れます。t と F で割る2つの量は、互いに独立であることが条件です。`;
  return fig(svg, cap);
}

// 1.12：非心 t 分布。真の平均が仮定の値からずれると、T の山が右へずれる
function noncentralT(): string {
  const W = 344, H = 250;
  const k = 9, cut = 2.262;
  const b: Box = { x: 14, y: 30, w: 316, h: 170, xMin: -4, xMax: 8, yMax: 0.42 };
  const chi = (v: number) => (v <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(v) - v / 2 - (k / 2) * Math.log(2) - lgamma(k / 2)));
  const phi = (x: number) => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  const simpson = (fn: (x: number) => number, a: number, z: number, m: number) => {
    const h = (z - a) / m; let s = fn(a) + fn(z);
    for (let i = 1; i < m; i++) s += fn(a + i * h) * (i % 2 ? 4 : 2);
    return (s * h) / 3;
  };
  // T = (Z + δ) / √(V/k)、V ~ χ²(k)。V で積分して密度を出す
  const dens = (d: number) => (t: number) => simpson((v) => { const s = Math.sqrt(v / k); return phi(t * s - d) * s * chi(v); }, 1e-6, 60, 300);
  const over = (d: number) => simpson(dens(d), cut, 14, 120);
  const set = [{ d: 0, c: SLATE, lx: -1.9, t: 'δ = 0' }, { d: 2, c: TEAL, lx: 0.2, t: 'δ = 2' }, { d: 3, c: INDIGO, lx: 4.6, t: 'δ = 3' }];
  const svg = `${svgOpen(W, H, '自由度9の t 分布と非心度2・3の非心 t 分布。非心度が大きいほど山が右へずれ、2.262 より右の面積が増える')}
    ${area(b, dens(3), cut, 8, INDIGO, 0.16)}
    <line x1="${f1(PX(b, cut))}" y1="${b.y - 6}" x2="${f1(PX(b, cut))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, cut) + 4)}" y="${b.y + 4}" font-size="12.4" fill="${ROSE}">2.262</text>
    ${set.map(({ d, c }) => curve(b, dens(d), c, -4, 8, 2)).join('')}
    <text x="${f1(PX(b, -1.6))}" y="${f1(PY(b, 0.36))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${SLATE}">${set[0].t}</text>
    <text x="${f1(PX(b, 1.0))}" y="${f1(PY(b, 0.40))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}">${set[1].t}</text>
    <text x="${f1(PX(b, 4.4))}" y="${f1(PY(b, 0.28))}" font-size="12.4" font-weight="700" fill="${INDIGO}">${set[2].t}</text>
    ${axes(b, [-4, -2, 0, 2, 4, 6, 8])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝T の値（自由度9）</text>
  </svg>`;
  const cap = `δ = 0 が普通の t 分布です。2.262 を超える確率は、δ = 0 で ${pct(over(0), 1)}（右側だけ。左右合わせると5%）、δ = 2 で ${pct(over(2), 0)}、δ = 3 で ${pct(over(3), 0)} です。`;
  return fig(svg, cap);
}

// ============ 1.12：数値例の確率を面積で示す（ボルト＝χ²(9)・新薬＝t(9) と N(0,1)・クラス＝F(10,15)） ============
const simpsonInt = (f: (x: number) => number, a: number, b: number, m = 400) => {
  const h = (b - a) / m;
  let s = f(a) + f(b);
  for (let i = 1; i < m; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
};
const chi2Pdf = (k: number) => (x: number) => (x <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - lgamma(k / 2)));
const tPdf = (k: number) => (x: number) => Math.exp(lgamma((k + 1) / 2) - lgamma(k / 2) - 0.5 * Math.log(k * Math.PI) - ((k + 1) / 2) * Math.log(1 + (x * x) / k));
const fPdf = (a: number, c: number) => (x: number) => (x <= 0 ? 0 : Math.exp(lgamma((a + c) / 2) - lgamma(a / 2) - lgamma(c / 2) + (a / 2) * Math.log(a / c) + (a / 2 - 1) * Math.log(x) - ((a + c) / 2) * Math.log(1 + (a * x) / c)));

function chi2Tail(): string {
  const W = 344, H = 226, k = 9, obs = (9 * 0.07 ** 2) / 0.05 ** 2;
  const b: Box = { x: 14, y: 30, w: 316, h: 150, xMin: 0, xMax: 30, yMax: 0.115 };
  const f = chi2Pdf(k);
  const p = simpsonInt(f, obs, 80);
  const svg = `${svgOpen(W, H, '自由度9のカイ二乗分布。観測値17.64より右の面積が約4%')}
    ${area(b, f, obs, 30, ROSE, 0.4)}${curve(b, f, INDIGO, 0.01, 30, 2.2)}
    <line x1="${f1(PX(b, obs))}" y1="${b.y + 10}" x2="${f1(PX(b, obs))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, obs) + 4)}" y="${b.y + 20}" font-size="12.4" font-weight="700" fill="${ROSE}">観測値 ${obs.toFixed(2)}</text>
    <text x="${f1(PX(b, 21))}" y="${f1(PY(b, 0.03))}" font-size="12.4" font-weight="700" fill="${ROSE}">右の面積 ${pct(p)}</text>
    ${axes(b, [0, 5, 10, 15, 20, 25, 30])}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">χ²(9)：σ が 0.05 のままのときの (n−1)s²/σ² の分布</text>
  </svg>`;
  const cap = `σ = 0.05 のままなら、10本の (n−1)s²/σ² はこの山のどこかに出ます。赤く塗った部分が、観測値 17.64 より右に出る確率です。`;
  return fig(svg, cap);
}

// ============ 1.20：適合度検定（サイコロ60回、χ²(5) の上で 3.4 と境目 11.07） ============
function gofDice(): string {
  const W = 344, H = 230, k = 5, obs = 3.4, crit = 11.07;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 16, yMax: 0.17 };
  const f = chi2Pdf(k);
  const p = simpsonInt(f, obs, 60);
  const svg = `${svgOpen(W, H, '自由度5のカイ二乗分布。観測値3.4は山の真ん中にあり、右の面積は約64%。棄却の境目11.07より右は5%')}
    ${area(b, f, obs, 16, INDIGO, 0.12)}${area(b, f, crit, 16, ROSE, 0.5)}${curve(b, f, INDIGO, 0.01, 16, 2.2)}
    <line x1="${f1(PX(b, obs))}" y1="${b.y}" x2="${f1(PX(b, obs))}" y2="${b.y + b.h}" stroke="${INDIGO}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, obs) + 4)}" y="${b.y - 12}" font-size="12.4" font-weight="700" fill="${INDIGO}">観測 3.4</text>
    <text x="${f1(PX(b, obs) + 4)}" y="${b.y + 3}" font-size="12.4" fill="${INDIGO}">右の面積 ${pct(p)}（P値）</text>
    <line x1="${f1(PX(b, crit))}" y1="${b.y + 60}" x2="${f1(PX(b, crit))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, crit))}" y="${b.y + 54}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">境目 11.07</text>
    <text x="${f1(PX(b, 13.2))}" y="${f1(PY(b, 0.03))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">右の5%で棄却</text>
    ${axes(b, [0, 2, 4, 6, 8, 10, 12, 14, 16])}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">χ²(5)：公正なサイコロで60回投げたときの χ² の分布</text>
  </svg>`;
  const cap = `公正なサイコロでも、χ² はこの山のどこかに出ます。観測した 3.4 は山の頂上付近で、これ以上のずれは公正でも約${Math.round(p * 100)}%の確率で起こります。`;
  return fig(svg, cap);
}


// ============ 1.20：母相関の検定で、5%で棄却する |r| の境目を人数ごとに（r = 0.45 の 10人・20人） ============
// 境目は t の両側5%点 c を r に戻した c/√(c² + n − 2)。c は t 分布の密度を数値積分して二分法で求める
function tCrit975(k: number): number {
  const f = tPdf(k);
  let lo = 1.5, hi = 15;
  for (let i = 0; i < 50; i++) {
    const m = (lo + hi) / 2;
    if (simpsonInt(f, m, 80, 800) > 0.025) lo = m; else hi = m;
  }
  return (lo + hi) / 2;
}
const rCrit = (n: number) => { const c = tCrit975(n - 2); return c / Math.sqrt(c * c + n - 2); };
function corrCrit(): string {
  const W = 344, H = 250, r0 = 0.45;
  const b: Box = { x: 34, y: 18, w: 300, h: 176, xMin: 5, xMax: 60, yMax: 1 };
  const ns: number[] = [];
  for (let n = 5; n <= 60; n += 1) ns.push(n);
  const pts = ns.map((n) => `${f1(PX(b, n))},${f1(PY(b, rCrit(n)))}`);
  const top = `${f1(PX(b, 60))},${f1(PY(b, 1))} ${f1(PX(b, 5))},${f1(PY(b, 1))}`;
  const c10 = rCrit(10), c20 = rCrit(20);
  const yTicks = [0, 0.2, 0.4, 0.6, 0.8, 1];
  const svg = `${svgOpen(W, H, '人数ごとに、5%で棄却する相関係数の境目。20人では0.444で r=0.45 はわずかに上、10人では0.632で r=0.45 は下')}
    <polygon points="${pts.join(' ')} ${top}" fill="${ROSE}" fill-opacity="0.12" />
    ${yTicks.map((y) => `<line x1="${b.x}" y1="${f1(PY(b, y))}" x2="${b.x + b.w}" y2="${f1(PY(b, y))}" stroke="${SLATE}" stroke-width="0.4" stroke-dasharray="2 3" /><text x="${b.x - 4}" y="${f1(PY(b, y) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${y}</text>`).join('')}
    <polyline points="${pts.join(' ')}" fill="none" stroke="${ROSE}" stroke-width="2.2" />
    <line x1="${b.x}" y1="${f1(PY(b, r0))}" x2="${b.x + b.w}" y2="${f1(PY(b, r0))}" stroke="${INDIGO}" stroke-width="1.3" stroke-dasharray="5 3" />
    <text x="${b.x + b.w}" y="${f1(PY(b, r0) + 15)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">r = 0.45</text>
    <circle cx="${f1(PX(b, 10))}" cy="${f1(PY(b, r0))}" r="4.5" fill="#fff" stroke="${INDIGO}" stroke-width="2" />
    <circle cx="${f1(PX(b, 20))}" cy="${f1(PY(b, r0))}" r="4.5" fill="${INDIGO}" />
    <text x="${f1(PX(b, 10) + 6)}" y="${f1(PY(b, c10) - 6)}" font-size="12.4" fill="${ROSE}">10人：${c10.toFixed(3)}</text>
    <text x="${f1(PX(b, 20) + 4)}" y="${f1(PY(b, r0) - 8)}" font-size="12.4" fill="${ROSE}">20人：${c20.toFixed(3)}</text>
    <text x="${f1(PX(b, 42))}" y="${f1(PY(b, 0.78))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">曲線より上で棄却</text>
    ${axes(b, [5, 10, 20, 30, 40, 50, 60])}
    <text x="${b.x + b.w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">人数 n</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">縦軸：両側5%で棄却する |r| の境目</text>
  </svg>`;
  const cap = `塗った点は20人、白い点は10人で、どちらも r = 0.45 です。人数が増えるほど、境目は0に近づきます。`;
  return fig(svg, cap);
}

// ============ 1.20：フィッシャーの z 変換（20人の r の分布。ρ = 0 と 0.8。上は r の目盛り、下は z の目盛り） ============
// r の正確な密度（2変量正規）：ホテリングの式 (n−2)Γ(n−1)(1−ρ²)^{(n−1)/2}(1−r²)^{(n−4)/2} / {√(2π)Γ(n−½)(1−ρr)^{n−3/2}} · ₂F₁(½,½;n−½;(1+ρr)/2)
function hyp2f1Half(c: number, x: number): number {
  let s = 1, t = 1;
  for (let k = 0; k < 400; k++) {
    t *= ((0.5 + k) * (0.5 + k)) / ((c + k) * (k + 1)) * x;
    s += t;
    if (Math.abs(t) < 1e-12) break;
  }
  return s;
}
const rPdf = (n: number, rho: number) => (r: number) => {
  if (r <= -1 || r >= 1) return 0;
  const lc = Math.log(n - 2) + lgamma(n - 1) - 0.5 * Math.log(2 * Math.PI) - lgamma(n - 0.5);
  return Math.exp(lc + ((n - 1) / 2) * Math.log(1 - rho * rho) + ((n - 4) / 2) * Math.log(1 - r * r) - (n - 1.5) * Math.log(1 - rho * r)) * hyp2f1Half(n - 0.5, (1 + rho * r) / 2);
};
function fisherZ(): string {
  const W = 344, H = 372, n = 20;
  const top: Box = { x: 14, y: 52, w: 316, h: 110, xMin: -1, xMax: 1, yMax: 6 };
  const bot: Box = { x: 14, y: 226, w: 316, h: 100, xMin: -1.2, xMax: 2.2, yMax: 2.05 };
  const f0 = rPdf(n, 0), f8 = rPdf(n, 0.8);
  const g = (f: (r: number) => number) => (z: number) => { const r = Math.tanh(z); return f(r) * (1 - r * r); };
  const z8 = Math.atanh(0.8);
  const svg = `${svgOpen(W, H, '20人の相関係数の分布。rの目盛りではρ=0.8の山が右に詰まって左に裾を引くが、zに変換すると2つの山は同じ幅になる')}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${INK}">r の目盛り</text>
    <text x="2" y="30" font-size="12.4" fill="${SLATE}">20人の r の分布：ρ = 0（灰）と ρ = 0.8（藍）</text>
    ${area(top, f0, -0.99, 0.99, SLATE, 0.18)}${curve(top, f0, SLATE, -0.99, 0.99, 2)}
    ${area(top, f8, -0.2, 0.995, INDIGO, 0.15)}${curve(top, f8, INDIGO, -0.2, 0.995, 2.2)}
    <line x1="${f1(PX(top, 1))}" y1="${top.y}" x2="${f1(PX(top, 1))}" y2="${top.y + top.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${f1(PX(top, 1))}" y="${top.y - 6}" text-anchor="end" font-size="12.4" fill="${ROSE}">上限 1</text>
    <line x1="${f1(PX(top, 0.62))}" y1="${f1(PY(top, 2.7))}" x2="${f1(PX(top, 0.66))}" y2="${f1(PY(top, 0.9))}" stroke="${INDIGO}" stroke-width="1" /><text x="${f1(PX(top, 0.64))}" y="${f1(PY(top, 3.0))}" text-anchor="end" font-size="12.4" fill="${INDIGO}">左に裾を引く</text>
    ${axes(top, [-1, -0.5, 0, 0.5, 1])}
    <text x="2" y="${bot.y - 16}" font-size="12.4" font-weight="700" fill="${INK}">z = ½ log{(1+r)/(1−r)} の目盛り</text>
    ${area(bot, g(f0), -1.2, 1.2, SLATE, 0.18)}${curve(bot, g(f0), SLATE, -1.2, 1.2, 2)}
    ${area(bot, g(f8), -0.2, 2.2, INDIGO, 0.15)}${curve(bot, g(f8), INDIGO, -0.2, 2.2, 2.2)}
    <line x1="${f1(PX(bot, z8))}" y1="${bot.y + 11}" x2="${f1(PX(bot, z8))}" y2="${bot.y + bot.h}" stroke="${INDIGO}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(bot, z8))}" y="${bot.y + 7}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">ρ = 0.8 を変換した値 ${z8.toFixed(3)}</text>
    ${axes(bot, [-1, 0, 1, 2])}
    <text x="${bot.x + bot.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">どちらの山も幅（標準偏差）は 1/√17 ≈ ${(1 / Math.sqrt(n - 3)).toFixed(2)} ほど</text>
  </svg>`;
  const cap = `上：ρ = 0.8 の r は上限1に押しつけられ、幅が狭く左に裾を引きます。下：z に変換すると、2つの山は同じ幅の左右対称に近い形になります。`;
  return fig(svg, cap);
}
function tTail(): string {
  const W = 344, H = 236, k = 9, obs = 5 / (6 / Math.sqrt(10));
  // 全体を描くと2つの曲線が重なって差が見えないので、右の裾（1.5〜4.5）だけを拡大する
  const b: Box = { x: 14, y: 30, w: 316, h: 150, xMin: 1.5, xMax: 4.5, yMax: 0.14 };
  const ft = tPdf(k), fz = (x: number) => normPdf(x);
  const pt = 2 * simpsonInt(ft, obs, 40), pz = 2 * (1 - Phi(obs));
  const svg = `${svgOpen(W, H, '自由度9のt分布と標準正規分布の右の裾を拡大。2.64より右の面積は t の方が大きい')}
    ${area(b, ft, obs, 4.5, ROSE, 0.3)}${area(b, fz, obs, 4.5, SLATE, 0.45)}
    ${curve(b, fz, SLATE, 1.5, 4.5, 1.8, '4 3')}${curve(b, ft, INDIGO, 1.5, 4.5, 2.2)}
    <line x1="${f1(PX(b, obs))}" y1="${b.y + 30}" x2="${f1(PX(b, obs))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, obs) + 4)}" y="${b.y + 40}" font-size="12.4" font-weight="700" fill="${ROSE}">T = ${obs.toFixed(2)}</text>
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${INDIGO}">t(9)：両側 ${pct(pt)}</text>
    <text x="${W - 2}" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="${SLATE}">N(0, 1)（点線・灰）：両側 ${pct(pz)}</text>
    ${axes(b, [1.5, 2, 2.5, 3, 3.5, 4, 4.5])}
    <text x="${b.x + b.w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右の裾だけを拡大（左の裾も同じ形）</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">薬の効果が無いときの T の分布</text>
  </svg>`;
  const cap = `裾を拡大すると、t(9)（藍）は正規分布（灰の点線）より高く、2.64 より右の面積（赤）も正規分布の面積（灰）より大きいことが分かります。`;
  return fig(svg, cap);
}

function fTail(): string {
  const W = 344, H = 226, a = 10, c = 15, obs = 2.0;
  const b: Box = { x: 14, y: 30, w: 316, h: 150, xMin: 0, xMax: 4, yMax: 0.85 };
  const f = fPdf(a, c);
  const p = simpsonInt(f, obs, 60, 2000);
  const svg = `${svgOpen(W, H, 'F(10,15) 分布。2.0より右の面積は約11%')}
    ${area(b, f, obs, 4, ROSE, 0.4)}${curve(b, f, INDIGO, 0.01, 4, 2.2)}
    <line x1="${f1(PX(b, 1))}" y1="${b.y}" x2="${f1(PX(b, 1))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="2 3" />
    <line x1="${f1(PX(b, obs))}" y1="${b.y + 10}" x2="${f1(PX(b, obs))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, obs) + 4)}" y="${b.y + 20}" font-size="12.4" font-weight="700" fill="${ROSE}">観測した比 2.0</text>
    <text x="${f1(PX(b, 2.55))}" y="${f1(PY(b, 0.16))}" font-size="12.4" font-weight="700" fill="${ROSE}">右の面積 ${pct(p)}</text>
    ${axes(b, [0, 1, 2, 3, 4])}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">F(10, 15)：母分散が等しいときの s₁²/s₂² の分布</text>
  </svg>`;
  const cap = `母分散が等しくても、標本分散の比は1（点線）のまわりで大きくばらつきます。赤く塗った部分が、比が2.0以上になる確率です。`;
  return fig(svg, cap);
}

// 1.12：t(9) の左右の裾（|T| > 2.262）を2乗すると、F(1, 9) の右の裾（T² > 5.12）に重なる
function tFold(): string {
  const W = 344, H = 360, k = 9, c = 2.262, c2 = c * c;
  const ft = tPdf(k), ff = fPdf(1, k);
  const pT = 2 * simpsonInt(ft, c, 60, 2000);
  const pF = simpsonInt(ff, c2, 400, 8000);
  let x0 = 0.01;
  while (ff(x0) > 0.41) x0 += 0.005; // 0 の近くは無限に高くなるので、枠の上端から描き始める（上端に張り付いた平らな線にしない）
  const b1: Box = { x: 14, y: 30, w: 316, h: 106, xMin: -4, xMax: 4, yMax: 0.42 };
  const b2: Box = { x: 14, y: 226, w: 316, h: 106, xMin: 0, xMax: 10, yMax: 0.42 };
  const vline = (b: Box, x: number, txt: string, anchor: string) =>
    `<line x1="${f1(PX(b, x))}" y1="${b.y + 18}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, x) + (anchor === 'end' ? -4 : 4))}" y="${b.y + 28}" text-anchor="${anchor}" font-size="12.4" font-weight="700" fill="${ROSE}">${txt}</text>`;
  const svg = `${svgOpen(W, H, '上は自由度9のt分布で、2.262より外側の左右の裾が合わせて5%。2乗すると左右が重なり、下のF(1,9)分布の5.12より右の裾5%になる')}
    <defs><marker id="tf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${INDIGO}">t(9)：左右の裾を合わせて ${pct(pT)}</text>
    ${area(b1, ft, -4, -c, ROSE, 0.7)}${area(b1, ft, c, 4, ROSE, 0.7)}${curve(b1, ft, INDIGO, -4, 4, 2.2)}
    ${vline(b1, -c, '−2.262', 'end')}${vline(b1, c, '2.262', 'start')}
    <text x="${f1(PX(b1, -3.3))}" y="${f1(PY(b1, 0.07))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">${pct(pT / 2)}</text>
    <text x="${f1(PX(b1, 3.3))}" y="${f1(PY(b1, 0.07))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">${pct(pT / 2)}</text>
    ${axes(b1, [-4, -2, 0, 2, 4])}
    <line x1="${W / 2}" y1="164" x2="${W / 2}" y2="194" stroke="${INK}" stroke-width="1.6" marker-end="url(#tf-arrow)" />
    <text x="${W / 2 + 10}" y="176" font-size="12.4" fill="${INK}">2乗する</text>
    <text x="${W / 2 + 10}" y="192" font-size="12.4" fill="${SLATE}">−3 も 3 も 9 になる</text>
    <text x="2" y="210" font-size="12.4" font-weight="700" fill="${AMBER}">F(1, 9)：右の裾 ${pct(pF)}</text>
    ${area(b2, ff, c2, 10, ROSE, 0.7)}${curve(b2, ff, AMBER, x0, 10, 2.2)}
    ${vline(b2, c2, '2.262² = ' + c2.toFixed(2), 'start')}
    <text x="${f1(PX(b2, 7.6))}" y="${f1(PY(b2, 0.08))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">右の裾 ${pct(pF)}</text>
    ${axes(b2, [0, 2, 4, 6, 8, 10])}
  </svg>`;
  const cap = `2乗すると、絶対値が同じ左右の値が同じ1つの値になります。t の左右の裾（合わせて ${pct(pT, 0)}）が重なって、F(1, 9) の右の裾（${pct(pF, 0)}）になります。`;
  return fig(svg, cap);
}
// 1.12：自由度。3人の平均が70点なら、2人の点が分かった時点で3人目は70点に決まる
function dfThree(): string {
  const W = 344, H = 206;
  const b: Box = { x: 74, y: 30, w: 252, h: 124, xMin: 50, xMax: 90, yMax: 1 };
  const mk = 'df3-arrow';
  const rows = [
    { n: '1人目', v: 60, c: INDIGO, t: '60点（差 −10）' },
    { n: '2人目', v: 74, c: INDIGO, t: '74点（差 +4）' },
    { n: '3人目', v: 76, c: ROSE, t: '差は +6 に決まる' },
  ];
  const mx = PX(b, 70);
  const body = rows.map((r, i) => {
    const y = 58 + i * 38, x = PX(b, r.v);
    const arrow = `<line x1="${f1(mx)}" y1="${y}" x2="${f1(x + (r.v < 70 ? 7 : -7))}" y2="${y}" stroke="${r.c}" stroke-width="1.8" marker-end="url(#${i === 2 ? mk + '-r' : mk})" />`;
    const dot = i === 2
      ? `<circle cx="${f1(x)}" cy="${y}" r="6" fill="#fff" stroke="${r.c}" stroke-width="2.2" />`
      : `<circle cx="${f1(x)}" cy="${y}" r="6" fill="${r.c}" />`;
    const lx = r.v < 70 ? x - 10 : mx + 6;
    const anchor = r.v < 70 ? 'end' : 'start';
    return `<text x="4" y="${y + 4}" font-size="12.4" font-weight="700" fill="${r.c}">${r.n}</text>
    ${arrow}${dot}
    <text x="${f1(lx)}" y="${y - 10}" text-anchor="${anchor}" font-size="12.4" fill="${r.c}">${r.t}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '3人の点数の平均が70点のとき、1人目60点と2人目74点が分かると、差の合計が0になるよう3人目の差は+6に決まり76点になる')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INDIGO}" /></marker><marker id="${mk}-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${ROSE}" /></marker></defs>
    <line x1="${f1(mx)}" y1="30" x2="${f1(mx)}" y2="${b.y + b.h}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(mx)}" y="22" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">平均 70</text>
    ${body}
    ${axes(b, [50, 60, 70, 80, 90])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">差の合計は必ず0。自由に動けるのは2人分</text>
  </svg>`;
  const cap = `平均からの差は、足すと必ず0になります。2人分の差（−10 と +4）が決まると、3人目の差は +6 に決まります。`;
  return fig(svg, cap);
}

// 1.12：同じデータを5倍に伸ばしても T は変わらない（σ の大きさに T の分布がよらない）
function tScale(): string {
  const W = 344, H = 286;
  const base = [-4, -2, 0, 3, 4, 5, 8, 10, 12, 14];
  const n = base.length;
  const panel = (top: number, k: number, title: string, color: string, xMin: number, xMax: number, ticks: number[]) => {
    const xs = base.map((v) => v * k);
    const mean = xs.reduce((a, v) => a + v, 0) / n;
    const s = Math.sqrt(xs.reduce((a, v) => a + (v - mean) ** 2, 0) / (n - 1));
    const T = mean / (s / Math.sqrt(n));
    const b: Box = { x: 14, y: top + 30, w: 316, h: 80, xMin, xMax, yMax: 1 };
    const px = (v: number) => f1(PX(b, v));
    const yDot = top + 66, yBr = top + 92;
    return `<text x="2" y="${top + 16}" font-size="12.4" font-weight="700" fill="${color}">${title}</text>
    <text x="${W - 2}" y="${top + 16}" text-anchor="end" font-size="13.2" font-weight="700" fill="${ROSE}">T = ${T.toFixed(2)}</text>
    <line x1="${px(0)}" y1="${top + 36}" x2="${px(0)}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 0) - 4)}" y="${top + 44}" text-anchor="end" font-size="12.4" fill="${SLATE}">μ = 0</text>
    <line x1="${px(mean)}" y1="${top + 36}" x2="${px(mean)}" y2="${b.y + b.h}" stroke="${color}" stroke-width="1.6" />
    <text x="${f1(PX(b, mean) + 4)}" y="${top + 44}" font-size="12.4" font-weight="700" fill="${color}">x̄ = ${num(mean)}</text>
    ${xs.map((v) => `<circle cx="${px(v)}" cy="${yDot}" r="4.5" fill="${color}" fill-opacity="0.75" />`).join('')}
    <line x1="${px(mean)}" y1="${yBr}" x2="${px(mean + s)}" y2="${yBr}" stroke="${INK}" stroke-width="1.6" />
    <line x1="${px(mean + s)}" y1="${yBr - 5}" x2="${px(mean + s)}" y2="${yBr + 5}" stroke="${INK}" stroke-width="1.6" />
    <text x="${f1(PX(b, mean + s) + 5)}" y="${yBr + 4}" font-size="12.4" fill="${INK}">s = ${num(s)}</text>
    ${axes(b, ticks)}`;
  };
  const svg = `${svgOpen(W, H, '上は薬の例の10人のデータで平均5、標準偏差6、T は2.64。下は散らばりが5倍の母集団から取った場合で、データ全体が5倍に伸び、平均25、標準偏差30になるが、T は同じ2.64')}
    ${panel(0, 1, '薬の例の10人（mmHg）', INDIGO, -10, 20, [-10, -5, 0, 5, 10, 15, 20])}
    ${panel(146, 5, '散らばりが5倍の母集団なら', TEAL, -50, 100, [-50, -25, 0, 25, 50, 75, 100])}
  </svg>`;
  const cap = `下の目盛りは上の5倍です。データは全体が5倍に伸びるだけで、同じ形に見えます。平均のずれも s も5倍になるので、比の T は変わりません。`;
  return fig(svg, cap);
}

// 1.21b：乱塊法の配置。4枚の畑（ブロック）それぞれに3つの肥料をくじで1区画ずつ割り当てる
function rcbdLayout(): string {
  const W = 344, H = 250;
  const rows = [
    { name: '畑1', order: ['B', 'A', 'C'], y: { A: 20, B: 23, C: 23 } as Record<string, number>, shade: 0.12 },
    { name: '畑2', order: ['C', 'B', 'A'], y: { A: 26, B: 27, C: 29 } as Record<string, number>, shade: 0.24 },
    { name: '畑3', order: ['A', 'C', 'B'], y: { A: 27, B: 30, C: 33 } as Record<string, number>, shade: 0.36 },
    { name: '畑4', order: ['B', 'C', 'A'], y: { A: 31, B: 34, C: 35 } as Record<string, number>, shade: 0.48 },
  ];
  const col: Record<string, string> = { A: INDIGO, B: AMBER, C: ROSE };
  const x0 = 52, cw = 66, rh = 44, y0 = 30;
  const body = rows.map((r, i) => {
    const y = y0 + i * (rh + 8);
    const mean = (r.y.A + r.y.B + r.y.C) / 3;
    const cells = r.order.map((t, j) => {
      const x = x0 + j * (cw + 4);
      return `<rect x="${x}" y="${y}" width="${cw}" height="${rh}" rx="4" fill="#fff" stroke="${col[t]}" stroke-width="2" />
      <text x="${x + cw / 2}" y="${y + 19}" text-anchor="middle" font-size="14" font-weight="700" fill="${col[t]}">${t}</text>
      <text x="${x + cw / 2}" y="${y + 36}" text-anchor="middle" font-size="12.4" fill="${INK}">${r.y[t]} kg</text>`;
    }).join('');
    return `<rect x="${x0 - 6}" y="${y - 4}" width="${3 * cw + 8 + 12}" height="${rh + 8}" rx="6" fill="${TEAL}" fill-opacity="${r.shade}" />
    <text x="4" y="${y + rh / 2 + 4}" font-size="12.4" font-weight="700" fill="${INK}">${r.name}</text>
    ${cells}
    <text x="${x0 + 3 * (cw + 4) + 14}" y="${y + rh / 2 + 4}" font-size="12.4" fill="${SLATE}">平均 ${num(mean)}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '4枚の畑それぞれを3区画に分け、肥料A・B・Cをくじで1区画ずつ割り当てた配置。下の畑ほど土が良く収量が多い')}
    <text x="4" y="16" font-size="12.4" fill="${SLATE}">色が濃い畑ほど土が良い</text>
    ${body}
  </svg>`;
  const cap = `どの畑にも A・B・C が1つずつ入り、畑の中の並びはくじで決めます。土の良い畑に特定の肥料が集まらないので、畑の違いは肥料の比較に偏りを生みません。`;
  return fig(svg, cap);
}

// 1.21b：同じ12個のデータの平方和を、一元配置とブロック計画で分ける
function rcbdSS(): string {
  const W = 344, H = 228;
  const total = 243.7, x0 = 14, bw = 316;
  const sx = (v: number) => (v / total) * bw;
  const bar = (y: number, parts: { v: number; c: string; t: string }[]) => {
    let x = x0;
    return parts.map((p) => {
      const w = sx(p.v);
      const s = `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="34" fill="${p.c === AMBER ? '#b45309' : p.c}" fill-opacity="0.9" />` +
        (w > 75 ? `<text x="${f1(x + w / 2)}" y="${y + 22}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">${p.t} ${p.v}</text>` : '');
      x += w;
      return s;
    }).join('');
  };
  const e1 = 206.3 + 4.7;
  const svg = `${svgOpen(W, H, '平方和の分け方。畑を無視すると畑の違い206.3が誤差に入り誤差は211.0、畑をブロックにすると誤差は4.7だけになる。肥料の平均平方はどちらも32.7÷2＝16.3で、誤差の平均平方は211.0÷9＝23.4と4.7÷6＝0.78、Fは0.70と21.0')}
    <text x="${x0}" y="18" font-size="12.4" font-weight="700" fill="${INK}">畑を無視した一元配置</text>
    ${bar(26, [{ v: 32.7, c: AMBER, t: '肥料' }, { v: e1, c: SLATE, t: '誤差' }])}
    <text x="${x0}" y="80" font-size="12.4" fill="${SLATE}">肥料 32.7÷2＝16.3、誤差 ${num(e1)}÷9＝23.4 → F＝0.70</text>
    <text x="${x0}" y="122" font-size="12.4" font-weight="700" fill="${INK}">畑をブロックにした二元配置</text>
    ${bar(130, [{ v: 32.7, c: AMBER, t: '肥料' }, { v: 206.3, c: TEAL, t: '畑' }, { v: 4.7, c: SLATE, t: '誤差' }])}
    <line x1="${f1(x0 + bw - sx(4.7) / 2)}" y1="166" x2="${f1(x0 + bw - 10)}" y2="180" stroke="${SLATE}" stroke-width="1" />
    <text x="${x0 + bw}" y="192" text-anchor="end" font-size="12.4" fill="${SLATE}">誤差 4.7</text>
    <text x="${x0}" y="214" font-size="12.4" fill="${SLATE}">肥料 32.7÷2＝16.3、誤差 4.7÷6＝0.78 → F＝21.0</text>
  </svg>`;
  const cap = `棒の長さは平方和で、どちらも合計 243.7 です。肥料の分（橙）は同じなのに、畑を無視すると畑の違い（緑）が誤差（灰）に入ります。÷の右は自由度で、ブロックにすると誤差の自由度は 9 から 6 に減りますが、誤差の平均平方は 23.4 から 0.78 へ約30分の1になります。`;
  return fig(svg, cap);
}

// 1.13：一様分布 U(0,1) から5個とったときの、小さい方から k 番目の値の分布（ベータ分布 Beta(k, 6−k)）
function orderStats(): string {
  const W = 344, H = 250, n = 5;
  const b: Box = { x: 14, y: 30, w: 316, h: 170, xMin: 0, xMax: 1, yMax: 5.2 };
  const coef = (k: number) => Math.exp(lgamma(n + 1) - lgamma(k) - lgamma(n - k + 1));
  const dens = (k: number) => (x: number) => coef(k) * x ** (k - 1) * (1 - x) ** (n - k);
  const set = [
    { k: 1, c: SLATE, x: 0.06, y: 4.3, a: 'start', t: '1番目（最小）' },
    { k: 2, c: TEAL, x: 0.25, y: 2.35, a: 'middle', t: '2番目' },
    { k: 3, c: INDIGO, x: 0.5, y: 2.1, a: 'middle', t: '3番目（中央値）' },
    { k: 4, c: '#b45309', x: 0.75, y: 2.35, a: 'middle', t: '4番目' },
    { k: 5, c: ROSE, x: 0.94, y: 4.3, a: 'end', t: '5番目（最大）' },
  ];
  const svg = `${svgOpen(W, H, '0から1の一様分布から5個とったときの、小さい方から1番目から5番目の値の分布。1番目は0の近く、5番目は1の近くに山があり、3番目の中央値は0.5を中心に左右対称')}
    ${set.map(({ k, c }) => curve(b, dens(k), c, 0.0005, 0.9995, 2)).join('')}
    ${set.map(({ c, x, y, a, t }) => `<text x="${f1(PX(b, x))}" y="${f1(PY(b, y))}" text-anchor="${a}" font-size="12.4" font-weight="700" fill="${c}">${t}</text>`).join('')}
    ${axes(b, [0, 0.2, 0.4, 0.6, 0.8, 1])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝小さい方から k 番目の値</text>
  </svg>`;
  const cap = `5個の値は 0 から 1 をおよそ6等分する位置に並び、k 番目の値の期待値は k/6 です。端の2つ（最小・最大）は端に張りつき、中央値は広がります。`;
  return fig(svg, cap);
}

// ============ 1.13：k 番目の値が x に来るときの3組（n=5, k=3） ============
function orderSplit(): string {
  const W = 344, H = 210;
  const y0 = 92, xL = 20, xR = 324, xx = 172;
  const dots = [
    { x: 62, c: TEAL }, { x: 112, c: TEAL },
    { x: xx, c: INDIGO },
    { x: 236, c: AMBER }, { x: 290, c: AMBER },
  ];
  const svg = `${svgOpen(W, H, '5個のうち3番目の値が x に来るのは、2個が x より小さく、1個が x のあたりにあり、2個が x より大きいとき')}
    <rect x="${xL}" y="${y0 - 34}" width="${xx - 10 - xL}" height="48" rx="6" fill="${TEAL}" fill-opacity="0.08" />
    <rect x="${xx + 10}" y="${y0 - 34}" width="${xR - xx - 10}" height="48" rx="6" fill="${AMBER}" fill-opacity="0.08" />
    <line x1="${xL}" y1="${y0}" x2="${xR}" y2="${y0}" stroke="${SLATE}" stroke-width="1.2" />
    <line x1="${xx}" y1="${y0 - 40}" x2="${xx}" y2="${y0 + 12}" stroke="${INDIGO}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${xx}" y="${y0 - 44}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">x</text>
    ${dots.map(({ x, c }) => `<circle cx="${x}" cy="${y0}" r="7" fill="${c}" />`).join('')}
    <text x="${(xL + xx - 10) / 2}" y="${y0 - 16}" text-anchor="middle" font-size="12.4" fill="${TEAL}">x より小さい</text>
    <text x="${(xx + 10 + xR) / 2}" y="${y0 - 16}" text-anchor="middle" font-size="12.4" fill="#b45309">x より大きい</text>
    <text x="${(xL + xx - 10) / 2}" y="${y0 + 34}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${TEAL}">2個：F(x)²</text>
    <text x="${xx}" y="${y0 + 56}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">1個：f(x)</text>
    <text x="${(xx + 10 + xR) / 2}" y="${y0 + 34}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">2個：{1−F(x)}²</text>
    <text x="${W / 2}" y="${H - 30}" text-anchor="middle" font-size="12.4" fill="${INK}">どの2個・どの1個・どの2個にするかの分け方</text>
    <text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-size="12.4" fill="${INK}">5! ÷ (2! × 1! × 2!) ＝ 30 通り</text>
  </svg>`;
  const cap = `5個のうち3番目（中央値）が x に来るときの例です。3つの組の確率を掛け、分け方の数 30 を掛けたものが密度になります。`;
  return fig(svg, cap);
}

// ============ 1.13：真ん中の密度と中央値のばらつき（分散1の正規分布と一様分布、n=25） ============
function medianSpread(): string {
  const W = 344, H = 340, n = 25, r3 = Math.sqrt(3);
  const top: Box = { x: 14, y: 30, w: 316, h: 96, xMin: -2.6, xMax: 2.6, yMax: 0.46 };
  const bot: Box = { x: 14, y: 196, w: 316, h: 106, xMin: -1.3, xMax: 1.3, yMax: 2.1 };
  const fU = 1 / (2 * r3), fN = normPdf(0);
  const sN = 1 / (2 * Math.sqrt(n) * fN), sU = 1 / (2 * Math.sqrt(n) * fU);
  const uni = (b: Box) => `<polyline points="${f1(PX(b, -2.6))},${f1(PY(b, 0))} ${f1(PX(b, -r3))},${f1(PY(b, 0))} ${f1(PX(b, -r3))},${f1(PY(b, fU))} ${f1(PX(b, r3))},${f1(PY(b, fU))} ${f1(PX(b, r3))},${f1(PY(b, 0))} ${f1(PX(b, 2.6))},${f1(PY(b, 0))}" fill="none" stroke="#b45309" stroke-width="2" />`;
  const svg = `${svgOpen(W, H, '分散が同じ1の正規分布と一様分布。真ん中の密度は正規分布0.40、一様分布0.29。25個の中央値の分布は、正規分布からのほうが細い。点線は25個の平均の分布（標準偏差0.20）')}
    <text x="${top.x}" y="${top.y - 12}" font-size="12.4" font-weight="700" fill="${INK}">元の分布（どちらも平均0・分散1）</text>
    ${curve(top, (x) => normPdf(x), INDIGO)}
    ${uni(top)}
    <circle cx="${f1(PX(top, 0))}" cy="${f1(PY(top, fN))}" r="3.5" fill="${INDIGO}" />
    <circle cx="${f1(PX(top, 0))}" cy="${f1(PY(top, fU))}" r="3.5" fill="#b45309" />
    <text x="${f1(PX(top, 0.12))}" y="${f1(PY(top, fN) - 4)}" font-size="12.4" fill="${INDIGO}">f(m) = 0.40</text>
    <text x="${f1(PX(top, 0))}" y="${f1(PY(top, 0.12))}" text-anchor="middle" font-size="12.4" fill="#b45309">f(m) = 0.29</text>
    <text x="${f1(PX(top, -2.5))}" y="${f1(PY(top, 0.37))}" font-size="12.4" font-weight="700" fill="${INDIGO}">正規</text>
    <text x="${f1(PX(top, 2.5))}" y="${f1(PY(top, 0.37))}" text-anchor="end" font-size="12.4" font-weight="700" fill="#b45309">一様</text>
    ${axes(top, [-2, -1, 0, 1, 2])}
    <text x="${bot.x}" y="${bot.y - 12}" font-size="12.4" font-weight="700" fill="${INK}">25個の中央値 M の分布</text>
    ${curve(bot, (x) => normPdf(x, 0, sN), INDIGO)}
    ${curve(bot, (x) => normPdf(x, 0, sU), '#b45309')}
    ${curve(bot, (x) => normPdf(x, 0, 1 / Math.sqrt(n)), SLATE, bot.xMin, bot.xMax, 1.6, '5 4')}
    <text x="${f1(PX(bot, -1.25))}" y="${f1(PY(bot, 1.85))}" font-size="12.4" fill="${SLATE}">点線＝平均：0.20</text>
    <text x="${f1(PX(bot, 0.3))}" y="${f1(PY(bot, 1.5))}" font-size="12.4" fill="${INDIGO}">正規：標準偏差 ${f2(sN)}</text>
    <text x="${f1(PX(bot, 0.62))}" y="${f1(PY(bot, 0.72))}" font-size="12.4" fill="#b45309">一様：${f2(sU)}</text>
    ${axes(bot, [-1, -0.5, 0, 0.5, 1])}
  </svg>`;
  const cap = `分散は同じでも、真ん中の密度 f(m) が高い正規分布のほうが、中央値の分布は細くなります。f(m) が 0.40 と 0.29 なら、25個の中央値の標準偏差は 0.25 と 0.35 で、どちらも平均の 0.20 より大きくなります。`;
  return fig(svg, cap);
}


// ============ 1.4：分位点関数（CDF を逆に読む） ============
function quantileFn(): string {
  const W = 340, H = 250;
  const b: Box = { x: 34, y: 24, w: 290, h: 150, xMin: 0, xMax: 3.2, yMax: 1.05 };
  const F = (x: number) => 1 - Math.exp(-x);
  const pts = [{ p: 0.25, c: INDIGO }, { p: 0.5, c: TEAL }, { p: 0.75, c: INDIGO }, { p: 0.9, c: ROSE }].map((o) => ({ ...o, x: -Math.log(1 - o.p) }));
  const q1 = pts[0].x, q3 = pts[2].x;
  const svg = `${svgOpen(W, H, '指数分布の累積分布関数を逆に読む。確率0.5から横へ進むと0.69年、確率0.9からだと2.30年')}
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" />
    <line x1="${b.x}" y1="${b.y}" x2="${b.x}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" />
    <text x="${b.x - 6}" y="${f1(PY(b, 1) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">1</text>
    <text x="${b.x - 6}" y="${f1(PY(b, 0) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">0</text>
    ${curve(b, F, AMBER, 0, 3.2, 2.2)}
    ${pts.map(({ p, c, x }) => `
    <line x1="${b.x}" y1="${f1(PY(b, p))}" x2="${f1(PX(b, x))}" y2="${f1(PY(b, p))}" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 3" />
    <line x1="${f1(PX(b, x))}" y1="${f1(PY(b, p))}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 3" />
    <polygon points="${f1(PX(b, x) - 4)},${b.y + b.h - 8} ${f1(PX(b, x) + 4)},${b.y + b.h - 8} ${f1(PX(b, x))},${b.y + b.h - 1}" fill="${c}" />
    <circle cx="${f1(PX(b, x))}" cy="${f1(PY(b, p))}" r="3.2" fill="${c}" />
    <text x="${b.x - 6}" y="${f1(PY(b, p) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${c}">${p}</text>
    <text x="${f1(PX(b, x))}" y="${b.y + b.h + 15}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${c}">${f2(x)}</text>`).join('')}
    <text x="${f1(PX(b, 2.45))}" y="${f1(PY(b, 0.8))}" font-size="12.4" font-weight="700" fill="#b45309">F(x)</text>
    <text x="${f1(PX(b, 0.72) + 6)}" y="${f1(PY(b, 0.5) + 16)}" font-size="12.4" fill="${TEAL}">中央値</text>
    <line x1="${f1(PX(b, q1))}" y1="${b.y + b.h + 24}" x2="${f1(PX(b, q3))}" y2="${b.y + b.h + 24}" stroke="${INDIGO}" stroke-width="2" /><line x1="${f1(PX(b, q1))}" y1="${b.y + b.h + 19}" x2="${f1(PX(b, q1))}" y2="${b.y + b.h + 29}" stroke="${INDIGO}" stroke-width="2" /><line x1="${f1(PX(b, q3))}" y1="${b.y + b.h + 19}" x2="${f1(PX(b, q3))}" y2="${b.y + b.h + 29}" stroke="${INDIGO}" stroke-width="2" />
    <text x="${f1(PX(b, q3) + 6)}" y="${b.y + b.h + 29}" font-size="12.4" font-weight="700" fill="${INDIGO}">四分位範囲 ${f2(q3 - q1)}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 故障までの年数／縦軸 ＝ 確率 F(x)</text>
  </svg>`;
  const cap = `確率 p から横へ進んで曲線に当て、真下の x を読むのが分位点関数です。p ＝ 0.5 なら中央値の ${f2(pts[1].x)} 年、p ＝ 0.9 なら ${f2(pts[3].x)} 年です。p ＝ 0.25 と 0.75 の点（${f2(q1)} 年と ${f2(q3)} 年）が四分位点で、その間に真ん中の50%が入ります。`;
  return fig(svg, cap);
}

// ============ 1.4 節1：棒グラフの幅を細くすると密度の曲線になる（12-08 段落点検 中） ============
function histToPdf(): string {
  const W = 340, m = 170, s = 6, widths = [4, 2, 0.5], ph = 62, gap = 34, top = 44;
  const H = top + widths.length * (ph + gap) + 6;
  const f = (x: number) => normPdf(x, m, s);
  const P = (a: number, z: number) => Phi((z - m) / s) - Phi((a - m) / s);
  const p172 = P(170, 172);
  const panels = widths.map((w, i) => {
    const b: Box = { x: 14, y: top + i * (ph + gap), w: 312, h: ph, xMin: 152, xMax: 188, yMax: 0.075 };
    const n = Math.round(36 / w);
    const rects = Array.from({ length: n }, (_, j) => {
      const a = 152 + j * w, z = a + w, hgt = P(a, z) / w;
      const hot = a >= 170 - 1e-9 && z <= 172 + 1e-9;
      const y = PY(b, hgt);
      return `<rect x="${f1(PX(b, a))}" y="${f1(y)}" width="${f1(PX(b, z) - PX(b, a))}" height="${f1(b.y + b.h - y)}" fill="${hot ? AMBER : INDIGO}" fill-opacity="${hot ? 0.75 : 0.28}" stroke="#fff" stroke-width="${w < 1 ? 0.3 : 0.8}" />`;
    }).join('');
    const hotNote = w <= 2 ? `塗った面積 ＝ ${f2(p172)}` : "";
    return `${rects}${curve(b, f, AMBER, 152, 188, 1.6)}
      <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
      ${[155, 160, 165, 170, 175, 180, 185].map((t) => `<text x="${f1(PX(b, t))}" y="${b.y + b.h + 13}" text-anchor="middle" font-size="11.5" fill="${SLATE}">${t}</text>`).join('')}
      <text x="${b.x}" y="${b.y - 6}" font-size="12.4" font-weight="700" fill="${INDIGO}">幅 ${w}cm</text>
      ${hotNote ? halo(b.x + b.w, b.y - 6, hotNote, "#b45309", { size: 12, anchor: "end" }) : ""}`;
  }).join('');
  const svg = `${svgOpen(W, H, `身長の棒グラフを幅4cm、2cm、0.5cmと細くすると、棒の頭が密度の曲線に重なる。170から172cmの棒の面積の合計は${f2(p172)}`)}
    <text x="${W / 2}" y="13" text-anchor="middle" font-size="12.4" fill="${SLATE}">棒の高さ ＝ その区間に入る確率 ÷ 幅（面積 ＝ 確率）</text>
    ${panels}
  </svg>`;
  const cap = `身長を幅 4cm・2cm・0.5cm の区間に分け、棒の面積がその区間に入る確率になるように描きました。幅を細くするほど棒の頭は曲線 f(x) に重なり、170〜172cm の棒（塗った所）の面積は幅 2cm でも 0.5cm でも ${f2(p172)} です。`;
  return fig(svg, cap);
}

// ============ 1.4 冒頭：平均が同じ60点でも、80点以上の割合が違う（12-08 段落点検 中） ============
const SCORE_SD_A = 20 / 1.2815516; // F(80)=0.9 になる標準偏差（約15.6）
function scoreTwo(): string {
  const W = 340, H = 196, m = 60, sB = 8;
  const b: Box = { x: 14, y: 44, w: 312, h: 108, xMin: 0, xMax: 100, yMax: 0.052 };
  const fA = (x: number) => normPdf(x, m, SCORE_SD_A), fB = (x: number) => normPdf(x, m, sB);
  const pA = 1 - Phi((80 - m) / SCORE_SD_A), pB = 1 - Phi((80 - m) / sB);
  const svg = `${svgOpen(W, H, `平均点が同じ60点の2つの試験。80点以上は試験Aが${pct(pA, 0)}、試験Bが${pct(pB)}`)}
    ${area(b, fA, 80, 100, INDIGO, 0.35)}${area(b, fB, 80, 100, ROSE, 0.6)}
    ${curve(b, fA, INDIGO, 0, 100, 2)}${curve(b, fB, ROSE, 0, 100, 2)}
    <line x1="${f1(PX(b, 60))}" y1="${b.y - 8}" x2="${f1(PX(b, 60))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="4 3" />
    <line x1="${f1(PX(b, 80))}" y1="${b.y + 10}" x2="${f1(PX(b, 80))}" y2="${b.y + b.h}" stroke="${INK}" stroke-width="1.2" />
    ${axes(b, [0, 20, 40, 60, 80, 100])}
    ${halo(PX(b, 60), b.y - 12, '平均はどちらも60点', SLATE, { anchor: 'middle', size: 12 })}
    ${halo(b.x + b.w, PY(b, 0.047), `A：80点以上 ${pct(pA, 0)}`, INDIGO, { size: 12, bold: true, anchor: "end" })}
    ${halo(b.x + b.w, PY(b, 0.039), `B：80点以上 ${pct(pB)}`, ROSE, { size: 12, bold: true, anchor: "end" })}
    ${halo(PX(b, 29), PY(b, 0.018), 'A', INDIGO, { size: 12.4, bold: true })}
    ${halo(PX(b, 53), PY(b, 0.044), 'B', ROSE, { size: 12.4, bold: true, anchor: 'end' })}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 得点（説明のための架空の2つの試験）</text>
  </svg>`;
  const cap = `平均点はどちらも60点ですが、80点より右の面積（80点以上の割合）は A が約 ${pct(pA, 0)}、B が約 ${pct(pB)} です。`;
  return fig(svg, cap);
}

// ============ 1.4 節2：CDF の高さの差が区間の確率（12-08 段落点検 高） ============
function scoreCdf(): string {
  const W = 340, H = 300, m = 60, s = SCORE_SD_A;
  const f = (x: number) => normPdf(x, m, s), F = (x: number) => Phi((x - m) / s);
  const u: Box = { x: 34, y: 26, w: 290, h: 80, xMin: 0, xMax: 100, yMax: 0.028 };
  const l: Box = { x: 34, y: 150, w: 290, h: 110, xMin: 0, xMax: 100, yMax: 1.05 };
  const F60 = F(60), F80 = F(80);
  const svg = `${svgOpen(W, H, `試験Aの得点。上は密度で60から80点の面積${f1(F80 - F60)}、下はCDFでF(60)=${f1(F60)}、F(80)=${f1(F80)}、高さの差${f1(F80 - F60)}。80点より上は残り${f1(1 - F80)}`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">上：密度 f(x)（面積 ＝ 確率）</text>
    ${area(u, f, 60, 80, AMBER, 0.55)}${area(u, f, 80, 100, ROSE, 0.4)}${curve(u, f, INDIGO, 0, 100, 2)}
    ${axes(u, [0, 20, 40, 60, 80, 100])}
    ${halo(PX(u, 70), PY(u, 0.008), `${f1(F80 - F60)}`, '#b45309', { anchor: 'middle', bold: true, size: 12.4 })}
    ${halo(PX(u, 86), PY(u, 0.013), `${f1(1 - F80)}`, ROSE, { bold: true, size: 12.4 })}
    <text x="4" y="${l.y - 14}" font-size="12.4" font-weight="700" fill="${INK}">下：CDF F(x)（高さ ＝ x 以下の確率）</text>
    <line x1="${l.x}" y1="${l.y}" x2="${l.x}" y2="${l.y + l.h}" stroke="${SLATE}" />
    ${[0, 0.5, 0.9, 1].map((v) => `<text x="${l.x - 5}" y="${f1(PY(l, v) + 4)}" text-anchor="end" font-size="12" fill="${v === 0.9 ? ROSE : SLATE}">${v}</text><line x1="${l.x}" y1="${f1(PY(l, v))}" x2="${l.x + l.w}" y2="${f1(PY(l, v))}" stroke="${SLATE}" stroke-opacity="0.18" />`).join('')}
    ${curve(l, F, INDIGO, 0, 100, 2.2)}
    ${axes(l, [0, 20, 40, 60, 80, 100])}
    ${[60, 80].map((x) => `<line x1="${f1(PX(l, x))}" y1="${f1(PY(l, 0))}" x2="${f1(PX(l, x))}" y2="${f1(PY(l, F(x)))}" stroke="${SLATE}" stroke-dasharray="3 3" /><circle cx="${f1(PX(l, x))}" cy="${f1(PY(l, F(x)))}" r="3.4" fill="${INDIGO}" />`).join('')}
    <line x1="${f1(PX(l, 60))}" y1="${f1(PY(l, F60))}" x2="${f1(PX(l, 80))}" y2="${f1(PY(l, F60))}" stroke="${SLATE}" stroke-dasharray="3 3" />
    <line x1="${f1(PX(l, 82))}" y1="${f1(PY(l, F60))}" x2="${f1(PX(l, 82))}" y2="${f1(PY(l, F80))}" stroke="#b45309" stroke-width="2.4" />
    ${halo(PX(l, 84), PY(l, (F60 + F80) / 2) + 4, `差 ${f1(F80 - F60)}`, "#b45309", { bold: true, size: 12 })}
    <line x1="${f1(PX(l, 97))}" y1="${f1(PY(l, F80))}" x2="${f1(PX(l, 97))}" y2="${f1(PY(l, 1))}" stroke="${ROSE}" stroke-width="2.4" />
    ${halo(PX(l, 95), PY(l, 1) - 4, `残り ${f1(1 - F80)}`, ROSE, { anchor: 'end', bold: true, size: 12 })}
    ${halo(PX(l, 2), PY(l, 0.08), '左端は0', SLATE, { size: 11.5 })}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸 ＝ 得点（試験A）　F は下がらずに 0 から 1 へ</text>
  </svg>`;
  const cap = `試験Aの得点です。下の CDF で F(80) ＝ ${f1(F80)}（80点以下が90%）、残りの ${f1(1 - F80)} が80点より上です。60〜80点の確率は高さの差 ${f1(F80)} − ${f1(F60)} ＝ ${f1(F80 - F60)} で、上の密度の塗った面積と同じです。`;
  return fig(svg, cap);
}

// ============ 1.4 節1：端点を含むか（連続は変わらない・離散は変わる）（12-08 段落点検 中） ============
function endpoints(): string {
  const W = 340, H = 190, m = 170, s = 6;
  const f = (x: number) => normPdf(x, m, s);
  const p = Phi((172 - m) / s) - Phi((170 - m) / s);
  const L: Box = { x: 18, y: 40, w: 140, h: 100, xMin: 160, xMax: 180, yMax: 0.075 };
  const R: Box = { x: 186, y: 40, w: 146, h: 100, xMin: 0.4, xMax: 6.6, yMax: 0.25 };
  const ks = [1, 2, 3, 4, 5, 6];
  const bw = (PX(R, 1) - PX(R, 0)) * 0.7;
  const rbars = ks.map((k) => {
    const inner = k === 3, edge = k === 2 || k === 4;
    const col = inner ? INDIGO : edge ? ROSE : SLATE;
    const y = PY(R, 1 / 6);
    return `<rect x="${f1(PX(R, k) - bw / 2)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(R.y + R.h - y)}" fill="${col}" fill-opacity="${inner || edge ? 0.75 : 0.18}" />`;
  }).join('');
  const svg = `${svgOpen(W, H, `連続型：170と172の縦線は幅0で面積0なので、端を含んでも含まなくても確率は${f2(p)}。離散型：サイコロで2以上4以下は3本で3/6、2より大きく4より小さいは1本で1/6`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">連続型（身長）</text>
    <text x="4" y="30" font-size="12" fill="#b45309">端を含んでも含まなくても ${f2(p)}</text>
    ${area(L, f, 170, 172, AMBER, 0.55)}${curve(L, f, AMBER, 160, 180, 1.8)}
    ${[170, 172].map((x) => `<line x1="${f1(PX(L, x))}" y1="${f1(PY(L, 0))}" x2="${f1(PX(L, x))}" y2="${f1(PY(L, f(x)))}" stroke="${ROSE}" stroke-width="1.4" />`).join('')}
    ${halo(PX(L, 173), PY(L, 0.068), '端の線：幅0＝面積0', ROSE, { size: 11.5 })}
    ${axes(L, [160, 170, 180])}
    <text x="${R.x}" y="14" font-size="12.4" font-weight="700" fill="${INK}">離散型（サイコロ）</text>
    <text x="${R.x}" y="30" font-size="12" fill="${INK}">端の棒も確率 1/6 を持つ</text>
    ${rbars}
    ${axes(R, ks)}
    <text x="${R.x}" y="${H - 22}" font-size="12" fill="${ROSE}">2≦X≦4：赤青3本＝3/6</text>
    <text x="${R.x}" y="${H - 6}" font-size="12" fill="${INDIGO}">2＜X＜4：青1本＝1/6</text>
  </svg>`;
  const cap = `左：連続型では1点は幅0の線なので面積（確率）が0です。170〜172cm の確率は端を含んでも含まなくても ${f2(p)} です。右：離散型では端の目 2 と 4 にも確率 1/6 があるので、含むかどうかで 3/6 と 1/6 に変わります。`;
  return fig(svg, cap);
}

// ============ 1.4 節2：離散の分位点（階段）と上側 α 点（12-08 段落点検 高） ============
function quantileStep(): string {
  const W = 340, H = 352;
  // 上：サイコロの CDF（階段）
  const t: Box = { x: 34, y: 34, w: 290, h: 130, xMin: 0, xMax: 7, yMax: 1.05 };
  const F = (x: number) => Math.max(0, Math.min(6, Math.floor(x))) / 6;
  const steps = Array.from({ length: 7 }, (_, k) => {
    const y = PY(t, k / 6), x1 = PX(t, Math.max(k, 0)), x2 = PX(t, k === 6 ? 7 : k + 1);
    const seg = `<line x1="${f1(k === 0 ? PX(t, 0) : x1)}" y1="${f1(y)}" x2="${f1(x2)}" y2="${f1(y)}" stroke="${INDIGO}" stroke-width="2.4" />`;
    const dot = k >= 1 ? `<circle cx="${f1(x1)}" cy="${f1(y)}" r="3" fill="${INDIGO}" />` : '';
    const rise = k >= 1 ? `<line x1="${f1(x1)}" y1="${f1(PY(t, (k - 1) / 6))}" x2="${f1(x1)}" y2="${f1(y)}" stroke="${INDIGO}" stroke-width="1" stroke-dasharray="2 2" />` : '';
    return seg + rise + dot;
  }).join('');
  const hline = (p: number, xq: number, c: string, lab: string, dy: number) => `
    <line x1="${t.x}" y1="${f1(PY(t, p))}" x2="${f1(PX(t, xq))}" y2="${f1(PY(t, p))}" stroke="${c}" stroke-width="1.6" stroke-dasharray="5 3" />
    <line x1="${f1(PX(t, xq))}" y1="${f1(PY(t, p))}" x2="${f1(PX(t, xq))}" y2="${t.y + t.h}" stroke="${c}" stroke-width="1.4" stroke-dasharray="5 3" />
    <text x="${t.x - 5}" y="${f1(PY(t, p) + 4)}" text-anchor="end" font-size="12" font-weight="700" fill="${c}">${p}</text>
    ${halo(PX(t, 0.12), PY(t, p) + dy, lab, c, { size: 12 })}`;
  // 下：指数分布の密度と右の面積 α
  const a = 0.1, q = -Math.log(a);
  const bb: Box = { x: 34, y: 232, w: 290, h: 80, xMin: 0, xMax: 4, yMax: 1.05 };
  const g = (x: number) => Math.exp(-x);
  const svg = `${svgOpen(W, H, `上：サイコロの累積分布関数は階段。p＝0.5 は段の高さにちょうど当たり分位点は3、p＝0.6 は段の間の縦の部分に当たり F(x)≧0.6 となる最小の x＝4。下：指数分布で右の面積が0.1になる点が上側10%点＝Q(0.9)≈${f2(q)}`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">離散型（サイコロの目）：CDF は階段</text>
    <line x1="${t.x}" y1="${t.y + t.h}" x2="${t.x + t.w}" y2="${t.y + t.h}" stroke="${SLATE}" />
    <line x1="${t.x}" y1="${t.y}" x2="${t.x}" y2="${t.y + t.h}" stroke="${SLATE}" />
    ${[1, 2, 3, 4, 5, 6].map((k) => `<text x="${f1(PX(t, k))}" y="${t.y + t.h + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${k}</text>`).join('')}
    <text x="${t.x - 5}" y="${f1(PY(t, 1) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">1</text>
    ${steps}
    ${hline(0.5, 3, TEAL, '3≦x＜4 → 最小の 3', 15)}
    ${hline(0.6, 4, ROSE, '段の間 → 4', -6)}
    ${halo(PX(t, 0.12), PY(t, 0.9), "F(3)＝0.5 ＜ 0.6 ≦ F(4)＝0.67", ROSE, { size: 11.5 })}
    <text x="4" y="${bb.y - 22}" font-size="12.4" font-weight="700" fill="${INK}">上側 α 点（α＝${a}、指数分布の密度）</text>
    ${area(bb, g, q, 4, ROSE, 0.45)}
    ${area(bb, g, 0, q, SLATE, 0.12)}
    ${curve(bb, g, AMBER, 0, 4, 2)}
    ${axes(bb, [0, 1, 2, 3, 4])}
    <line x1="${f1(PX(bb, q))}" y1="${f1(PY(bb, 0))}" x2="${f1(PX(bb, q))}" y2="${f1(PY(bb, 0.62))}" stroke="${ROSE}" stroke-width="1.4" />
    ${halo(PX(bb, q) + 5, PY(bb, 0.52), `Q(0.9) ≈ ${f2(q)}`, ROSE, { bold: true, size: 12 })}
    ${halo(PX(bb, q) + 22, PY(bb, 0.16), `右の面積 α＝${a}`, ROSE, { size: 12 })}
    ${halo(PX(bb, 0.15), PY(bb, 0.08), `左の面積 ${1 - a}`, SLATE, { size: 12 })}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">上側 α 点 ＝ 下側 (1−α) 点 ＝ Q(1−α)</text>
  </svg>`;
  const cap = `上：サイコロの目の CDF。p ＝ 0.6 の横線は段と段の間に当たり、F(x) ＝ 0.6 となる x はありません。F(x) ≧ 0.6 を初めて満たす 4 が分位点です。下：右に面積 ${a} を残す点が上側 ${a * 100}% 点で、左の面積が ${1 - a} なので Q(0.9) ≈ ${f2(q)} です。`;
  return fig(svg, cap);
}

// ============ 1.15：n−1 で割る理由（データ自身の平均からのずれは小さい） ============
function nMinus1(): string {
  const W = 340, H = 246, xs = [11, 12, 13, 14, 15], mu = 10, xbar = 13;
  const b: Box = { x: 20, y: 0, w: 300, h: 210, xMin: 9, xMax: 16, yMax: 1 };
  const ss = (c: number) => xs.reduce((s, x) => s + (x - c) ** 2, 0);
  const rows = (c: number, y0: number, col: string) => xs.map((x, i) => {
    const y = y0 + i * 12;
    return `<line x1="${f1(PX(b, c))}" y1="${y}" x2="${f1(PX(b, x))}" y2="${y}" stroke="${col}" stroke-width="2" stroke-opacity="0.55" /><circle cx="${f1(PX(b, x))}" cy="${y}" r="3.6" fill="${INK}" />`;
  }).join('');
  const vline = (c: number, y1: number, y2: number, col: string) => `<line x1="${f1(PX(b, c))}" y1="${y1}" x2="${f1(PX(b, c))}" y2="${y2}" stroke="${col}" stroke-width="1.5" stroke-dasharray="4 3" />`;
  const svg = `${svgOpen(W, H, '5個のデータを真の平均10から測るとずれの2乗の和は55、データ自身の平均13から測ると10')}
    <text x="4" y="18" font-size="12.4" font-weight="700" fill="${ROSE}">真の平均 μ ＝ ${mu} から：2乗の和 ${ss(mu)}</text>
    ${vline(mu, 28, 92, ROSE)}${rows(mu, 36, ROSE)}
    <text x="4" y="118" font-size="12.4" font-weight="700" fill="${INDIGO}">標本平均 x̄ ＝ ${xbar} から：2乗の和 ${ss(xbar)}</text>
    ${vline(xbar, 128, 192, INDIGO)}${rows(xbar, 136, INDIGO)}
    ${axes(b, [9, 10, 11, 12, 13, 14, 15, 16])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">差 ${ss(mu) - ss(xbar)} ＝ 5 ×（13 − 10）² ＝ n(x̄ − μ)²</text>
  </svg>`;
  const cap = `5個のデータ（11〜15）のずれを、上は真の平均 μ ＝ 10 から、下はデータ自身の平均 x̄ ＝ 13 から測りました。`;
  return fig(svg, cap);
}

// ============ 1.16：標本平均の95%が入る範囲（σ 既知・身長の例） ============
function ciZ(): string {
  const W = 340, H = 226, se = 6 / Math.sqrt(10), m = 1.96 * se;
  const b: Box = { x: 14, y: 34, w: 312, h: 140, xMin: -6.5, xMax: 6.5, yMax: 0.24 };
  const f = (x: number) => normPdf(x, 0, se);
  const base = b.y + b.h;
  const tick = (x: number, t: string, c: string) => `<line x1="${f1(PX(b, x))}" y1="${base}" x2="${f1(PX(b, x))}" y2="${base + 4}" stroke="${c}" stroke-width="1.2" /><text x="${f1(PX(b, x))}" y="${base + 17}" text-anchor="middle" font-size="12.4" fill="${c}">${t}</text>`;
  const svg = `${svgOpen(W, H, '10人の平均の分布。本当の効果から上下3.72mmHgの内側に95%が入り、外側は左右2.5%ずつ')}
    ${area(b, f, -m, m, INDIGO, 0.22)}${area(b, f, -6.5, -m, ROSE, 0.45)}${area(b, f, m, 6.5, ROSE, 0.45)}
    ${curve(b, f, INDIGO, -6.5, 6.5, 2.2)}
    <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" stroke-width="1" />
    ${[-m, m].map((x) => `<line x1="${f1(PX(b, x))}" y1="${f1(PY(b, f(x)) - 14)}" x2="${f1(PX(b, x))}" y2="${base}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />`).join('')}
    ${tick(-m, 'μ − 3.72', ROSE)}${tick(0, 'μ', INK)}${tick(m, 'μ ＋ 3.72', ROSE)}
    <text x="${f1(PX(b, 0))}" y="${f1(PY(b, 0.07))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">95%</text>
    <text x="${f1(PX(b, -5.2))}" y="${f1(PY(b, 0.04))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">2.5%</text>
    <text x="${f1(PX(b, 5.2))}" y="${f1(PY(b, 0.04))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">2.5%</text>
    <text x="${W / 2}" y="16" text-anchor="middle" font-size="12.4" fill="${SLATE}">10人の平均 X̄ の分布（標準誤差 6/√10 ≈ 1.90 mmHg）</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">3.72 ＝ 倍率 1.96 × 標準誤差 1.90</text>
  </svg>`;
  const cap = `薄い青の真ん中の部分が、両側の2.5%ずつを除いた95%の範囲です。`;
  return fig(svg, cap);
}


// ============ 1.16（12-10 段落点検）：X̄ の帯と、x̄ から引いた横線が μ に届くか ============
function ciFlip(): string {
  const W = 344, H = 232, mu = 4, m = 1.96 * 6 / Math.sqrt(10);
  const P = plane({ x0: 14, y0: 30, w: 316, h: 140, xMin: -2, xMax: 13, yMin: 0, yMax: 1 });
  const rows = [{ x: 5, y: 0.78, c: INDIGO, s: '手元の x̄ = 5：μ に届く' }, { x: 2, y: 0.5, c: TEAL, s: 'x̄ = 2：届く' }, { x: 9, y: 0.22, c: ROSE, s: 'x̄ = 9（帯の外）：届かない' }];
  const svg = `${svgOpen(W, H, `仮に μ = 4 なら X̄ の95%は ${f2(mu - m)}〜${f2(mu + m)} の帯に入る。帯の中の x̄ = 5 と 2 から左右に3.72の横線を引くと μ に届き、帯の外の 9 からは届かない`)}
    <rect x="${f1(P.X(mu - m))}" y="30" width="${f1(P.X(mu + m) - P.X(mu - m))}" height="140" fill="${INDIGO}" fill-opacity="0.1" />
    <line x1="${f1(P.X(mu))}" y1="26" x2="${f1(P.X(mu))}" y2="170" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${halo(P.X(mu), 22, 'μ = 4（仮）', ROSE, { anchor: 'middle', bold: true })}
    ${rows.map((r) => `<line x1="${f1(P.X(r.x - m))}" y1="${f1(P.Y(r.y))}" x2="${f1(P.X(r.x + m))}" y2="${f1(P.Y(r.y))}" stroke="${r.c}" stroke-width="3" />
      <circle cx="${f1(P.X(r.x))}" cy="${f1(P.Y(r.y))}" r="4.5" fill="${r.c}" />
      ${halo(P.X(r.x), P.Y(r.y) - 9, r.s, r.c, { anchor: 'middle', bold: true })}`).join('')}
    ${P.xAxis([-2, 0, 2, 4, 6, 8, 10, 12], 4)}
    ${footLines(W, H, [{ s: '薄い青の帯＝μ ± 3.72（X̄ の95%が入る）' }, { s: '点＝x̄、横線＝x̄ ± 3.72' }])}
  </svg>`;
  const cap = `薄い青の帯の中の点から引いた横線だけが、μ に届きます。`;
  return fig(svg, cap);
}

// ============ 1.16（12-10）：区間を物差しと並べる（冒頭は2本、第4節は4本） ============
function ciRuler(withAnswer: boolean): string {
  const W = 344, rowsAll = [
    { a: 4, z: 6, c: TEAL, s: '4〜6：頼れる' },
    { a: -2, z: 12, c: AMBER, s: '−2〜12：0 をまたぐ' },
    ...(withAnswer ? [{ a: 1.28, z: 8.72, c: SLATE, s: 'σ が分かるとき 1.28〜8.72' }, { a: 0.71, z: 9.29, c: INDIGO, s: '今回 0.71〜9.29' }] : []),
  ];
  const H = 70 + rowsAll.length * 38;
  const top = 34, bottom = top + rowsAll.length * 38;
  const P = plane({ x0: 16, y0: top, w: 314, h: bottom - top, xMin: -4, xMax: 14, yMin: 0, yMax: 1 });
  const svg = `${svgOpen(W, H, withAnswer ? '冒頭の物差し 4〜6 と −2〜12 に、σ が分かるときの 1.28〜8.72 と今回の 0.71〜9.29 を並べた。今回の区間は0の右にあり、4〜6より広い' : '効果の範囲が4〜6なら0の右に収まり、−2〜12なら0をまたぐ。どちらも真ん中は5')}
    <line x1="${f1(P.X(0))}" y1="${top - 6}" x2="${f1(P.X(0))}" y2="${bottom}" stroke="${INK}" stroke-width="2.2" />
    ${halo(P.X(0), top - 12, '0＝効果なし', INK, { anchor: 'middle', bold: true })}
    ${rowsAll.map((r, i) => { const y = top + 26 + i * 38; return `<line x1="${f1(P.X(r.a))}" y1="${y}" x2="${f1(P.X(r.z))}" y2="${y}" stroke="${r.c}" stroke-width="4" stroke-linecap="round" />
      <circle cx="${f1(P.X((r.a + r.z) / 2))}" cy="${y}" r="3.5" fill="#fff" stroke="${r.c}" stroke-width="1.6" />
      ${halo(P.X((r.a + r.z) / 2), y - 9, r.s, r.c, { anchor: 'middle', bold: true })}`; }).join('')}
    ${P.xAxis([-4, -2, 0, 2, 4, 6, 8, 10, 12, 14])}
    ${footLines(W, H, [{ s: '横軸＝血圧が下がった量（mmHg）、白丸＝区間の真ん中' }])}
  </svg>`;
  const cap = withAnswer
    ? `今回の区間は0の右に収まりますが、4〜6よりずっと広く、σ が分かるときより少し広くなっています。`
    : `どちらも真ん中は5ですが、下の区間は0の線をまたぎます。`;
  return fig(svg, cap);
}

// ============ 1.16（12-10）：90%・95%・99% の中央を入れ子に塗り、倍率を比べる ============
function zLevels(): string {
  const W = 344, H = 250;
  const b: Box = { x: 14, y: 64, w: 316, h: 120, xMin: -3.2, xMax: 3.2, yMax: 0.42 };
  const f = (x: number) => normPdf(x);
  const base = b.y + b.h;
  const pts = [{ z: 1.645, s: '1.645', c: INDIGO, row: 0 }, { z: 1.96, s: '1.96', c: TEAL, row: 1 }, { z: 2.576, s: '2.576', c: AMBER, row: 2 }];
  const svg = `${svgOpen(W, H, '標準正規分布の中央90%・95%・99%を入れ子に塗った。右端の倍率は1.645、1.96、2.576')}
    ${area(b, f, -1.645, 1.645, INDIGO, 0.22)}${[[-1.96, -1.645], [1.645, 1.96]].map(([u, v]) => area(b, f, u, v, TEAL, 0.4)).join('')}${[[-2.576, -1.96], [1.96, 2.576]].map(([u, v]) => area(b, f, u, v, AMBER, 0.4)).join('')}
    ${curve(b, f, INK, -3.2, 3.2, 1.8)}
    <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" stroke-width="1" />
    ${pts.map((p) => `<line x1="${f1(PX(b, p.z))}" y1="${f1(PY(b, f(p.z)))}" x2="${f1(PX(b, p.z))}" y2="${base + 4 + p.row * 15}" stroke="${p.c}" stroke-width="1.3" />
      <line x1="${f1(PX(b, -p.z))}" y1="${f1(PY(b, f(p.z)))}" x2="${f1(PX(b, -p.z))}" y2="${base + 4}" stroke="${p.c}" stroke-width="1.3" />
      <text x="${f1(PX(b, p.z) + (p.row === 2 ? 3 : -3))}" y="${base + 13 + p.row * 15}"${p.row === 2 ? '' : ' text-anchor="end"'} font-size="12.4" font-weight="700" fill="${p.c}">${p.s}</text>`).join('')}
    <text x="${f1(PX(b, -0.05))}" y="${base + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">0</text>
    ${[{ s: '中央90%：倍率 1.645（右に5%）', c: INDIGO }, { s: '中央95%：倍率 1.96（右に2.5%）', c: TEAL }, { s: '中央99%：倍率 2.576（右に0.5%）', c: AMBER }].map((l, i) => `<rect x="4" y="${6 + i * 17}" width="11" height="11" fill="${l.c}" fill-opacity="0.5" /><text x="20" y="${16 + i * 17}" font-size="12.4" fill="${l.c}" font-weight="700">${l.s}</text>`).join('')}
  </svg>`;
  const cap = `95%は青と緑、99%は青・緑・橙を合わせた範囲です。中央を広くとるほど右に残る面積 α/2 が小さくなり、倍率は大きくなります。`;
  return fig(svg, cap);
}

// ============ 1.16（12-10）：一人ひとりの散らばりと、10人の平均の散らばり（仮に μ = 4） ============
function ciIndiv(): string {
  const W = 344, H = 236, mu = 4, se = 6 / Math.sqrt(10), m = 1.96 * se;
  const b: Box = { x: 14, y: 30, w: 316, h: 130, xMin: -10, xMax: 18, yMax: 0.23 };
  const fi = (x: number) => normPdf(x, mu, 6), fm = (x: number) => normPdf(x, mu, se);
  const base = b.y + b.h;
  const svg = `${svgOpen(W, H, '仮に μ = 4 として、一人ひとりの下がり方 N(4, 6²) は約 −8〜16 に散らばり、10人の平均は 4 ± 3.72 に収まる')}
    ${area(b, fi, mu - 11.76, mu + 11.76, AMBER, 0.2)}${curve(b, fi, AMBER, -10, 18, 2)}
    ${area(b, fm, mu - m, mu + m, INDIGO, 0.25)}${curve(b, fm, INDIGO, -10, 18, 2.2)}
    <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" stroke-width="1" />
    <line x1="${f1(PX(b, mu - 11.76))}" y1="${base + 22}" x2="${f1(PX(b, mu + 11.76))}" y2="${base + 22}" stroke="${AMBER}" stroke-width="3" />
    <line x1="${f1(PX(b, mu - m))}" y1="${base + 34}" x2="${f1(PX(b, mu + m))}" y2="${base + 34}" stroke="${INDIGO}" stroke-width="3" />
    ${halo(PX(b, mu + 5), PY(b, 0.2), '10人の平均 X̄', INDIGO, { bold: true })}
    ${halo(PX(b, mu + 7), PY(b, 0.06), '一人ひとり', AMBER, { bold: true })}
    ${[-8, -4, 0, 4, 8, 12, 16].map((t) => `<text x="${f1(PX(b, t))}" y="${base + 13}" text-anchor="middle" font-size="12" fill="${t === mu ? ROSE : SLATE}">${t}</text>`).join('')}
    ${footLines(W, H, [{ s: '橙の線＝4 ± 12（一人ひとりの約95%）', color: AMBER }, { s: '青の線＝4 ± 3.72（平均の95%）', color: INDIGO }])}
  </svg>`;
  const cap = `仮に μ = 4 としたときの2つの散らばりです。平均の95%が入る幅（青）は、一人ひとりの範囲（橙）の3分の1もありません。`;
  return fig(svg, cap);
}

// ============ 1.16（12-10）：人数を増やすと片側の幅がどう縮むか ============
function ciNWidth(): string {
  const W = 344, H = 232;
  const P = plane({ x0: 36, y0: 20, w: 292, h: 150, xMin: 0, xMax: 160, yMin: 0, yMax: 5 });
  const w = (n: number) => 1.96 * 6 / Math.sqrt(n);
  const marks = [10, 40, 139];
  const svg = `${svgOpen(W, H, '片側の幅 1.96×6/√n。10人で3.72、40人で1.86、139人で1.00')}
    ${P.yTicks([0, 1, 2, 3, 4])}
    <line x1="${P.X(0)}" y1="${f1(P.Y(1))}" x2="${P.X(160)}" y2="${f1(P.Y(1))}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    ${halo(P.X(14), P.Y(1) + 15, '目標：片側の幅 1', ROSE, { bold: true })}
    ${P.line(w, INDIGO, 2.2, 8, 160)}
    ${marks.map((n) => `<circle cx="${f1(P.X(n))}" cy="${f1(P.Y(w(n)))}" r="4.5" fill="${INDIGO}" />${halo(P.X(n) + (n === 139 ? -4 : 7), P.Y(w(n)) + (n === 139 ? 17 : -8), `${n}人：${f2(w(n))}`, INDIGO, { anchor: n === 139 ? 'end' : 'start', bold: true })}`).join('')}
    ${[{ n: 10, k: 2.262 }, { n: 40, k: 2.023 }].map((t) => { const v = t.k * 6 / Math.sqrt(t.n); return `<circle cx="${f1(P.X(t.n))}" cy="${f1(P.Y(v))}" r="5" fill="none" stroke="${AMBER}" stroke-width="2" />${halo(P.X(t.n) + (t.n === 40 ? -8 : -2), P.Y(v) + (t.n === 40 ? 18 : -10), `t：${f2(v)}`, AMBER, { bold: true, anchor: t.n === 40 ? 'end' : 'start' })}`; }).join('')}
    ${P.xAxis([0, 20, 40, 60, 80, 100, 120, 140, 160])}
    ${footLines(W, H, [{ s: '横軸＝人数 n、縦軸＝片側の幅（青＝1.96 × 6/√n）' }])}
  </svg>`;
  const cap = `青の点と曲線は倍率を1.96で近似した片側の幅、橙の丸は t の倍率で計算した幅です。10人から40人へ4倍にしても幅は半分にしかならず、1まで縮めるには139人が要ります。`;
  return fig(svg, cap);
}

// ============ 1.16（12-10）：自由度を増やすと t の倍率が 1.96 に近づく ============
function tDf(): string {
  const W = 344, H = 226;
  const P = plane({ x0: 40, y0: 20, w: 288, h: 140, xMin: 0, xMax: 52, yMin: 1.7, yMax: 3.3 });
  // 右に2.5%を残す点を、密度の数値積分と二分法で求める
  const upper = (k: number) => {
    const f = tPdf(k), tail = (c: number) => { let s = 0; const N = 4000, z = c + 60, h = (z - c) / N; for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * f(c + i * h); return (s * h) / 3; };
    let a = 1.9, z = 5; for (let i = 0; i < 40; i++) { const m = (a + z) / 2; if (tail(m) > 0.025) a = m; else z = m; } return (a + z) / 2;
  };
  const ks = Array.from({ length: 47 }, (_, i) => i + 4), marks = [4, 9, 24, 49];
  const val = new Map(ks.map((k) => [k, upper(k)]));
  const svg = `${svgOpen(W, H, `自由度と t の倍率。自由度4で${val.get(4)!.toFixed(3)}、9で${val.get(9)!.toFixed(3)}、24で${val.get(24)!.toFixed(3)}、49で${val.get(49)!.toFixed(3)}と、1.96に近づく`)}
    ${P.yTicks([2, 2.5, 3])}
    <line x1="${P.X(0)}" y1="${f1(P.Y(1.96))}" x2="${P.X(52)}" y2="${f1(P.Y(1.96))}" stroke="${SLATE}" stroke-width="1.3" stroke-dasharray="4 3" />
    ${halo(P.X(51), P.Y(1.96) - 22, '正規分布の 1.96', SLATE, { anchor: 'end', bold: true })}
    ${ks.filter((k) => !marks.includes(k)).map((k) => `<circle cx="${f1(P.X(k))}" cy="${f1(P.Y(val.get(k)!))}" r="1.8" fill="${INDIGO}" fill-opacity="0.45" />`).join('')}
    ${marks.map((k) => `<circle cx="${f1(P.X(k))}" cy="${f1(P.Y(val.get(k)!))}" r="4.5" fill="${k === 9 ? ROSE : INDIGO}" />${halo(P.X(k) + (k === 49 ? -4 : k === 24 ? 0 : 7), P.Y(val.get(k)!) + (k === 24 || k === 49 ? 18 : -8), `${k}：${val.get(k)!.toFixed(3)}`, k === 9 ? ROSE : INDIGO, { anchor: k === 49 ? 'end' : k === 24 ? 'middle' : 'start', bold: true })}`).join('')}
    ${P.xAxis([0, 10, 20, 30, 40, 50])}
    ${footLines(W, H, [{ s: '横軸＝自由度（人数−1）、縦軸＝倍率 t₀.₀₂₅' }])}
  </svg>`;
  const cap = `赤が10人（自由度9）の2.262です。人数が増えるほど倍率は下がり、正規分布の1.96に近づきます。`;
  return fig(svg, cap);
}

// ============ 1.16（12-10）：同じ x̄ でも s が小さいと横線が短く、μ に届かない ============
function ciShortS(): string {
  const W = 344, H = 196, mu = 4, xb = 7.5;
  const P = plane({ x0: 16, y0: 34, w: 314, h: 100, xMin: 0, xMax: 12, yMin: 0, yMax: 1 });
  const rows = [{ s: 6, y: 0.72, c: INDIGO }, { s: 3, y: 0.25, c: ROSE }].map((r) => ({ ...r, m: 1.96 * r.s / Math.sqrt(10) }));
  const svg = `${svgOpen(W, H, '同じ x̄ = 7.5 でも、s = 6 なら横線 ±3.72 が μ = 4 に届き、s = 3 なら ±1.86 で届かない')}
    <line x1="${f1(P.X(mu))}" y1="28" x2="${f1(P.X(mu))}" y2="134" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${halo(P.X(mu), 22, 'μ = 4（仮）', ROSE, { anchor: 'middle', bold: true })}
    ${rows.map((r) => `<line x1="${f1(P.X(xb - r.m))}" y1="${f1(P.Y(r.y))}" x2="${f1(P.X(xb + r.m))}" y2="${f1(P.Y(r.y))}" stroke="${r.c}" stroke-width="3" />
      <circle cx="${f1(P.X(xb))}" cy="${f1(P.Y(r.y))}" r="4.5" fill="${r.c}" />
      ${halo(P.X(xb), P.Y(r.y) - 9, `s = ${r.s}：x̄ ± ${f2(r.m)} ${xb - r.m <= mu ? '→ 届く' : '→ 届かない'}`, r.c, { anchor: 'middle', bold: true })}`).join('')}
    ${P.xAxis([0, 2, 4, 6, 8, 10, 12], 4)}
    ${footLines(W, H, [{ s: '点＝x̄ = 7.5、横線＝x̄ ± 1.96 × s/√10' }])}
  </svg>`;
  const cap = `倍率を1.96のままにすると、s が小さめに出た回は横線が短くなり、μ に届きにくくなります。`;
  return fig(svg, cap);
}
// ============ 1.16：同じ右2.5%を残す点が、t(9) では 1.96 より外の 2.262 になる ============
function ciT(): string {
  const W = 344, H = 236, k = 9, zc = 1.96, tc = 2.262;
  // 全体を描くと2つの曲線が重なるので、右の裾（1.2〜4）だけを拡大する
  const b: Box = { x: 14, y: 34, w: 316, h: 146, xMin: 1.2, xMax: 4, yMax: 0.2 };
  const ft = tPdf(k), fz = (x: number) => normPdf(x);
  const svg = `${svgOpen(W, H, '標準正規分布と自由度9のt分布の右の裾を拡大。右に2.5%を残す点は、正規分布では1.96、t分布では2.262')}
    ${area(b, fz, zc, 4, SLATE, 0.45)}${area(b, ft, tc, 4, ROSE, 0.35)}
    ${curve(b, fz, SLATE, 1.2, 4, 1.8, '4 3')}${curve(b, ft, INDIGO, 1.2, 4, 2.2)}
    <line x1="${f1(PX(b, zc))}" y1="${b.y + 6}" x2="${f1(PX(b, zc))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <line x1="${f1(PX(b, tc))}" y1="${b.y + 30}" x2="${f1(PX(b, tc))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, zc) - 4)}" y="${b.y + 12}" text-anchor="end" font-size="12.4" font-weight="700" fill="${SLATE}">1.96</text>
    <text x="${f1(PX(b, tc) + 4)}" y="${b.y + 40}" font-size="12.4" font-weight="700" fill="${ROSE}">2.262</text>
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${INDIGO}">t(9)：右に2.5%（赤）</text>
    <text x="${W - 2}" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="${SLATE}">N(0, 1)（点線）：右に2.5%（灰）</text>
    ${axes(b, [1.5, 2, 2.5, 3, 3.5, 4])}
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右の裾だけを拡大（左の裾も同じ形）</text>
  </svg>`;
  const cap = `t(9) は裾が厚いので、右に同じ2.5%を残すには、正規分布の1.96より外の2.262まで進む必要があります。`;
  return fig(svg, cap);
}

// ============ 1.16：信頼区間の被覆（コンピュータで20回くり返した模擬） ============
function ciCoverage(): string {
  const W = 340, H = 244, mu = 171, se = 1.2, m = 1.96 * se, n = 20;
  const b: Box = { x: 14, y: 30, w: 312, h: 176, xMin: 165, xMax: 177, yMax: 1 };
  const g = gaussFrom(mulberry32(1016));
  const xb = Array.from({ length: n }, () => mu + se * g());
  const miss = xb.filter((x) => Math.abs(x - mu) > m).length;
  const svg = `${svgOpen(W, H, `25人を測って95%信頼区間を作ることを20回くり返した模擬。20本中${miss}本が真の平均を外す`)}
    <line x1="${f1(PX(b, mu))}" y1="22" x2="${f1(PX(b, mu))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.5" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, mu))}" y="15" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">真の平均 μ ＝ ${mu}（動かない）</text>
    ${xb.map((x, i) => {
      const y = b.y + 6 + i * 8.4, c = Math.abs(x - mu) > m ? ROSE : INDIGO;
      return `<line x1="${f1(PX(b, x - m))}" y1="${f1(y)}" x2="${f1(PX(b, x + m))}" y2="${f1(y)}" stroke="${c}" stroke-width="2" /><circle cx="${f1(PX(b, x))}" cy="${f1(y)}" r="2.2" fill="${c}" />`;
    }).join('')}
    ${axes(b, [166, 168, 170, 172, 174, 176])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 身長（cm）／点 ＝ その回の x̄、横線 ＝ x̄ ± 2.35</text>
  </svg>`;
  const cap = `仮に μ ＝ 171、σ ＝ 6 として、25人を測り区間を作ることをコンピュータで20回くり返しました。区間は標本ごとに左右に揺れ、20本中${miss}本が μ を外しています（赤）。`;
  return fig(svg, cap);
}

// ============ 1.16：母分散の信頼区間（自由度9のカイ二乗分布の中央95%） ============
function ciChi2(): string {
  const W = 340, H = 226, k = 9, lo = 2.7004, hi = 19.0228;
  const b: Box = { x: 14, y: 30, w: 312, h: 144, xMin: 0, xMax: 26, yMax: 0.115 };
  const f = chi2Pdf(k);
  const base = b.y + b.h;
  const svg = `${svgOpen(W, H, '自由度9のカイ二乗分布。2.70から19.02の間に95%が入り、左右に2.5%ずつ残る。山は左に寄っている')}
    ${area(b, f, lo, hi, INDIGO, 0.22)}${area(b, f, 0.001, lo, ROSE, 0.5)}${area(b, f, hi, 26, ROSE, 0.5)}
    ${curve(b, f, INDIGO, 0.01, 26, 2.2)}
    ${[lo, hi].map((x) => `<line x1="${f1(PX(b, x))}" y1="${f1(PY(b, f(x)) - 16)}" x2="${f1(PX(b, x))}" y2="${base}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />`).join('')}
    ${axes(b, [0, 9])}
    <line x1="${f1(PX(b, 9))}" y1="${f1(PY(b, f(9)))}" x2="${f1(PX(b, 9))}" y2="${base}" stroke="${INK}" stroke-width="1.2" />
    <text x="${f1(PX(b, lo))}" y="${base + 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">2.70</text>
    <text x="${f1(PX(b, lo))}" y="${base + 28}" text-anchor="middle" font-size="12.4" fill="${ROSE}">上側97.5%点</text>
    <text x="${f1(PX(b, hi))}" y="${base + 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">19.02</text>
    <text x="${f1(PX(b, hi))}" y="${base + 28}" text-anchor="middle" font-size="12.4" fill="${ROSE}">上側2.5%点</text>
    <text x="${f1(PX(b, 6.2))}" y="${f1(PY(b, 0.03))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">95%</text>
    <text x="${f1(PX(b, lo) - 4)}" y="${f1(PY(b, f(lo)) - 20)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">2.5%</text>
    <text x="${f1(PX(b, 22))}" y="${f1(PY(b, 0.022))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">2.5%</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 9S²/σ²（自由度9のカイ二乗分布）</text>
  </svg>`;
  const cap = `σ² が s² と等しければ 9s²/σ² は9になります（黒い線）。山が左に寄っているので、2つの点は9から等しい距離になく、19.02 の側が遠くにあります（6.3 と 10.0）。`;
  return fig(svg, cap);
}

// ============ 1.16：カイ二乗の両端が σ² の区間では左右入れ替わる（9s² ＝ 0.0441） ============
function ciChi2Flip(): string {
  const W = 340, H = 250, L = 24, R = 316, yT = 58, yB = 150, yD = 204, s2 = 0.0049;
  const tx = (v: number) => L + ((R - L) * v) / 22, bx = (v: number) => L + ((R - L) * v) / 0.018;
  const pts = [
    { c: 2.70, s: 0.0441 / 2.70, col: INDIGO, lab: '9s² ÷ 2.70' },
    { c: 19.02, s: 0.0441 / 19.02, col: AMBER, lab: '9s² ÷ 19.02' },
  ];
  const head = (x1: number, y1: number, x2: number, y2: number, col: string) => {
    const a = Math.atan2(y2 - y1, x2 - x1), l = 9, w = 0.45;
    return `<path d="M${f1(x2)},${f1(y2)} L${f1(x2 - l * Math.cos(a - w))},${f1(y2 - l * Math.sin(a - w))} L${f1(x2 - l * Math.cos(a + w))},${f1(y2 - l * Math.sin(a + w))} Z" fill="${col}" />`;
  };
  const svg = `${svgOpen(W, H, 'カイ二乗分布の左の端2.70は σ² の右の端0.0163に、右の端19.02は σ² の左の端0.00232に対応し、矢印が交差する')}
    <text x="${L}" y="18" font-size="12.4" font-weight="700" fill="${INK}">上：9s²/σ² の値（カイ二乗分布の両端）</text>
    <line x1="${L}" y1="${yT}" x2="${R}" y2="${yT}" stroke="${SLATE}" />
    <line x1="${L}" y1="${yB}" x2="${R}" y2="${yB}" stroke="${SLATE}" />
    ${pts.map((p) => `<circle cx="${f1(tx(p.c))}" cy="${yT}" r="4" fill="${p.col}" />
      <text x="${f1(tx(p.c))}" y="${yT - 10}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${p.col}">${p.c.toFixed(2)}</text>
      <line x1="${f1(tx(p.c))}" y1="${yT + 6}" x2="${f1(bx(p.s))}" y2="${yB - 8}" stroke="${p.col}" stroke-width="2" />
      ${head(tx(p.c), yT + 6, bx(p.s), yB - 6, p.col)}
      <circle cx="${f1(bx(p.s))}" cy="${yB}" r="4" fill="${p.col}" />
      <text x="${f1(bx(p.s))}" y="${yB + 18}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${p.col}">${p.s < 0.01 ? p.s.toFixed(5) : p.s.toFixed(4)}</text>
      <text x="${f1(bx(p.s))}" y="${yB + 34}" text-anchor="middle" font-size="12.4" fill="${p.col}">${p.lab}</text>`).join('')}
    <line x1="${f1(bx(s2))}" y1="${yB}" x2="${f1(bx(s2))}" y2="${yD + 6}" stroke="${INK}" stroke-dasharray="3 3" />
    <text x="${f1(bx(s2) + 4)}" y="${yB - 6}" font-size="12.4" font-weight="700" fill="${INK}">s²＝0.0049</text>
    <line x1="${f1(bx(0.0441 / 19.02))}" y1="${yD}" x2="${f1(bx(s2))}" y2="${yD}" stroke="${AMBER}" stroke-width="3" />
    <line x1="${f1(bx(s2))}" y1="${yD}" x2="${f1(bx(0.0441 / 2.70))}" y2="${yD}" stroke="${INDIGO}" stroke-width="3" />
    <text x="${f1(bx(s2) - 4)}" y="${yD + 18}" text-anchor="end" font-size="12.4" fill="${AMBER}">0.0026</text>
    <text x="${f1(bx(s2) + 4)}" y="${yD + 18}" font-size="12.4" fill="${INDIGO}">0.0114（2.70 で割った側が遠い）</text>
    <text x="${L}" y="${H - 4}" font-size="12.4" font-weight="700" fill="${INK}">下：σ² の値（求める区間）と s² からの距離</text>
  </svg>`;
  const cap = `σ² は分母にあるので、小さい方の2.70 で割ると右の端、大きい方の19.02 で割ると左の端になり、矢印が交差します。カイ二乗分布では19.02 の側が遠かったのに、割る数が小さいほど結果は大きく動くので、σ² では右の端が s² から遠くへ伸びます。`;
  return fig(svg, cap);
}

// ============ 1.16b：正確法（20人中0人の確率 (1−p)^20 が2.5%を切る p） ============
function ciExact(): string {
  const W = 340, H = 214, n = 20, up = 1 - Math.pow(0.025, 1 / n), yM = 0.25;
  const b: Box = { x: 44, y: 34, w: 282, h: 136, xMin: 0, xMax: 0.3, yMax: yM };
  const f = (p: number) => Math.pow(1 - p, n);
  const p0 = 1 - Math.pow(yM, 1 / n), base = b.y + b.h;
  const svg = `${svgOpen(W, H, '20人中0人になる確率は p を上げると下がり、p＝0.168 で2.5%になる。0から0.168が区間、それより右は外す')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">20人中0人になる確率 (1−p)²⁰</text>
    ${[0.1, 0.2].map((v) => `<line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#e2e8f0" /><text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <rect x="${b.x}" y="${b.y}" width="${f1(PX(b, up) - b.x)}" height="${b.h}" fill="${TEAL}" opacity="0.1" />
    <rect x="${f1(PX(b, up))}" y="${b.y}" width="${f1(b.x + b.w - PX(b, up))}" height="${b.h}" fill="${ROSE}" opacity="0.08" />
    <line x1="${b.x}" y1="${f1(PY(b, 0.025))}" x2="${b.x + b.w}" y2="${f1(PY(b, 0.025))}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <text x="${b.x + b.w}" y="${f1(PY(b, 0.025) - 5)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">2.5%</text>
    ${curve(b, f, INDIGO, p0, 0.3, 2.4)}
    <text x="${f1(PX(b, p0) + 6)}" y="${b.y + 12}" font-size="12.4" fill="${INDIGO}">↑ p＝0 では1</text>
    <line x1="${f1(PX(b, up))}" y1="${b.y}" x2="${f1(PX(b, up))}" y2="${base}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="3 3" />
    <circle cx="${f1(PX(b, up))}" cy="${f1(PY(b, 0.025))}" r="4" fill="${INK}" />
    <text x="${f1(PX(b, 0.04))}" y="${f1(PY(b, 0.05))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">区間に残す</text>
    <text x="${f1(PX(b, 0.234))}" y="${f1(PY(b, 0.12))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">外す</text>
    ${axes(b, [0, 0.1, 0.168, 0.3])}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 本当の副作用の割合 p（縦軸は0.25まで）</text>
  </svg>`;
  const cap = `本当の割合 p が大きいほど、20人中0人は起きにくくなります。確率が2.5%を切る p＝0.168 より右は、今の結果が珍しすぎるので区間から外します。`;
  return fig(svg, cap);
}

// ============ 1.16：母比率の区間と人数（520/1000 と同じ 52% を 250人・4000人で） ============
function ciPropN(): string {
  const W = 340, H = 196, ph = 0.52;
  const b: Box = { x: 70, y: 40, w: 256, h: 110, xMin: 0.44, xMax: 0.6, yMax: 1 };
  const rows = [250, 1000, 4000].map((n, i) => {
    const h = 1.96 * Math.sqrt((ph * (1 - ph)) / n), y = b.y + 18 + i * 36, c = ph - h > 0.5 ? TEAL : INDIGO;
    return `<text x="${b.x - 8}" y="${y + 4}" text-anchor="end" font-size="12.4" fill="${INK}">${n}人</text>
    <line x1="${f1(PX(b, ph - h))}" y1="${y}" x2="${f1(PX(b, ph + h))}" y2="${y}" stroke="${c}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${f1(PX(b, ph))}" cy="${y}" r="4.5" fill="${INK}" />
    <text x="${f1(Math.abs(ph - h - 0.5) < 0.015 ? PX(b, 0.5) - 4 : PX(b, ph - h))}" y="${y - 9}" text-anchor="${Math.abs(ph - h - 0.5) < 0.015 ? 'end' : 'middle'}" font-size="12.4" font-weight="700" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${(ph - h).toFixed(3)}</text>
    <text x="${f1(Math.abs(ph - h - 0.5) < 0.015 ? PX(b, ph + h) + 6 : PX(b, ph + h))}" y="${Math.abs(ph - h - 0.5) < 0.015 ? y + 4 : y - 9}" text-anchor="${Math.abs(ph - h - 0.5) < 0.015 ? 'start' : 'middle'}" font-size="12.4" font-weight="700" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${(ph + h).toFixed(3)}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '標本比率0.52の95%信頼区間。250人と1000人では0.5をまたぎ、4000人では0.505から0.535で0.5を含まない')}
    <line x1="${f1(PX(b, 0.5))}" y1="${b.y - 6}" x2="${f1(PX(b, 0.5))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 0.5))}" y="${b.y - 12}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">過半数の境目 0.5</text>
    ${rows}
    ${axes(b, [0.44, 0.48, 0.52, 0.56, 0.6])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">黒丸 ＝ 標本比率 0.52（どの人数でも同じ）</text>
  </svg>`;
  const cap = `黒丸の標本比率は同じでも、幅は人数の平方根に反比例します。人数を4倍にすると、幅は半分になります。`;
  return fig(svg, cap);
}

// ============ 1.17：2つの平均の差の区間（パン工場 A・B、各30個） ============
function ciDiff(): string {
  const W = 340, H = 262, se1 = 2.5 / Math.sqrt(30), se2 = 1.5 / Math.sqrt(30), t29 = 2.045;
  const se = Math.sqrt(se1 ** 2 + se2 ** 2), h = 2.012 * se;
  const top: Box = { x: 70, y: 30, w: 256, h: 64, xMin: 46, xMax: 52, yMax: 1 };
  const bot: Box = { x: 70, y: 158, w: 256, h: 50, xMin: -1, xMax: 4, yMax: 1 };
  const row = (b: Box, y: number, m: number, hw: number, lab: string, c: string) => `
    <text x="${b.x - 8}" y="${y + 4}" text-anchor="end" font-size="12.4" fill="${INK}">${lab}</text>
    <line x1="${f1(PX(b, m - hw))}" y1="${y}" x2="${f1(PX(b, m + hw))}" y2="${y}" stroke="${c}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${f1(PX(b, m))}" cy="${y}" r="4.5" fill="${INK}" />`;
  const bl = bot.y + bot.h;
  const svg = `${svgOpen(W, H, '工場Aの平均50.0gと工場Bの平均48.0gの区間、その下に差2.0gの95%信頼区間0.93から3.07。差の区間は0を含まない')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">それぞれの平均（g）と95%区間</text>
    ${row(top, top.y + 14, 50, t29 * se1, '工場A', INDIGO)}${row(top, top.y + 44, 48, t29 * se2, '工場B', AMBER)}
    ${axes(top, [46, 48, 50, 52])}
    <text x="4" y="${bot.y - 22}" font-size="12.4" font-weight="700" fill="${INK}">差 A − B の95%信頼区間</text>
    <line x1="${f1(PX(bot, 0))}" y1="${bot.y - 10}" x2="${f1(PX(bot, 0))}" y2="${bl}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(bot, 0) + 5)}" y="${bot.y - 1}" font-size="12.4" fill="${ROSE}">差 0</text>
    ${row(bot, bl - 20, 2, h, 'A − B', TEAL)}
    <text x="${f1(PX(bot, 2 - h))}" y="${bl - 30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">${f2(2 - h)}</text>
    <text x="${f1(PX(bot, 2 + h))}" y="${bl - 30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">${f2(2 + h)}</text>
    ${axes(bot, [-1, 0, 1, 2, 3, 4])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">差の標準誤差 ＝ √(${f2(se1)}² ＋ ${f2(se2)}²) ＝ ${f2(se)}</text>
  </svg>`;
  const cap = `差の区間の幅は、2つの区間の幅を足したものより狭くなります。標準誤差は足すのではなく、2乗して足してから平方根をとるからです。区間は0を含みません。`;
  return fig(svg, cap);
}

// ============ 1.17：対応のあるデータ（6人の血圧の前後） ============
function pairedDiff(): string {
  const W = 340, H = 250, bef = [150, 138, 162, 145, 170, 155], aft = [144, 135, 154, 141, 163, 150];
  const L: Box = { x: 40, y: 34, w: 130, h: 170, xMin: 0, xMax: 1, yMax: 1 };
  const yv = (v: number) => L.y + L.h - ((v - 130) / 45) * L.h;
  const R: Box = { x: 236, y: 34, w: 90, h: 170, xMin: 0, xMax: 1, yMax: 1 };
  const yd = (v: number) => R.y + R.h - (v / 10) * R.h;
  const d = bef.map((x, i) => x - aft[i]);
  const lo = 5.5 - 1.963, hi = 5.5 + 1.963;
  const svg = `${svgOpen(W, H, '6人の血圧の前後を線で結んだ図と、6人の下がり幅。人どうしの差は138から170と大きいが、下がり幅は3から8にまとまり、平均5.5の区間は3.54から7.46')}
    <text x="${L.x + L.w / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">6人の前と後</text>
    ${[130, 145, 160, 175].map((v) => `<text x="${L.x - 6}" y="${f1(yv(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text><line x1="${L.x}" y1="${f1(yv(v))}" x2="${L.x + L.w}" y2="${f1(yv(v))}" stroke="#e2e8f0" />`).join('')}
    ${bef.map((x, i) => `<line x1="${L.x + 20}" y1="${f1(yv(x))}" x2="${L.x + L.w - 20}" y2="${f1(yv(aft[i]))}" stroke="${INDIGO}" stroke-width="1.6" /><circle cx="${L.x + 20}" cy="${f1(yv(x))}" r="3.4" fill="${INDIGO}" /><circle cx="${L.x + L.w - 20}" cy="${f1(yv(aft[i]))}" r="3.4" fill="${AMBER}" />`).join('')}
    <text x="${L.x + 20}" y="${L.y + L.h + 16}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">前</text>
    <text x="${L.x + L.w - 20}" y="${L.y + L.h + 16}" text-anchor="middle" font-size="12.4" fill="${AMBER}">後</text>
    <text x="${R.x + R.w / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">下がり幅</text>
    ${[0, 5, 10].map((v) => `<text x="${R.x - 6}" y="${f1(yd(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text><line x1="${R.x}" y1="${f1(yd(v))}" x2="${R.x + R.w}" y2="${f1(yd(v))}" stroke="#e2e8f0" />`).join('')}
    ${d.map((v) => `<circle cx="${R.x + 24}" cy="${f1(yd(v))}" r="3.6" fill="${TEAL}" />`).join('')}
    <line x1="${R.x + 62}" y1="${f1(yd(lo))}" x2="${R.x + 62}" y2="${f1(yd(hi))}" stroke="${TEAL}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${R.x + 62}" cy="${f1(yd(5.5))}" r="4.5" fill="${INK}" />
    <text x="${R.x + 62}" y="${f1(yd(hi) - 8)}" text-anchor="middle" font-size="12.4" fill="${TEAL}">${f2(hi)}</text>
    <text x="${R.x + 62}" y="${f1(yd(lo) + 16)}" text-anchor="middle" font-size="12.4" fill="${TEAL}">${f2(lo)}</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">縦軸の単位 mmHg／右の縦線 ＝ 下がり幅の平均の95%区間</text>
  </svg>`;
  const cap = `左の6本の線は高さが大きく違いますが、どれも同じくらい右下がりです。人ごとに差をとると人どうしの違いが消え、右の下がり幅は3〜8にまとまります。`;
  return fig(svg, cap);
}

// ============ 1.17（12-10）：t の点の右に2.5%を残す点（非整数の自由度も） ============
function tUpper025(k: number): number {
  const f = tPdf(k), cdf0 = (c: number) => { let s = 0; const N = 400, h = c / N; for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * f(i * h); return (s * h) / 3; };
  let a = 1.5, z = 8; for (let i = 0; i < 40; i++) { const m = (a + z) / 2; if (cdf0(m) < 0.475) a = m; else z = m; } return (a + z) / 2;
}

// ============ 1.17（12-10）：ウェルチの自由度は29〜58の間。切り捨てると点が大きく、区間が広い側へ ============
function welchDf(): string {
  const W = 344, H = 236;
  const P = plane({ x0: 46, y0: 34, w: 284, h: 140, xMin: 22, xMax: 64, yMin: 1.995, yMax: 2.065 });
  const ks = Array.from({ length: 41 }, (_, i) => 24 + i); // 23以下は縦軸の上端を超えるので描かない
  const v = (k: number) => tUpper025(k);
  const pts = ks.map((k) => `${f1(P.X(k))},${f1(P.Y(v(k)))}`).join(' ');
  const marks = [{ k: 29, c: SLATE, s: `29：${v(29).toFixed(3)}`, dx: 6, dy: -8, a: 'start' as const }, { k: 58, c: SLATE, s: `58：${v(58).toFixed(3)}`, dx: 0, dy: -10, a: 'middle' as const }, { k: 47, c: ROSE, s: `切り捨てた47：${v(47).toFixed(3)}`, dx: 2, dy: -18, a: 'middle' as const }];
  const svg = `${svgOpen(W, H, `ウェルチの自由度は29から58の間に入る。自由度29で${v(29).toFixed(3)}、58で${v(58).toFixed(3)}。47.5を切り捨てた47では${v(47).toFixed(3)}で、自由度が小さいほど t の点は大きい`)}
    <rect x="${f1(P.X(29))}" y="${P.Y(2.065)}" width="${f1(P.X(58) - P.X(29))}" height="140" fill="${TEAL}" fill-opacity="0.1" />
    ${halo(P.X(43.5), 26, '自由度が入る範囲（29〜58）', TEAL, { anchor: 'middle', bold: true })}
    ${P.yTicks([2.0, 2.02, 2.04, 2.06])}
    <polyline points="${pts}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    <line x1="${f1(P.X(47.5))}" y1="${f1(P.Y(v(47.5)) + 8)}" x2="${f1(P.X(47.5))}" y2="${P.Y(1.995)}" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3" />
    ${halo(P.X(47.5) - 4, P.Y(1.995) - 6, '計算した 47.5', INK, { anchor: 'end' })}
    ${marks.map((m) => `<circle cx="${f1(P.X(m.k))}" cy="${f1(P.Y(v(m.k)))}" r="4.5" fill="${m.c}" />${halo(P.X(m.k) + m.dx, P.Y(v(m.k)) + m.dy, m.s, m.c, { anchor: m.a, bold: true })}`).join('')}
    ${P.xAxis([29, 40, 47, 58], 47)}
    ${footLines(W, H, [{ s: '横軸＝自由度、縦軸＝t の点 t₀.₀₂₅' }, { s: '左へ行くほど点が大きく、区間は広い' }])}
  </svg>`;
  const cap = `自由度が小さいほど点は大きくなります。47.5 を切り捨てて47にすると、点はわずかに大きく（区間はわずかに広く）なり、真の差を外しにくい側に動きます。`;
  return fig(svg, cap);
}

// ============ 1.17（12-10）：プール分散が個数の多い B の小さな分散に引かれ、A の平均の揺れを小さく見積もる ============
function poolPull(): string {
  const W = 344, H = 408;
  const lines = [
    { t: '個数が同じ（パン 30個・30個）', y: 62, a: { v: 6.25, n: 30, s: 'A：6.25' }, b: { v: 2.25, n: 30, s: 'B：2.25' } },
    { t: '個数が違う（A 10個・B 40個）', y: 162, a: { v: 16, n: 10, s: 'A：16（10個）' }, b: { v: 1, n: 40, s: 'B：1（40個）' } },
  ].map((l) => ({ ...l, sp: ((l.a.n - 1) * l.a.v + (l.b.n - 1) * l.b.v) / (l.a.n + l.b.n - 2), avg: (l.a.v + l.b.v) / 2 }));
  const T = plane({ x0: 16, y0: 0, w: 310, h: 10, xMin: 0, xMax: 17, yMin: 0, yMax: 1 });
  const sp = lines[1].sp, nA = 10, nB = 40;
  const rows = [{ s: 'ウェルチ', a: 16 / nA, b: 1 / nB }, { s: 'プール', a: sp / nA, b: sp / nB }];
  const B = plane({ x0: 70, y0: 248, w: 256, h: 96, xMin: 0, xMax: 1.8, yMin: 0, yMax: 1 });
  const r = (n: number) => 1.8 * Math.sqrt(n - 1);
  const svg = `${svgOpen(W, H, `個数が同じなら、まとめた分散4.25は2つの分散の真ん中。個数が違うと、まとめた分散は${f2(sp)}で、個数の多いBの1に引かれる。下：差の標準誤差の2乗の内訳。ウェルチはAの平均の分散1.6、プールは${f2(sp / nA)}と小さく見積もる`)}
    ${lines.map((l) => `<text x="4" y="${l.y - 40}" font-size="12.4" font-weight="700" fill="${INK}">${l.t}</text>
      <line x1="${T.X(0)}" y1="${l.y}" x2="${T.X(17)}" y2="${l.y}" stroke="${SLATE}" />
      <circle cx="${f1(T.X(l.b.v))}" cy="${l.y}" r="${f1(r(l.b.n))}" fill="${AMBER}" fill-opacity="0.5" />
      <circle cx="${f1(T.X(l.a.v))}" cy="${l.y}" r="${f1(r(l.a.n))}" fill="${INDIGO}" fill-opacity="0.5" />
      ${halo(T.X(l.b.v) + (l.b.v < 2 ? 2 : 0), l.y - 16, l.b.s, AMBER, { anchor: l.b.v < 2 ? 'start' : 'middle', bold: true })}
      ${halo(T.X(l.a.v) + (l.a.v > 15 ? 0 : 0), l.y - 16, l.a.s, INDIGO, { anchor: l.a.v > 15 ? 'end' : 'middle', bold: true })}
      <line x1="${f1(T.X(l.sp))}" y1="${l.y - 10}" x2="${f1(T.X(l.sp))}" y2="${l.y + 10}" stroke="${ROSE}" stroke-width="3" />
      ${halo(T.X(l.sp), l.y + 26, `まとめた分散 ${f2(l.sp)}`, ROSE, { anchor: 'middle', bold: true })}
      ${Math.abs(l.avg - l.sp) > 1 ? `<line x1="${f1(T.X(l.avg))}" y1="${l.y - 7}" x2="${f1(T.X(l.avg))}" y2="${l.y + 7}" stroke="${SLATE}" stroke-width="2" />${halo(T.X(l.avg) + 6, l.y + 26, `単純な平均 ${num(l.avg)}`, SLATE, { anchor: 'start' })}` : ''}`).join('')}
    ${[0, 4, 8, 12, 16].map((v) => `<text x="${f1(T.X(v))}" y="214" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <text x="4" y="238" font-size="12.4" font-weight="700" fill="${INK}">個数が違うとき：差の標準誤差の2乗の内訳</text>
    ${rows.map((rw, i) => { const y = 248 + 24 + i * 40; return `<text x="${70 - 6}" y="${y + 13}" text-anchor="end" font-size="12.4" fill="${INK}">${rw.s}</text>
      <rect x="${B.X(0)}" y="${y}" width="${f1(B.X(rw.a) - B.X(0))}" height="18" fill="${INDIGO}" fill-opacity="0.6" />
      <rect x="${f1(B.X(rw.a))}" y="${y}" width="${f1(B.X(rw.a + rw.b) - B.X(rw.a))}" height="18" fill="${AMBER}" fill-opacity="0.7" />
      ${halo(i === 0 ? B.X(rw.a + rw.b) : B.X(rw.a + rw.b) + 5, i === 0 ? y - 5 : y + 13, `${f2(rw.a)}＋${f2(rw.b)} → SE ${f2(Math.sqrt(rw.a + rw.b))}`, INK, { anchor: i === 0 ? 'end' : 'start', bold: true })}`; }).join('')}
    ${B.xAxis([0, 0.5, 1, 1.5])}
    ${footLines(W, H, [{ s: '円の大きさ＝重み（個数−1）、横軸＝分散' }, { s: '下の棒：青＝A の平均の分散、橙＝B の平均の分散' }])}
  </svg>`;
  const cap = `個数が同じなら、まとめた分散4.25は2つの真ん中に来ます。個数が違うと、個数の多いBの1に引かれて${f2(sp)}になり、Aの平均の揺れ（本当は 16/10 = 1.6）を ${f2(sp / nA)} と小さく見積もります。逆に個数の多い側の分散が大きいと、標準誤差を大きく見積もり、区間は広すぎになります。`;
  return fig(svg, cap);
}

function poolCoverage(): string {
  const W = 344, H = 292, mu = 2, n = 20;
  const g = gaussFrom(mulberry32(43));
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const vr = (a: number[]) => { const m = mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1); };
  const tp = tUpper025(48);
  const rows = Array.from({ length: n }, () => {
    const A = Array.from({ length: 10 }, () => 50 + 4 * g()), Bs = Array.from({ length: 40 }, () => 48 + g());
    const d = mean(A) - mean(Bs), v1 = vr(A), v2 = vr(Bs);
    const nu = (v1 / 10 + v2 / 40) ** 2 / ((v1 / 10) ** 2 / 9 + (v2 / 40) ** 2 / 39);
    return { d, hp: tp * Math.sqrt((((9 * v1 + 39 * v2) / 48) * 0.125)), hw: tUpper025(nu) * Math.sqrt(v1 / 10 + v2 / 40) };
  });
  const missP = rows.filter((r) => Math.abs(r.d - mu) > r.hp).length, missW = rows.filter((r) => Math.abs(r.d - mu) > r.hw).length;
  const panels = [{ x: 8, key: 'hp' as const, s: 'プール', miss: missP }, { x: 180, key: 'hw' as const, s: 'ウェルチ', miss: missW }];
  const svg = `${svgOpen(W, H, `同じ20組の標本から作った区間。プールは20本中${missP}本、ウェルチは${missW}本が真の差2.0を外す`)}
    ${panels.map((p) => { const b: Box = { x: p.x, y: 44, w: 156, h: 196, xMin: -3, xMax: 7, yMax: 1 };
      return `<text x="${p.x + 78}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${p.s}：外す ${p.miss} 本</text>
      <line x1="${f1(PX(b, mu))}" y1="30" x2="${f1(PX(b, mu))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
      ${halo(PX(b, mu), 38, '真の差 2.0', ROSE, { anchor: 'middle', size: 12 })}
      ${rows.map((r, i) => { const y = b.y + 8 + i * 9.4, hw = r[p.key], c = Math.abs(r.d - mu) > hw ? ROSE : INDIGO;
        return `<line x1="${f1(PX(b, r.d - hw))}" y1="${f1(y)}" x2="${f1(PX(b, r.d + hw))}" y2="${f1(y)}" stroke="${c}" stroke-width="2" /><circle cx="${f1(PX(b, r.d))}" cy="${f1(y)}" r="2.2" fill="${c}" />`; }).join('')}
      ${axes(b, [-2, 0, 2, 4, 6])}`; }).join('')}
    ${footLines(W, H, [{ s: '点＝その回の平均の差、横線＝95%区間' }, { s: 'A は10個（σ=4）、B は40個（σ=1）' }])}
  </svg>`;
  const cap = `左右は同じ20組の標本で、違うのは横線の長さだけです。プールの横線は短く、赤の本数が多くなります。20万回くり返すと、真の差を含むのはプールで約70%、ウェルチで約95%でした。`;
  return fig(svg, cap);
}

// ============ 1.17（12-10）：同じ血圧のデータで、差をとった区間と独立として扱った区間 ============
function pairedIndep(): string {
  const W = 344, H = 176;
  const P = plane({ x0: 16, y0: 40, w: 314, h: 80, xMin: -10, xMax: 20, yMin: 0, yMax: 1 });
  const rows = [{ a: 3.54, z: 7.46, c: TEAL, s: '差をとる：SE 0.76 → 3.54〜7.46', y: 0.75 }, { a: 5.5 - 13.92, z: 5.5 + 13.92, c: AMBER, s: '独立扱い：SE 6.25 → −8.4〜19.4', y: 0.2 }];
  const svg = `${svgOpen(W, H, '同じ6人のデータで、差をとった区間3.54から7.46は0の右にあり、独立な2群として扱った区間−8.4から19.4は0をまたぐ')}
    <line x1="${f1(P.X(0))}" y1="26" x2="${f1(P.X(0))}" y2="120" stroke="${INK}" stroke-width="2" />
    ${halo(P.X(0), 20, '0＝効果なし', INK, { anchor: 'middle', bold: true })}
    ${rows.map((r) => `<line x1="${f1(P.X(r.a))}" y1="${f1(P.Y(r.y))}" x2="${f1(P.X(r.z))}" y2="${f1(P.Y(r.y))}" stroke="${r.c}" stroke-width="4" stroke-linecap="round" />
      <circle cx="${f1(P.X(5.5))}" cy="${f1(P.Y(r.y))}" r="3.5" fill="#fff" stroke="${r.c}" stroke-width="1.6" />
      ${halo(P.X(r.y > 0.5 ? 5.5 : 9), P.Y(r.y) - 9, r.s, r.c, { anchor: 'middle', bold: true })}`).join('')}
    ${P.xAxis([-10, -5, 0, 5, 10, 15, 20])}
    ${footLines(W, H, [{ s: '横軸＝血圧の下がり幅（mmHg）、白丸＝5.5' }])}
  </svg>`;
  const cap = `真ん中はどちらも5.5です。独立として扱うと、人による血圧の違い（138〜170）が標準誤差に入って約8倍になり、区間は0をまたぎます。`;
  return fig(svg, cap);
}

// ============ 1.17（12-10）：2つの平均の差の区間の選び方 ============
function ciDiffChoose(): string {
  const W = 344, H = 250;
  const box = (x: number, y: number, w: number, h: number, lines: string[], c: string, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${c}" stroke-width="1.6" />
    ${lines.map((t, i) => `<text x="${x + w / 2}" y="${f1(y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 16)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${c}">${t}</text>`).join('')}`;
  const arrow = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2 - 5}" stroke="${SLATE}" stroke-width="1.4" /><polygon points="${x2 - 4},${y2 - 7} ${x2 + 4},${y2 - 7} ${x2},${y2}" fill="${SLATE}" />`;
  const svg = `${svgOpen(W, H, '選び方：同じ人の前後や組にした2人なら差をとって1標本の t 区間。別々の人なら、母分散が等しいと分かっているときはプール、分からなければウェルチ。等分散の検定で先に選ぶ道はとらない')}
    ${box(40, 6, 264, 30, ['同じ人の前後・組にした2人を測った？'], INK)}
    ${arrow(90, 36, 90, 74)}${halo(84, 60, 'はい', SLATE, { anchor: 'end' })}
    ${arrow(254, 36, 254, 74)}${halo(260, 60, 'いいえ', SLATE, { anchor: 'start' })}
    ${box(6, 74, 156, 46, ['差 d をとって', '1標本の t 区間'], TEAL)}
    ${box(176, 74, 162, 46, ['母分散が等しいと', '分かっている？'], INK)}
    ${arrow(214, 120, 214, 164)}${halo(208, 146, 'はい', SLATE, { anchor: 'end' })}
    ${arrow(300, 120, 300, 164)}${halo(294, 146, '分からない', SLATE, { anchor: 'end' })}
    ${box(176, 164, 76, 34, ['プール'], AMBER)}
    ${box(262, 164, 76, 34, ['ウェルチ'], INDIGO)}
    <text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">✕ プールかウェルチかを、等分散の検定で決める</text>
  </svg>`;
  const cap = `対応があれば差をとります。別々の人なら、等分散と分かっているときだけプール、分からなければウェルチです。等分散の検定の結果で選ぶ道はとりません。`;
  return fig(svg, cap);
}

// ============ 1.17（12-10）：2つの状況でプールとウェルチが真の差を含む割合 ============
function poolCases(): string {
  const W = 344, H = 340;
  const P = plane({ x0: 92, y0: 30, w: 236, h: 254, xMin: 50, xMax: 100, yMin: 0, yMax: 1 });
  const groups = [
    { t: '等分散（σ=2・2）', rows: [{ s: 'プール', v: 94.9, c: AMBER }, { s: 'ウェルチ', v: 94.8, c: INDIGO }] },
    { t: '分散が違う（σ=4・1）', rows: [{ s: 'プール', v: 70.6, c: AMBER }, { s: 'ウェルチ', v: 95.1, c: INDIGO }] },
    { t: '少し違う（σ=2・1）', rows: [{ s: 'プール', v: 81.6, c: AMBER }, { s: 'ウェルチ', v: 94.8, c: INDIGO }, { s: '検定で選ぶ', v: 92.6, c: ROSE }] },
  ];
  const svg = `${svgOpen(W, H, '10個と40個で区間を作り、真の差を含む割合を20万回の模擬で数えた。等分散ならプール94.9%、ウェルチ94.8%。分散が違うとプール70.6%、ウェルチ95.1%。少し違うとプール81.6%、ウェルチ94.8%、等分散の検定で選ぶと92.6%')}
    ${groups.map((g, gi) => { const y0 = 34 + gi * 76; return `<text x="4" y="${y0}" font-size="12.4" font-weight="700" fill="${INK}">${g.t}</text>
      ${g.rows.map((r, ri) => { const y = y0 + 8 + ri * 26; return `<text x="${P.X(50) - 6}" y="${y + 13}" text-anchor="end" font-size="12.4" fill="${INK}">${r.s}</text>
        <rect x="${P.X(50)}" y="${y}" width="${f1(P.X(r.v) - P.X(50))}" height="18" fill="${r.c}" fill-opacity="0.6" />
        ${halo(P.X(r.v) - 4, y + 13, `${r.v.toFixed(1)}%`, INK, { anchor: 'end', bold: true })}`; }).join('')}`; }).join('')}
    <line x1="${f1(P.X(95))}" y1="38" x2="${f1(P.X(95))}" y2="284" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${halo(P.X(95), 24, '95%', ROSE, { anchor: 'middle', bold: true })}
    ${P.xAxis([50, 60, 70, 80, 90, 100])}
    ${footLines(W, H, [{ s: '横軸＝真の差を含む割合（%）。A 10個・B 40個' }])}
  </svg>`;
  const cap = `等分散なら、どちらも約95%です（ウェルチの幅はプールより平均で約5%広いだけ）。分散が違うと、プールだけが落ちます。少し違うときは検定が違いを見逃しやすく（約2割の回）、見逃した回にプールを使うので、検定で選んでも95%に届きません。`;
  return fig(svg, cap);
}

// ============ 1.17（12-10）：差の分散は、共分散の分だけ小さくなる ============
function pairedVar(): string {
  const W = 344, H = 214, v1 = 134.27, v2 = 99.77, c2 = 230.53, vd = v1 + v2 - c2;
  const P = plane({ x0: 96, y0: 40, w: 236, h: 80, xMin: 0, xMax: 240, yMin: 0, yMax: 1 });
  const y1 = 44, y2 = 88;
  const svg = `${svgOpen(W, H, '分散の内訳。独立とみなすと前134.3と後99.8の和234.0。差をとると共分散の2倍230.5が引かれ、3.5だけが残る')}
    <text x="${P.X(0) - 6}" y="${y1 + 13}" text-anchor="end" font-size="12.4" fill="${INK}">独立とみなす</text>
    <rect x="${P.X(0)}" y="${y1}" width="${f1(P.X(v1) - P.X(0))}" height="18" fill="${INDIGO}" fill-opacity="0.6" />
    <rect x="${f1(P.X(v1))}" y="${y1}" width="${f1(P.X(v1 + v2) - P.X(v1))}" height="18" fill="${AMBER}" fill-opacity="0.6" />
    ${halo(P.X(v1 / 2), y1 - 5, `前 ${f1(v1)}`, INDIGO, { anchor: 'middle', bold: true })}${halo(P.X(v1 + v2 / 2), y1 - 5, `後 ${f1(v2)}`, AMBER, { anchor: 'middle', bold: true })}
    <text x="${P.X(0) - 6}" y="${y2 + 13}" text-anchor="end" font-size="12.4" fill="${INK}">差をとる</text>
    <rect x="${P.X(vd)}" y="${y2}" width="${f1(P.X(v1 + v2) - P.X(vd))}" height="18" fill="none" stroke="${SLATE}" stroke-dasharray="4 3" />
    <rect x="${P.X(0)}" y="${y2}" width="${f1(P.X(vd) - P.X(0))}" height="18" fill="${TEAL}" />
    ${halo(P.X(120), y2 + 13, `−2Cov ＝ −${f1(c2)}`, SLATE, { anchor: 'middle', bold: true })}
    ${halo(P.X(vd) + 4, y2 + 34, `残るのは ${f1(vd)}（差の標準偏差 1.87 の2乗）`, TEAL, { anchor: 'start', bold: true })}
    ${halo(4, 160, `独立：${f1(v1 + v2)}÷6→√→SE 6.25→×2.228（自由度10）→±13.9`, AMBER, { anchor: 'start', size: 12 })}
    ${halo(4, 180, `差：${f1(vd)}÷6→√→SE 0.76→×2.571（自由度5）→±1.96`, TEAL, { anchor: 'start', size: 12 })}
    ${footLines(W, H, [{ s: '棒の長さ＝分散（mmHg²）' }])}
  </svg>`;
  const cap = `前と後は同じ人なので強く連動し（相関0.996）、共分散の2倍がほとんどすべてを打ち消します。`;
  return fig(svg, cap);
}

// ============ 1.17：両側の区間と片側の限界（標準正規分布で） ============
function oneSided(): string {
  const W = 340, H = 286;
  const t: Box = { x: 14, y: 30, w: 312, h: 84, xMin: -3.6, xMax: 3.6, yMax: 0.42 };
  const s: Box = { x: 14, y: 168, w: 312, h: 84, xMin: -3.6, xMax: 3.6, yMax: 0.42 };
  const f = (x: number) => normPdf(x);
  const cut = (b: Box, x: number, lab: string) => `<line x1="${f1(PX(b, x))}" y1="${f1(PY(b, f(x)) - 12)}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" /><text x="${f1(PX(b, x))}" y="${b.y + b.h + 15}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">${lab}</text>`;
  const base = (b: Box) => `<line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" />`;
  const svg = `${svgOpen(W, H, '上は両側の区間で、左右の裾に2.5%ずつ残し端は±1.96。下は片側の限界で、右の裾だけに5%を残し端は1.645')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">両側の区間：左右に 2.5% ずつ</text>
    ${area(t, f, -1.96, 1.96, INDIGO, 0.2)}${area(t, f, -3.6, -1.96, ROSE, 0.5)}${area(t, f, 1.96, 3.6, ROSE, 0.5)}${curve(t, f, INDIGO, -3.6, 3.6, 2)}${base(t)}
    ${cut(t, -1.96, '−1.96')}${cut(t, 1.96, '1.96')}
    <text x="${f1(PX(t, 0))}" y="${f1(PY(t, 0.12))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">95%</text>
    <text x="4" y="${s.y - 14}" font-size="12.4" font-weight="700" fill="${INK}">下側限界：x̄ が右の5%に出たら外れる</text>
    ${area(s, f, -3.6, 1.645, INDIGO, 0.2)}${area(s, f, 1.645, 3.6, ROSE, 0.5)}${curve(s, f, INDIGO, -3.6, 3.6, 2)}${base(s)}
    ${cut(s, 1.645, '1.645')}
    <text x="${f1(PX(s, -0.3))}" y="${f1(PY(s, 0.12))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">95%</text>
    <text x="${f1(PX(s, 2.75))}" y="${f1(PY(s, 0.1))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">5%</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ (X̄ − μ) ÷ 標準誤差</text>
  </svg>`;
  const cap = `x̄ が右の5%に出たときだけ、下側限界が μ を超えて外れます。端が1.96から1.645に下がるので、「最低でもこれ以上」と言える値が、両側の区間の下端より内側に来ます。`;
  return fig(svg, cap);
}

// ============ 1.17：母比率の区間の被覆確率（20人・正規近似の式） ============
function waldCoverage(): string {
  const W = 340, H = 236, n = 20;
  const b: Box = { x: 40, y: 24, w: 286, h: 160, xMin: 0, xMax: 1, yMax: 1 };
  const yc = (c: number) => b.y + b.h - c * b.h;
  const cov = (p: number) => {
    let c = 0;
    for (let k = 0; k <= n; k++) {
      const q = k / n, h = 1.96 * Math.sqrt((q * (1 - q)) / n);
      if (q - h <= p && p <= q + h) c += binom(n, p, k);
    }
    return c;
  };
  const pts: string[] = [];
  for (let i = 4; i <= 396; i++) { const p = i / 400; pts.push(`${f1(PX(b, p))},${f1(yc(cov(p)))}`); }
  const c05 = cov(0.05);
  const svg = `${svgOpen(W, H, `20人に聞いて正規近似の式で作った95%区間が、真の比率を含む割合。pが0.5付近では95%前後だが、pが0や1に近いと大きく下がり、p＝0.05で${pct(c05, 0)}`)}
    ${[0, 0.5, 0.95].map((v) => `<text x="${b.x - 6}" y="${f1(yc(v) + 4)}" text-anchor="end" font-size="12.4" fill="${v === 0.95 ? ROSE : SLATE}">${pct(v, 0)}</text>`).join('')}
    <line x1="${b.x}" y1="${f1(yc(0.95))}" x2="${b.x + b.w}" y2="${f1(yc(0.95))}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    <line x1="${b.x}" y1="${b.y}" x2="${b.x}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" />
    <polyline points="${pts.join(' ')}" fill="none" stroke="${INDIGO}" stroke-width="1.4" />
    <circle cx="${f1(PX(b, 0.05))}" cy="${f1(yc(c05))}" r="4" fill="${ROSE}" />
    <text x="${f1(PX(b, 0.05) + 8)}" y="${f1(yc(c05) + 4)}" font-size="12.4" font-weight="700" fill="${ROSE}">p ＝ 0.05 で ${pct(c05, 0)}</text>
    ${axes(b, [0, 0.25, 0.5, 0.75, 1])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 真の比率 p／縦軸 ＝ 区間が p を含む確率</text>
  </svg>`;
  const cap = `20人の結果は0〜20人の21通りしかないので、線はギザギザになります。公称は95%でも、p が0や1に近いと大きく下回ります。確率は二項分布から正確に計算しました。`;
  return fig(svg, cap);
}

// ============ 3.6：ジャックナイフ法（5個のデータを1個ずつ除く） ============
function jackknife(): string {
  const W = 340, H = 236, xs = [3, 5, 6, 8, 13];
  const b: Box = { x: 20, y: 30, w: 236, h: 160, xMin: 2, xMax: 14, yMax: 1 };
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const rows = xs.map((_, i) => {
    const y = b.y + 14 + i * 30, rest = xs.filter((_, j) => j !== i), m = mean(rest);
    return `${xs.map((x, j) => j === i
      ? `<circle cx="${f1(PX(b, x))}" cy="${y}" r="4.6" fill="none" stroke="${ROSE}" stroke-width="1.6" />`
      : `<circle cx="${f1(PX(b, x))}" cy="${y}" r="4.6" fill="${INDIGO}" />`).join('')}
    <line x1="${f1(PX(b, m))}" y1="${y - 10}" x2="${f1(PX(b, m))}" y2="${y + 10}" stroke="${AMBER}" stroke-width="2.4" />
    <text x="${b.x + b.w + 14}" y="${y + 4}" font-size="12.4" fill="${INK}">${m}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '5個のデータ3,5,6,8,13から1個ずつ除いた5通りの平均は8,7.5,7.25,6.75,5.5。13を除いたときに最も大きく動く')}
    <text x="${b.x + b.w + 14}" y="${b.y - 10}" font-size="12.4" font-weight="700" fill="${AMBER}">残りの平均</text>
    <line x1="${f1(PX(b, 7))}" y1="${b.y - 2}" x2="${f1(PX(b, 7))}" y2="${b.y + b.h - 8}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 7))}" y="${b.y - 8}" text-anchor="middle" font-size="12.4" fill="${SLATE}">全体の平均 7</text>
    ${rows}
    ${axes(b, [2, 4, 6, 8, 10, 12, 14])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">白抜き ＝ 除いた1個／縦線 ＝ 残り4個の平均</text>
  </svg>`;
  const cap = `1行に1通りずつ、白抜きの1個を除いて残り4個の平均を縦線で示しました。離れた13を除くと平均が大きく動きます。この動き方の大きさから標準誤差を見積もります。`;
  return fig(svg, cap);
}

// ============ 1.17：比率の差（それぞれの区間は重なるが、差の区間は0を含まない） ============
function ciAd(): string {
  const W = 340, H = 262, p1 = 0.12, p2 = 0.09, n = 1000;
  const h1 = 1.96 * Math.sqrt((p1 * (1 - p1)) / n), h2 = 1.96 * Math.sqrt((p2 * (1 - p2)) / n);
  const se = Math.sqrt((p1 * (1 - p1)) / n + (p2 * (1 - p2)) / n), h = 1.96 * se, d = p1 - p2;
  const top: Box = { x: 70, y: 30, w: 256, h: 64, xMin: 6, xMax: 16, yMax: 1 };
  const bot: Box = { x: 70, y: 158, w: 256, h: 50, xMin: -1, xMax: 7, yMax: 1 };
  const row = (b: Box, y: number, m: number, hw: number, lab: string, c: string) => `
    <text x="${b.x - 8}" y="${y + 4}" text-anchor="end" font-size="12.4" fill="${INK}">${lab}</text>
    <line x1="${f1(PX(b, m - hw))}" y1="${y}" x2="${f1(PX(b, m + hw))}" y2="${y}" stroke="${c}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${f1(PX(b, m))}" cy="${y}" r="4.5" fill="${INK}" />`;
  const oL = 100 * (p1 - h1), oR = 100 * (p2 + h2), bl = bot.y + bot.h;
  const svg = `${svgOpen(W, H, '案Aのクリック率12%の区間10.0から14.0%と案Bの9%の区間7.2から10.8%は一部が重なる。それでも差3ポイントの95%信頼区間0.3から5.7ポイントは0を含まない')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">それぞれのクリック率（%）と95%区間</text>
    <rect x="${f1(PX(top, oL))}" y="${top.y}" width="${f1(PX(top, oR) - PX(top, oL))}" height="${top.h}" fill="${ROSE}" fill-opacity="0.12" />
    <text x="${f1((PX(top, oL) + PX(top, oR)) / 2)}" y="${top.y + 32}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">重なる</text>
    ${row(top, top.y + 12, 100 * p1, 100 * h1, '案A', INDIGO)}${row(top, top.y + 52, 100 * p2, 100 * h2, '案B', AMBER)}
    ${axes(top, [6, 8, 10, 12, 14, 16])}
    <text x="4" y="${bot.y - 22}" font-size="12.4" font-weight="700" fill="${INK}">差 A − B の95%信頼区間（ポイント）</text>
    <line x1="${f1(PX(bot, 0))}" y1="${bot.y - 10}" x2="${f1(PX(bot, 0))}" y2="${bl}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(bot, 0) - 5)}" y="${bot.y - 1}" text-anchor="end" font-size="12.4" fill="${ROSE}">差 0</text>
    ${row(bot, bl - 20, 100 * d, 100 * h, 'A − B', TEAL)}
    <text x="${f1(PX(bot, 100 * (d - h)))}" y="${bl - 30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">${(100 * (d - h)).toFixed(1)}</text>
    <text x="${f1(PX(bot, 100 * (d + h)))}" y="${bl - 30}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">${(100 * (d + h)).toFixed(1)}</text>
    ${axes(bot, [-1, 0, 1, 2, 3, 4, 5, 6, 7])}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">差の標準誤差 ＝ √(1.03² ＋ 0.90²) ＝ ${(100 * se).toFixed(2)} ポイント</text>
  </svg>`;
  const cap = `上の2本の区間は ${oL.toFixed(1)}〜${oR.toFixed(1)}% の範囲で重なっていますが、下の差の区間は0を含みません。`;
  return fig(svg, cap);
}

// ============ 1.18：検出力（50人ずつと82人ずつ、2つの山と境界） ============
function powerDesign(): string {
  const W = 340, H = 306, sd = 8, delta = 3.5;
  const panel = (n: number, y0: number, showSplit: boolean) => {
    const se = sd * Math.sqrt(2 / n), c = 1.96 * se, pw = Phi((delta - c) / se) + Phi((-c - delta) / se);
    const b: Box = { x: 14, y: y0 + 22, w: 312, h: 76, xMin: -4, xMax: 8, yMax: 0.34 };
    const f0 = (x: number) => normPdf(x, 0, se), f1d = (x: number) => normPdf(x, delta, se);
    const base = b.y + b.h;
    return `
    <text x="4" y="${y0 + 12}" font-size="12.4" font-weight="700" fill="${INK}">${n}人ずつ（標準誤差 ${f2(se)}）：検出力 ${f2(pw)}</text>
    ${area(b, f1d, -4, c, SLATE, 0.32)}${area(b, f1d, c, 8, TEAL, 0.22)}
    ${area(b, f0, c, 8, ROSE, 0.55)}${area(b, f0, -4, -c, ROSE, 0.55)}
    ${curve(b, f0, INDIGO)}${curve(b, f1d, TEAL)}
    <line x1="${f1(PX(b, c))}" y1="${b.y - 4}" x2="${f1(PX(b, c))}" y2="${base}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 3" />
    <line x1="${f1(PX(b, -c))}" y1="${b.y + 36}" x2="${f1(PX(b, -c))}" y2="${base}" stroke="${INK}" stroke-width="1" stroke-dasharray="4 3" stroke-opacity="0.6" />
    <text x="${f1(PX(b, c) - 4)}" y="${b.y + 6}" text-anchor="end" font-size="12.4" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke">境界 ${f2(c)}</text>
    <text x="${f1(PX(b, -1.6))}" y="${b.y + 22}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">差 0</text>
    <text x="${f1(PX(b, 5.6))}" y="${b.y + 30}" text-anchor="start" font-size="12.4" font-weight="700" fill="${TEAL}">差 3.5</text>
    <text x="${f1(PX(b, c - 0.45))}" y="${base - 5}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}" stroke="#fff" stroke-width="3" paint-order="stroke">β</text>
    ${showSplit ? `
    <line x1="${f1(PX(b, 0))}" y1="${base + 28}" x2="${f1(PX(b, c))}" y2="${base + 28}" stroke="${INDIGO}" stroke-width="2" />
    <line x1="${f1(PX(b, c))}" y1="${base + 28}" x2="${f1(PX(b, delta))}" y2="${base + 28}" stroke="${TEAL}" stroke-width="2" />
    ${[0, c, delta].map((x) => `<line x1="${f1(PX(b, x))}" y1="${base + 23}" x2="${f1(PX(b, x))}" y2="${base + 33}" stroke="${INK}" stroke-width="1.2" />`).join('')}
    <text x="${f1(PX(b, c / 2))}" y="${base + 46}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">1.96 × SE</text>
    <text x="${f1(PX(b, delta) + 4)}" y="${base + 46}" text-anchor="start" font-size="12.4" fill="${TEAL}">0.84 × SE</text>` : ``}
    ${axes(b, [-4, -2, 0, 2, 4, 6, 8])}`;
  };
  const svg = `${svgOpen(W, H, '差が0の山と差が3.5の山。50人ずつでは境界3.14の右に出る確率が0.59、82人ずつでは山が細くなり境界2.45で検出力0.80。境界までの距離は1.96SEと0.84SEの和')}
    ${panel(50, 0, false)}
    ${panel(82, 136, true)}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">赤 ＝ α（両側で5%）／灰 ＝ β／緑 ＝ 検出力</text>
  </svg>`;
  const cap = `横軸は観測される差（mmHg）。青の山は差が本当に0のとき、緑の山は差が本当に3.5のときの分布です。左右の点線が境界です。人数を増やすと2つの山が細くなり、同じ α のまま検出力が上がります。`;
  return fig(svg, cap);
}

// ============ 1.18：検出力曲線（本当の差ごとの検出力、人数3通り） ============
function powerCurve(): string {
  const W = 340, H = 250, sd = 8, delta = 3.5;
  const b: Box = { x: 40, y: 24, w: 282, h: 176, xMin: 0, xMax: 8, yMax: 1 };
  const ns = [[20, SLATE], [50, INDIGO], [82, TEAL]] as const;
  const pw = (n: number) => (d: number) => { const se = sd * Math.sqrt(2 / n), c = 1.96 * se; return Phi((d - c) / se) + Phi((-c - d) / se); };
  const grid = [0.05, 0.5, 0.8, 1].map((v) => `<line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#e2e8f0" />
    <text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('');
  const dots = ns.map(([n, c]) => { const v = pw(n)(delta); return `<circle cx="${f1(PX(b, delta))}" cy="${f1(PY(b, v))}" r="4" fill="${c}" />
    <text x="${f1(PX(b, delta) - 7)}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${f2(v)}</text>`; }).join('');
  const legend = ns.map(([n, c], i) => `<line x1="${b.x + 196}" y1="${b.y + 112 + i * 18}" x2="${b.x + 216}" y2="${b.y + 112 + i * 18}" stroke="${c}" stroke-width="2.4" />
    <text x="${b.x + 222}" y="${b.y + 116 + i * 18}" font-size="12.4" fill="${c}">${n}人ずつ</text>`).join('');
  const svg = `${svgOpen(W, H, '本当の差が0から8までの検出力。差0ではどれも0.05。差3.5で20人ずつ0.28、50人ずつ0.59、82人ずつ0.80')}
    ${grid}
    <line x1="${f1(PX(b, delta))}" y1="${b.y}" x2="${f1(PX(b, delta))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    ${ns.map(([n, c]) => curve(b, pw(n), c, 0, 8, 2.2)).join('')}
    ${dots}${legend}
    ${axes(b, [0, 1, 2, 3, 3.5, 4, 5, 6, 7, 8].filter((t) => t !== 3 && t !== 4))}
    <text x="${b.x - 34}" y="${b.y - 10}" font-size="12.4" fill="${SLATE}">検出力</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">本当の差（mmHg）</text>
  </svg>`;
  const cap = `標準偏差 8、有意水準 5%（両側）で2群を比べたときの検出力です。`;
  return fig(svg, cap);
}

// ============ 2.1：重み付き最小二乗法（大きい店ほど振れ幅が大きい） ============
function wls(): string {
  const W = 340, H = 400;
  const xs = Array.from({ length: 40 }, (_, i) => 10 + Math.round((90 * i) / 39));
  const ys = [7.8, 9.1, 9.4, 10.3, 13.5, 10.8, 10.9, 17, 18.4, 17.9, 20, 13.2, 21.9, 23.4, 20.1, 25.4, 22.6, 29.3, 28.3, 25.3, 30, 29.7, 36.1, 41.3, 37.9, 45.2, 33.3, 34.1, 41.2, 45.1, 45, 56.2, 43, 41.5, 45.3, 41.4, 50.1, 50.3, 59, 47.1];
  const fit = (w: number[]) => {
    let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
    xs.forEach((x, i) => { sw += w[i]; sx += w[i] * x; sy += w[i] * ys[i]; sxx += w[i] * x * x; sxy += w[i] * x * ys[i]; });
    const b1 = (sw * sxy - sx * sy) / (sw * sxx - sx * sx);
    return [(sy - b1 * sx) / sw, b1];
  };
  const o = fit(xs.map(() => 1)), g = fit(xs.map((x) => 1 / (x * x)));
  const b: Box = { x: 36, y: 20, w: 290, h: 184, xMin: 0, xMax: 100, yMax: 70 };
  const PYv = (v: number) => b.y + b.h - (v / 70) * b.h;
  const band = [...xs.map((x) => `${f1(PX(b, x))},${f1(PYv(2 + 0.5 * x + 0.16 * x))}`), ...[...xs].reverse().map((x) => `${f1(PX(b, x))},${f1(PYv(2 + 0.5 * x - 0.16 * x))}`)].join(' ');
  const line = (c: number[], col: string, dash = '') => `<line x1="${f1(PX(b, 5))}" y1="${f1(PYv(c[0] + c[1] * 5))}" x2="${f1(PX(b, 100))}" y2="${f1(PYv(c[0] + c[1] * 100))}" stroke="${col}" stroke-width="2.2"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const svg = `${svgOpen(W, H, '店の広さ10から100平方メートルの40店の売上。広い店ほど点の散らばりが大きい。最小二乗法と重み付き最小二乗法の直線はほぼ重なる。下段は作り直したときの傾きの分布で、標準偏差は最小二乗法 0.0311、重み付き 0.0207')}
    ${[0, 20, 40, 60].map((v) => `<line x1="${b.x}" y1="${f1(PYv(v))}" x2="${b.x + b.w}" y2="${f1(PYv(v))}" stroke="#e2e8f0" /><text x="${b.x - 6}" y="${f1(PYv(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <polygon points="${band}" fill="${INDIGO}" fill-opacity="0.07" />
    ${xs.map((x, i) => `<circle cx="${f1(PX(b, x))}" cy="${f1(PYv(ys[i]))}" r="${f1(1.6 + 30 / x)}" fill="${INDIGO}" fill-opacity="0.7" />`).join('')}
    ${line(o, AMBER, '6 4')}${line(g, TEAL)}
    <text x="${b.x + 4}" y="${b.y + 12}" font-size="12.4" fill="${AMBER}">点線 ＝ 最小二乗法（傾き ${o[1].toFixed(3)}）</text>
    <text x="${b.x + 4}" y="${b.y + 30}" font-size="12.4" fill="${TEAL}">実線 ＝ 重み付き（傾き ${g[1].toFixed(3)}）</text>
    ${axes(b, [0, 20, 40, 60, 80, 100])}
    <text x="${b.x - 30}" y="${b.y - 6}" font-size="12.4" fill="${SLATE}">売上</text>
    <text x="${b.x + b.w / 2}" y="246" text-anchor="middle" font-size="12.4" fill="${SLATE}">店の広さ（㎡）　点が大きいほど重みが大きい</text>
    ${(() => {
      // 下段：傾きの推定値の分布（誤差が正規なので傾きも正規。標準偏差は式で計算）
      const n = xs.length, mx = xs.reduce((a, x) => a + x, 0) / n, sxx = xs.reduce((a, x) => a + (x - mx) ** 2, 0);
      const sO = Math.sqrt(xs.reduce((a, x) => a + (x - mx) ** 2 * (0.08 * x) ** 2, 0)) / sxx;
      const w = xs.map((x) => 1 / (0.08 * x) ** 2), sw = w.reduce((a, v) => a + v, 0), swx = w.reduce((a, v, i) => a + v * xs[i], 0), swxx = w.reduce((a, v, i) => a + v * xs[i] ** 2, 0);
      const sW = Math.sqrt(sw / (sw * swxx - swx * swx));
      const pl = plane({ x0: 36, y0: 290, w: 290, h: 72, xMin: 0.4, xMax: 0.6, yMin: 0, yMax: 21 });
      return `<text x="14" y="272" font-size="12.6" font-weight="700" fill="${INK}">作り直したときの傾きの分布（数字＝標準偏差）</text>
        ${pl.line((v) => normPdf(v, 0.5, sO), AMBER, 2.2, 0.4, 0.6, '6 4')}${pl.line((v) => normPdf(v, 0.5, sW), TEAL, 2.2)}
        ${pl.xAxis([0.4, 0.45, 0.5, 0.55, 0.6], 0.5)}
        ${halo(pl.X(0.48), pl.Y(19), `重み付き　${sW.toFixed(4)}`, TEAL, { anchor: 'end' })}
        ${halo(pl.X(0.47), pl.Y(10.5), `最小二乗法　${sO.toFixed(4)}`, '#b45309', { anchor: 'end' })}
        <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝傾きの推定値（真の値 0.5）</text>`;
    })()}
  </svg>`;
  const cap = `模擬データです（真の直線は 売上 ＝ 2 ＋ 0.5 × 広さ、誤差の標準偏差は広さの 0.08 倍）。薄い帯は真の直線から標準偏差2つ分の範囲で、右へ行くほど広がります。この1回では2本の直線はほぼ重なりますが、下段のとおり、重み付きのほうが傾きの推定値が真の値の近くに集まります。`;
  return fig(svg, cap);
}


// ============ 2.1b：Lasso のひし形と Ridge の円に、残差平方和の等高線が触れる点 ============
function lassoRidge(): string {
  const W = 340, H = 248, bh = [2, 0.4], rho = 0.5, t = 1.5;
  // 残差平方和は最小二乗推定量 bh からのずれの2次式（説明変数の相関 rho）
  const rss = (p: number[]) => { const d0 = p[0] - bh[0], d1 = p[1] - bh[1]; return d0 * d0 + 2 * rho * d0 * d1 + d1 * d1; };
  const best = (edge: (s: number) => number[]) => {
    let m = edge(0), v = rss(m);
    for (let i = 1; i <= 4000; i++) { const p = edge((2 * Math.PI * i) / 4000); if (rss(p) < v) { v = rss(p); m = p; } }
    return m;
  };
  const diamond = (s: number) => { const c = Math.cos(s), d = Math.sin(s), k = t / (Math.abs(c) + Math.abs(d)); return [k * c, k * d]; };
  const circle = (s: number) => [t * Math.cos(s), t * Math.sin(s)];
  const lo = -1.6, hi = 2.8, S = 136, top = 46;
  const panel = (x0: number, name: string, col: string, shape: (s: number) => number[]) => {
    const p = best(shape), c = rss(p);
    const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * S, Y = (v: number) => top + S - ((v - lo) / (hi - lo)) * S;
    const ring = Array.from({ length: 121 }, (_, i) => { const s = (2 * Math.PI * i) / 120, u = [Math.cos(s), Math.sin(s)], r = Math.sqrt(c / rss([bh[0] + u[0], bh[1] + u[1]])); return `${f1(X(bh[0] + r * u[0]))},${f1(Y(bh[1] + r * u[1]))}`; }).join(' ');
    const region = Array.from({ length: 121 }, (_, i) => { const q = shape((2 * Math.PI * i) / 120); return `${f1(X(q[0]))},${f1(Y(q[1]))}`; }).join(' ');
    const p1 = Math.abs(p[1]) < 0.005 ? 0 : p[1];
    return { p, svg: `
    <text x="${x0 + S / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${col}">${name}</text>
    <line x1="${X(lo)}" y1="${f1(Y(0))}" x2="${X(hi)}" y2="${f1(Y(0))}" stroke="${SLATE}" />
    <line x1="${f1(X(0))}" y1="${Y(lo)}" x2="${f1(X(0))}" y2="${Y(hi)}" stroke="${SLATE}" />
    ${[-1, 1].map((v) => `<text x="${f1(X(v))}" y="${f1(Y(0) + 14)}" text-anchor="middle" font-size="12" fill="${SLATE}" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`).join('')}
    ${[-1, 1, 2].map((v) => `<text x="${f1(X(0) - 4)}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`).join('')}
    <text x="${f1(X(0) + 5)}" y="${Y(hi) + 10}" font-size="12.4" fill="${INK}">β₂</text>
    <polygon points="${region}" fill="${col}" fill-opacity="0.16" stroke="${col}" stroke-width="1.6" />
    <polygon points="${ring}" fill="none" stroke="${AMBER}" stroke-width="1.8" />
    <circle cx="${f1(X(bh[0]))}" cy="${f1(Y(bh[1]))}" r="3.5" fill="${AMBER}" />
    <circle cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="4.5" fill="${INK}" />
    <text x="${x0 + S / 2}" y="${top + S + 34}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">答え (${f2(p[0])}, ${f2(p1)})</text>` };
  };
  const L = panel(18, 'Lasso：ひし形', INDIGO, diamond), R = panel(184, 'Ridge：円', TEAL, circle);
  const svg = `${svgOpen(W, H, `係数2つの平面。オレンジの点が最小二乗推定量 (2, 0.4)、オレンジの楕円は残差平方和の等高線。Lasso のひし形には角 (${f2(L.p[0])}, 0) で触れ、β₂ がちょうど0になる。Ridge の円には (${f2(R.p[0])}, ${f2(R.p[1])}) で触れ、β₂ は0にならない`)}
    <text x="${W / 2}" y="34" text-anchor="middle" font-size="12" fill="${AMBER}">● 最小二乗推定量 (2, 0.4)　◯ 残差平方和の等高線</text>
    ${L.svg}${R.svg}
    <text x="${W / 2}" y="${H - 2}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸 β₁・縦軸 β₂</text>
  </svg>`;
  const cap = `係数が2つ、説明変数の相関が 0.5 の模擬の例です。どちらも係数の大きさを ${t} 以下に抑えた範囲（Lasso は |β₁|＋|β₂| ≤ ${t}、Ridge は β₁²＋β₂² ≤ ${t}²）の中で、残差平方和が最も小さい点（等高線が範囲に初めて触れる黒い点）が答えです。Lasso は角で触れて β₂ がちょうど 0、Ridge は β₂ が ${f2(R.p[1])} に縮むだけで 0 になりません。`;
  return fig(svg, cap);
}


// ============ 2.1d 節1：部屋の広さと家賃（40件）。家賃そのままと対数で残差を比べ、l を尤度で選ぶ ============
function rentData() {
  const xs = Array.from({ length: 40 }, (_, i) => 15 + Math.round((85 * i) / 39));
  const ys = [3.1, 4, 3.5, 3.4, 4.2, 4.7, 5.4, 4.8, 5.7, 6, 6.5, 5.3, 6.2, 5.4, 8.2, 8.6, 8.7, 8.8, 7.7, 8.7, 8, 10.1, 9.1, 6.7, 8.6, 10.4, 13.6, 9.1, 11.8, 9.8, 12, 13.8, 15.9, 15.3, 12.6, 18.3, 16.5, 25.1, 19.6, 21.4];
  const n = xs.length, mx = xs.reduce((a, v) => a + v, 0) / n, sxx = xs.reduce((a, v) => a + (v - mx) ** 2, 0);
  const bc = (y: number, l: number) => (Math.abs(l) < 1e-9 ? Math.log(y) : (y ** l - 1) / l);
  const fitL = (l: number) => {
    const z = ys.map((y) => bc(y, l)), mz = z.reduce((a, v) => a + v, 0) / n;
    const b = xs.reduce((a, x, i) => a + (x - mx) * (z[i] - mz), 0) / sxx, a0 = mz - b * mx;
    const fit = xs.map((x) => a0 + b * x), e = z.map((v, i) => v - fit[i]);
    const rss = e.reduce((s, v) => s + v * v, 0);
    const ll = (-n / 2) * Math.log(rss / n) + (l - 1) * ys.reduce((s, y) => s + Math.log(y), 0);
    const sd = (a: number[]) => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length);
    return { b, fit, e, ll, ratio: sd(e.slice(n / 2)) / sd(e.slice(0, n / 2)) };
  };
  const grid = Array.from({ length: 201 }, (_, k) => -1 + k / 100), lls = grid.map((l) => fitL(l).ll);
  const top = Math.max(...lls), lBest = grid[lls.indexOf(top)];
  const inside = grid.filter((_, k) => lls[k] > top - 1.92);
  return { xs, ys, n, fitL, grid, lls, top, lBest, lo: inside[0], hi: inside[inside.length - 1] };
}

function boxcoxResid(): string {
  const mn = (v: number, d = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
  const W = 344, H = 414, d = rentData(), r1 = d.fitL(1), r0 = d.fitL(0);
  const panel = (r: ReturnType<typeof d.fitL>, y0: number, lim: number, tick: number, t: string, c: string) => {
    const lo = Math.min(...r.fit), hi = Math.max(...r.fit), pad = (hi - lo) * 0.04;
    const P = plane({ x0: 36, y0, w: 290, h: 70, xMin: lo - pad, xMax: hi + pad, yMin: -lim, yMax: lim });
    for (const v of r.e) if (Math.abs(v) > lim) throw new Error(`f-boxcox-resid：点が枠の外（${v}）`);
    return `<text x="14" y="${y0 - 8}" font-size="12.6" font-weight="700" fill="${c}">${t}</text>
      <rect x="36" y="${y0}" width="290" height="70" fill="none" stroke="#e2e8f0" />
      <line x1="36" y1="${f1(P.Y(0))}" x2="326" y2="${f1(P.Y(0))}" stroke="${SLATE}" stroke-dasharray="4 3" />
      ${[-tick, 0, tick].map((v) => `<text x="30" y="${f1(P.Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')}
      ${r.e.map((v, i) => `<circle cx="${f1(P.X(r.fit[i]))}" cy="${f1(P.Y(v))}" r="2.8" fill="${c}" />`).join('')}
      ${halo(40, y0 + 15, `右半分の幅は左の ${f1(r.ratio)} 倍`, c, { bold: true })}`;
  };
  const L = plane({ x0: 40, y0: 262, w: 286, h: 96, xMin: -1, xMax: 1, yMin: -24, yMax: 1 });
  const rel = (l: number) => d.fitL(l).ll - d.top;
  const band = `<rect x="${f1(L.X(d.lo))}" y="262" width="${f1(L.X(d.hi) - L.X(d.lo))}" height="96" fill="${TEAL}" fill-opacity="0.12" />`;
  const svg = `${svgOpen(W, H, `部屋の広さと家賃40件の残差プロット2段と、l の尤度の曲線。家賃そのままでは右へ広がり右半分の幅が左の${f1(r1.ratio)}倍、対数をとると${f1(r0.ratio)}倍にそろう。尤度は l＝${mn(d.lBest)} で最大で、0 はその近くの範囲に入り、0.5 と 1 は外れる`)}
    ${panel(r1, 26, 9, 5, '① 家賃そのまま（l＝1）：右へ広がり、曲がる', ROSE)}
    ${panel(r0, 132, 0.5, 0.3, '② 家賃の対数（l＝0）：幅がそろう', TEAL)}
    <text x="${W / 2}" y="222" text-anchor="middle" font-size="12" fill="${SLATE}">横軸＝予測値（右ほど大きい）、縦軸＝残差</text>
    <text x="14" y="252" font-size="12.6" font-weight="700" fill="${INK}">③ どの l がよいか：尤度の曲線（頂上との差）</text>
    ${band}
    ${L.yTicks([0, -10, -20])}
    ${L.line(rel, INDIGO, 2.4)}
    ${[0, 0.5, 1].map((l) => `<circle cx="${f1(L.X(l))}" cy="${f1(L.Y(rel(l)))}" r="4" fill="${l === 0 ? TEAL : ROSE}" />`).join('')}
    ${halo(L.X(0) - 10, L.Y(rel(0)) + 30, `頂上 l＝${mn(d.lBest)}`, INDIGO, { anchor: 'end', bold: true })}
    ${halo(L.X(0.5) - 8, L.Y(rel(0.5)) + 4, `0.5：${mn(rel(0.5), 1)}`, ROSE, { anchor: 'end' })}
    ${halo(L.X(1) - 10, L.Y(rel(1)) + 4, `1：${mn(rel(1), 1)}`, ROSE, { anchor: 'end' })}
    ${L.xAxis([-1, -0.5, 0, 0.5, 1], 0, TEAL)}
    ${footLines(W, H, [{ s: `横軸＝l、塗り＝頂上から 1.92 以内（${mn(d.lo)}〜${mn(d.hi)}）` }])}
  </svg>`;
  const cap = `模擬データです（家賃は広さとともに何割ずつ増え、揺れも何割ずつ）。①は家賃をそのまま直線で表した残差で、右へ広がり、両端が上に曲がります。②は対数をとった残差で、幅がそろい曲がりも消えます。③の尤度は l＝${mn(d.lBest)} で最大です。塗りは頂上から 1.92 以内、つまり尤度比検定で「l はこの値」としても5%で棄却されない範囲で、解釈しやすい 0（対数）はこの中に入ります。`;
  return fig(svg, cap);
}

// ============ 2.1d 節1：Box-Cox 変換の曲線。どれも (1, 0) を傾き1で通り、l が小さいほど大きい y を強く縮める ============
function boxcoxCurves(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 40, y0: 18, w: 220, h: 180, xMin: 0, xMax: 4, yMin: -3, yMax: 3.2 });
  const bc = (l: number) => (y: number) => (y <= 0 ? NaN : Math.abs(l) < 1e-9 ? Math.log(y) : (y ** l - 1) / l);
  const ls = [{ l: 1, c: SLATE, t: 'l＝1' }, { l: 0.5, c: TEAL, t: 'l＝0.5' }, { l: 0, c: INDIGO, t: 'l＝0' }, { l: -0.5, c: ROSE, t: 'l＝−0.5' }];
  const svg = `${svgOpen(W, H, 'Box-Cox 変換の4本の曲線。l＝1 は y−1 の直線、0.5、0（対数）、−0.5 の順に大きい y を強く縮める。4本とも y＝1 で0になり、そこでの傾きは1。y＝4 での値は 3、2、1.39、1')}
    ${P.yTicks([-3, -2, -1, 0, 1, 2, 3])}
    <line x1="${f1(P.X(1))}" y1="${P.y0}" x2="${f1(P.X(1))}" y2="${P.y0 + P.h}" stroke="${SLATE}" stroke-dasharray="3 3" stroke-opacity="0.6" />
    ${ls.map((o) => P.line(bc(o.l), o.c, o.l === 1 ? 1.8 : 2.4, 0.17, 4, o.l === 1 ? '5 4' : '')).join('')}
    <circle cx="${f1(P.X(1))}" cy="${f1(P.Y(0))}" r="4.2" fill="${INK}" />
    ${halo(P.X(1) + 7, P.Y(0) + 16, '(1, 0) で傾き1', INK, { bold: true })}
    ${ls.map((o) => halo(P.X(4) + 5, P.Y(bc(o.l)(4)) + (o.l === -0.5 ? 9 : o.l === 0 ? 1 : 4), `${o.t}：${f2(bc(o.l)(4)).replace(/\.?0+$/, '')}`, o.c, { size: 12 })).join('')}
    ${P.xAxis([0, 1, 2, 3, 4])}
    ${footLines(W, H, [{ s: '横軸＝元の値 y、縦軸＝変換後 y⁽ˡ⁾、右端は y＝4 の値' }])}
  </svg>`;
  const cap = '1を引いて l で割るので、どの l でも y＝1 で0、そこでの傾きは1にそろいます。l＝1 は1を引くだけで形は変わりません。l が小さいほど大きい y を強く縮め、l を0に近づけると曲線は対数 log y に重なります。';
  return fig(svg, cap);
}

// ============ 2.1d 節2：振れ幅で割ると誤差の幅がそろう（f-wls と同じ40店） ============
function wlsScaled(): string {
  const W = 344, H = 330;
  const xs = Array.from({ length: 40 }, (_, i) => 10 + Math.round((90 * i) / 39));
  const ys = [7.8, 9.1, 9.4, 10.3, 13.5, 10.8, 10.9, 17, 18.4, 17.9, 20, 13.2, 21.9, 23.4, 20.1, 25.4, 22.6, 29.3, 28.3, 25.3, 30, 29.7, 36.1, 41.3, 37.9, 45.2, 33.3, 34.1, 41.2, 45.1, 45, 56.2, 43, 41.5, 45.3, 41.4, 50.1, 50.3, 59, 47.1];
  const sig = xs.map((x) => 0.08 * x), w = sig.map((s) => 1 / (s * s));
  let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
  xs.forEach((x, i) => { sw += w[i]; sx += w[i] * x; sy += w[i] * ys[i]; sxx += w[i] * x * x; sxy += w[i] * x * ys[i]; });
  const b1 = (sw * sxy - sx * sy) / (sw * sxx - sx * sx), b0 = (sy - b1 * sx) / sw;
  const e = xs.map((x, i) => ys[i] - (b0 + b1 * x)), z = e.map((v, i) => v / sig[i]);
  const panel = (vals: number[], y0: number, lim: number, ticks: number[], bandHalf: (x: number) => number, t: string, c: string) => {
    const P = plane({ x0: 36, y0, w: 290, h: 92, xMin: 0, xMax: 100, yMin: -lim, yMax: lim });
    for (const v of vals) if (Math.abs(v) > lim) throw new Error(`f-wls-scaled：点が枠の外（${v}）`);
    const poly = [...xs.map((x) => `${f1(P.X(x))},${f1(P.Y(bandHalf(x)))}`), ...[...xs].reverse().map((x) => `${f1(P.X(x))},${f1(P.Y(-bandHalf(x)))}`)].join(' ');
    return `<text x="14" y="${y0 - 8}" font-size="12.6" font-weight="700" fill="${c}">${t}</text>
      <polygon points="${poly}" fill="${c}" fill-opacity="0.1" />
      <rect x="36" y="${y0}" width="290" height="92" fill="none" stroke="#e2e8f0" />
      <line x1="36" y1="${f1(P.Y(0))}" x2="326" y2="${f1(P.Y(0))}" stroke="${SLATE}" stroke-dasharray="4 3" />
      ${ticks.map((v) => `<text x="30" y="${f1(P.Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')}
      ${vals.map((v, i) => `<circle cx="${f1(P.X(xs[i]))}" cy="${f1(P.Y(v))}" r="2.8" fill="${c}" />`).join('')}`;
  };
  const svg = `${svgOpen(W, H, '40店の残差を店の広さに対して描いた2段の図。上は残差そのままで、薄い帯（標準偏差2つ分）が右へ広がる。下は各残差をその店の振れ幅 σᵢ（広さの0.08倍）で割ったもので、帯の幅が ±2 で一定になる')}
    ${panel(e, 26, 15, [-10, 0, 10], (x) => 2 * 0.08 * x, '① 残差そのまま（万円）：右へ広がる', AMBER)}
    ${panel(z, 166, 3, [-2, 0, 2], () => 2, '② 残差 ÷ σᵢ：幅がそろう', TEAL)}
    ${(() => { const P = plane({ x0: 36, y0: 166, w: 290, h: 92, xMin: 0, xMax: 100, yMin: 0, yMax: 1 }); return P.xAxis([0, 20, 40, 60, 80, 100]); })()}
    ${footLines(W, H, [{ s: '横軸＝店の広さ（㎡）、帯＝標準偏差2つ分' }, { s: 'σᵢ＝その店の誤差の標準偏差（広さの0.08倍）' }])}
  </svg>`;
  const cap = '①の幅は広さに比例して広がります。②のように各店の残差をその店の振れ幅で割ると、どの店も同じ幅に収まり、最小二乗法の前提（分散が同じ）に戻ります。';
  return fig(svg, cap);
}

// ============ 2.1d 節3：Ridge で係数を縮めると、偏り²は増えるが分散がそれ以上に減る ============
function ridgeBiasVar(): string {
  const W = 344, H = 262, n = 30, r = 0.95, beta = [1, 1], sig = 0.7;
  const ev = [n * (1 + r), n * (1 - r)], proj = [(beta[0] + beta[1]) / Math.SQRT2, (beta[0] - beta[1]) / Math.SQRT2];
  const parts = (l: number) => { let b2 = 0, v = 0; for (let k = 0; k < 2; k++) { b2 += ((ev[k] / (ev[k] + l) - 1) * proj[k]) ** 2; v += (sig * sig * ev[k]) / (ev[k] + l) ** 2; } return { b2, v, m: b2 + v }; };
  let lB = 0, mB = Infinity; for (let l = 0; l <= 40; l += 0.05) { const m = parts(l).m; if (m < mB) { mB = m; lB = l; } }
  const P = plane({ x0: 44, y0: 22, w: 282, h: 170, xMin: 0, xMax: 40, yMin: 0, yMax: 0.36 });
  const m0 = parts(0).m;
  const svg = `${svgOpen(W, H, `横軸 λ、縦軸 係数の推定の誤差。分散は λ＝0 の ${f2(m0)} から急に下がり、偏りの2乗はゆっくり上がる。和の平均二乗誤差は λ＝${f1(lB)} で最小 ${mB.toFixed(3)}`)}
    ${P.yTicks([0, 0.1, 0.2, 0.3])}
    ${P.line((l) => parts(l).v, TEAL, 2, 0, 40, '5 4')}
    ${P.line((l) => parts(l).b2, AMBER, 2, 0, 40, '5 4')}
    ${P.line((l) => parts(l).m, INDIGO, 2.8)}
    <line x1="${f1(P.X(lB))}" y1="${f1(P.Y(mB))}" x2="${f1(P.X(lB))}" y2="${P.y0 + P.h}" stroke="${INDIGO}" stroke-dasharray="2 3" />
    <circle cx="${f1(P.X(lB))}" cy="${f1(P.Y(mB))}" r="4.4" fill="${INDIGO}" />
    <circle cx="${f1(P.X(0))}" cy="${f1(P.Y(m0))}" r="4.4" fill="${INK}" />
    ${halo(P.X(0) + 8, P.Y(m0) + 4, `最小二乗法（λ＝0） ${m0.toFixed(3)}`, INK, { bold: true })}
    ${halo(P.X(lB) + 6, P.Y(mB) - 10, `最小 λ≈${Math.round(lB)}：${mB.toFixed(3)}`, INDIGO, { bold: true })}
    ${halo(P.X(31), P.Y(parts(31).b2) + 20, '偏り²', '#b45309')}
    ${halo(P.X(24), P.Y(parts(24).v) - 6, '分散', TEAL)}
    ${halo(P.X(17), P.Y(0.26), '平均二乗誤差＝偏り²＋分散', INDIGO, { anchor: 'middle' })}
    ${P.xAxis([0, 10, 20, 30, 40])}
    ${footLines(W, H, [{ s: '横軸＝罰則の強さ λ、縦軸＝係数2つの推定の誤差' }])}
  </svg>`;
  const cap = `模擬の例です（説明変数2つの相関 0.95、データ30個、真の係数はどちらも1、誤差の標準偏差 0.7）。λ を少し大きくするだけで分散が大きく減り、偏り²の増え方はそれより小さいので、平均二乗誤差は λ≈${Math.round(lB)} で最小二乗法の約${Math.round(m0 / mB)}分の1になります。大きくしすぎると偏りが勝ちます。`;
  return fig(svg, cap);
}

// ============ 2.1d 節3：λ を大きくしたときの係数の道（f-lasso-ridge と同じ例） ============
function regPath(): string {
  const W = 344, H = 330, rho = 0.5, bh = [2, 0.4];
  const ridge = (l: number) => { const a = 1 + l, v = [bh[0] + rho * bh[1], rho * bh[0] + bh[1]], det = a * a - rho * rho; return [(a * v[0] - rho * v[1]) / det, (-rho * v[0] + a * v[1]) / det]; };
  const st = (z: number, t: number) => Math.sign(z) * Math.max(Math.abs(z) - t, 0);
  const lasso = (l: number) => { const b = [0, 0]; for (let it = 0; it < 300; it++) for (let j = 0; j < 2; j++) { const k = 1 - j; b[j] = st(bh[j] - rho * (b[k] - bh[k]), l / 2); } return b; };
  const find = (j: number) => { for (let l = 0; l <= 6; l += 0.001) if (Math.abs(lasso(l)[j]) < 1e-9) return l; return NaN; };
  const z2 = find(1), z1 = find(0);
  const panel = (fn: (l: number) => number[], y0: number, t: string, c: string) => {
    const P = plane({ x0: 40, y0, w: 286, h: 100, xMin: 0, xMax: 6, yMin: 0, yMax: 2.1 });
    return { P, s: `<text x="14" y="${y0 - 8}" font-size="12.6" font-weight="700" fill="${c}">${t}</text>
      ${P.yTicks([0, 1, 2])}
      ${P.line((l) => fn(l)[0], INDIGO, 2.4)}${P.line((l) => fn(l)[1], AMBER, 2.4)}
      ${halo(P.X(0.1), P.Y(fn(0)[0]) + 16, 'β₁', INDIGO, { bold: true })}${halo(P.X(0.1), P.Y(fn(0)[1]) - 8, 'β₂', '#b45309', { bold: true })}` };
  };
  const R = panel(ridge, 26, 'Ridge：2つとも0へ近づくが、0にはならない', TEAL);
  const L = panel(lasso, 168, 'Lasso：β₂ が先にちょうど0、続いて β₁ も0', INDIGO);
  const p14 = lasso(1.4);
  const svg = `${svgOpen(W, H, `罰則の強さ λ を0から6まで大きくしたときの係数。Ridge は λ＝6 でも (${f2(ridge(6)[0])}, ${f2(ridge(6)[1])}) で、0にはなりません。Lasso は λ＝${f1(z2)} で β₂ がちょうど0、λ＝${f1(z1)} で β₁ も0。λ＝1.4 で (${f2(p14[0])}, 0) になり、上の図の答えと同じ`)}
    ${R.s}${R.P.xAxis([0, 1, 2, 3, 4, 5, 6])}
    ${halo(R.P.X(6) - 2, R.P.Y(ridge(6)[0]) - 8, f2(ridge(6)[0]), INDIGO, { anchor: 'end' })}
    ${L.s}
    ${[z2, z1].map((z) => `<line x1="${f1(L.P.X(z))}" y1="${L.P.y0}" x2="${f1(L.P.X(z))}" y2="${L.P.y0 + L.P.h}" stroke="${ROSE}" stroke-dasharray="3 3" />`).join('')}
    ${halo(L.P.X(z2) + 4, L.P.Y(0) - 6, `λ＝${f1(z2)} で β₂＝0`, ROSE, { bold: true })}
    ${halo(L.P.X(6) - 2, L.P.Y(1.6), `λ＝${f1(z1)} で β₁＝0`, ROSE, { anchor: 'end', bold: true })}
    <circle cx="${f1(L.P.X(1.4))}" cy="${f1(L.P.Y(p14[0]))}" r="4.2" fill="${INK}" />
    ${halo(L.P.X(1.4) + 7, L.P.Y(p14[0]) - 6, `λ＝1.4：(${f2(p14[0])}, 0)`, INK)}
    ${L.P.xAxis([0, 1, 2, 3, 4, 5, 6])}
    ${footLines(W, H, [{ s: '横軸＝罰則の強さ λ、縦軸＝係数' }, { s: 'λ＝0 は最小二乗法の答え (2, 0.4)' }])}
  </svg>`;
  const cap = `上の図と同じ例です。Ridge の β₂ は最初わずかに増えます（相関のある2つの係数を互いに近づけるため）が、λ を大きくすると2つとも0へ近づき、ちょうど0にはなりません。Lasso の黒い点は上の図のひし形の答えと同じで、λ を決めることは、ひし形の大きさを決めることに当たります。`;
  return fig(svg, cap);
}

// ============ 2.1d 節1：対数で当てはめた式を家賃に戻す。10㎡ごとに ×1.22 ============
function rentFit(): string {
  const W = 344, H = 262, d = rentData(), n = d.n;
  const mx = d.xs.reduce((a, v) => a + v, 0) / n, my = d.ys.reduce((a, v) => a + v, 0) / n;
  const b1 = d.xs.reduce((a, x, i) => a + (x - mx) * (d.ys[i] - my), 0) / d.xs.reduce((a, x) => a + (x - mx) ** 2, 0), a1 = my - b1 * mx;
  const lz = d.ys.map(Math.log), mz = lz.reduce((a, v) => a + v, 0) / n;
  const b = d.xs.reduce((a, x, i) => a + (x - mx) * (lz[i] - mz), 0) / d.xs.reduce((a, x) => a + (x - mx) ** 2, 0), a = mz - b * mx;
  const g = (x: number) => Math.exp(a + b * x);
  const P = plane({ x0: 40, y0: 20, w: 286, h: 186, xMin: 10, xMax: 100, yMin: 0, yMax: 27 });
  const steps = [50, 60, 70, 80];
  const svg = `${svgOpen(W, H, `部屋の広さ15から100平方メートルと家賃40件の散布図。灰色の直線は家賃をそのまま当てはめた線、青い曲線は対数で当てはめた式を家賃に戻した曲線 e^(${f2(a)}+${b.toFixed(3)}×広さ)。曲線は10平方メートルごとに${f2(Math.exp(10 * b))}倍になる`)}
    ${P.yTicks([0, 5, 10, 15, 20, 25])}
    ${d.xs.map((x, i) => `<circle cx="${f1(P.X(x))}" cy="${f1(P.Y(d.ys[i]))}" r="3" fill="${SLATE}" fill-opacity="0.55" />`).join('')}
    ${P.line((x) => a1 + b1 * x, SLATE, 1.8, 15, 100, '5 4')}
    ${P.line(g, INDIGO, 2.6, 15, 100)}
    ${steps.map((x) => `<line x1="${f1(P.X(x))}" y1="${f1(P.Y(g(x)))}" x2="${f1(P.X(x + 10))}" y2="${f1(P.Y(g(x)))}" stroke="${ROSE}" stroke-width="1.4" />
      <line x1="${f1(P.X(x + 10))}" y1="${f1(P.Y(g(x)))}" x2="${f1(P.X(x + 10))}" y2="${f1(P.Y(g(x + 10)))}" stroke="${ROSE}" stroke-width="1.4" />
      ${halo(P.X(x + 10) + 3, (P.Y(g(x)) + P.Y(g(x + 10))) / 2 + 4, `×${f2(Math.exp(10 * b))}`, ROSE, { size: 12 })}`).join('')}
    ${halo(P.X(13), P.Y(25), `${b.toFixed(3)}×10＝${f2(10 * b)} → e<tspan dy="-5">${f2(10 * b)}</tspan><tspan dy="5">≈${f2(Math.exp(10 * b))}</tspan>`, INK, { bold: true })}
    ${halo(P.X(13), P.Y(22.4), '実線＝対数の式を家賃に戻した曲線', INDIGO)}
    ${halo(P.X(13), P.Y(19.8), '点線＝家賃をそのまま当てはめた直線', SLATE)}
    ${P.xAxis([20, 40, 60, 80, 100])}
    <text x="${P.X(10)}" y="14" font-size="12" fill="${SLATE}">家賃（万円）</text>
    ${footLines(W, H, [{ s: '横軸＝部屋の広さ（㎡）' }, { s: '予測は対数の尺度で行い、e の何乗かに戻して家賃にする' }])}
  </svg>`;
  const cap = `係数 ${b.toFixed(3)} は、広さが1㎡増えると対数が ${b.toFixed(3)} 増える、つまり家賃が e<sup>${b.toFixed(3)}</sup>≈${(Math.exp(b)).toFixed(3)} 倍になるという意味です。10㎡なら ${f2(Math.exp(10 * b))} 倍、約${Math.round((Math.exp(10 * b) - 1) * 100)}%増えます。曲線は狭い部屋でも家賃が負にならず、広い部屋ほど急に増えます。`;
  return fig(svg, cap);
}

// ============ 2.1d 節3：相関 0.95 の2変数では残差平方和の谷が細長く、推定値は谷に沿って散らばる ============
function collinearValley(): string {
  const W = 344, H = 250, n = 30, sig = 0.7, beta = [1, 1];
  const g = gaussFrom(mulberry32(20261219));
  const panel = (x0: number, r: number, t: string, c: string) => {
    const S = 140, lo = -0.4, hi = 2.4, top = 44;
    const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * S, Y = (v: number) => top + S - ((v - lo) / (hi - lo)) * S;
    const sp = sig / Math.sqrt(n * (1 + r)), sm = sig / Math.sqrt(n * (1 - r)); // 等高線と推定値の散らばりの半径（(1,1) 方向と (1,−1) 方向）
    const ell = (k: number) => Array.from({ length: 73 }, (_, i) => { const s = (2 * Math.PI * i) / 72, u = k * sp * Math.cos(s), v = k * sm * Math.sin(s); return `${f1(X(beta[0] + (u + v) / Math.SQRT2))},${f1(Y(beta[1] + (u - v) / Math.SQRT2))}`; }).join(' ');
    const pts = Array.from({ length: 40 }, () => { const u = sp * g(), v = sm * g(); return [beta[0] + (u + v) / Math.SQRT2, beta[1] + (u - v) / Math.SQRT2]; });
    for (const p of pts) if (p[0] < lo || p[0] > hi || p[1] < lo || p[1] > hi) throw new Error('f-collinear-valley：点が枠の外＝種を変える');
    const se = sig / Math.sqrt(n * (1 - r * r));
    return { se, s: `<text x="${x0 + S / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${c}">${t}</text>
      <rect x="${x0}" y="${top}" width="${S}" height="${S}" fill="none" stroke="#e2e8f0" />
      ${[0, 1, 2].map((v) => `<text x="${f1(X(v))}" y="${top + S + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text><text x="${x0 - 4}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
      ${[1, 2, 3].map((k) => `<polygon points="${ell(k)}" fill="none" stroke="${AMBER}" stroke-width="1.3" stroke-opacity="${1.1 - k * 0.25}" />`).join('')}
      ${pts.map((p) => `<circle cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="2.6" fill="${c}" fill-opacity="0.75" />`).join('')}
      <circle cx="${f1(X(1))}" cy="${f1(Y(1))}" r="4.4" fill="${INK}" />
      <text x="${x0 + S / 2}" y="${top + S + 32}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">β₁ の標準誤差 ${f2(se)}</text>` };
  };
  const A = panel(30, 0, '相関 0：丸い谷', TEAL), B = panel(194, 0.95, '相関 0.95：細長い谷', ROSE);
  const svg = `${svgOpen(W, H, `横軸 β₁、縦軸 β₂。オレンジの線は残差平方和の等高線、点はデータを40回作り直したときの最小二乗推定値、黒い点は真の値 (1, 1)。相関0では等高線が丸く点が固まり、標準誤差 ${f2(A.se)}。相関0.95では等高線が右下がりに細長く、点が谷に沿って散らばり、標準誤差 ${f2(B.se)}（${f1(B.se / A.se)}倍）`)}
    <text x="${W / 2}" y="34" text-anchor="middle" font-size="12" fill="${SLATE}">● 真の値 (1, 1)　◯ 残差平方和の等高線</text>
    ${A.s}${B.s}
    ${footLines(W, H, [{ s: `横軸 β₁・縦軸 β₂、点＝作り直した推定値40回` }])}
  </svg>`;
  const cap = `この節の後の「偏り²と分散」の図と同じ設定です（データ30個、真の係数はどちらも1、誤差の標準偏差 0.7）。相関 0.95 では VIF＝${f1(1 / (1 - 0.95 ** 2))} で、標準誤差は相関0のときの約${f1(B.se / A.se)}倍（√VIF）です。谷の底では β₁＋β₂ がほぼ一定で、片方を大きく、もう片方を小さくしても残差平方和がほとんど変わりません。`;
  return fig(svg, cap);
}

// ============ 2.1d 節2：誤差の分散共分散行列 Σ の3つの形。①は②の、②は③の特別な場合 ============
function glsMatrices(): string {
  const W = 344, H = 206, cs = 32;
  const cell = (x: number, y: number, s: string, op: number, col: string) => `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${col}" fill-opacity="${op}" stroke="#cbd5e1" />
    <text x="${x + cs / 2}" y="${y + cs / 2 + 4}" text-anchor="middle" font-size="11" fill="${INK}">${s}</text>`;
  const mats = [
    { t: '① σ²I', sub: '最小二乗法', c: SLATE, v: (i: number, j: number) => (i === j ? ['σ²', 0.45] : ['0', 0]) },
    { t: '② 対角だけ', sub: 'WLS：wᵢ＝1/σᵢ²', c: TEAL, v: (i: number, j: number) => (i === j ? [['σ₁²', 'σ₂²', 'σ₃²'][i], 0.2 + 0.25 * i] : ['0', 0]) },
    { t: '③ 対角の外も', sub: 'GLS：相関も入る', c: INDIGO, v: (i: number, j: number) => { const k = Math.abs(i - j); return [['σ²', 'ρσ²', 'ρ²σ²'][k], [0.6, 0.32, 0.12][k]]; } },
  ];
  const body = mats.map((m, q) => {
    const x0 = 14 + q * 112, y0 = 30;
    let s = `<text x="${x0 + 48}" y="20" text-anchor="middle" font-size="12.4" font-weight="700" fill="${m.c}">${m.t}</text>`;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const [t, op] = m.v(i, j) as [string, number]; s += cell(x0 + j * cs, y0 + i * cs, t, op, m.c); }
    return s + `<text x="${x0 + 48}" y="${y0 + 3 * cs + 18}" text-anchor="middle" font-size="12" fill="${m.c}">${m.sub}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '3つの3行3列の行列。①は対角がすべて σ² で外は0、通常の最小二乗法。②は対角が σ₁²・σ₂²・σ₃² と違い外は0、重み付き最小二乗法。③は対角の外にも隣どうしの相関 ρσ² と2つ離れた ρ²σ² が入り、一般化最小二乗法。①は②の、②は③の特別な場合')}
    ${body}
    <text x="${W / 2}" y="${H - 38}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">① ⊂ ② ⊂ ③</text>
    ${footLines(W, H, [{ s: '誤差の分散共分散行列 Σ（データ3個の例）' }, { s: '色が濃いほど値が大きい。対角＝分散、外＝共分散' }])}
  </svg>`;
  const cap = '①は②で σᵢ² をすべて同じにした場合、②は③で対角の外をすべて0にした場合です。GLS の式に①を入れると通常の最小二乗推定量、②を入れると重み付き最小二乗法になります。③は日付順のデータで前日の誤差が翌日に残る形です。';
  return fig(svg, cap);
}

// ============ 2.1d 節2：前日の誤差が翌日に残る残差と、e_t − ρ̂e_{t−1} に直した残差 ============
function arResid(): string {
  const W = 344, H = 330, T = 40, phi = 0.7;
  const g = gaussFrom(mulberry32(7)); let prev = 0;
  const e0 = Array.from({ length: T }, () => (prev = phi * prev + Math.sqrt(1 - phi * phi) * g()));
  const m = e0.reduce((a, v) => a + v, 0) / T, e = e0.map((v) => v - m);
  const lag1 = (a: number[]) => { const mm = a.reduce((s, v) => s + v, 0) / a.length; let num = 0, den = 0; a.forEach((v, i) => { den += (v - mm) ** 2; if (i) num += (v - mm) * (a[i - 1] - mm); }); return num / den; };
  const rh = lag1(e), u = e.slice(1).map((v, i) => v - rh * e[i]), ru = lag1(u);
  const row = (vals: number[], t0: number, y0: number, t: string, c: string, rr: number) => {
    const lim = 2.8;
    for (const v of vals) if (Math.abs(v) > lim) throw new Error(`f-ar-resid：点が枠の外（${v}）＝種を変える`);
    const P = plane({ x0: 30, y0, w: 196, h: 96, xMin: 0.5, xMax: T + 0.5, yMin: -lim, yMax: lim });
    const Q = plane({ x0: 240, y0, w: 96, h: 96, xMin: -lim, xMax: lim, yMin: -lim, yMax: lim });
    const pts = vals.map((v, i) => `${f1(P.X(i + t0))},${f1(P.Y(v))}`).join(' ');
    return `<text x="12" y="${y0 - 8}" font-size="12.6" font-weight="700" fill="${c}">${t}</text>
      <rect x="30" y="${y0}" width="196" height="96" fill="none" stroke="#e2e8f0" />
      <line x1="30" y1="${f1(P.Y(0))}" x2="226" y2="${f1(P.Y(0))}" stroke="${SLATE}" stroke-dasharray="4 3" />
      <text x="24" y="${f1(P.Y(0) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">0</text>
      <polyline points="${pts}" fill="none" stroke="${c}" stroke-opacity="0.5" stroke-width="1.2" />
      ${vals.map((v, i) => `<circle cx="${f1(P.X(i + t0))}" cy="${f1(P.Y(v))}" r="2.3" fill="${c}" />`).join('')}
      <rect x="240" y="${y0}" width="96" height="96" fill="none" stroke="#e2e8f0" />
      <line x1="${f1(Q.X(0))}" y1="${y0}" x2="${f1(Q.X(0))}" y2="${y0 + 96}" stroke="#e2e8f0" /><line x1="240" y1="${f1(Q.Y(0))}" x2="336" y2="${f1(Q.Y(0))}" stroke="#e2e8f0" />
      ${vals.slice(1).map((v, i) => `<circle cx="${f1(Q.X(vals[i]))}" cy="${f1(Q.Y(v))}" r="2.3" fill="${c}" fill-opacity="0.8" />`).join('')}
      ${halo(288, y0 + 112, `隣の相関 ${rr < 0 ? '−' + f2(-rr) : f2(rr)}`, c, { anchor: 'middle', bold: true })}`;
  };
  const svg = `${svgOpen(W, H, `40日分の残差の2段の図。上は残差そのままで、同じ側に何日も続けて振れ、前日と当日の散布図は右上がり、隣の相関 ${f2(rh)}。下は当日の残差から前日の残差の ${f2(rh)} 倍を引いたもので、でたらめに散り、散布図は丸く、隣の相関 ${f2(ru)}`)}
    ${row(e, 1, 26, '① 残差そのまま：同じ側に続けて振れる', ROSE, rh)}
    ${row(u, 2, 176, `② 当日 − ${f2(rh)}×前日：でたらめに散る`, TEAL, ru)}
    ${footLines(W, H, [{ s: '左＝横軸 日付・縦軸 残差、右＝横軸 前日・縦軸 当日' }])}
  </svg>`;
  const cap = `模擬データです。①は前日のずれが翌日に残り、隣の相関が ${f2(rh)} あります。各日の値から前日の値の ${f2(rh)} 倍を引くと（②）、相関が ${ru < 0 ? '−' + f2(-ru) : f2(ru)} とほぼ消え、最小二乗法の前提に戻ります。`;
  return fig(svg, cap);
}

// ============ 2.1d 節3：Ridge の前に標準化する理由（単位で縮み方が変わる）と、λI で谷が丸くなる ============
function ridgeScaleStab(): string {
  const W = 344, H = 318, n = 30, lam = 5.3;
  // ① 駅からの距離の標準偏差 0.5 km（＝500 m）。中心化した偏差平方和に λ を足すと、係数は OLS の Sxx/(Sxx+λ) 倍
  const sxxKm = n * 0.5 ** 2, sxxM = n * 500 ** 2, sxxZ = n;
  const bars = [{ t: 'km で入れる', v: sxxKm / (sxxKm + lam), c: ROSE }, { t: 'm で入れる', v: sxxM / (sxxM + lam), c: AMBER }, { t: '標準化して入れる', v: sxxZ / (sxxZ + lam), c: TEAL }];
  const B = plane({ x0: 120, y0: 30, w: 170, h: 90, xMin: 0, xMax: 1, yMin: 0, yMax: 1 });
  const barSvg = bars.map((b, i) => { const y = 34 + i * 30; return `<text x="114" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${b.t}</text>
    <rect x="120" y="${y}" width="${f1(B.X(b.v) - 120)}" height="20" fill="${b.c}" fill-opacity="0.75" />
    ${halo(B.X(b.v) + 4, y + 15, `${Math.round(b.v * 100)}%`, b.c, { bold: true })}`; }).join('');
  // ② 相関 0.95・30個の X^T X と、λ＝5.3 を足した X^T X＋λI。等高線の縦横比（固有値の比の平方根）
  const r = 0.95, ev = [n * (1 + r), n * (1 - r)], ev2 = ev.map((v) => v + lam);
  const ell = (cx: number, e: number[]) => {
    const k = 62 * Math.sqrt(e[1]); // 長い軸の長さをそろえる
    return Array.from({ length: 73 }, (_, i) => { const s = (2 * Math.PI * i) / 72, a = (k / Math.sqrt(e[0])) * Math.cos(s), b = (k / Math.sqrt(e[1])) * Math.sin(s); return `${f1(cx + (a + b) / Math.SQRT2)},${f1(222 - (a - b) / Math.SQRT2)}`; }).join(' ');
  };
  const ratio = (e: number[]) => Math.sqrt(e[0] / e[1]);
  const svg = `${svgOpen(W, H, `上は Ridge 回帰の係数が最小二乗法の何%に縮むかの棒。λ＝5.3 で、駅からの距離を km で入れると ${Math.round(bars[0].v * 100)}%、m で入れると ${Math.round(bars[1].v * 100)}%、標準化すると ${Math.round(bars[2].v * 100)}%。下は相関0.95の残差平方和の等高線で、細長さ ${f1(ratio(ev))}倍が、λ＝5.3 を足すと ${f1(ratio(ev2))}倍に丸くなる`)}
    <text x="12" y="18" font-size="12.6" font-weight="700" fill="${INK}">① 同じ λ＝5.3 で、係数は最小二乗法の何%か</text>
    ${barSvg}
    <line x1="${f1(B.X(1))}" y1="30" x2="${f1(B.X(1))}" y2="124" stroke="${SLATE}" stroke-dasharray="3 3" />
    <text x="12" y="150" font-size="12.6" font-weight="700" fill="${INK}">② λI を足すと、細長い谷が丸くなる</text>
    <polygon points="${ell(92, ev)}" fill="${ROSE}" fill-opacity="0.08" stroke="${ROSE}" stroke-width="1.8" />
    <polygon points="${ell(252, ev2)}" fill="${TEAL}" fill-opacity="0.08" stroke="${TEAL}" stroke-width="1.8" />
    <text x="92" y="290" text-anchor="middle" font-size="12" font-weight="700" fill="${ROSE}">λ＝0：細長さ ${f1(ratio(ev))}倍</text>
    <text x="252" y="290" text-anchor="middle" font-size="12" font-weight="700" fill="${TEAL}">λ＝5.3：${f1(ratio(ev2))}倍</text>
    ${footLines(W, H, [{ s: '②の線＝残差平方和（＋罰則）の等高線、横 β₁・縦 β₂' }])}
  </svg>`;
  const cap = `①は駅からの距離（標準偏差 0.5 km、つまり 500 m）を入れた模擬の例です。罰則は係数の大きさにかかるので、同じ距離でも m で入れると係数が小さい数になり、ほとんど縮みません。標準化すれば単位によらず同じ縮み方になります。②は相関 0.95・データ30個の場合で、λI を足すと谷の細長さが ${f1(ratio(ev))}倍から ${f1(ratio(ev2))}倍になり、逆行列が安定します。`;
  return fig(svg, cap);
}

// ============ 2.1d 節3：λ をクロスバリデーションで選ぶ（f-ridge-biasvar と同じ設定の1組のデータ） ============
function ridgeCv(): string {
  const W = 344, H = 344, n = 30, r = 0.95, sig = 0.7, K = 5;
  const g = gaussFrom(mulberry32(2));
  const X = Array.from({ length: n }, () => { const a = g(), b = g(); return [a, r * a + Math.sqrt(1 - r * r) * b]; });
  const y = X.map((x) => x[0] + x[1] + sig * g());
  const fit = (idx: number[], l: number) => {
    const m = [0, 1].map((j) => idx.reduce((s, i) => s + X[i][j], 0) / idx.length), my = idx.reduce((s, i) => s + y[i], 0) / idx.length;
    let a = l, b = 0, c = l, u = 0, v = 0;
    for (const i of idx) { const p = X[i][0] - m[0], q = X[i][1] - m[1], w = y[i] - my; a += p * p; b += p * q; c += q * q; u += p * w; v += q * w; }
    const d = a * c - b * b, b1 = (c * u - b * v) / d, b2 = (-b * u + a * v) / d;
    return (x: number[]) => my + b1 * (x[0] - m[0]) + b2 * (x[1] - m[1]);
  };
  const cv = (l: number) => { let e = 0; for (let k = 0; k < K; k++) { const te = [...Array(n).keys()].filter((i) => i % K === k), f = fit([...Array(n).keys()].filter((i) => i % K !== k), l); for (const i of te) e += (y[i] - f(X[i])) ** 2; } return e / n; };
  let lB = 0, vB = Infinity; for (let l = 0; l <= 6.0001; l += 0.05) { const v = cv(l); if (v < vB) { vB = v; lB = l; } }
  const cw = 9.6, gx = 30;
  const grid = Array.from({ length: K }, (_, k) => {
    const y0 = 30 + k * 18;
    return `<text x="24" y="${y0 + 11}" text-anchor="end" font-size="12" fill="${SLATE}">${k + 1}</text>` + Array.from({ length: n }, (_, i) => `<rect x="${f1(gx + i * cw)}" y="${y0}" width="${f1(cw - 1.4)}" height="13" fill="${i % K === k ? ROSE : INDIGO}" fill-opacity="${i % K === k ? 0.85 : 0.25}" />`).join('');
  }).join('');
  const P = plane({ x0: 44, y0: 166, w: 282, h: 120, xMin: 0, xMax: 6, yMin: 0.42, yMax: 0.48 });
  const v0 = cv(0);
  const svg = `${svgOpen(W, H, `上は30個のデータを5組に分け、1組ずつ検証に回す5回の色分け。下は λ を0から6まで変えたときのクロスバリデーションの予測誤差で、λ＝0 の ${v0.toFixed(3)} から下がり、λ＝${f1(lB)} で最小 ${vB.toFixed(3)}、その先は上がる`)}
    <text x="12" y="18" font-size="12.6" font-weight="700" fill="${INK}">① 5つに分け、1つずつ検証に回す（5回）</text>
    ${grid}
    <rect x="${gx}" y="124" width="12" height="10" fill="${ROSE}" fill-opacity="0.85" /><text x="${gx + 16}" y="133" font-size="12" fill="${ROSE}">検証（当てる）</text>
    <rect x="${gx + 120}" y="124" width="12" height="10" fill="${INDIGO}" fill-opacity="0.25" /><text x="${gx + 136}" y="133" font-size="12" fill="${INDIGO}">学習（式を作る）</text>
    <text x="12" y="158" font-size="12.6" font-weight="700" fill="${INK}">② 5回の検証の誤差の平均（1個あたり）</text>
    ${P.yTicks([0.42, 0.44, 0.46, 0.48])}
    ${P.line(cv, INDIGO, 2.4, 0, 6)}
    <line x1="${f1(P.X(lB))}" y1="${f1(P.Y(vB))}" x2="${f1(P.X(lB))}" y2="${P.y0 + P.h}" stroke="${INDIGO}" stroke-dasharray="2 3" />
    <circle cx="${f1(P.X(lB))}" cy="${f1(P.Y(vB))}" r="4.4" fill="${INDIGO}" />
    <circle cx="${f1(P.X(0))}" cy="${f1(P.Y(v0))}" r="4.4" fill="${INK}" />
    ${halo(P.X(0) + 8, P.Y(v0) - 6, `λ＝0：${v0.toFixed(3)}`, INK, { bold: true })}
    ${halo(P.X(lB) + 8, P.Y(vB) + 18, `最小 λ＝${f1(lB)}：${vB.toFixed(3)}`, INDIGO, { bold: true })}
    ${P.xAxis([0, 1, 2, 3, 4, 5, 6])}
    ${footLines(W, H, [{ s: '横軸＝罰則の強さ λ' }])}
  </svg>`;
  const cap = `偏り²と分散の図と同じ設定で作った1組のデータ（30個）です。λ ごとに5回の検証の誤差を平均し、最小の λ＝${f1(lB)} を選びます。予測の誤差で選ぶので、係数の誤差が最小になる λ≈5 とは一致しません。`;
  return fig(svg, cap);
}


// ============ 2.6：ロジットとプロビットの曲線を比べる ============
function logitProbit(): string {
  const W = 340, H = 232, k = 1.7;
  const lg = (z: number) => 1 / (1 + Math.exp(-z));
  const maxDiff = (f: (z: number) => number, g: (z: number) => number) => { let m = 0; for (let z = -5; z <= 5; z += 0.01) m = Math.max(m, Math.abs(f(z) - g(z))); return m; };
  const d1 = maxDiff(lg, Phi), d2 = maxDiff((z) => lg(k * z), Phi);
  const panel = (x0: number, title: string, f: (z: number) => number, xl: string) => {
    const bx = { x: x0, y: 46, w: 136, h: 130 };
    const X = (z: number) => bx.x + ((z + 4) / 8) * bx.w, Y = (v: number) => bx.y + bx.h - v * bx.h;
    const path = (g: (z: number) => number) => Array.from({ length: 161 }, (_, i) => -4 + i * 0.05).map((z) => `${f1(X(z))},${f1(Y(g(z)))}`).join(' ');
    return `<text x="${x0 + bx.w / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
    ${[0, 0.5, 1].map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" /><text x="${bx.x - 4}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${[-4, -2, 0, 2, 4].map((v) => `<text x="${f1(X(v))}" y="${bx.y + bx.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <polyline points="${path(f)}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    <polyline points="${path(Phi)}" fill="none" stroke="${TEAL}" stroke-width="2.2" stroke-dasharray="5 3" />
    <text x="${x0 + bx.w / 2}" y="${bx.y + bx.h + 31}" text-anchor="middle" font-size="12" fill="${SLATE}">${xl}</text>`;
  };
  const svg = `${svgOpen(W, H, `左は同じ線形予測子で比べたロジスティック曲線とΦで、Φの方が急に立ち上がり、差は最大 ${f2(d1)}。右はロジスティック曲線の横軸を ${k} 倍に縮めたもので、Φとほぼ重なり差は最大 ${d2.toFixed(3)}`)}
    <text x="${W / 2}" y="34" text-anchor="middle" font-size="12"><tspan fill="${INDIGO}">― ロジット</tspan>　<tspan fill="${TEAL}">‐‐ プロビット Φ</tspan></text>
    ${panel(30, '同じ線形予測子', lg, '線形予測子')}
    ${panel(196, `ロジット側を ×${k}`, (z) => lg(k * z), '線形予測子')}
  </svg>`;
  const cap = `左：同じ値の線形予測子を入れると、プロビットの方が急に上がります（確率の差は最大 ${f2(d1)}）。右：ロジットの線形予測子を ${k} 倍にすると、2本はほぼ重なり、差は最大 ${d2.toFixed(3)} です。ロジットの係数がプロビットの約 ${k} 倍になるのはこのためです。`;
  return fig(svg, cap);
}
// ============ 2.6 節1：確率 → オッズ → 対数オッズ（3本の数直線） ============
function oddsLines(): string {
  const W = 340, H = 250, ps = [0.1, 0.5, 0.9], cols = [ROSE, INK, TEAL];
  const odds = (p: number) => p / (1 - p), lo = (p: number) => Math.log(odds(p));
  const x0 = 30, x1 = 322;
  const rows = [
    { y: 52, label: '確率 p', min: 0, max: 1, ticks: [0, 0.5, 1], f: (p: number) => p, note: '0〜1' },
    { y: 136, label: 'オッズ p/(1−p)', min: 0, max: 10, ticks: [0, 1, 5, 10], f: odds, note: '0〜∞（右へ限りなく）' },
    { y: 220, label: '対数オッズ（ロジット）', min: -3, max: 3, ticks: [-3, -2, -1, 0, 1, 2, 3], f: lo, note: '−∞〜∞（左右対称）' },
  ];
  const X = (r: typeof rows[0], v: number) => x0 + ((v - r.min) / (r.max - r.min)) * (x1 - x0);
  const fmt = (v: number) => (Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + (Math.abs(v) >= 1 && Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.abs(Math.round(v))) : (Math.abs(v) < 1 ? Math.abs(v).toFixed(2) : Math.abs(v).toFixed(1))));
  const svg = `${svgOpen(W, H, `3本の数直線。確率 0.1・0.5・0.9 は、オッズでは ${fmt(odds(0.1))}・1・${fmt(odds(0.9))} と右に偏って広がり、対数オッズでは ${fmt(lo(0.1))}・0・${fmt(lo(0.9))} と0を中心に左右対称に並ぶ`)}
    ${rows.map((r) => `<text x="${x0 - 4}" y="${r.y - 30}" font-size="12.4" font-weight="700" fill="${INK}">${r.label}</text><text x="${x1}" y="${r.y - 30}" text-anchor="end" font-size="12" fill="${SLATE}">${r.note}</text>
      <line x1="${x0}" y1="${r.y}" x2="${x1}" y2="${r.y}" stroke="${SLATE}" />
      ${r.ticks.map((t) => `<line x1="${f1(X(r, t))}" y1="${r.y - 3}" x2="${f1(X(r, t))}" y2="${r.y + 3}" stroke="${SLATE}" /><text x="${f1(X(r, t))}" y="${r.y + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t < 0 ? '−' + -t : t}</text>`).join('')}`).join('')}
    ${ps.map((p, i) => { const pts = rows.map((r) => [X(r, r.f(p)), r.y]); return `<polyline points="${pts.map(([a, b]) => `${f1(a)},${b}`).join(' ')}" fill="none" stroke="${cols[i]}" stroke-width="1.4" stroke-dasharray="4 3" />${pts.map(([a, b]) => `<circle cx="${f1(a)}" cy="${b}" r="4.4" fill="${cols[i]}" />`).join('')}${rows.map((r) => halo(X(r, r.f(p)) + (r.max === 10 && i === 0 ? -2 : r.max === 10 && i === 1 ? 4 : 0), r.y - 9, fmt(r.f(p)), cols[i], { anchor: r.max === 10 && i === 0 ? 'end' : r.max === 10 && i === 1 ? 'start' : 'middle', bold: true, size: 12 })).join('')}`; }).join('')}
  </svg>`;
  const cap = `確率 0.1・0.5・0.9 の行き先です。オッズにすると 0.9 は ${fmt(odds(0.9))} まで伸びますが 0.1 は ${fmt(odds(0.1))} で0の手前に詰まります。対数をとると ${fmt(lo(0.1))}・0・${fmt(lo(0.9))} と左右対称になり、どんな実数にもなれる直線の式と同じ範囲になります。`;
  return fig(svg, cap);
}

// ============ 2.6 節2：耐性の正規分布の左側の面積が、その量で副作用が出る確率（S 字） ============
function toleranceS(): string {
  const W = 340, H = 530, mu = 10, sd = 2, xs = [8, 10, 12];
  const top = plane({ x0: 40, y0: 40, w: 286, h: 110, xMin: 4, xMax: 16, yMin: 0, yMax: 0.22 });
  const bot = plane({ x0: 40, y0: 212, w: 286, h: 112, xMin: 4, xMax: 16, yMin: 0, yMax: 1 });
  const thr = plane({ x0: 40, y0: 392, w: 286, h: 96, xMin: 4, xMax: 16, yMin: -3, yMax: 3 });
  const dens = (x: number) => normPdf(x, mu, sd), cdf = (x: number) => Phi((x - mu) / sd);
  const shade = (z: number, op: number) => { const pts = [`${f1(top.X(4))},${f1(top.Y(0))}`]; for (let i = 0; i <= 60; i++) { const x = 4 + ((z - 4) * i) / 60; pts.push(`${f1(top.X(x))},${f1(top.Y(dens(x)))}`); } pts.push(`${f1(top.X(z))},${f1(top.Y(0))}`); return `<polygon points="${pts.join(' ')}" fill="${INDIGO}" fill-opacity="${op}" />`; };
  const svg = `${svgOpen(W, H, `上は1匹ごとの耐性の分布で、平均 ${mu} mg・標準偏差 ${sd} mg の正規分布。量 8・10・12 mg より左の面積は ${pct(cdf(8), 0)}・${pct(cdf(10), 0)}・${pct(cdf(12), 0)}。下はその面積を縦軸にとった S 字の曲線で、同じ3つの量で高さ ${f2(cdf(8))}・${f2(cdf(10))}・${f2(cdf(12))}`)}
    <text x="${top.X(4)}" y="16" font-size="12.4" font-weight="700" fill="${INK}">① 耐性の分布（1匹ごとの境目の量）</text>
    ${shade(12, 0.14)}${shade(10, 0.14)}${shade(8, 0.22)}
    ${top.line(dens, INDIGO, 2.2)}
    ${top.xAxis([4, 6, 8, 10, 12, 14, 16])}
    ${xs.map((x) => `<line x1="${f1(top.X(x))}" y1="${f1(top.Y(dens(x)))}" x2="${f1(top.X(x))}" y2="${f1(top.Y(0))}" stroke="${AMBER}" stroke-width="1.2" stroke-dasharray="3 3" /><line x1="${f1(top.X(x))}" y1="${bot.y0}" x2="${f1(top.X(x))}" y2="${f1(bot.Y(cdf(x)))}" stroke="${AMBER}" stroke-width="1.2" stroke-dasharray="3 3" />`).join('')}
    ${xs.map((x) => halo(top.X(x) - 3, top.Y(dens(x)) - 5, `${x}以下 ${pct(cdf(x), 0)}`, INDIGO, { anchor: 'end', bold: true, size: 12 })).join('')}
    <text x="${bot.X(4)}" y="190" font-size="12.4" font-weight="700" fill="${INK}">② 左の面積＝その量で副作用が出る確率</text>
    ${bot.yTicks([0, 0.5, 1])}
    ${bot.line(cdf, TEAL, 2.4)}
    ${bot.xAxis([4, 6, 8, 10, 12, 14, 16])}
    ${xs.map((x, i) => `<circle cx="${f1(bot.X(x))}" cy="${f1(bot.Y(cdf(x)))}" r="4.2" fill="${TEAL}" />${halo(bot.X(x) + (i === 2 ? -8 : 8), bot.Y(cdf(x)) + (i === 2 ? -6 : 14), f2(cdf(x)), TEAL, { anchor: i === 2 ? 'end' : 'start', bold: true, size: 12 })}`).join('')}
    <text x="${thr.X(4)}" y="368" font-size="12.4" font-weight="700" fill="${INK}">③ 縦軸を Φ<tspan baseline-shift="super" font-size="9">−1</tspan>(p) に付け替えると直線</text>
    ${thr.yTicks([-2, 0, 2])}
    ${thr.line((x) => (x - mu) / sd, ROSE, 2.2)}
    ${thr.xAxis([4, 6, 8, 10, 12, 14, 16])}
    ${xs.map((x) => `<line x1="${f1(thr.X(x))}" y1="${thr.y0}" x2="${f1(thr.X(x))}" y2="${f1(thr.Y((x - mu) / sd))}" stroke="${AMBER}" stroke-width="1.2" stroke-dasharray="3 3" /><circle cx="${f1(thr.X(x))}" cy="${f1(thr.Y((x - mu) / sd))}" r="4.2" fill="${ROSE}" />${halo(thr.X(x) + 8, thr.Y((x - mu) / sd) + 14, `p＝${f2(cdf(x))}→${(x - mu) / sd > 0 ? '+' : (x - mu) / sd < 0 ? '−' : ''}${Math.abs((x - mu) / sd)}`, ROSE, { bold: true, size: 12 })}`).join('')}
    ${halo(thr.X(7.6), thr.Y(2.1), 'Φ<tspan baseline-shift="super" font-size="9">−1</tspan>(p)＝−5＋0.5x', ROSE, { anchor: 'middle', bold: true, size: 12 })}
    ${footLines(W, H, [{ s: '横軸＝薬の量（mg）' }])}
  </svg>`;
  const cap = `耐性を平均 ${mu} mg・標準偏差 ${sd} mg の正規分布とした例です。量を 8・10・12 mg と増やすと、①で塗った左の面積（耐性がその量以下の割合）が ${pct(cdf(8), 0)}・${pct(cdf(10), 0)}・${pct(cdf(12), 0)} と増え、それを高さにとると②の S 字になります。②の高さを標準正規分布の z 値 Φ<sup>−1</sup>(p) に読み替えると −1・0・+1 となり、③の直線 −5＋0.5x に乗ります。`;
  return fig(svg, cap);
}

// ============ 2.6 節2：標準正規分布とロジスティック分布の山 ============
function logisNorm(): string {
  const W = 340, H = 248;
  const P = plane({ x0: 40, y0: 34, w: 286, h: 160, xMin: -6, xMax: 6, yMin: 0, yMax: 0.44 });
  const lpdf = (z: number) => Math.exp(-z) / (1 + Math.exp(-z)) ** 2;
  const n0 = normPdf(0), l0 = lpdf(0), sdL = Math.PI / Math.sqrt(3);
  const tail = (a: number, z: number) => { const pts: string[] = []; for (let i = 0; i <= 40; i++) { const x = a + ((z - a) * i) / 40; pts.push(`${f1(P.X(x))},${f1(P.Y(lpdf(x)))}`); } for (let i = 40; i >= 0; i--) { const x = a + ((z - a) * i) / 40; pts.push(`${f1(P.X(x))},${f1(P.Y(normPdf(x)))}`); } return `<polygon points="${pts.join(' ')}" fill="${INDIGO}" fill-opacity="0.25" />`; };
  // ロジスティックの山が正規を上回り始める点
  let cross = 0; for (let z = 0.5; z < 6; z += 0.001) if (lpdf(z) > normPdf(z)) { cross = z; break; }
  const svg = `${svgOpen(W, H, `横軸 z、縦軸は密度。標準正規分布の山の高さは ${n0.toFixed(3)}、ロジスティック分布の山は ${l0.toFixed(2)} で、高さの比は ${f2(n0 / l0)}。ロジスティック分布は低く広く、絶対値が ${f1(cross)} を超える裾では正規分布より厚い。標準偏差は 1 と ${f2(sdL)}`)}
    <text x="${W / 2}" y="16" text-anchor="middle" font-size="12.4"><tspan fill="${TEAL}">‐‐ 標準正規（SD 1）</tspan>　<tspan fill="${INDIGO}">― ロジスティック（SD ${f2(sdL)}）</tspan></text>
    ${P.yTicks([0, 0.2, 0.4])}
    ${tail(cross, 6)}${tail(-6, -cross)}
    ${P.line(normPdf, TEAL, 2.2, -6, 6, '5 3')}
    ${P.line(lpdf, INDIGO, 2.2)}
    ${P.xAxis([-6, -4, -2, 0, 2, 4, 6])}
    ${halo(P.X(0.35), P.Y(n0) + 4, `山 ${n0.toFixed(3)}`, TEAL, { bold: true, size: 12 })}
    ${halo(P.X(1.4), P.Y(0.27), `山 ${l0.toFixed(2)}`, INDIGO, { bold: true, size: 12 })}
    ${halo(P.X(4.3), P.Y(0.06), '裾が厚い', INDIGO, { anchor: 'middle', size: 12 })}
    ${footLines(W, H, [{ s: `高さの比 ${n0.toFixed(3)}÷${l0.toFixed(2)}＝${f2(n0 / l0)}` }])}
  </svg>`;
  const cap = `山の高さは、S 字の曲線の真ん中の傾きと同じ値です。ロジスティック分布は山が低く（傾きは ${f2(n0 / l0)} 分の1）、横に広く（標準偏差 π/√3≈${f2(sdL)}）、塗った裾では正規分布より厚くなります。`;
  return fig(svg, cap);
}

// ============ 2.6 節3：雨の日と雨でない日の期待件数（対数で +0.4 ＝ 元の尺度で ×1.49） ============
function poisRain(): string {
  const W = 340, H = 236, b0 = 0.5, b1 = 0.4;
  const m0 = Math.exp(b0), m1 = Math.exp(b0 + b1);
  const P = plane({ x0: 40, y0: 30, w: 150, h: 160, xMin: 0, xMax: 2, yMin: 0, yMax: 3 });
  const bar = (i: number, v: number, col: string, lab: string) => { const x = P.X(i + 0.5), w = 46; return `<rect x="${f1(x - w / 2)}" y="${f1(P.Y(v))}" width="${w}" height="${f1(P.Y(0) - P.Y(v))}" fill="${col}" fill-opacity="0.8" />${halo(x, P.Y(v) - 6, `${f2(v)} 件`, col, { anchor: 'middle', bold: true, size: 12 })}<text x="${f1(x)}" y="${f1(P.Y(0) + 15)}" text-anchor="middle" font-size="12" fill="${SLATE}">${lab}</text>`; };
  // 右：対数の目盛り
  const L = { x: 268, y0: 30, h: 160, min: 0, max: Math.log(3) };
  const LY = (v: number) => L.y0 + L.h - ((v - L.min) / (L.max - L.min)) * L.h;
  const svg = `${svgOpen(W, H, `左は期待件数の棒で、雨でない日 ${f2(m0)} 件、雨の日 ${f2(m1)} 件。雨の日は ${f2(m1 / m0)} 倍。右は対数の目盛りで、log μ は ${b0} から ${b0 + b1} へ ${b1} だけ上がる`)}
    <text x="${P.X(1)}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">期待件数 μ</text>
    ${P.yTicks([0, 1, 2, 3])}
    ${bar(0, m0, SLATE, '雨でない日')}${bar(1, m1, INDIGO, '雨の日')}
    <line x1="40" y1="${f1(P.Y(0))}" x2="190" y2="${f1(P.Y(0))}" stroke="${SLATE}" />
    <text x="${L.x}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">log μ</text>
    <line x1="${L.x}" y1="${L.y0}" x2="${L.x}" y2="${L.y0 + L.h}" stroke="${SLATE}" />
    ${[0, 0.5, 1].map((v) => `<line x1="${L.x - 3}" y1="${f1(LY(v))}" x2="${L.x + 3}" y2="${f1(LY(v))}" stroke="${SLATE}" /><text x="${L.x + 8}" y="${f1(LY(v) + 4)}" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <circle cx="${L.x}" cy="${f1(LY(b0))}" r="4.4" fill="${SLATE}" /><circle cx="${L.x}" cy="${f1(LY(b0 + b1))}" r="4.4" fill="${INDIGO}" />
    <line x1="${L.x - 14}" y1="${f1(LY(b0) - 4)}" x2="${L.x - 14}" y2="${f1(LY(b0 + b1) + 4)}" stroke="${INDIGO}" stroke-width="1.6" />
    ${halo(L.x - 18, (LY(b0) + LY(b0 + b1)) / 2 + 4, `＋${b1}`, INDIGO, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: `対数で＋${b1} ＝ 件数で ×exp(${b1})≈${f2(m1 / m0)}`, color: INDIGO }])}
  </svg>`;
  const cap = `log μ＝${b0}＋${b1}x の例です。右の対数の目盛りでは雨の日に ${b1} 足すだけですが、元の件数に戻すと左の棒のように e<sup>${b1}</sup>≈${f2(m1 / m0)} 倍になります。`;
  return fig(svg, cap);
}

// ============ 2.6 節3：IRLS の1周（係数→当てはめ値→重み→重み付き最小二乗） ============
function irlsLoop(): string {
  const W = 340, H = 268;
  const box = (x: number, y: number, w: number, t1: string, t2: string, col: string) => `<rect x="${x}" y="${y}" width="${w}" height="44" rx="6" fill="#fff" stroke="${col}" stroke-width="1.8" /><text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${t1}</text><text x="${x + w / 2}" y="${y + 35}" text-anchor="middle" font-size="12" fill="${SLATE}">${t2}</text>`;
  const mk = 'irls-arrow';
  const ar = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.4" marker-end="url(#${mk})" />`;
  const w = (p: number) => p * (1 - p);
  const svg = `${svgOpen(W, H, `IRLS の1周。①係数の今の値から、②各点の当てはめ値 p̂ を計算し、③重み p̂(1−p̂) を作り、④重み付き最小二乗法で係数を更新して①へ戻る。係数が変わらなくなったら止める。p̂ が 0.5 の点の重みは ${w(0.5)}、0.9 の点は ${f2(w(0.9))}`)}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${box(10, 14, 150, '① 係数 β の今の値', '最初は適当な値', INDIGO)}
    ${box(180, 14, 150, '② 当てはめ値 p̂', '各点で β から計算', TEAL)}
    ${box(180, 120, 150, '③ 重み p̂(1−p̂)', `0.5→${w(0.5)}　0.9→${f2(w(0.9))}`, AMBER)}
    ${box(10, 120, 150, '④ 重み付き最小二乗', 'β を更新', ROSE)}
    ${ar(160, 36, 178, 36)}${ar(255, 58, 255, 118)}${ar(180, 142, 162, 142)}${ar(85, 120, 85, 60)}
    <text x="170" y="98" text-anchor="middle" font-size="12" fill="${SLATE}">くり返す</text>
    ${ar(85, 164, 85, 204)}
    <rect x="10" y="206" width="150" height="30" rx="6" fill="#f1f5f9" stroke="${SLATE}" /><text x="85" y="226" text-anchor="middle" font-size="12" fill="${INK}">β が変わらなければ止める</text>
    <text x="255" y="212" text-anchor="middle" font-size="12" fill="${SLATE}">p̂ が0や1に近い点ほど</text>
    <text x="255" y="228" text-anchor="middle" font-size="12" fill="${SLATE}">重みが小さい</text>
  </svg>`;
  const cap = `二項（ロジスティック回帰）の場合の1周です。④で直線を当てはめる相手は、今の η̂ に残差をロジットの目盛りに換算した (y−p̂)/{p̂(1−p̂)} を足した値です。この値の分散が 1/{p̂(1−p̂)} なので、重みはその逆数の p̂(1−p̂) です（重み付き最小二乗法と同じく、散らばりの大きい点ほど軽い）。当てはめ値が変わるたびに作り直し、止まったときの係数が最尤推定値です。`;
  return fig(svg, cap);
}
// ============ 2.6 節3：リンク関数で期待値の範囲を実数全体へ広げる ============
function glmLink(): string {
  const W = 340, H = 270, mk = 'glm-link-arrow';
  const rows = [
    { y: 58, name: '連続：平均 μ', range: '−∞〜∞', link: '恒等', ex: [0.5, 0.5], lo: -3, hi: 3, open: [true, true] },
    { y: 136, name: '二値：確率 p', range: '0〜1', link: 'ロジット', ex: [0.5, 0], lo: 0, hi: 1, open: [false, false] },
    { y: 214, name: '件数：期待件数 μ', range: '0〜∞', link: '対数', ex: [1.65, 0.5], lo: 0, hi: 3, open: [false, true] },
  ];
  const lx0 = 14, lx1 = 128, rx0 = 214, rx1 = 326, eta = (v: number) => rx0 + ((v + 3) / 6) * (rx1 - rx0);
  const svg = `${svgOpen(W, H, '3つの目的変数の期待値の範囲を左に、線形予測子 η の数直線を右に置き、リンク関数でつなぐ。連続は恒等（−∞〜∞のまま）、二値は確率0〜1をロジットで、件数は0〜∞を対数で実数全体に広げる。p＝0.5 は η＝0、μ＝1.65 は η＝0.5')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INDIGO}" /></marker></defs>
    <text x="${(lx0 + lx1) / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">期待値の範囲</text>
    <text x="${(rx0 + rx1) / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">η（実数全体）</text>
    ${rows.map((r) => { const X = (v: number) => lx0 + ((v - r.lo) / (r.hi - r.lo)) * (lx1 - lx0); return `<text x="${lx0}" y="${r.y - 24}" font-size="12" fill="${INK}">${r.name}</text>
      <line x1="${lx0}" y1="${r.y}" x2="${lx1}" y2="${r.y}" stroke="${TEAL}" stroke-width="3" />
      ${r.open[0] ? '' : `<line x1="${lx0}" y1="${r.y - 5}" x2="${lx0}" y2="${r.y + 5}" stroke="${TEAL}" stroke-width="2" />`}${r.open[1] ? '' : `<line x1="${lx1}" y1="${r.y - 5}" x2="${lx1}" y2="${r.y + 5}" stroke="${TEAL}" stroke-width="2" />`}
      <text x="${(lx0 + lx1) / 2}" y="${r.y + 17}" text-anchor="middle" font-size="12" fill="${SLATE}">${r.range}</text>
      <circle cx="${f1(X(r.ex[0]))}" cy="${r.y}" r="4" fill="${INK}" />
      <line x1="${lx1 + 8}" y1="${r.y}" x2="${rx0 - 8}" y2="${r.y}" stroke="${INDIGO}" stroke-width="1.6" marker-end="url(#${mk})" />
      ${halo((lx1 + rx0) / 2, r.y - 6, r.link, INDIGO, { anchor: 'middle', bold: true, size: 12 })}
      <line x1="${rx0}" y1="${r.y}" x2="${rx1}" y2="${r.y}" stroke="${SLATE}" />
      ${[-2, 0, 2].map((t) => `<line x1="${f1(eta(t))}" y1="${r.y - 3}" x2="${f1(eta(t))}" y2="${r.y + 3}" stroke="${SLATE}" /><text x="${f1(eta(t))}" y="${r.y + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t < 0 ? '−' + -t : t}</text>`).join('')}
      <circle cx="${f1(eta(r.ex[1]))}" cy="${r.y}" r="4" fill="${INK}" />
      ${halo(X(r.ex[0]), r.y - 7, String(r.ex[0]), INK, { anchor: 'middle', size: 12 })}${halo(eta(r.ex[1]) + 6, r.y - 7, String(r.ex[1]), INK, { size: 12 })}`; }).join('')}
    ${footLines(W, H, [{ s: 'η＝β₀＋β₁x₁＋… と置く。戻すときは逆向き' }])}
  </svg>`;
  const cap = `リンク関数 g は、左の期待値の範囲を右の実数全体へ写します。だから η をどんな値にしても、戻した期待値は範囲の中に収まります。点は本文の例です（確率 0.5→η＝0、期待件数 1.65→η＝0.5）。`;
  return fig(svg, cap);
}

// ============ 2.6 節2：右の裾 1−p を対数の目盛りで比べる ============
function probitTail(): string {
  const W = 340, H = 250, k = 1.7;
  const P = plane({ x0: 52, y0: 30, w: 270, h: 170, xMin: 0, xMax: 3.5, yMin: -3.3, yMax: Math.log10(0.5) });
  const pr = (z: number) => 1 - Phi(z), lg = (z: number) => 1 / (1 + Math.exp(k * z));
  const L = (f: (z: number) => number) => (z: number) => Math.log10(f(z));
  const zs = [1, 2, 3];
  const fmt = (v: number) => (v >= 0.01 ? v.toFixed(3) : v.toFixed(4));
  const svg = `${svgOpen(W, H, `横軸 z、縦軸は右の裾 1−p を対数の目盛りで。z＝1 ではプロビット ${fmt(pr(1))} とロジット ${fmt(lg(1))} がほぼ同じだが、z＝2 で ${fmt(pr(2))} と ${fmt(lg(2))}、z＝3 で ${fmt(pr(3))} と ${fmt(lg(3))} と、ロジットの裾が ${f1(lg(3) / pr(3))} 倍厚くなる`)}
    <text x="${W / 2}" y="16" text-anchor="middle" font-size="12.4"><tspan fill="${TEAL}">‐‐ プロビット 1−Φ(z)</tspan>　<tspan fill="${INDIGO}">― ロジット（×1.7）</tspan></text>
    ${[0.5, 0.1, 0.01, 0.001].map((v) => `<line x1="${P.X(0)}" y1="${f1(P.Y(Math.log10(v)))}" x2="${P.X(3.5)}" y2="${f1(P.Y(Math.log10(v)))}" stroke="${SLATE}" stroke-opacity="0.18" /><text x="${P.X(0) - 6}" y="${f1(P.Y(Math.log10(v)) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${P.line(L(pr), TEAL, 2.2, 0, 3.5, '5 3')}${P.line(L(lg), INDIGO, 2.2)}
    ${P.xAxis([0, 1, 2, 3])}
    ${zs.map((z) => `<circle cx="${f1(P.X(z))}" cy="${f1(P.Y(Math.log10(pr(z))))}" r="3.6" fill="${TEAL}" /><circle cx="${f1(P.X(z))}" cy="${f1(P.Y(Math.log10(lg(z))))}" r="3.6" fill="${INDIGO}" />${halo(P.X(z) + 6, P.Y(Math.log10(lg(z))) - 6, `×${f1(lg(z) / pr(z))}`, INDIGO, { bold: true, size: 12 })}`).join('')}
    ${footLines(W, H, [{ s: '×の数＝ロジットの裾 ÷ プロビットの裾' }])}
  </svg>`;
  const cap = `z＝1・2・3 の右の裾は、プロビット ${fmt(pr(1))}・${fmt(pr(2))}・${fmt(pr(3))}、ロジット ${fmt(lg(1))}・${fmt(lg(2))}・${fmt(lg(3))} です。真ん中ではほぼ同じでも、確率が1に近い端ほど比が開きます。`;
  return fig(svg, cap);
}

// ============ 2.6 節3：ポアソンの残差は当てはめ値とともに広がり、√μ̂ で割るとそろう ============
function pearsonResid(): string {
  const W = 340, H = 236;
  const rnd = mulberry32(20261220);
  const poisDraw = (m: number) => { const L0 = Math.exp(-m); let k = 0, p = 1; do { k++; p *= rnd(); } while (p > L0); return k - 1; };
  const pts = Array.from({ length: 60 }, (_, i) => { const m = 0.5 + (9.5 * i) / 59; const y = poisDraw(m); return { m, r: y - m, pr: (y - m) / Math.sqrt(m) }; });
  const panel = (x0: number, title: string, yMax: number, ticks: number[], val: (q: typeof pts[0]) => number, band: (m: number) => number, col: string) => {
    const Pn = plane({ x0, y0: 40, w: 128, h: 150, xMin: 0, xMax: 10, yMin: -yMax, yMax });
    return `<text x="${x0 + 64}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      ${Pn.yTicks(ticks)}
      ${Pn.line(band, AMBER, 1.4, 0.5, 10, '4 3')}${Pn.line((m) => -band(m), AMBER, 1.4, 0.5, 10, '4 3')}
      <line x1="${x0}" y1="${f1(Pn.Y(0))}" x2="${x0 + 128}" y2="${f1(Pn.Y(0))}" stroke="${SLATE}" />
      ${pts.map((q) => `<circle cx="${f1(Pn.X(q.m))}" cy="${f1(Pn.Y(val(q)))}" r="2.6" fill="${col}" fill-opacity="0.75" />`).join('')}
      ${[0, 5, 10].map((v) => `<text x="${f1(Pn.X(v))}" y="${Pn.y0 + Pn.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}`;
  };
  const svg = `${svgOpen(W, H, '横軸は当てはめ値 μ̂（0.5〜10）。左は残差 y−μ̂ で、μ̂ が大きいほど上下に広がり、帯 ±2√μ̂ もラッパ形に開く。右は √μ̂ で割ったピアソン残差で、どの μ̂ でもほぼ ±2 の帯に収まる')}
    ${panel(36, '① 残差 y−μ̂', 8, [-6, 0, 6], (q) => q.r, (m) => 2 * Math.sqrt(m), ROSE)}
    ${panel(204, '② ÷√μ̂（ピアソン）', 3.5, [-2, 0, 2], (q) => q.pr, () => 2, TEAL)}
    ${footLines(W, H, [{ s: '横軸＝当てはめ値 μ̂、破線＝±2×標準偏差' }])}
  </svg>`;
  const cap = `ポアソン分布の模擬データ60個です。分散が μ̂ なので、①の残差は μ̂ が大きいほど広がります（標準偏差は μ̂＝1.65 で 1.28、μ̂＝9 で 3）。②のように √μ̂ で割ると幅がそろい、回帰診断と同じ見方ができます。`;
  return fig(svg, cap);
}

// ============ 2.6 節3：逸脱度の差＝尤度比検定の統計量 ============
function devianceDiff(): string {
  const W = 340, H = 300, lS = -40, lB = -46, lA = -49;
  const dB = 2 * (lS - lB), dA = 2 * (lS - lA), diff = dA - dB, crit = 3.841;
  const Yl = (v: number) => 40 + ((lS - v) / (lS - lA)) * 100;
  const mk = 'dev-arrow';
  const C = plane({ x0: 30, y0: 196, w: 296, h: 66, xMin: 0, xMax: 10, yMin: 0, yMax: 0.6 });
  const f = chi2Pdf(1);
  const svg = `${svgOpen(W, H, `上は対数尤度の目盛りで、飽和モデル ${lS}、変数が多いモデル ${lB}、少ないモデル ${lA}。逸脱度は ${dB} と ${dA} で、差は ${diff}＝2×(${lB}−(${lA}))。下は自由度1のカイ二乗分布で、5%点 3.84 より右を塗り、差 ${diff} はその中にある`)}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    <text x="14" y="16" font-size="12.4" font-weight="700" fill="${INK}">① 対数尤度 ℓ の位置</text>
    <line x1="60" y1="${Yl(lS)}" x2="60" y2="${Yl(lA)}" stroke="${SLATE}" />
    ${[[lS, '飽和モデル', SLATE], [lB, '変数が多いモデル', INDIGO], [lA, '変数を1つ減らしたモデル', ROSE]].map(([v, t, c]) => `<circle cx="60" cy="${f1(Yl(v as number))}" r="4.4" fill="${c}" /><text x="52" y="${f1(Yl(v as number) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">−${-(v as number)}</text><text x="70" y="${f1(Yl(v as number) + 4)}" font-size="12" fill="${c}">${t}</text>`).join('')}
    <line x1="236" y1="${Yl(lS)}" x2="236" y2="${Yl(lB)}" stroke="${INDIGO}" stroke-width="1.6" marker-start="url(#${mk})" marker-end="url(#${mk})" />${halo(242, (Yl(lS) + Yl(lB)) / 2 + 4, `D＝2×6＝${dB}`, INDIGO, { size: 12, bold: true })}
    <line x1="236" y1="${Yl(lB)}" x2="236" y2="${Yl(lA)}" stroke="${ROSE}" stroke-width="1.6" marker-start="url(#${mk})" marker-end="url(#${mk})" />${halo(242, (Yl(lB) + Yl(lA)) / 2 + 4, `差 2×3＝${diff}`, ROSE, { size: 12, bold: true })}
    <text x="14" y="174" font-size="12.4" font-weight="700" fill="${INK}">② 差 ${diff} を自由度1のカイ二乗分布で見る</text>
    ${(() => { const pts = [`${f1(C.X(crit))},${f1(C.Y(0))}`]; for (let i = 0; i <= 40; i++) { const x = crit + ((10 - crit) * i) / 40; pts.push(`${f1(C.X(x))},${f1(C.Y(f(x)))}`); } pts.push(`${f1(C.X(10))},${f1(C.Y(0))}`); return `<polygon points="${pts.join(' ')}" fill="${ROSE}" fill-opacity="0.5" />`; })()}
    ${C.line(f, INK, 2, 0.05, 10)}
    ${C.xAxis([0, 2, 3.84, 6, 8, 10])}
    <line x1="${f1(C.X(diff))}" y1="${C.y0}" x2="${f1(C.X(diff))}" y2="${f1(C.Y(0))}" stroke="${ROSE}" stroke-width="2" />
    ${halo(C.X(diff) + 4, C.y0 + 12, `差 ${diff}`, ROSE, { bold: true, size: 12 })}${halo(C.X(8.6), C.Y(0.1), '5%', ROSE, { anchor: 'middle', size: 12 })}
  </svg>`;
  const cap = `数値は説明のための例です。飽和モデルからの距離の2倍が逸脱度で、2つのモデルの逸脱度の差 ${dA}−${dB}＝${diff} は、対数尤度の差の2倍 2×{(−46)−(−49)}＝${diff} と同じです。係数が1つ違うので自由度1で比べ、${diff} は5%点 3.84 を超えるため、変数を減らしてよいという仮説を棄却します。`;
  return fig(svg, cap);
}
// ============ 2.6 節1：オッズ比の信頼区間（係数の区間を指数に戻す） ============
function orCi(): string {
  const W = 340, H = 206, { b: slope, se } = fitLogit(ORINGS), b = -slope, z = 1.96;
  const lo = b - z * se, hi = b + z * se, E = Math.exp;
  const top = { y: 52, min: 0, max: 0.5 }, bot = { y: 140, min: 0.92, max: 1.66 };
  const x0 = 30, x1 = 322;
  const X = (r: { min: number; max: number }, v: number) => x0 + ((v - r.min) / (r.max - r.min)) * (x1 - x0);
  const mk = 'or-ci-arrow';
  const svg = `${svgOpen(W, H, `上は係数の目盛りで、推定値 ${b.toFixed(3)} の両側に 1.96×${se.toFixed(3)}＝${(z * se).toFixed(3)} をとった区間 ${lo.toFixed(3)}〜${hi.toFixed(3)}。下はオッズ比の目盛りで、両端を指数に戻した ${f2(E(lo))}〜${f2(E(hi))}、真ん中は ${E(b).toFixed(3)}。区間は1を含まない`)}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <text x="${x0}" y="18" font-size="12.4" font-weight="700" fill="${INK}">1°F 下がるときの対数オッズの変化（左右対称）</text>
    <line x1="${x0}" y1="${top.y}" x2="${x1}" y2="${top.y}" stroke="${SLATE}" />
    ${[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((t) => `<text x="${f1(X(top, t))}" y="${top.y + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <line x1="${f1(X(top, lo))}" y1="${top.y}" x2="${f1(X(top, hi))}" y2="${top.y}" stroke="${INDIGO}" stroke-width="5" />
    <circle cx="${f1(X(top, b))}" cy="${top.y}" r="4.6" fill="${INK}" />
    ${halo(X(top, lo), top.y - 9, lo.toFixed(3), INDIGO, { anchor: 'middle', bold: true, size: 12 })}${halo(X(top, hi), top.y - 9, hi.toFixed(3), INDIGO, { anchor: 'middle', bold: true, size: 12 })}${halo(X(top, b), top.y - 9, `${b.toFixed(3)}±${(z * se).toFixed(3)}`, INK, { anchor: 'middle', size: 12 })}
    ${[lo, b, hi].map((v) => `<line x1="${f1(X(top, v))}" y1="${top.y + 22}" x2="${f1(X(bot, E(v)))}" y2="${bot.y - 22}" stroke="${SLATE}" stroke-dasharray="3 3" marker-end="url(#${mk})" />`).join('')}
    ${halo((X(top, b) + X(bot, E(b))) / 2 + 8, (top.y + bot.y) / 2 + 4, 'e<tspan baseline-shift="super" font-size="9">β</tspan> に戻す', SLATE, { size: 12 })}
    <line x1="${x0}" y1="${bot.y}" x2="${x1}" y2="${bot.y}" stroke="${SLATE}" />
    ${[1, 1.2, 1.4, 1.6].map((t) => `<text x="${f1(X(bot, t))}" y="${bot.y + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <line x1="${f1(X(bot, 1))}" y1="${bot.y - 10}" x2="${f1(X(bot, 1))}" y2="${bot.y + 4}" stroke="${ROSE}" stroke-width="1.6" />
    <line x1="${f1(X(bot, E(lo)))}" y1="${bot.y}" x2="${f1(X(bot, E(hi)))}" y2="${bot.y}" stroke="${TEAL}" stroke-width="5" />
    <circle cx="${f1(X(bot, E(b)))}" cy="${bot.y}" r="4.6" fill="${INK}" />
    ${halo(X(bot, E(lo)), bot.y - 9, f2(E(lo)), TEAL, { anchor: 'middle', bold: true, size: 12 })}${halo(X(bot, E(hi)), bot.y - 9, f2(E(hi)), TEAL, { anchor: 'middle', bold: true, size: 12 })}
    ${footLines(W, H, [{ s: 'オッズ比（真ん中から右へ少し長い）', color: TEAL }])}
  </svg>`;
  const cap = `気温の係数 −${b.toFixed(3)} の符号を変え、1°F 下がるときの変化にそろえました。標準誤差は ${se.toFixed(3)} です。区間 ${lo.toFixed(3)}〜${hi.toFixed(3)} の両端を指数に戻すと、オッズ比の95%信頼区間は ${f2(E(lo))}〜${f2(E(hi))} で、1（オッズが変わらない）をわずかに外れます。`;
  return fig(svg, cap);
}
// ============ 1.13：合計3人と分かれば、内訳の確率は λ によらない ============
function suffPoisson(): string {
  const W = 340, H = 236, lams = [1, 3], cols = [INDIGO, TEAL];
  const splits = [[0, 3], [1, 2], [2, 1], [3, 0]];
  const fact = (k: number) => [1, 1, 2, 6][k];
  const joint = (l: number, s: number[]) => Math.exp(-2 * l) * l ** 3 / (fact(s[0]) * fact(s[1]));
  const panel = (x0: number, title: string, val: (l: number, s: number[]) => number, yMax: number, ticks: number[], fmt: (v: number) => string) => {
    const bx = { x: x0, y: 44, w: 132, h: 130 };
    const Y = (v: number) => bx.y + bx.h - (v / yMax) * bx.h;
    const gw = bx.w / 4;
    return `<text x="${x0 + bx.w / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
    ${ticks.map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" /><text x="${bx.x - 4}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${fmt(v)}</text>`).join('')}
    ${splits.map((s, i) => lams.map((l, j) => { const v = val(l, s), x = bx.x + i * gw + 5 + j * 12; return `<rect x="${f1(x)}" y="${f1(Y(v))}" width="11" height="${f1(bx.y + bx.h - Y(v))}" fill="${cols[j]}" fill-opacity="0.8" />`; }).join('') + `<text x="${f1(bx.x + i * gw + gw / 2)}" y="${bx.y + bx.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">(${s[0]},${s[1]})</text>`).join('')}
    <line x1="${bx.x}" y1="${bx.y + bx.h}" x2="${bx.x + bx.w}" y2="${bx.y + bx.h}" stroke="${SLATE}" />`;
  };
  const svg = `${svgOpen(W, H, '2時間の客数の内訳4通り。左は内訳の確率で、λ=1 と λ=3 で高さが違う。右は合計3人と分かったときの内訳の確率で、どちらの λ でも 1/8・3/8・3/8・1/8 と同じ')}
    <text x="${W / 2}" y="34" text-anchor="middle" font-size="12"><tspan fill="${INDIGO}">■ λ = 1</tspan>　<tspan fill="${TEAL}">■ λ = 3</tspan></text>
    ${panel(34, '内訳の確率', joint, 0.08, [0, 0.04, 0.08], (v) => String(v))}
    ${panel(200, '合計3人のときの内訳', (l, s) => joint(l, s) / (Math.exp(-2 * l) * (2 * l) ** 3 / 6), 0.5, [0, 0.25, 0.5], (v) => String(v))}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">(1時間目, 2時間目) の人数・合計はどれも3人</text>
  </svg>`;
  const cap = `左は内訳ごとの確率で、λ によって高さが変わります（λ = 3 では約半分）。右は合計が3人と分かったときの確率で、どちらの λ でも 1/8・3/8・3/8・1/8 と同じです。合計が分かれば、内訳を見ても λ について何も分かりません。`;
  return fig(svg, cap);
}

// ============ 1.13：割合のぶれを、累積分布関数の傾きで中央値のぶれに直す ============
function medianCdf(): string {
  const W = 340, H = 250, n = 25, e = 1 / (2 * Math.sqrt(n)), r3 = Math.sqrt(3), BROWN = '#b45309';
  const b = { x: 44, y: 40, w: 286, h: 170, xMin: -1, xMax: 1, yMax: 1 };
  const p0 = 0.2, p1 = 0.8;
  const X = (x: number) => b.x + ((x - b.xMin) / (b.xMax - b.xMin)) * b.w, Y = (p: number) => b.y + b.h - ((p - p0) / (p1 - p0)) * b.h;
  const Fu = (x: number) => (x + r3) / (2 * r3);
  const path = (F: (x: number) => number) => Array.from({ length: 81 }, (_, i) => { const x = -0.82 + (1.64 * i) / 80; return `${i ? 'L' : 'M'}${f1(X(x))},${f1(Y(F(x)))}`; }).join('');
  const dn = e / normPdf(0), du = e * 2 * r3;
  const drop = (d: number, col: string, dy: number) => [-d, d].map((x) => `<line x1="${f1(X(x))}" y1="${f1(Y(x > 0 ? 0.5 + e : 0.5 - e))}" x2="${f1(X(x))}" y2="${b.y + b.h + dy}" stroke="${col}" stroke-width="1.2" stroke-dasharray="3 3" />`).join('')
    + `<line x1="${f1(X(-d))}" y1="${b.y + b.h + dy}" x2="${f1(X(d))}" y2="${b.y + b.h + dy}" stroke="${col}" stroke-width="5" />`;
  const svg = `${svgOpen(W, H, `累積分布関数の真ん中を拡大。縦の0.4から0.6の帯（25個のうち m 以下に来る割合のぶれ）が、正規分布では横の ±${f2(dn)}、一様分布では ±${f2(du)} に写る`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INDIGO}">正規（傾き 0.40）→ 中央値のぶれ ±${f2(dn)}</text>
    <text x="4" y="31" font-size="12.4" font-weight="700" fill="${BROWN}">一様（傾き 0.29）→ 中央値のぶれ ±${f2(du)}</text>
    <rect x="${b.x}" y="${f1(Y(0.5 + e))}" width="${b.w}" height="${f1(Y(0.5 - e) - Y(0.5 + e))}" fill="${AMBER}" fill-opacity="0.15" />
    ${[0.2, 0.4, 0.5, 0.6, 0.8].map((p) => `<text x="${b.x - 5}" y="${f1(Y(p) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${p}</text>`).join('')}
    <text x="${b.x + 4}" y="${f1(Y(0.5) + 4)}" font-size="12" fill="${AMBER}">割合のぶれ 0.5 ± ${e}</text>
    <path d="${path(Fu)}" fill="none" stroke="${BROWN}" stroke-width="2" />
    <path d="${path(Phi)}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    ${drop(du, BROWN, -4)}${drop(dn, INDIGO, -11)}
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[-0.5, 0, 0.5].map((t) => `<text x="${f1(X(t))}" y="${b.y + b.h + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">x（どちらも平均0・分散1）　縦軸は F(x)</text>
  </svg>`;
  const cap = `25個のうち真の中央値 m 以下に来る割合は、0.5 のまわりで標準偏差 ${e} ぶれます（橙の帯）。この帯を曲線で横軸に写した幅が中央値のぶれで、真ん中の傾き f(m) が急なほど（ここでは正規分布）狭くなります。`;
  return fig(svg, cap);
}

// ============ 1.19：ネイマン・ピアソンの棄却域（2つの山と尤度比） ============
function npRegion(): string {
  const W = 340, H = 330, se = 0.2, mu1 = 0.5, k = 1.6449 * se;
  // 上段と下段は、横軸の位置と幅を同じにする（ずれると、破線 k が下段の交点を外れる）
  const b: Box = { x: 40, y: 40, w: 286, h: 100, xMin: -0.6, xMax: 1.1, yMax: 2.1 };
  const f0 = (x: number) => normPdf(x, 0, se), f1d = (x: number) => normPdf(x, mu1, se);
  const pw = 1 - Phi((k - mu1) / se);
  // 下段：尤度比 Λ を対数目盛りで（1/1000 〜 1000）
  const lb = { x: 40, y: 196, w: 286, h: 96 };
  const LX = (x: number) => lb.x + ((x - b.xMin) / (b.xMax - b.xMin)) * lb.w;
  const lmin = -3, lmax = 3; // log10
  const LY = (v: number) => lb.y + lb.h - ((Math.max(lmin, Math.min(lmax, v)) - lmin) / (lmax - lmin)) * lb.h;
  const log10L = (x: number) => (25 * (mu1 * x - mu1 * mu1 / 2)) / Math.LN10;
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const x = b.xMin + ((b.xMax - b.xMin) * i) / 120;
    const v = log10L(x);
    if (v < lmin || v > lmax) continue;
    d += `${d ? 'L' : 'M'}${f1(LX(x))},${f1(LY(v))}`;
  }
  const c = Math.exp(25 * (mu1 * k - mu1 * mu1 / 2));
  const yT = [[-2, '1/100'], [2, '100']] as const;
  const svg = `${svgOpen(W, H, '上段は帰無仮説と対立仮説のもとでの標本平均の分布。標本平均が0.329を超えたら棄却し、αは0.05、検出力は0.80。下段は尤度比で、標本平均が大きいほど大きくなり、0.329でちょうど2.68になる')}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">標本平均の分布（25個の平均）</text>
    ${area(b, f1d, k, 1.1, TEAL, 0.25)}${area(b, f0, k, 1.1, ROSE, 0.6)}
    ${curve(b, f0, INDIGO)}${curve(b, f1d, TEAL)}
    <text x="${f1(PX(b, -0.2))}" y="${f1(PY(b, 1.75))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">μ = 0</text>
    <text x="${f1(PX(b, 0.72))}" y="${f1(PY(b, 1.75))}" text-anchor="start" font-size="12.4" font-weight="700" fill="${TEAL}">μ = 0.5</text>
    <text x="${f1(PX(b, 0.72))}" y="${f1(PY(b, 1.4))}" text-anchor="start" font-size="12.4" fill="${TEAL}" stroke="#fff" stroke-width="3" paint-order="stroke">検出力 ${f2(pw)}</text>
    <text x="${f1(PX(b, 0.36))}" y="${f1(PY(b, 0.08) - 2)}" text-anchor="start" font-size="12.4" font-weight="700" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">α</text>
    ${axes(b, [-0.5, 0, 0.5, 1])}
    <line x1="${f1(PX(b, k))}" y1="${b.y - 12}" x2="${f1(PX(b, k))}" y2="${lb.y + lb.h}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, k) + 4)}" y="${b.y - 2}" font-size="12.4" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke">k = ${k.toFixed(3)}</text>
    <text x="4" y="${lb.y - 16}" font-size="12.4" font-weight="700" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke">尤度比 Λ ＝ L(0.5) ／ L(0)（対数目盛り）</text>
    ${yT.map(([v, t]) => `<line x1="${lb.x}" y1="${f1(LY(v))}" x2="${lb.x + lb.w}" y2="${f1(LY(v))}" stroke="#e2e8f0" />
    <text x="${lb.x - 5}" y="${f1(LY(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <line x1="${lb.x}" y1="${f1(LY(Math.log10(c)))}" x2="${lb.x + lb.w}" y2="${f1(LY(Math.log10(c)))}" stroke="${AMBER}" stroke-width="1.6" />
    <text x="${lb.x + 4}" y="${f1(LY(Math.log10(c)) - 5)}" font-size="12.4" font-weight="700" fill="${AMBER}" stroke="#fff" stroke-width="3" paint-order="stroke">c = ${c.toFixed(2)}</text>
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="2" />
    <circle cx="${f1(LX(k))}" cy="${f1(LY(Math.log10(c)))}" r="4" fill="${AMBER}" />
    <line x1="${lb.x}" y1="${lb.y + lb.h}" x2="${lb.x + lb.w}" y2="${lb.y + lb.h}" stroke="${SLATE}" />
    ${[-0.5, 0, 0.5, 1].map((x) => `<text x="${f1(LX(x))}" y="${lb.y + lb.h + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${x}</text>`).join('')}
    <text x="${W / 2}" y="${H - 2}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸はどちらも標本平均 x̄</text>
  </svg>`;
  const cap = `上段の赤は μ = 0 のときに棄却してしまう確率（α = 0.05）、緑は μ = 0.5 のときに棄却できる確率（検出力）です。下段の「Λ が ${c.toFixed(2)} を超える」と「x̄ が ${k.toFixed(3)} を超える」は同じ棄却域を指します。`;
  return fig(svg, cap);
}

// ============ 1.19：3つの棄却域の検出力を μ ごとに（一様最強力検定の有無） ============
function umpPower(): string {
  const W = 340, H = 242, se = 0.2, k1 = 1.6449 * se, k2 = 1.96 * se;
  const b: Box = { x: 40, y: 24, w: 282, h: 180, xMin: -1, xMax: 1, yMax: 1 };
  const right = (m: number) => 1 - Phi((k1 - m) / se);
  const left = (m: number) => Phi((-k1 - m) / se);
  const both = (m: number) => 1 - Phi((k2 - m) / se) + Phi((-k2 - m) / se);
  const grid = [0.05, 0.5, 0.8, 1].map((v) => `<line x1="${b.x}" y1="${f1(PY(b, v))}" x2="${b.x + b.w}" y2="${f1(PY(b, v))}" stroke="#e2e8f0" />
    <text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('');
  const lab = (y: number, t: string, c: string) => `<text x="${f1(PX(b, 0))}" y="${f1(PY(b, y))}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${c}" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;
  const svg = `${svgOpen(W, H, '25個・分散1で水準5%の3つの棄却域の検出力を、本当の平均が-1から1までで描いた図。平均が正の側では右側の棄却域、負の側では左側の棄却域がいちばん上で、両側の棄却域はどちらの側でも2番目。平均0ではどれも0.05')}
    ${grid}
    <line x1="${f1(PX(b, 0.5))}" y1="${b.y}" x2="${f1(PX(b, 0.5))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    ${curve(b, left, ROSE, -1, 1, 2.2, '5 3')}${curve(b, both, AMBER, -1, 1, 2.2)}${curve(b, right, TEAL, -1, 1, 2.2)}
    ${lab(0.95, '右側', TEAL)}${lab(0.85, '両側', AMBER)}${lab(0.75, '左側', ROSE)}
    <circle cx="${f1(PX(b, 0.5))}" cy="${f1(PY(b, right(0.5)))}" r="4" fill="${TEAL}" />
    <text x="${f1(PX(b, 0.5) - 7)}" y="${f1(PY(b, right(0.5)) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}" stroke="#fff" stroke-width="4" paint-order="stroke">${f2(right(0.5))}</text>
    <circle cx="${f1(PX(b, 0.5))}" cy="${f1(PY(b, both(0.5)))}" r="4" fill="${AMBER}" />
    <text x="${f1(PX(b, 0.5) + 7)}" y="${f1(PY(b, both(0.5)) + 4)}" text-anchor="start" font-size="12.4" font-weight="700" fill="${AMBER}" stroke="#fff" stroke-width="4" paint-order="stroke">${f2(both(0.5))}</text>
    ${axes(b, [-1, -0.5, 0, 0.5, 1])}
    <text x="${b.x - 34}" y="${b.y - 10}" font-size="12.4" fill="${SLATE}">検出力（棄却する確率）</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">本当の平均 μ</text>
  </svg>`;
  const cap = `右側・両側・左側は第1節の図の3つの棄却域です。μ = 0 ではどの線も 0.05 で、これは第1種の過誤の確率です。μ = 0.5 の2つの点が第1節の図の値で、左側の棄却域はここでほぼ0です。`;
  return fig(svg, cap);
}

// ============ 1.19：同じ α = 0.05 の3つの棄却域を、同じ2つの山に塗って比べる ============
function npThree(): string {
  const W = 340, se = 0.2, mu1 = 0.5, k1 = 1.6449 * se, k2 = 1.96 * se;
  const f0 = (x: number) => normPdf(x, 0, se), f1d = (x: number) => normPdf(x, mu1, se);
  const rows = [
    { name: '右側', rule: 'x̄ > 0.329', segs: [[k1, 1.2]] as [number, number][], pw: 1 - Phi((k1 - mu1) / se) },
    { name: '両側', rule: '|x̄| > 0.392', segs: [[-0.8, -k2], [k2, 1.2]] as [number, number][], pw: 1 - Phi((k2 - mu1) / se) + Phi((-k2 - mu1) / se) },
    { name: '左側', rule: 'x̄ < −0.329', segs: [[-0.8, -k1]] as [number, number][], pw: Phi((-k1 - mu1) / se) },
  ];
  const ph = 92, top = 26;
  const H = top + rows.length * ph + 22;
  const panels = rows.map((r, i) => {
    const b: Box = { x: 16, y: top + i * ph + 18, w: 316, h: 56, xMin: -0.8, xMax: 1.2, yMax: 2.1 };
    const shade = r.segs.map(([a, z]) => area(b, f1d, a, z, TEAL, 0.32) + area(b, f0, a, z, ROSE, 0.7)).join('');
    const lines = r.segs.flatMap(([a, z]) => [a, z]).filter((v) => v > -0.79 && v < 1.19)
      .map((v) => `<line x1="${f1(PX(b, v))}" y1="${b.y - 2}" x2="${f1(PX(b, v))}" y2="${b.y + b.h}" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3" />`).join('');
    const pwTxt = r.pw < 0.001 ? '0.00002' : f2(r.pw);
    return `<text x="4" y="${top + i * ph + 10}" font-size="12.4" font-weight="700" fill="${INK}">${r.name}：${r.rule}　<tspan fill="${TEAL}">検出力 ${pwTxt}</tspan></text>
    ${shade}${curve(b, f0, INDIGO, b.xMin, b.xMax, 1.8)}${curve(b, f1d, TEAL, b.xMin, b.xMax, 1.8)}${lines}
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />`;
  }).join('');
  const bLast: Box = { x: 16, y: top + 2 * ph + 18, w: 316, h: 56, xMin: -0.8, xMax: 1.2, yMax: 2.1 };
  const b0: Box = { ...bLast, y: top + 18 };
  const svg = `${svgOpen(W, H, '25個の平均の分布。青は μ=0、緑は μ=0.5。3段とも赤い面積（μ=0 で棄却する確率）は0.05で同じ。緑の山に重なる棄却域の面積が検出力で、右側0.80、両側0.71、左側0.00002')}
    <text x="${f1(PX(b0, -0.3))}" y="${b0.y + 22}" text-anchor="end" font-size="12" font-weight="700" fill="${INDIGO}">μ = 0</text>
    <text x="${f1(PX(b0, 0.82))}" y="${b0.y + 22}" text-anchor="start" font-size="12" font-weight="700" fill="${TEAL}">μ = 0.5</text>
    ${panels}
    ${[-0.5, 0, 0.5, 1].map((t) => `<text x="${f1(PX(bLast, t))}" y="${bLast.y + bLast.h + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
  </svg>`;
  const cap = `各段の境界は、標準誤差 0.2 に 1.645（片側5%の点）か 1.96（両側5%の点）を掛けた 0.329 と 0.392 です。3段とも赤（μ = 0 なのに棄却する確率）は 0.05 で同じです。違うのは、緑の山（μ = 0.5 のときの x̄）のどこに棄却域を置いたかで、緑の塗りの面積が検出力です。`;
  return fig(svg, cap);
}

// ============ 1.19：値ごとに予算（青の高さ）と検出力の増え（緑の高さ）を比べ、比の大きい右から入れる ============
function npBudget(): string {
  const W = 340, H = 262, se = 0.2, mu1 = 0.5, k = 1.6449 * se;
  const f0 = (x: number) => normPdf(x, 0, se), f1d = (x: number) => normPdf(x, mu1, se);
  const lam = (x: number) => Math.exp(25 * (mu1 * x - mu1 * mu1 / 2));
  const c = lam(k);
  const b: Box = { x: 16, y: 70, w: 316, h: 140, xMin: -0.6, xMax: 1.0, yMax: 2.1 };
  const pts = [-0.3, 0, 0.3, 0.6];
  const fmt = (v: number) => (v < 0.01 ? v.toFixed(3) : v < 0.1 ? v.toFixed(3) : v < 10 ? v.toFixed(1) : v.toFixed(0));
  const bars = pts.map((x) => {
    const y0 = f0(x), y1 = f1d(x), top = Math.max(y0, y1);
    return `<line x1="${f1(PX(b, x))}" y1="${f1(PY(b, top))}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="2 2" />
    <circle cx="${f1(PX(b, x))}" cy="${f1(PY(b, y0))}" r="3.6" fill="${INDIGO}" /><circle cx="${f1(PX(b, x))}" cy="${f1(PY(b, y1))}" r="3.6" fill="${TEAL}" />
    <text x="${f1(PX(b, x))}" y="${b.y - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(lam(x))}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, `x̄ = −0.3、0、0.3、0.6 での μ=0 の密度（青の点）と μ=0.5 の密度（緑の点）、その比 Λ は 0.001、0.044、1.9、79。比の大きい右から棄却域に入れ、μ=0 のもとの確率が 0.05 になる x̄=0.329 で止める。そこでの Λ が c=${c.toFixed(2)}`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">比 Λ の大きい右から入れ、α = 0.05 で止める</text>
    <line x1="${f1(PX(b, 0.98))}" y1="30" x2="${f1(PX(b, 0.66))}" y2="30" stroke="${INK}" stroke-width="1.4" />
    <path d="M${f1(PX(b, 0.66))},30 l7,-4 l0,8 z" fill="${INK}" />
    <text x="${f1(PX(b, 0.6))}" y="34" text-anchor="end" font-size="12" fill="${INK}">入れる順</text>
    <text x="4" y="${b.y - 8}" font-size="12" fill="${SLATE}">Λ</text>
    ${area(b, f0, k, 1.0, ROSE, 0.6)}
    ${curve(b, f0, INDIGO, b.xMin, b.xMax, 1.8)}${curve(b, f1d, TEAL, b.xMin, b.xMax, 1.8)}
    ${bars}
    <line x1="${f1(PX(b, k))}" y1="${b.y - 2}" x2="${f1(PX(b, k))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, k) + 3)}" y="${b.y - 24}" text-anchor="middle" font-size="12" font-weight="700" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">止める 0.329（Λ = c = ${c.toFixed(2)}）</text>
    <text x="${f1(PX(b, -0.33))}" y="${f1(PY(b, 1.5))}" text-anchor="end" font-size="12" font-weight="700" fill="${INDIGO}">μ = 0</text>
    <text x="${f1(PX(b, 0.9))}" y="${f1(PY(b, 1.5))}" text-anchor="middle" font-size="12" font-weight="700" fill="${TEAL}">μ = 0.5</text>
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[-0.5, 0, 0.5, 1].map((t) => `<text x="${f1(PX(b, t))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">標本平均 x̄　青の点＝μ=0 の密度、緑の点＝μ=0.5 の密度</text>
  </svg>`;
  const cap = `x̄ を棄却域に入れると、青の点の高さだけ予算を使い、緑の点の高さだけ検出力が増えます。上の数がその比 Λ で、右ほど大きいので右から入れ、赤の面積（μ = 0 のもとで棄却する確率）が 0.05 になる 0.329 で止めます。`;
  return fig(svg, cap);
}

// ============ 1.19：尤度比の小さい所を入れて大きい所を外すと、α は同じで検出力が下がる ============
function npSwap(): string {
  const W = 340, H = 236, se = 0.2, mu1 = 0.5, k = 1.6449 * se, a = 0.02;
  const f0 = (x: number) => normPdf(x, 0, se), f1d = (x: number) => normPdf(x, mu1, se);
  const k2 = 1.8808 * se; // H0 のもとで右の面積が 0.03 になる点（0.05 − 0.02）
  const h = a / 2 / f0(0); // x̄ = 0 のまわりで H0 のもとの確率が 0.02 になる半幅（細いので密度×幅で近似）
  const lost = Phi((k2 - mu1) / se) - Phi((k - mu1) / se);
  const gain = Phi((h - mu1) / se) - Phi((-h - mu1) / se);
  const pw0 = 1 - Phi((k - mu1) / se), pw1 = 1 - Phi((k2 - mu1) / se) + gain;
  const lam = (x: number) => Math.exp(25 * (mu1 * x - mu1 * mu1 / 2));
  const b: Box = { x: 16, y: 58, w: 316, h: 120, xMin: -0.7, xMax: 1.2, yMax: 2.1 };
  const sx0 = PX(b, -h), sx1 = Math.max(PX(b, h), sx0 + 3);
  const svg = `${svgOpen(W, H, `棄却域 x̄>0.329 から 0.329〜0.376 を外し、代わりに x̄=0 のまわりを入れる。どちらも μ=0 のもとの確率は0.02なので α は0.05のまま。外した所の尤度比は約2.7〜4.8、入れた所は約0.04で、検出力は ${f2(pw0)} から ${f2(pw1)} に下がる`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">α 0.02 分を入れ替える（α は 0.05 のまま）</text>
    <text x="4" y="32" font-size="12" fill="${ROSE}">入れる：x̄ ≈ 0（Λ ≈ 0.04）検出力 +${gain.toFixed(3)}</text>
    <text x="4" y="48" font-size="12" fill="${AMBER}">外す：0.329〜0.376（Λ ≈ ${lam(k).toFixed(1)}〜${lam(k2).toFixed(1)}）検出力 −${f2(lost)}</text>
    ${area(b, f1d, k2, 1.2, TEAL, 0.3)}${area(b, f1d, k, k2, AMBER, 0.55)}${area(b, f0, k, k2, ROSE, 0.85)}
    ${curve(b, f0, INDIGO, b.xMin, b.xMax, 1.8)}${curve(b, f1d, TEAL, b.xMin, b.xMax, 1.8)}
    <rect x="${f1(sx0)}" y="${f1(PY(b, f0(0)))}" width="${f1(sx1 - sx0)}" height="${f1(b.y + b.h - PY(b, f0(0)))}" fill="${ROSE}" />
    <text x="${f1(PX(b, -0.2))}" y="${f1(PY(b, 1.6))}" text-anchor="end" font-size="12" font-weight="700" fill="${INDIGO}">μ = 0</text>
    <text x="${f1(PX(b, 0.75))}" y="${f1(PY(b, 1.6))}" text-anchor="start" font-size="12" font-weight="700" fill="${TEAL}">μ = 0.5</text>
    <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
    ${[-0.5, 0, 0.5, 1].map((t) => `<text x="${f1(PX(b, t))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">検出力 ${f2(pw0)} → ${f2(pw1)}</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸は標本平均 x̄、Λ は尤度比</text>
  </svg>`;
  const cap = `赤の細い帯（x̄ ≈ 0）と、橙の帯の青い山の下（赤）は、どちらも μ = 0 のもとの確率が 0.02 で、入れ替えても α は変わりません。赤の帯は比 Λ が約 0.04 で、外した橙（約 2.7〜4.8）より予算あたりの増え方がずっと小さいので、検出力は ${f2(lost)} 減って ${gain.toFixed(3)} しか戻りません。`;
  return fig(svg, cap);
}

// ============ 1.19：μ1 を変えても log Λ は x̄ の右上がりの直線で、境は x̄ = 0.329 のまま ============
function umpLines(): string {
  const W = 340, H = 256, se = 0.2, k = 1.6449 * se;
  const bx = { x: 40, y: 22, w: 288, h: 196 };
  const xMin = -0.6, xMax = 0.8, yMin = -8, yMax = 4;
  const X = (x: number) => bx.x + ((x - xMin) / (xMax - xMin)) * bx.w;
  const Y = (v: number) => bx.y + bx.h - ((Math.max(yMin, Math.min(yMax, v)) - yMin) / (yMax - yMin)) * bx.h;
  const ll = (m: number) => (x: number) => 25 * (m * x - m * m / 2);
  const line = (m: number, col: string, dash = '') => {
    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + ((xMax - xMin) * i) / 140, v = ll(m)(x);
      if (v < yMin || v > yMax) continue;
      pts.push(`${f1(X(x))},${f1(Y(v))}`);
    }
    return `<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  };
  const pos = [[0.25, AMBER], [0.5, TEAL], [1, INDIGO]] as const;
  // 文字の置き場所（x, log Λ, 寄せ）は線と重ならない所を選んだ
  const labs: [string, string, number, number, string][] = [
    ['μ₁ = 0.25', AMBER, -0.335, -5.7, 'end'],
    ['μ₁ = 0.5', TEAL, -0.17, -6.3, 'start'],
    ['μ₁ = 1', INDIGO, 0.45, -6.0, 'start'],
    ['μ₁ = −0.5', ROSE, -0.29, 2.1, 'start'],
  ];
  const svg = `${svgOpen(W, H, 'log Λ を標本平均の関数として μ1=0.25、0.5、1 と −0.5 で描いた図。正の μ1 では右上がりの直線で、どれも x̄=0.329 で棄却域が始まる。μ1=−0.5 では右下がりで、境は −0.329')}
    ${[-8, -4, 0, 4].map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" />
    <text x="${bx.x - 5}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <rect x="${f1(X(k))}" y="${bx.y}" width="${f1(X(xMax) - X(k))}" height="${bx.h}" fill="${TEAL}" fill-opacity="0.08" />
    <line x1="${f1(X(k))}" y1="${bx.y}" x2="${f1(X(k))}" y2="${bx.y + bx.h}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 3" />
    <line x1="${f1(X(-k))}" y1="${bx.y}" x2="${f1(X(-k))}" y2="${bx.y + bx.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${pos.map(([m, c]) => line(m, c)).join('')}${line(-0.5, ROSE, '5 3')}
    ${pos.map(([m, c]) => `<circle cx="${f1(X(k))}" cy="${f1(Y(ll(m)(k)))}" r="3.6" fill="${c}" />`).join('')}
    <circle cx="${f1(X(-k))}" cy="${f1(Y(ll(-0.5)(-k)))}" r="3.6" fill="${ROSE}" />
    ${labs.map(([t, c, x, v, an]) => `<text x="${f1(X(x))}" y="${f1(Y(v))}" text-anchor="${an}" font-size="12" font-weight="700" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`).join('')}
    <text x="${f1(X(k) - 4)}" y="${bx.y + 12}" text-anchor="end" font-size="12" fill="${INK}" stroke="#fff" stroke-width="3" paint-order="stroke">x̄ = 0.329</text>
    <text x="${f1(X(-k) + 4)}" y="${bx.y + 12}" text-anchor="start" font-size="12" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">x̄ = −0.329</text>
    <line x1="${bx.x}" y1="${bx.y + bx.h}" x2="${bx.x + bx.w}" y2="${bx.y + bx.h}" stroke="${SLATE}" />
    ${[-0.5, 0, 0.5].map((t) => `<text x="${f1(X(t))}" y="${bx.y + bx.h + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="4" y="12" font-size="12" fill="${SLATE}">log Λ</text>
    <text x="${bx.x + bx.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">標本平均 x̄</text>
  </svg>`;
  const cap = `μ₁ が正なら、どの線も右上がりです。「Λ が c を超える」は、どの線でも「x̄ が 0.329 を超える」と同じです。c の高さ（点）は線ごとに違っても、x̄ の境界は 0.329 のままです。μ₁ = −0.5（赤の破線）だけは右下がりで、境は −0.329 です。`;
  return fig(svg, cap);
}

// ============ 1.19：尤度比・ワルド・スコアを対数尤度の曲線で見る ============
function threeTests(): string {
  const W = 340, H = 300, n = 50, x = 32, p0 = 0.5, ph = x / n;
  const ll = (p: number) => x * Math.log(p) + (n - x) * Math.log(1 - p);
  const bx = { x: 44, y: 26, w: 282, h: 216 };
  const xMin = 0.38, xMax = 0.82, yMin = -38.4, yMax = -31.0;
  const X = (p: number) => bx.x + ((p - xMin) / (xMax - xMin)) * bx.w;
  const Y = (v: number) => bx.y + bx.h - ((v - yMin) / (yMax - yMin)) * bx.h;
  let d = '';
  for (let i = 0; i <= 100; i++) {
    const p = xMin + ((xMax - xMin) * i) / 100;
    const v = ll(p);
    if (v < yMin) continue;
    d += `${d ? 'L' : 'M'}${f1(X(p))},${f1(Y(v))}`;
  }
  const U = x / p0 - (n - x) / (1 - p0); // 28
  const tan = (p: number) => ll(p0) + U * (p - p0);
  const LR = 2 * (ll(ph) - ll(p0)), Wd = (ph - p0) ** 2 / (ph * (1 - ph) / n), S = U * U / (n / (p0 * (1 - p0)));
  const yAx = bx.y + bx.h;
  const svg = `${svgOpen(W, H, 'コイン50回で表32回のときの対数尤度の曲線。尤度比検定は山頂とp=0.5の高さの差、ワルド検定は山頂の位置と0.5の横の距離、スコア検定はp=0.5での曲線の傾きを測る')}
    ${[-38, -36, -34, -32].map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" />
    <text x="${bx.x - 5}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <path d="${d}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    <line x1="${f1(X(0.43))}" y1="${f1(Y(tan(0.43)))}" x2="${f1(X(0.57))}" y2="${f1(Y(tan(0.57)))}" stroke="${TEAL}" stroke-width="2" />
    <line x1="${f1(X(p0))}" y1="${f1(Y(ll(p0)))}" x2="${f1(X(ph))}" y2="${f1(Y(ll(p0)))}" stroke="${SLATE}" stroke-dasharray="3 3" />
    <line x1="${f1(X(ph))}" y1="${f1(Y(ll(p0)))}" x2="${f1(X(ph))}" y2="${f1(Y(ll(ph)))}" stroke="${ROSE}" stroke-width="2.6" />
    <line x1="${f1(X(p0))}" y1="${yAx - 14}" x2="${f1(X(ph))}" y2="${yAx - 14}" stroke="${AMBER}" stroke-width="2.6" />
    ${[p0, ph].map((p) => `<line x1="${f1(X(p))}" y1="${f1(Y(ll(p)))}" x2="${f1(X(p))}" y2="${yAx}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="2 3" />
    <circle cx="${f1(X(p))}" cy="${f1(Y(ll(p)))}" r="3.6" fill="${INK}" />`).join('')}
    <text x="${f1(X(ph) + 6)}" y="${f1(Y(-31.45))}" font-size="12.4" font-weight="700" fill="${ROSE}">尤度比：高さの差</text>
    <text x="${f1(X(ph) + 6)}" y="${f1(Y(-31.45) + 16)}" font-size="12.4" fill="${ROSE}">${(ll(ph) - ll(p0)).toFixed(3)}（→ ${f2(LR)}）</text>
    <text x="${f1(X(ph) + 6)}" y="${yAx - 24}" font-size="12.4" font-weight="700" fill="${AMBER}">ワルド：横の距離</text>
    <text x="${f1(X(ph) + 6)}" y="${yAx - 8}" font-size="12.4" fill="${AMBER}">${f2(ph - p0)}（→ ${f2(Wd)}）</text>
    <text x="${f1(X(0.39))}" y="${f1(Y(-32.6))}" font-size="12.4" font-weight="700" fill="${TEAL}">スコア：傾き</text>
    <text x="${f1(X(0.39))}" y="${f1(Y(-32.6) + 16)}" font-size="12.4" fill="${TEAL}">${U}（→ ${f2(S)}）</text>
    <line x1="${bx.x}" y1="${yAx}" x2="${bx.x + bx.w}" y2="${yAx}" stroke="${SLATE}" />
    ${[0.4, 0.5, 0.6, 0.7, 0.8].map((p) => `<text x="${f1(X(p))}" y="${yAx + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${p}</text>`).join('')}
    <text x="${f1(X(p0))}" y="${yAx + 34}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">p<tspan baseline-shift="-2.5" font-size="11">0</tspan></text>
    <text x="${f1(X(ph))}" y="${yAx + 34}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">p̂ = 0.64</text>
    <text x="${bx.x + bx.w}" y="${yAx + 34}" text-anchor="end" font-size="12.4" fill="${SLATE}">表の確率 p</text>
    <text x="4" y="13" font-size="12.4" fill="${SLATE}">対数尤度 ℓ(p)</text>
  </svg>`;
  const cap = `50回投げて表が32回のときの対数尤度です。括弧の中は、第2節で χ²(1) と比べる値です。`;
  return fig(svg, cap);
}

// ============ 1.19b：ワルドは山頂の放物線で高さを読む（横軸 p と対数オッズ） ============
// コイン50回で表32回。ℓ(p) と、山頂の曲がり具合で作った放物線。p0 での高さの差の2倍がワルド、本物の曲線の高さの差の2倍が尤度比
function lsPanel(top: number, h: number, axis: 'p' | 'logit', big: boolean, tangent = false): string {
  const n = 50, x = 32, ph = x / n;
  const isP = axis === 'p';
  const t0 = isP ? 0.5 : 0, th = isP ? ph : Math.log(ph / (1 - ph));
  const ll = isP ? (p: number) => x * Math.log(p) + (n - x) * Math.log(1 - p) : (t: number) => x * t - n * Math.log(1 + Math.exp(t));
  const J = isP ? n / (ph * (1 - ph)) : n * ph * (1 - ph);
  const q = (t: number) => ll(th) - (J / 2) * (t - th) ** 2;
  const xMin = isP ? 0.43 : -0.17, xMax = isP ? 0.81 : 1.33, yMin = -35.25, yMax = -32.35;
  const bx = { x: 44, y: top, w: 282, h };
  const X = (t: number) => bx.x + ((t - xMin) / (xMax - xMin)) * bx.w;
  const Y = (v: number) => bx.y + bx.h - ((v - yMin) / (yMax - yMin)) * bx.h;
  const path = (fn: (t: number) => number) => {
    let d = '', pen = false;
    for (let i = 0; i <= 160; i++) {
      const t = xMin + ((xMax - xMin) * i) / 160, v = fn(t);
      if (v < yMin || v > yMax) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${f1(X(t))},${f1(Y(v))}`; pen = true;
    }
    return d;
  };
  const hT = ll(th) - ll(t0), hQ = ll(th) - q(t0);
  const yTop = Y(ll(th)), yAx = bx.y + bx.h;
  const ticks = isP ? [0.5, 0.6, 0.7, 0.8] : [0, 0.5, 1];
  const fs = big ? 12.4 : 12;
  const gx = isP ? 0.495 : -0.02, qx = isP ? 0.507 : 0.02;
  const U = isP ? x / t0 - (n - x) / (1 - t0) : x - n / 2, dt = isP ? 0.02 : 0.075;
  const tan = tangent ? `<line x1="${f1(X(t0 - dt))}" y1="${f1(Y(ll(t0) - U * dt))}" x2="${f1(X(t0 + dt))}" y2="${f1(Y(ll(t0) + U * dt))}" stroke="${TEAL}" stroke-width="2.4" />` : '';
  return `${[-35, -34, -33].map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" />
    <text x="${bx.x - 5}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="${fs}" fill="${SLATE}">${v}</text>`).join('')}
    <line x1="${f1(X(t0) - 16)}" y1="${f1(yTop)}" x2="${f1(X(th))}" y2="${f1(yTop)}" stroke="${SLATE}" stroke-dasharray="3 3" />
    <path d="${path(q)}" fill="none" stroke="${AMBER}" stroke-width="2.2" stroke-dasharray="6 4" />
    <path d="${path(ll)}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    <line x1="${f1(X(gx))}" y1="${f1(yTop)}" x2="${f1(X(gx))}" y2="${f1(Y(ll(t0)))}" stroke="${ROSE}" stroke-width="2.6" />
    <line x1="${f1(X(qx))}" y1="${f1(yTop)}" x2="${f1(X(qx))}" y2="${f1(Y(q(t0)))}" stroke="${AMBER}" stroke-width="2.6" />
    <circle cx="${f1(X(t0))}" cy="${f1(Y(ll(t0)))}" r="3.4" fill="${INDIGO}" /><circle cx="${f1(X(t0))}" cy="${f1(Y(q(t0)))}" r="3.4" fill="${AMBER}" />
    <circle cx="${f1(X(th))}" cy="${f1(yTop)}" r="3.4" fill="${INK}" />${tan}
    <text x="${f1(X(t0) + 10)}" y="${f1(yAx - 30)}" font-size="${fs}" font-weight="700" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">曲線 ${hT.toFixed(3)}（×2 = ${f2(2 * hT)}）</text>
    <text x="${f1(X(t0) + 10)}" y="${f1(yAx - 12)}" font-size="${fs}" font-weight="700" fill="${AMBER}" stroke="#fff" stroke-width="3" paint-order="stroke">放物線 ${hQ.toFixed(3)}（×2 = ${f2(2 * hQ)}）</text>
    <line x1="${bx.x}" y1="${yAx}" x2="${bx.x + bx.w}" y2="${yAx}" stroke="${SLATE}" />
    ${ticks.map((t) => `<text x="${f1(X(t))}" y="${yAx + 15}" text-anchor="middle" font-size="${fs}" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${bx.x + bx.w}" y="${yAx + 31}" text-anchor="end" font-size="${fs}" fill="${SLATE}">${isP ? '表の確率 p' : '対数オッズ log{p/(1−p)}'}</text>
    <text x="${f1(X(th))}" y="${f1(yTop - 7)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${INK}">${isP ? 'p̂ = 0.64' : '0.575'}</text>`;
}
function waldParabola(): string {
  const W = 340, H = 266;
  const svg = `${svgOpen(W, H, 'コイン50回で表32回の対数尤度の曲線と、山頂の曲がり具合で作った放物線。p=0.5 での山頂との高さの差は、曲線で1.986、放物線で2.127。2倍すると尤度比3.97とワルド4.25')}
    <text x="4" y="13" font-size="12.4" fill="${SLATE}">対数尤度（山頂の近く）</text>
    <text x="${W - 4}" y="13" text-anchor="end" font-size="12.4" fill="${INDIGO}" font-weight="700">― 曲線</text>
    <text x="${W - 60}" y="13" text-anchor="end" font-size="12.4" fill="${AMBER}" font-weight="700">‐‐ 放物線</text>
    ${lsPanel(26, 200, 'p', true)}
  </svg>`;
  const cap = `p<sub>0</sub> = 0.5 での、山頂（p̂ = 0.64）との高さの差です。赤は本物の曲線で測った差、橙は山頂の曲がり具合から作った放物線で測った差です。2倍すると尤度比 3.97 とワルド 4.25 になります。`;
  return fig(svg, cap);
}
function waldTwoAxes(): string {
  const W = 340, H = 430;
  const svg = `${svgOpen(W, H, '同じ対数尤度を、上は横軸 p、下は横軸を対数オッズにして描いた図。本物の曲線の高さの差はどちらも1.986。放物線の高さの差は p では2.127、対数オッズでは1.907で、ワルドは4.25と3.81。3.84を境に結論が分かれる')}
    <text x="4" y="13" font-size="12" font-weight="700" fill="${INK}">横軸 p：ワルド ${f2(0.14 ** 2 / (0.64 * 0.36 / 50))}（3.84 を超える）</text>
    <text x="4" y="29" font-size="12" font-weight="700" fill="${TEAL}">緑の接線（スコア）：傾き 28、情報量 200 → 3.92</text>
    ${lsPanel(40, 130, 'p', false, true)}
    <text x="4" y="234" font-size="12" font-weight="700" fill="${INK}">横軸 対数オッズ：ワルド ${f2(Math.log(0.64 / 0.36) ** 2 * 50 * 0.64 * 0.36)}（3.84 に届かない）</text>
    <text x="4" y="250" font-size="12" font-weight="700" fill="${TEAL}">緑の接線（スコア）：傾き 7、情報量 12.5 → 3.92</text>
    ${lsPanel(262, 130, 'logit', false, true)}
  </svg>`;
  const cap = `上下とも、同じ50回で32回の対数尤度です。赤（本物の曲線の高さの差）は横軸を変えても 1.986 のままです（対数オッズの山頂は log(0.64/0.36) = 0.575）。橙（放物線）は、p<sub>0</sub> の所で、横軸 p では曲線より下に、対数オッズでは上に来ます。緑の傾きと情報量はどちらも変わりますが、スコアは 3.92 のままです。`;
  return fig(svg, cap);
}
// 5つの検定の P 値を1本の目盛りに並べる（表の置き換え）
function fiveTestsP(): string {
  const W = 340, H = 208;
  const rows: [string, number, string][] = [
    ['ワルド（p）', 0.03917, AMBER], ['尤度比', 0.04624, ROSE], ['スコア', 0.04771, TEAL], ['ワルド（対数オッズ）', 0.05084, AMBER], ['二項分布の正確な検定', 0.06491, INK],
  ];
  const bx = { x: 150, y: 32, w: 176, h: 140 };
  const lo = 0.03, hi = 0.07;
  const X = (v: number) => bx.x + ((v - lo) / (hi - lo)) * bx.w;
  const rowH = bx.h / rows.length;
  const svg = `${svgOpen(W, H, 'コイン50回で32回の例で、5つの検定のP値を並べた図。0.05の線より左の3つ（ワルドp 0.039、尤度比 0.046、スコア 0.048）は棄却、右の2つ（ワルド対数オッズ 0.051、正確な検定 0.065）は棄却しない')}
    <rect x="${f1(X(lo))}" y="${bx.y}" width="${f1(X(0.05) - X(lo))}" height="${bx.h}" fill="${ROSE}" fill-opacity="0.07" />
    <line x1="${f1(X(0.05))}" y1="${bx.y - 12}" x2="${f1(X(0.05))}" y2="${bx.y + bx.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(X(0.05))}" y="14" text-anchor="middle" font-size="12" fill="${ROSE}" font-weight="700">5%（左は棄却）</text>
    ${rows.map(([name, v, c], i) => {
      const y = bx.y + rowH * (i + 0.5);
      return `<line x1="${bx.x}" y1="${f1(y)}" x2="${bx.x + bx.w}" y2="${f1(y)}" stroke="#e2e8f0" />
      <text x="${bx.x - 8}" y="${f1(y + 4)}" text-anchor="end" font-size="12" fill="${INK}">${name}</text>
      <circle cx="${f1(X(v))}" cy="${f1(y)}" r="4.5" fill="${c}" />
      <text x="${f1(X(v) + (v > 0.06 ? -8 : 8))}" y="${f1(y - 7)}" text-anchor="${v > 0.06 ? 'end' : 'start'}" font-size="12" fill="${c}" font-weight="700" stroke="#fff" stroke-width="3" paint-order="stroke">${v.toFixed(3)}</text>`;
    }).join('')}
    <line x1="${bx.x}" y1="${bx.y + bx.h}" x2="${bx.x + bx.w}" y2="${bx.y + bx.h}" stroke="${SLATE}" />
    ${[0.03, 0.04, 0.05, 0.06, 0.07].map((t) => `<text x="${f1(X(t))}" y="${bx.y + bx.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${bx.x + bx.w}" y="${H - 4}" text-anchor="end" font-size="12" fill="${SLATE}">P値</text>
  </svg>`;
  const cap = `同じ50回で32回のデータでも、検定によってP値は 0.039 から 0.065 まで違い、5%の線をまたぎます。`;
  return fig(svg, cap);
}
// 二項分布 B(50, 0.5) の棒と正規曲線：正確な検定の P 値 0.065 と、正規近似（スコア）0.048
function binomExact(): string {
  const W = 340, H = 236, n = 50, p = 0.5, mu = 25, sd = Math.sqrt(12.5);
  const bx = { x: 40, y: 34, w: 290, h: 150 };
  const lo = 12.5, hi = 37.5, yMax = 0.12;
  const X = (v: number) => bx.x + ((v - lo) / (hi - lo)) * bx.w;
  const Y = (v: number) => bx.y + bx.h - (v / yMax) * bx.h;
  const bw = bx.w / (hi - lo);
  let tail = 0;
  const bars = range(13, 37).map((k) => {
    const pr = binom(n, p, k), out = k >= 32 || k <= 18;
    if (out) tail += pr;
    return `<rect x="${f1(X(k - 0.5) + 0.6)}" y="${f1(Y(pr))}" width="${f1(bw - 1.2)}" height="${f1(bx.h - (Y(pr) - bx.y))}" fill="${out ? ROSE : '#cbd5e1'}" />`;
  }).join('');
  let d = '';
  for (let i = 0; i <= 120; i++) { const v = lo + ((hi - lo) * i) / 120; d += `${i ? 'L' : 'M'}${f1(X(v))},${f1(Y(normPdf(v, mu, sd)))}`; }
  const zTail = 2 * (1 - Phi((32 - mu) / sd));
  const yAx = bx.y + bx.h;
  const svg = `${svgOpen(W, H, '表が出る回数の分布 B(50, 0.5) の棒グラフ。32回以上と18回以下の棒を赤で塗り、合計0.065。正規分布の曲線で32と18より外の面積は0.048')}
    ${bars}
    <path d="${d}" fill="none" stroke="${TEAL}" stroke-width="2" />
    ${[32, 18].map((k) => `<line x1="${f1(X(k))}" y1="${f1(Y(0.07))}" x2="${f1(X(k))}" y2="${yAx}" stroke="${TEAL}" stroke-width="1.2" stroke-dasharray="3 3" />`).join('')}
    <text x="4" y="13" font-size="12" fill="${SLATE}">H<tspan baseline-shift="-2.5" font-size="10">0</tspan>（p = 0.5）のもとで、表の回数の確率</text>
    <text x="${f1(X(12.8))}" y="${f1(Y(0.095))}" font-size="12" font-weight="700" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">赤の棒の合計 ${tail.toFixed(3)}</text>
    <text x="${f1(X(12.8))}" y="${f1(Y(0.095) + 16)}" font-size="12" font-weight="700" fill="${TEAL}" stroke="#fff" stroke-width="3" paint-order="stroke">曲線の外側 ${zTail.toFixed(3)}</text>
    <line x1="${bx.x}" y1="${yAx}" x2="${bx.x + bx.w}" y2="${yAx}" stroke="${SLATE}" />
    ${[15, 18, 20, 25, 30, 32, 35].map((t) => `<text x="${f1(X(t))}" y="${yAx + 15}" text-anchor="middle" font-size="12" fill="${[18, 32].includes(t) ? ROSE : SLATE}" ${[18, 32].includes(t) ? 'font-weight="700"' : ''}>${t}</text>`).join('')}
    <text x="${bx.x + bx.w}" y="${yAx + 32}" text-anchor="end" font-size="12" fill="${SLATE}">50回のうち表の回数</text>
  </svg>`;
  const cap = `赤の棒は、25回から7回以上離れた、32回以上と18回以下です。曲線は、分散を p<sub>0</sub> で見積もった正規分布 N(25, 12.5) で、32と18より外側の面積がスコア検定の P値です。正確な検定は32回と18回の棒を丸ごと数えるので、それより大きくなります。`;
  return fig(svg, cap);
}

// 1.19b：z の両側 1.96 が、2乗すると χ²(1) の右側 3.84 になる。3つの統計量の位置
function zToChi2(): string {
  const W = 340, H = 370;
  const top = { x: 30, y: 30, w: 296, h: 110 }, bot = { x: 30, y: 214, w: 296, h: 110 };
  const zx = (z: number) => top.x + ((z + 3.5) / 7) * top.w;
  const zy = (v: number) => top.y + top.h - (v / 0.42) * top.h;
  const cx = (v: number) => bot.x + (v / 6) * bot.w;
  const cMax = 0.3;
  const cpdf = (v: number) => Math.exp(-v / 2) / Math.sqrt(2 * Math.PI * v);
  const cy = (v: number) => bot.y + bot.h - (Math.min(v, cMax) / cMax) * bot.h;
  const zp = (a: number, z: number) => { let d = `M${f1(zx(a))},${f1(zy(0))}`; for (let i = 0; i <= 40; i++) { const t = a + ((z - a) * i) / 40; d += `L${f1(zx(t))},${f1(zy(normPdf(t)))}`; } return d + `L${f1(zx(z))},${f1(zy(0))}Z`; };
  let zc = ''; for (let i = 0; i <= 140; i++) { const t = -3.5 + (7 * i) / 140; zc += `${i ? 'L' : 'M'}${f1(zx(t))},${f1(zy(normPdf(t)))}`; }
  let cc = '', pen = false; for (let i = 0; i <= 150; i++) { const v = 0.04 + (5.96 * i) / 150, d = cpdf(v); if (d > cMax) continue; cc += `${pen ? 'L' : 'M'}${f1(cx(v))},${f1(cy(d))}`; pen = true; }
  let ct = `M${f1(cx(3.84))},${f1(cy(0))}`; for (let i = 0; i <= 40; i++) { const v = 3.84 + (2.16 * i) / 40; ct += `L${f1(cx(v))},${f1(cy(cpdf(v)))}`; } ct += `L${f1(cx(6))},${f1(cy(0))}Z`;
  const zObs = Math.sqrt(0.14 ** 2 / (0.64 * 0.36 / 50));
  const marks: [string, number, string, number][] = [['ワルド（対数オッズ）3.81', 3.8136, SLATE, 0], ['スコア 3.92', 3.92, TEAL, 1], ['尤度比 3.97', 3.9729, ROSE, 2], ['ワルド 4.25', 4.2535, AMBER, 3]];
  const yAxB = bot.y + bot.h;
  const svg = `${svgOpen(W, H, '上は標準正規分布で両側の外側5パーセント、z=2.06。下は自由度1のカイ二乗分布で3.84より右の5パーセント。3.81、3.92、3.97、4.25の位置')}
    <text x="4" y="14" font-size="12" font-weight="700" fill="${INK}">H<tspan baseline-shift="-2.5" font-size="10">0</tspan> のもとでの z（標準正規分布）</text>
    <path d="${zp(-3.5, -1.96)}" fill="${ROSE}" fill-opacity="0.35" /><path d="${zp(1.96, 3.5)}" fill="${ROSE}" fill-opacity="0.35" />
    <path d="${zc}" fill="none" stroke="${INDIGO}" stroke-width="2" />
    <line x1="${top.x}" y1="${zy(0)}" x2="${top.x + top.w}" y2="${zy(0)}" stroke="${SLATE}" />
    ${[-1.96, 0, 1.96].map((t) => `<text x="${f1(zx(t))}" y="${zy(0) + 15}" text-anchor="middle" font-size="12" fill="${t ? ROSE : SLATE}">${t}</text>`).join('')}
    <line x1="${f1(zx(zObs))}" y1="${top.y + 20}" x2="${f1(zx(zObs))}" y2="${zy(0)}" stroke="${AMBER}" stroke-width="2" />
    <text x="${f1(zx(zObs) + 4)}" y="${top.y + 30}" font-size="12" font-weight="700" fill="${AMBER}">z = ${f2(zObs)}</text>
    <text x="${f1(zx(-3.4))}" y="${top.y + 40}" font-size="12" fill="${ROSE}">両側で5%</text>
    <text x="${W / 2}" y="${zy(0) + 36}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">↓ 2乗する（1.96² = 3.84、2.06² = 4.25）</text>
    <text x="4" y="${bot.y - 10}" font-size="12" font-weight="700" fill="${INK}">z² の分布（自由度1の χ² 分布）</text>
    <path d="${ct}" fill="${ROSE}" fill-opacity="0.35" />
    <path d="${cc}" fill="none" stroke="${INDIGO}" stroke-width="2" />
    <line x1="${f1(cx(3.84))}" y1="${bot.y}" x2="${f1(cx(3.84))}" y2="${yAxB}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${marks.map(([t, v, c, k]) => `<line x1="${f1(cx(v))}" y1="${yAxB}" x2="${f1(cx(v))}" y2="${bot.y + 8 + k * 17}" stroke="${c}" stroke-width="1.6" />
    <text x="${f1(cx(v) + (k ? 4 : -4))}" y="${bot.y + 12 + k * 17}" text-anchor="${k ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`).join('')}
    <line x1="${bot.x}" y1="${yAxB}" x2="${bot.x + bot.w}" y2="${yAxB}" stroke="${SLATE}" />
    ${[0, 1, 2, 3, 3.84, 5, 6].map((t) => `<text x="${f1(cx(t))}" y="${yAxB + 15}" text-anchor="middle" font-size="12" fill="${t === 3.84 ? ROSE : SLATE}">${t}</text>`).join('')}
    <text x="${f1(cx(6))}" y="${yAxB - 14}" text-anchor="end" font-size="12" fill="${ROSE}">右側だけで5%</text>
  </svg>`;
  const cap = `z が両側の外側5%に入ることと、z² が 3.84 を超えることは同じです。3.84 より右（赤）に入れば棄却します。`;
  return fig(svg, cap);
}
// 1.19b：n を増やすと3つの統計量がそろう（p̂ − 0.5 を 0.14√(50/n) と縮め、統計量の大きさを保つ）
function threeConverge(): string {
  const W = 340, H = 236;
  const bx = { x: 44, y: 20, w: 282, h: 170 };
  const ns = [50, 100, 200, 500, 1000, 2000, 5000];
  const lx = (n: number) => bx.x + ((Math.log10(n) - Math.log10(50)) / 2) * bx.w;
  const yMin = 3.8, yMax = 4.3;
  const Y = (v: number) => bx.y + bx.h - ((v - yMin) / (yMax - yMin)) * bx.h;
  const st = (n: number) => {
    const ph = 0.5 + 0.14 * Math.sqrt(50 / n), x = n * ph, p0 = 0.5;
    const ll = (p: number) => x * Math.log(p) + (n - x) * Math.log(1 - p);
    return [2 * (ll(ph) - ll(p0)), (ph - p0) ** 2 / (ph * (1 - ph) / n), (ph - p0) ** 2 / (p0 * (1 - p0) / n)];
  };
  const cols = [ROSE, AMBER, TEAL], names = ['尤度比', 'ワルド', 'スコア'];
  const lines = [0, 1, 2].map((k) => { let d = ''; for (let i = 0; i <= 60; i++) { const n = 50 * 100 ** (i / 60); d += `${i ? 'L' : 'M'}${f1(lx(n))},${f1(Y(st(n)[k]))}`; } return `<path d="${d}" fill="none" stroke="${cols[k]}" stroke-width="2.2" />`; }).join('');
  const s50 = st(50);
  const svg = `${svgOpen(W, H, '標本の大きさnを50から5000に増やすと、尤度比、ワルド、スコアの3つの統計量の差が縮み、3.92にそろっていく')}
    ${[3.8, 3.9, 4.0, 4.1, 4.2, 4.3].map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" /><text x="${bx.x - 5}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v.toFixed(1)}</text>`).join('')}
    <line x1="${bx.x}" y1="${f1(Y(3.84))}" x2="${bx.x + bx.w}" y2="${f1(Y(3.84))}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${bx.x + bx.w}" y="${f1(Y(3.84) - 5)}" text-anchor="end" font-size="12" fill="${SLATE}">3.84</text>
    ${lines}
    ${[0, 1, 2].map((k) => `<text x="${f1(lx(50) + 6)}" y="${f1(Y(s50[k]) + (k === 2 ? 14 : k === 0 ? -6 : 4))}" font-size="12" font-weight="700" fill="${cols[k]}" stroke="#fff" stroke-width="3" paint-order="stroke">${names[k]} ${f2(s50[k])}</text>`).join('')}
    <line x1="${bx.x}" y1="${bx.y + bx.h}" x2="${bx.x + bx.w}" y2="${bx.y + bx.h}" stroke="${SLATE}" />
    ${ns.map((n) => `<text x="${f1(lx(n))}" y="${bx.y + bx.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${n}</text>`).join('')}
    <text x="${bx.x + bx.w}" y="${H - 4}" text-anchor="end" font-size="12" fill="${SLATE}">投げる回数 n（目盛りは対数）</text>
    <text x="4" y="12" font-size="12" fill="${SLATE}">統計量の値</text>
  </svg>`;
  const cap = `表の割合を 0.5 から 0.14√(50/n) だけずらし、n を増やしました（n = 50 が本文の例）。差は n とともに縮み、n = 1000 では 3.92〜3.94 にそろいます。`;
  return fig(svg, cap);
}
// 1.19b：分散 p(1−p)/50 の曲線。スコアは p0 = 0.5 で、ワルドは p̂ = 0.64 で読む
function varTwoPoints(): string {
  const W = 340, H = 214;
  const bx = { x: 58, y: 22, w: 268, h: 150 };
  const X = (p: number) => bx.x + p * bx.w, yM = 0.0056;
  const Y = (v: number) => bx.y + bx.h - (v / yM) * bx.h;
  const vf = (p: number) => p * (1 - p) / 50;
  let d = ''; for (let i = 0; i <= 100; i++) { const p = i / 100; d += `${i ? 'L' : 'M'}${f1(X(p))},${f1(Y(vf(p)))}`; }
  const pts: [number, string, string, string][] = [[0.5, TEAL, 'スコア 0.005', `S = ${f2(0.0196 / vf(0.5))}`], [0.64, AMBER, 'ワルド 0.00461', `W = ${f2(0.0196 / vf(0.64))}`]];
  const svg = `${svgOpen(W, H, 'p(1-p)/50 の曲線。p=0.5で0.005、p=0.64で0.00461。両端0と1で0に落ちる')}
    ${[0, 0.002, 0.004].map((v) => `<line x1="${bx.x}" y1="${f1(Y(v))}" x2="${bx.x + bx.w}" y2="${f1(Y(v))}" stroke="#e2e8f0" /><text x="${bx.x - 5}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <path d="${d}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    ${pts.map(([p, c, a, b], k) => `<line x1="${f1(X(p))}" y1="${f1(Y(vf(p)))}" x2="${f1(X(p))}" y2="${bx.y + bx.h}" stroke="${c}" stroke-width="1.4" stroke-dasharray="3 3" /><circle cx="${f1(X(p))}" cy="${f1(Y(vf(p)))}" r="4" fill="${c}" />
    <text x="${f1(k ? X(p) + 8 : X(p) - 8)}" y="${f1(Y(vf(p)) + (k ? 30 : 30))}" text-anchor="${k ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke">${a}</text>
    <text x="${f1(k ? X(p) + 8 : X(p) - 8)}" y="${f1(Y(vf(p)) + 46)}" text-anchor="${k ? 'start' : 'end'}" font-size="12" fill="${c}" stroke="#fff" stroke-width="3" paint-order="stroke">${b}</text>`).join('')}
    <line x1="${bx.x}" y1="${bx.y + bx.h}" x2="${bx.x + bx.w}" y2="${bx.y + bx.h}" stroke="${SLATE}" />
    ${[0, 0.2, 0.4, 0.5, 0.64, 0.8, 1].map((t) => `<text x="${f1(X(t))}" y="${bx.y + bx.h + 15}" text-anchor="middle" font-size="12" fill="${t === 0.5 ? TEAL : t === 0.64 ? AMBER : SLATE}">${t}</text>`).join('')}
    <text x="${bx.x + bx.w}" y="${H - 4}" text-anchor="end" font-size="12" fill="${SLATE}">分散を見積もる p</text>
    <text x="4" y="12" font-size="12" fill="${SLATE}">p(1−p)/50</text>
  </svg>`;
  const cap = `同じ横の距離の2乗 0.14² を、どこで見積もった分散で割るかの違いです。曲線は両端で0に落ちるので、p̂ が0や1に近いとワルドの分母は0に近づきます。`;
  return fig(svg, cap);
}
// 1.19b：ワルドの棄却＝95%区間が p0 を含まない。p で作る区間と、対数オッズで作って p に戻した区間
function waldCi(): string {
  const W = 340, H = 156;
  const X = (p: number) => 20 + ((p - 0.45) / 0.35) * 304;
  const se = Math.sqrt(0.64 * 0.36 / 50), t = Math.log(0.64 / 0.36), st = Math.sqrt(1 / (50 * 0.64 * 0.36));
  const ex = (v: number) => 1 / (1 + Math.exp(-v));
  const rows: [string, number, number, string, string][] = [['p で作る（4.25）：0.5 を含まない', 0.64 - 1.96 * se, 0.64 + 1.96 * se, AMBER, ''], ['対数オッズで作る（3.81）：0.5 を含む', ex(t - 1.96 * st), ex(t + 1.96 * st), SLATE, '']];
  const svg = `${svgOpen(W, H, 'p で作る95%区間 0.507〜0.773 は0.5を含まない。対数オッズで作ってpに戻した区間 0.499〜0.760 は0.5をわずかに含む')}
    <line x1="${f1(X(0.5))}" y1="12" x2="${f1(X(0.5))}" y2="124" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(X(0.5) - 4)}" y="12" text-anchor="end" font-size="12" font-weight="700" fill="${ROSE}">p<tspan baseline-shift="-2.5" font-size="10">0</tspan> = 0.5</text>
    ${rows.map(([nm, a, b, c], k) => { const y = 44 + k * 50; return `<text x="${f1(X(0.5) + 6)}" y="${y - 12}" font-size="12" font-weight="700" fill="${c}">${nm}</text>
    <line x1="${f1(X(a))}" y1="${y}" x2="${f1(X(b))}" y2="${y}" stroke="${c}" stroke-width="3" /><circle cx="${f1(X(0.64))}" cy="${y}" r="4" fill="${c}" />
    <text x="${f1(X(a))}" y="${y + 16}" text-anchor="middle" font-size="12" fill="${c}">${a.toFixed(3)}</text><text x="${f1(X(b))}" y="${y + 16}" text-anchor="middle" font-size="12" fill="${c}">${b.toFixed(3)}</text>`; }).join('')}
    <line x1="20" y1="124" x2="324" y2="124" stroke="${SLATE}" />
    ${[0.5, 0.6, 0.64, 0.7, 0.8].map((v) => `<text x="${f1(X(v))}" y="140" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <text x="324" y="154" text-anchor="end" font-size="12" fill="${SLATE}">表の確率 p</text>
  </svg>`;
  const cap = `どちらも p̂ = 0.64 を中心にした95%信頼区間です。ワルド検定の棄却は、その区間が 0.5 を含まないことと同じです。`;
  return fig(svg, cap);
}


// 1.19b：H0（p = 0.5）が正しいとき、ワルド検定が 3.84 を超える確率。n とともに 0.05 に近づく（二項分布で正確に計算）
function waldSize(): string {
  const W = 340, H = 216;
  const bx = { x: 46, y: 22, w: 280, h: 150 };
  const ns = [10, 20, 30, 50, 100, 200, 500, 1000];
  const lx = (n: number) => bx.x + ((Math.log10(n) - 1) / 2) * bx.w;
  const yMax = 0.12, Y = (v: number) => bx.y + bx.h - (v / yMax) * bx.h;
  const size = (n: number) => { let s = 0; for (let k = 0; k <= n; k++) { const ph = k / n; if (k === 0 || k === n || (ph - 0.5) ** 2 / (ph * (1 - ph) / n) > 3.84) s += binom(n, 0.5, k); } return s; };
  const v = ns.map(size);
  const svg = `${svgOpen(W, H, 'p=0.5が正しいとき、ワルド統計量が3.84を超える確率。n=10で0.11、50で0.065、1000で0.054と、0.05に近づく')}
    ${[0, 0.05, 0.1].map((t) => `<line x1="${bx.x}" y1="${f1(Y(t))}" x2="${bx.x + bx.w}" y2="${f1(Y(t))}" stroke="${t === 0.05 ? ROSE : '#e2e8f0'}" ${t === 0.05 ? 'stroke-dasharray="4 3" stroke-width="1.4"' : ''} /><text x="${bx.x - 5}" y="${f1(Y(t) + 4)}" text-anchor="end" font-size="12" fill="${t === 0.05 ? ROSE : SLATE}">${t}</text>`).join('')}
    <polyline points="${ns.map((n, i) => `${f1(lx(n))},${f1(Y(v[i]))}`).join(' ')}" fill="none" stroke="${AMBER}" stroke-width="2" />
    ${ns.map((n, i) => `<circle cx="${f1(lx(n))}" cy="${f1(Y(v[i]))}" r="3.6" fill="${AMBER}" /><text x="${f1(lx(n) + (n === 20 ? -3 : n === 30 ? 3 : 0))}" y="${f1(Y(v[i]) + (v[i] < 0.05 ? 17 : -8))}" text-anchor="${n === 20 ? 'end' : n === 30 ? 'start' : 'middle'}" font-size="11.5" fill="${AMBER}" stroke="#fff" stroke-width="3" paint-order="stroke">${v[i].toFixed(3).slice(1)}</text>`).join('')}
    <line x1="${bx.x}" y1="${bx.y + bx.h}" x2="${bx.x + bx.w}" y2="${bx.y + bx.h}" stroke="${SLATE}" />
    ${[10, 20, 50, 100, 200, 500, 1000].map((n) => `<text x="${f1(lx(n))}" y="${bx.y + bx.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${n}</text>`).join('')}
    <text x="${bx.x + bx.w}" y="${H - 4}" text-anchor="end" font-size="12" fill="${SLATE}">投げる回数 n（目盛りは対数）</text>
    <text x="4" y="12" font-size="12" fill="${SLATE}">H<tspan baseline-shift="-2.5" font-size="10">0</tspan> が正しいのに W が 3.84 を超える確率</text>
  </svg>`;
  const cap = `p = 0.5 が正しいときに、ワルド検定が棄却してしまう確率を二項分布で正確に計算しました。W の分布が χ²(1) に近いほど 0.05 に近くなります。n = 50 でも 0.065 で、n が大きくなるにつれ 0.05 に近づきます。`;
  return fig(svg, cap);
}

// ============ 2.3：正準判別（3品種の豆を1本の軸で分ける） ============
function canonicalDisc(): string {
  const W = 340, H = 396;
  // 3品種15粒ずつの模擬データ（長さ mm, 幅 mm）。正準軸は W^{-1}B の第1固有ベクトル
  const G: number[][][] = [[[10.1,5.7],[8.3,4.9],[10.1,6],[10.8,6.3],[9.9,5.9],[11.5,6.8],[11,6.9],[11.3,6.6],[11.2,6.3],[11.1,6.7],[10.4,6.4],[9.2,5.7],[10.9,6.4],[10.9,6.7],[9.9,6]],[[11.1,6],[12.8,6.9],[12.3,6.8],[10.9,6.3],[10.5,5.9],[11.8,6.1],[11,6.3],[10.1,5.5],[12,7.1],[10.6,6.1],[11.6,6.7],[9.9,5],[10.9,6.3],[11.5,6.5],[9.7,5.1]],[[12,6.3],[13.5,6.8],[12.7,6.5],[13.6,6.9],[12.8,6.9],[11.9,6.6],[12.3,6.3],[12.4,6.4],[12.1,6.4],[12.5,6.4],[12.7,6.4],[12.1,6.4],[11.2,5.7],[12.3,6],[13,6.5]]];
  const a = [0.598, -0.802];
  const cols = [INDIGO, AMBER, TEAL], names = ['品種A', '品種B', '品種C'];
  const b: Box = { x: 36, y: 22, w: 290, h: 160, xMin: 8, xMax: 14, yMax: 1 };
  const yMin = 4.6, yMax = 7.4;
  const py = (v: number) => b.y + b.h - ((v - yMin) / (yMax - yMin)) * b.h;
  const dots = G.map((g, k) => g.map(([l, w]) => `<circle cx="${f1(PX(b, l))}" cy="${f1(py(w))}" r="3.4" fill="${cols[k]}" fill-opacity="0.75" />`).join('')).join('');
  // 軸の向き（細長さ）：平均の点から矢印。図の縦横の目盛りの比をそろえて向きを描く
  const cx0 = 11.3, cy0 = 6.27, L = 0.9;
  const ax = `<line x1="${f1(PX(b, cx0 - a[0] * L))}" y1="${f1(py(cy0 - a[1] * L))}" x2="${f1(PX(b, cx0 + a[0] * L))}" y2="${f1(py(cy0 + a[1] * L))}" stroke="${ROSE}" stroke-width="2.4" marker-end="url(#cdaArrow)" />`;
  const strip = (y0: number, label: string, val: (p: number[]) => number, lo: number, hi: number, ticks: number[]) => {
    const X = (v: number) => 36 + ((v - lo) / (hi - lo)) * 290;
    return `<text x="4" y="${y0}" font-size="12.4" font-weight="700" fill="${INK}">${label}</text>
    ${G.map((g, k) => g.map((p) => `<circle cx="${f1(X(val(p)))}" cy="${y0 + 14 + k * 12}" r="3.2" fill="${cols[k]}" fill-opacity="0.75" />`).join('')).join('')}
    <line x1="36" y1="${y0 + 50}" x2="326" y2="${y0 + 50}" stroke="${SLATE}" />
    ${ticks.map((t) => `<text x="${f1(X(t))}" y="${y0 + 64}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}`;
  };
  const svg = `${svgOpen(W, H, '3品種の豆の長さと幅の散布図。長さだけでは品種が重なるが、細長さの向きの軸に射影すると3品種がよく分かれる')}
    <defs><marker id="cdaArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${ROSE}" /></marker></defs>
    ${[5, 6, 7].map((v) => `<line x1="${b.x}" y1="${f1(py(v))}" x2="${b.x + b.w}" y2="${f1(py(v))}" stroke="#e2e8f0" /><text x="${b.x - 5}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${dots}${ax}
    <text x="${f1(PX(b, 12.3))}" y="${f1(py(5.25))}" font-size="12.4" font-weight="700" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">正準軸の向き</text>
    ${axes(b, [8, 10, 12, 14])}
    <text x="4" y="13" font-size="12.4" fill="${SLATE}">幅（mm）</text>
    <text x="${b.x + b.w}" y="${b.y + b.h + 30}" text-anchor="end" font-size="12.4" fill="${SLATE}">長さ（mm）</text>
    ${names.map((nm, k) => `<circle cx="${b.x + 10 + k * 70}" cy="${b.y + 6}" r="4" fill="${cols[k]}" /><text x="${b.x + 18 + k * 70}" y="${b.y + 10}" font-size="12.4" fill="${cols[k]}">${nm}</text>`).join('')}
    ${strip(236, '長さだけで並べる', (p) => p[0], 8, 14, [8, 10, 12, 14])}
    ${strip(326, '正準得点 0.60×長さ − 0.80×幅', (p) => a[0] * p[0] + a[1] * p[1], 0.8, 2.8, [1, 1.5, 2, 2.5])}
  </svg>`;
  const cap = `品種ごとに15粒の模擬データです。長さと幅は、どの品種の中でも一緒に増える（大きい豆はどちらも大きい）ので、長さだけで並べると品種が大きく重なります。大きさの違いを打ち消す「細長さ」の向きに並べ直すと、重なりが減ります。`;
  return fig(svg, cap);
}

// ============ 1.20：順位和検定（作業時間の2群・外れ値1つ） ============
function rankSum(): string {
  const W = 350, H = 262;
  const A = [11, 12, 13, 14, 15, 16, 60], B = [17, 18, 19, 20, 21, 22, 23];
  const all = [...A, ...B].sort((p, q) => p - q);
  const rank = (v: number) => all.indexOf(v) + 1;
  const mA = A.reduce((x, y) => x + y, 0) / 7, mB = B.reduce((x, y) => x + y, 0) / 7;
  const x0 = 34, x1 = 274;
  const px = (v: number) => (v >= 50 ? 322 : x0 + ((v - 10) / 14) * (x1 - x0));
  const axisY = 166;
  const row = (vals: number[], y: number, color: string, label: string, lw: number) => `
    <rect x="10" y="${y - 46}" width="${lw}" height="19" fill="#ffffff" />
    <text x="14" y="${y - 32}" font-size="12.8" font-weight="700" fill="${color}">${label}</text>
    ${vals.map((v) => `<text x="${f1(px(v))}" y="${y - 10}" text-anchor="middle" font-size="12.4" fill="${INK}">${rank(v)}</text>
    <circle cx="${f1(px(v))}" cy="${y}" r="5.5" fill="${color}" />
    <line x1="${f1(px(v))}" y1="${y + 6}" x2="${f1(px(v))}" y2="${axisY}" stroke="${color}" stroke-width="0.8" stroke-dasharray="2 3" />`).join('')}`;
  const ticks = [10, 15, 20].map((t) => `<line x1="${f1(px(t))}" y1="${axisY}" x2="${f1(px(t))}" y2="${axisY + 5}" stroke="${SLATE}" /><text x="${f1(px(t))}" y="${axisY + 19}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('');
  const svg = `${svgOpen(W, H, '順位和検定：14人の作業時間を小さい順に並べ、A の順位は1から6と14、B の順位は7から13')}
    ${row(A, 74, INDIGO, 'A 新しい手順（数字＝順位）', 190)}
    ${row(B, 136, '#b45309', 'B 今の手順', 80)}
    <line x1="${x0 - 10}" y1="${axisY}" x2="296" y2="${axisY}" stroke="${SLATE}" stroke-width="1.2" />
    <line x1="304" y1="${axisY}" x2="336" y2="${axisY}" stroke="${SLATE}" stroke-width="1.2" />
    <line x1="294" y1="${axisY + 6}" x2="300" y2="${axisY - 6}" stroke="${SLATE}" stroke-width="1.2" />
    <line x1="302" y1="${axisY + 6}" x2="308" y2="${axisY - 6}" stroke="${SLATE}" stroke-width="1.2" />
    ${ticks}
    <line x1="322" y1="${axisY}" x2="322" y2="${axisY + 5}" stroke="${SLATE}" /><text x="322" y="${axisY + 19}" text-anchor="middle" font-size="12.4" fill="${SLATE}">60</text>
    <text x="${W / 2}" y="${axisY + 37}" text-anchor="middle" font-size="12.4" fill="${SLATE}">作業時間（分）</text>
    <line x1="${f1(px(mA))}" y1="84" x2="${f1(px(mA))}" y2="100" stroke="${INDIGO}" stroke-width="2.4" />
    ${halo(px(mA) + 5, 97, `平均 ${f1(mA)}`, INDIGO, { bold: true })}
    <line x1="${f1(px(mB))}" y1="146" x2="${f1(px(mB))}" y2="160" stroke="#b45309" stroke-width="2.4" />
    ${halo(px(mB) + 5, 158, `平均 ${f1(mB)}`, '#b45309', { bold: true })}
    <text x="14" y="${H - 26}" font-size="12.8" font-weight="700" fill="${INDIGO}">A の順位の和＝1+2+3+4+5+6+14＝35</text>
    <text x="14" y="${H - 8}" font-size="12.4" fill="${SLATE}">A が1〜7位なら和は28。35−28＝7（14位−7位）</text>
  </svg>`;
  const cap = `2つのグループの14人を合わせて、作業時間の短い順に順位を付けました。A は7人中6人が B の全員より短く、60分の1人だけが最後の14位です。A の平均は60分の1人に引き上げられ、B とほぼ同じです。`;
  return fig(svg, cap);
}

// ============ 1.20b：検定の選び方（はい・いいえの分岐） ============
function testChoice(): string {
  const W = 350, H = 300;
  const qx = 6, qw = 190, ax = 232, aw = 112, bh = 52;
  const lines = (x: number, y: number, ls: string[], color: string, bold = false) =>
    ls.map((l, i) => `<text x="${x}" y="${y + i * 16}" text-anchor="middle" font-size="12.4"${bold ? ' font-weight="700"' : ''} fill="${color}">${l}</text>`).join('');
  const arrowR = (y: number) => `<line x1="${qx + qw}" y1="${y}" x2="${ax - 6}" y2="${y}" stroke="${SLATE}" stroke-width="1.4" />
    <polygon points="${ax - 8},${y - 4} ${ax - 8},${y + 4} ${ax - 1},${y}" fill="${SLATE}" />
    <text x="${(qx + qw + ax) / 2}" y="${y - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">はい</text>`;
  const arrowD = (y1: number, y2: number) => `<line x1="${qx + qw / 2}" y1="${y1}" x2="${qx + qw / 2}" y2="${y2 - 6}" stroke="${SLATE}" stroke-width="1.4" />
    <polygon points="${qx + qw / 2 - 4},${y2 - 8} ${qx + qw / 2 + 4},${y2 - 8} ${qx + qw / 2},${y2 - 1}" fill="${SLATE}" />
    <text x="${qx + qw / 2 + 8}" y="${(y1 + y2) / 2 + 4}" font-size="12.4" fill="${SLATE}">いいえ（測った値）</text>`;
  const box = (x: number, y: number, w: number, color: string, ls: string[], bold = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="6" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-width="1.3" />
    ${lines(x + w / 2, y + bh / 2 - (ls.length - 1) * 8 + 4, ls, color === SLATE ? INK : color, bold)}`;
  const y1 = 8, y2 = 98, y3 = 188;
  const svg = `${svgOpen(W, H, '検定の選び方。数えたデータなら比率や度数の検定、測った値で外れ値や長い裾・重い裾があれば順位の検定、なければ正規分布を仮定する検定。どれも n がとても小さければ正確検定')}
    ${box(qx, y1, qw, SLATE, ['数えたデータか', '（何人中何人・件数・度数の表）'])}${arrowR(y1 + bh / 2)}
    ${box(ax, y1, aw, TEAL, ['比率・適合度・', '分割表の検定'], true)}
    ${arrowD(y1 + bh, y2)}
    ${box(qx, y2, qw, SLATE, ['外れ値が出やすい・裾が', '長い／重い・順位しか無い'])}${arrowR(y2 + bh / 2)}
    ${box(ax, y2, aw, '#b45309', ['順位の検定', '（表の「順位」の列）'], true)}
    <line x1="${qx + qw / 2}" y1="${y2 + bh}" x2="${qx + qw / 2}" y2="${y3 - 6}" stroke="${SLATE}" stroke-width="1.4" />
    <polygon points="${qx + qw / 2 - 4},${y3 - 8} ${qx + qw / 2 + 4},${y3 - 8} ${qx + qw / 2},${y3 - 1}" fill="${SLATE}" />
    <text x="${qx + qw / 2 + 8}" y="${(y2 + bh + y3) / 2 + 4}" font-size="12.4" fill="${SLATE}">いいえ</text>
    ${box(qx, y3, qw, INDIGO, ['正規分布を仮定する検定', '（表の「正規分布」の列）'], true)}
    <line x1="${qx}" y1="${y3 + bh + 18}" x2="${W - 6}" y2="${y3 + bh + 18}" stroke="${ROSE}" stroke-width="1" stroke-dasharray="4 3" />
    ${lines(W / 2, y3 + bh + 38, ['人数がとても少なく近似が心配なら、どの道でも', '二項分布や分け方の数え上げで出す正確検定を使う'], ROSE)}
  </svg>`;
  const cap = `上から順に問いに答えていくと、使う検定が決まります。「表」は直前の表で、比べ方（群の数と対応の有無）でどの行を使うかが決まります。`;
  return fig(svg, cap);
}

// ============ 1.20c：順位和検定の U＝A が遅い組の数（7×7 のマス） ============
function rankPairs(): string {
  const W = 344, H = 300;
  const A = [11, 12, 13, 14, 15, 16, 60], B = [17, 18, 19, 20, 21, 22, 23];
  const x0 = 70, y0 = 44, c = 30;
  const U = A.reduce((s, a) => s + B.filter((b) => a > b).length, 0);
  const cells = A.map((a, i) => B.map((b, j) => {
    const slow = a > b;
    return `<rect x="${x0 + j * c}" y="${y0 + i * c}" width="${c - 2}" height="${c - 2}" rx="3" fill="${slow ? ROSE : SLATE}" fill-opacity="${slow ? 0.85 : 0.1}" />`;
  }).join('')).join('');
  const rowLab = A.map((a, i) => `<text x="${x0 - 8}" y="${y0 + i * c + 19}" text-anchor="end" font-size="12.4" fill="${a === 60 ? ROSE : INDIGO}"${a === 60 ? ' font-weight="700"' : ''}>${a}</text>`).join('');
  const colLab = B.map((b, j) => `<text x="${x0 + j * c + 14}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" fill="#b45309">${b}</text>`).join('');
  const svg = `${svgOpen(W, H, `A の7人と B の7人の49組のマス。A の方が遅い組を赤で塗ると、60分の人の行の7マスだけで、U_A=${U}`)}
    <text x="${x0 - 8}" y="${y0 - 26}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">A ↓</text>
    <text x="${x0}" y="${y0 - 26}" font-size="12.4" font-weight="700" fill="#b45309">B →（分）</text>
    ${colLab}${rowLab}${cells}
    <text x="${x0 + 7 * c + 18}" y="${y0 - 8}" text-anchor="middle" font-size="12" fill="${ROSE}">赤</text>
    ${A.map((a, i) => { const k = B.filter((b) => a > b).length; return `<text x="${x0 + 7 * c + 18}" y="${y0 + i * c + 19}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k ? ROSE : SLATE}">${k}</text>`; }).join('')}
    <text x="${W / 2}" y="${H - 28}" text-anchor="middle" font-size="12.4" fill="${ROSE}">赤＝A の方が遅い組：49組のうち ${U}組 ＝ U<tspan baseline-shift="sub" font-size="11">A</tspan></text>
    ${footLines(W, H, [{ s: '灰＝A の方が速い組：42組' }])}
  </svg>`;
  const cap = `A の7人（行）と B の7人（列）から1人ずつ選ぶ49組です。A の方が遅い組を赤で塗ると、60分の人の行の7マスだけです。右端の数は行ごとの赤の数で、その A の順位から A の中での順番を引いた値です（60分の人は14位で A の中の7番目なので 14−7＝7）。全部の行で足すと W<sub>A</sub>−28 になります。`;
  return fig(svg, cap);
}

// U_A の正確な分布（14 個の順位から 7 個を選ぶ 3432 通り）
function uCounts(m: number, n: number): number[] {
  // f[k][s]：1..(i) の順位から k 個選んで和が s になる数。U＝和 − m(m+1)/2
  const N = m + n, maxS = (N * (N + 1)) / 2;
  let f = Array.from({ length: m + 1 }, () => new Array(maxS + 1).fill(0));
  f[0][0] = 1;
  for (let r = 1; r <= N; r++) {
    const g = f.map((row) => row.slice());
    for (let k = 1; k <= m; k++) for (let s = r; s <= maxS; s++) g[k][s] += f[k - 1][s - r];
    f = g;
  }
  const base = (m * (m + 1)) / 2;
  return Array.from({ length: m * n + 1 }, (_, u) => f[m][u + base]);
}

// ============ 1.20c：U_A の分布（差が無いとき）と正確な P値・正規近似 ============
function rankUDist(): string {
  const W = 350, H = 270;
  const cnt = uCounts(7, 7), tot = cnt.reduce((a, b) => a + b, 0);
  const left = cnt.slice(0, 8).reduce((a, b) => a + b, 0);
  const mu = 24.5, v = (7 * 7 * 15) / 12, z = (7 - mu) / Math.sqrt(v);
  const P = plane({ x0: 40, y0: 40, w: 296, h: 150, xMin: -1, xMax: 50, yMin: 0, yMax: 200 });
  const bw = P.X(1) - P.X(0);
  const barsSvg = cnt.map((k, u) => {
    const red = u <= 7 || u >= 42;
    return `<rect x="${f1(P.X(u) - bw * 0.42)}" y="${f1(P.Y(k))}" width="${f1(bw * 0.84)}" height="${f1(P.Y(0) - P.Y(k))}" fill="${red ? ROSE : SLATE}" fill-opacity="${red ? 0.9 : 0.35}" />`;
  }).join('');
  const nc = (x: number) => tot * normPdf(x, mu, Math.sqrt(v));
  const svg = `${svgOpen(W, H, `差が無いときの U_A の分布。3432通りのうち U_A が7以下は${left}通りで${(left / tot).toFixed(3)}、反対側の42以上も同じ数で、両側の P値は${(2 * left / tot).toFixed(3)}。正規近似の曲線を重ねた`)}
    ${P.yTicks([0, 50, 100, 150])}
    ${barsSvg}
    ${P.line(nc, INDIGO, 2)}
    <line x1="${f1(P.X(7))}" y1="${f1(P.Y(0))}" x2="${f1(P.X(7))}" y2="${f1(P.Y(120))}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="3 3" />
    ${halo(P.X(7) + 3, P.Y(128), '実際 U<tspan baseline-shift="sub" font-size="11">A</tspan> = 7', ROSE, { bold: true, anchor: 'middle' })}
    ${halo(P.X(3), P.Y(62), `${left}通り`, ROSE, { bold: true, anchor: 'middle' })}
    ${halo(P.X(46), P.Y(62), `${left}通り`, ROSE, { bold: true, anchor: 'middle' })}
    ${halo(P.X(24.5), P.Y(186), '中心 24.5', SLATE, { anchor: 'middle' })}
    ${halo(P.X(36), P.Y(150), '正規近似', INDIGO, { anchor: 'start' })}
    <text x="6" y="22" font-size="12.4" fill="${SLATE}">3432 通りのうちの数</text>
    ${P.xAxis([0, 7, 14, 24.5, 35, 42, 49], 7)}
    <text x="${W / 2}" y="${H - 28}" text-anchor="middle" font-size="12.4" fill="${SLATE}">U<tspan baseline-shift="sub" font-size="11">A</tspan>（A の方が遅い組の数）</text>
    ${footLines(W, H, [{ s: `両側 P値 = 2×${left}/${tot} = ${(2 * left / tot).toFixed(3)}（正規近似 z = ${f2(z)}）`, color: ROSE }])}
  </svg>`;
  const cap = `A と B に差が無ければ、14個の順位から A の7個を選ぶ ${tot} 通りはどれも同じように起こります。それぞれで <i>U</i><sub>A</sub> を数えると、24.5 を中心に左右対称の山になります。実際の7以下は左端の赤い8本（${cnt.slice(0, 8).join(', ')} 通り）で計${left}通り、片側 ${(left / tot).toFixed(3)} です。反対側の42以上も合わせて両側 ${(2 * left / tot).toFixed(3)} です。青い曲線は平均 24.5、分散 61.25 の正規分布で、山の形によく合います。`;
  return fig(svg, cap);
}

// t 検定（等分散）の両側 P値。t 分布の累積は不完全ベータ関数（連分数）で計算
function betacf(a: number, b: number, x: number): number {
  let c = 1, d = 1 - ((a + b) * x) / (a + 1); d = 1 / d; let h = d;
  for (let m = 1; m < 200; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d; d = 1 / d; c = 1 + aa / c; h *= d * c;
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d; d = 1 / d; c = 1 + aa / c; h *= d * c;
  }
  return h;
}
function tTwoSidedP(t: number, df: number): number {
  const x = df / (df + t * t), a = df / 2, b = 0.5;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(a, b, x)) / a : 1 - (bt * betacf(b, a, 1 - x)) / b;
}
function ttestP(A: number[], B: number[]): number {
  const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length;
  const ss = (v: number[]) => { const m = mean(v); return v.reduce((s, x) => s + (x - m) ** 2, 0); };
  const df = A.length + B.length - 2, sp2 = (ss(A) + ss(B)) / df;
  const t = (mean(A) - mean(B)) / Math.sqrt(sp2 * (1 / A.length + 1 / B.length));
  return tTwoSidedP(t, df);
}

// ============ 1.20c：遅れた1人の時間を変えたときの P値（t 検定と順位和検定） ============
function rankVsT(): string {
  const W = 350, H = 250;
  const A6 = [11, 12, 13, 14, 15, 16], B = [17, 18, 19, 20, 21, 22, 23];
  const pt = (x: number) => ttestP([...A6, x], B);
  const P = plane({ x0: 42, y0: 24, w: 290, h: 160, xMin: 24, xMax: 60, yMin: -2, yMax: 0 });
  const L = (p: number) => Math.log10(p);
  // 0.05 を超える所（二分法）
  let lo = 24, hi = 40;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (pt(m) < 0.05) lo = m; else hi = m; }
  const pRank = 0.026;
  const svg = `${svgOpen(W, H, `A の遅れた1人の時間を24分から60分まで変えたときの両側 P値。t 検定は25分で${pt(25).toFixed(3)}、約${lo.toFixed(1)}分で0.05を超え、60分で${pt(60).toFixed(2)}。順位和検定はずっと0.026`)}
    ${[0.01, 0.05, 0.1, 0.5, 1].map((v) => `<text x="36" y="${f1(P.Y(L(v)) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text><line x1="42" y1="${f1(P.Y(L(v)))}" x2="332" y2="${f1(P.Y(L(v)))}" stroke="${SLATE}" stroke-opacity="0.18" />`).join('')}
    ${P.line((x) => L(pt(x)), INDIGO, 2.2)}
    <line x1="${P.X(24)}" y1="${f1(P.Y(L(pRank)))}" x2="${P.X(60)}" y2="${f1(P.Y(L(pRank)))}" stroke="${ROSE}" stroke-width="2.4" />
    <line x1="${P.X(24)}" y1="${f1(P.Y(L(0.05)))}" x2="${P.X(60)}" y2="${f1(P.Y(L(0.05)))}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="4 3" />
    <circle cx="${f1(P.X(25))}" cy="${f1(P.Y(L(pt(25))))}" r="4" fill="${INDIGO}" />
    <circle cx="${f1(P.X(60))}" cy="${f1(P.Y(L(pt(60))))}" r="4" fill="${INDIGO}" />
    ${halo(P.X(25) + 6, P.Y(L(0.026)) + 17, `25分：${pt(25).toFixed(3)}`, INDIGO, { bold: true })}
    ${halo(P.X(60) - 6, P.Y(L(pt(60))) + 20, `60分：${pt(60).toFixed(2)}`, INDIGO, { bold: true, anchor: 'end' })}
    ${halo(P.X(36), P.Y(L(0.3)), 't 検定', INDIGO, { bold: true, anchor: 'end' })}
    ${halo(P.X(60), P.Y(L(0.026)) - 6, '順位和検定：どの時間でも 0.026', ROSE, { bold: true, anchor: 'end' })}
    ${P.xAxis([24, 30, 40, 50, 60])}
    ${footLines(W, H, [{ s: 'A の遅れた1人の作業時間（分）' }])}
  </svg>`;
  const cap = `A の6人と B の7人はそのままで、遅れた1人の時間だけを変えました。<i>t</i> 検定の P値は、25分なら ${pt(25).toFixed(3)} で差を見つけますが、約${lo.toFixed(1)}分で5%を超え、60分では ${pt(60).toFixed(2)} です。59分で両群の平均がそろうので、P値はそこで1に近づきます（さらに遅いと再び下がり、1000分で0.36）。順位和検定は、その人が14位である限り 0.026 のままです。縦軸は対数の目盛りです。`;
  return fig(svg, cap);
}

// ============ 1.20c：並べ替え検定の分布（値の平均の差、3432 通り） ============
function permDist(): string {
  const W = 350, H = 268;
  const vals = [11, 12, 13, 14, 15, 16, 60, 17, 18, 19, 20, 21, 22, 23];
  const diffs: number[] = [];
  const tot = vals.reduce((a, b) => a + b, 0);
  const rec = (start: number, k: number, s: number) => {
    if (k === 7) { diffs.push(s / 7 - (tot - s) / 7); return; }
    for (let i = start; i <= 14 - (7 - k); i++) rec(i + 1, k + 1, s + vals[i]);
  };
  rec(0, 0, 0);
  const obs = (11 + 12 + 13 + 14 + 15 + 16 + 60) / 7 - (17 + 18 + 19 + 20 + 21 + 22 + 23) / 7;
  const minAbs = Math.min(...diffs.map(Math.abs));
  const ext = diffs.filter((d) => Math.abs(d) >= Math.abs(obs) - 1e-9).length;
  const bins = new Array(25).fill(0); // −12.5〜12.5 を幅1で
  for (const d of diffs) bins[Math.min(24, Math.max(0, Math.floor(d + 12.5)))]++;
  const P = plane({ x0: 40, y0: 40, w: 296, h: 150, xMin: -13, xMax: 13, yMin: 0, yMax: 420 });
  const bw = P.X(1) - P.X(0);
  const barsSvg = bins.map((k, i) => {
    const c = i - 12;
    return `<rect x="${f1(P.X(c) - bw * 0.45)}" y="${f1(P.Y(k))}" width="${f1(bw * 0.9)}" height="${f1(P.Y(0) - P.Y(k))}" fill="${SLATE}" fill-opacity="0.55" />`;
  }).join('');
  const svg = `${svgOpen(W, H, `14人の値を A と B に分ける3432通りそれぞれの平均の差のヒストグラム。60分の人が A に入るか B に入るかで山が2つに分かれ、実際の差 ${f2(obs)} は真ん中の谷。差の大きさが ${f2(obs)} 以上の分け方は ${ext} 通りで P値は1`)}
    ${P.yTicks([0, 200, 400])}
    ${barsSvg}
    <line x1="${f1(P.X(obs))}" y1="${f1(P.Y(0))}" x2="${f1(P.X(obs))}" y2="${f1(P.Y(300))}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3" />
    ${halo(P.X(obs), P.Y(320), `実際の差 ${f2(obs)}`, INK, { bold: true, anchor: 'middle' })}
    ${halo(P.X(-8), P.Y(390), '60分が B に入る', SLATE, { anchor: 'middle' })}
    ${halo(P.X(8), P.Y(390), '60分が A に入る', SLATE, { anchor: 'middle' })}
    <text x="6" y="22" font-size="12.4" fill="${SLATE}">3432 通りのうちの数</text>
    ${P.xAxis([-12, -8, -4, 0, 4, 8, 12])}
    ${footLines(W, H, [{ s: '平均の差（A − B、分）' }, { s: `差の大きさが ${f2(obs)} 以上：${ext}/3432 通り → P値 1`, color: INK }])}
  </svg>`;
  if (Math.abs(minAbs - Math.abs(obs)) > 1e-9) throw new Error('permDist: 実際の差が最小でない');
  const cap = `値そのものを使って、14人を A と B に分ける3432通りで平均の差を計算しました。60分の人が A に入るか B に入るかで、山が左右に分かれます。平均の差は（A の合計 − B の合計）÷7 で、14人の合計 281 は奇数なので、差の大きさは 1/7＝0.14 より小さくなれません。実際の差はこの最小の値なので、3432通りすべてが「実際と同じか、より極端」に入り P値は1です。<i>U</i><sub>A</sub> の分布の図では、同じ分け方を順位で数えたので、実際の7は左の端でした。`;
  return fig(svg, cap);
}

// ============ 1.20c：順位を付ける範囲（符号付き順位・クラスカル・ウォリス・フリードマン） ============
function rankScopes(): string {
  const W = 350, H = 330;
  const cell = (x: number, y: number, w: number, s: string, color = INK, fill = '#fff', bold = false) =>
    `<rect x="${x}" y="${y}" width="${w}" height="22" fill="${fill}" stroke="#cbd5e1" /><text x="${x + w / 2}" y="${y + 16}" text-anchor="middle" font-size="12.4" fill="${color}"${bold ? ' font-weight="700"' : ''}>${s}</text>`;
  // 符号付き順位：差 −1, +3, +5, +2 → |差| の順位 1, 3, 4, 2
  const d = [-1, 3, 5, 2];
  const absR = d.map((v) => [...d].map(Math.abs).sort((a, b) => a - b).indexOf(Math.abs(v)) + 1);
  const p1 = d.map((v, i) => cell(14, 50 + i * 22, 50, (v > 0 ? '+' : '−') + Math.abs(v), v < 0 ? ROSE : TEAL) + cell(64, 50 + i * 22, 44, String(absR[i]), v < 0 ? ROSE : TEAL, v < 0 ? '#ffe4e6' : '#ccfbf1', true)).join('');
  // クラスカル・ウォリス：3群の値を全部まとめて順位
  const g = [[4, 7], [5, 9], [8, 12]];
  const allv = g.flat().sort((a, b) => a - b);
  const gc = [INDIGO, '#b45309', TEAL];
  const p2 = g.map((vs, k) => vs.map((v, i) => cell(124 + k * 36, 50 + i * 22, 36, String(allv.indexOf(v) + 1), gc[k], '#fff', true)).join('')).join('');
  // フリードマン：行＝人、列＝条件、行の中で 1〜3
  const fr = [[2, 1, 3], [1, 2, 3], [2, 1, 3]];
  const p3 = fr.map((row, i) => row.map((r, j) => cell(246 + j * 30, 50 + i * 22, 30, String(r), gc[j], '#fff', true)).join('')).join('');
  const box = (x: number, y: number, w: number, h: number) => `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" fill="none" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" rx="4" />`;
  const head = (x: number, s: string[], color = INK) => s.map((t, i) => `<text x="${x}" y="${16 + i * 15}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${color}">${t}</text>`).join('');
  const svg = `${svgOpen(W, H, '順位を付ける範囲の違い。符号付き順位検定は前後の差の絶対値に順位、クラスカル・ウォリス検定は全員まとめて順位、フリードマン検定は人ごとの行の中で順位')}
    ${head(61, ['符号付き順位', '（同じ人の前後）'])}${head(178, ['クラスカル・', 'ウォリス（3群）'])}${head(291, ['フリードマン', '（人×条件）'])}
    <text x="39" y="44" text-anchor="middle" font-size="12" fill="${SLATE}">差</text><text x="86" y="44" text-anchor="middle" font-size="12" fill="${SLATE}">順位</text>
    ${['群1', '群2', '群3'].map((t, k) => `<text x="${142 + k * 36}" y="44" text-anchor="middle" font-size="12" fill="${gc[k]}">${t}</text>`).join('')}
    ${['1', '2', '3'].map((t, j) => `<text x="${261 + j * 30}" y="44" text-anchor="middle" font-size="12" fill="${gc[j]}">${t}</text>`).join('')}
    ${p1}${p2}${p3}
    ${box(64, 50, 44, 88)}${box(124, 50, 108, 44)}
    ${[0, 1, 2].map((i) => box(246, 50 + i * 22 + 4, 90, 14)).join('')}
    ${halo(86, 160, '差の列で', ROSE, { anchor: 'middle', bold: true })}${halo(86, 176, '1〜4', ROSE, { anchor: 'middle', bold: true })}
    ${halo(178, 160, '全員まとめて', ROSE, { anchor: 'middle', bold: true })}${halo(178, 176, '1〜6', ROSE, { anchor: 'middle', bold: true })}
    ${halo(291, 160, '行ごとに', ROSE, { anchor: 'middle', bold: true })}${halo(291, 176, '1〜3', ROSE, { anchor: 'middle', bold: true })}
    <line x1="8" y1="194" x2="${W - 8}" y2="194" stroke="#e2e8f0" />
    ${head(61, [], INK)}
    <text x="61" y="216" text-anchor="middle" font-size="12.4" fill="${INK}">見るもの</text><text x="178" y="216" text-anchor="middle" font-size="12.4" fill="${INK}">見るもの</text><text x="291" y="216" text-anchor="middle" font-size="12.4" fill="${INK}">見るもの</text>
    ${['マイナス側の', '順位の和', `（ここでは ${absR[0]}）`].map((t, i) => `<text x="61" y="${236 + i * 16}" text-anchor="middle" font-size="12.4" fill="${ROSE}">${t}</text>`).join('')}
    ${['群ごとの', '順位の平均の', '散らばり'].map((t, i) => `<text x="178" y="${236 + i * 16}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">${t}</text>`).join('')}
    ${['条件ごとの', '順位の和の', '散らばり'].map((t, i) => `<text x="291" y="${236 + i * 16}" text-anchor="middle" font-size="12.4" fill="${TEAL}">${t}</text>`).join('')}
    ${footLines(W, H, [{ s: '赤の破線の枠＝1回に順位を付ける範囲' }])}
  </svg>`;
  const cap = `小さな数値例で、順位を付ける範囲を比べました。符号付き順位検定は前後の差の大きさに順位を付けて符号で分け、クラスカル・ウォリス検定は全群の値をまとめて順位を付けます。フリードマン検定は、1人の中で条件どうしに順位を付けるので、人ごとの差が消えます。`;
  return fig(svg, cap);
}

// ============ 1.20c：順位和検定を中央値の差と読めるとき（同じ形で位置だけずれる） ============
function rankShift(): string {
  const W = 350, H = 236;
  const gam = gammaPdf(2); // 右に裾が長い形
  const med = 1.6783; // ガンマ(2,1) の中央値
  const P1 = plane({ x0: 12, y0: 40, w: 150, h: 120, xMin: 0, xMax: 9, yMin: 0, yMax: 0.42 });
  const P2 = plane({ x0: 190, y0: 40, w: 150, h: 120, xMin: 0, xMax: 9, yMin: 0, yMax: 0.42 });
  const sh = 2;
  const wide = (x: number) => gam(x / 2.2) / 2.2;
  const medW = med * 2.2;
  const vline = (P: ReturnType<typeof plane>, x: number, c: string) => `<line x1="${f1(P.X(x))}" y1="${f1(P.Y(0))}" x2="${f1(P.X(x))}" y2="${f1(P.Y(0.4))}" stroke="${c}" stroke-dasharray="3 3" />`;
  const svg = `${svgOpen(W, H, '左：同じ形の2つの分布が位置だけずれていると、順位和検定は中央値の差を調べていると読める。右：広がりが違う2つの分布では、中央値が同じでも一方が大きくなりやすいとは言えない')}
    <text x="87" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">同じ形で位置だけずれる</text>
    <text x="265" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">広がりが違う</text>
    ${P1.line(gam, INDIGO, 2)}${P1.line((x) => gam(x - sh), '#b45309', 2, sh, 9)}
    ${vline(P1, med, INDIGO)}${vline(P1, med + sh, '#b45309')}
    <line x1="${f1(P1.X(med))}" y1="${f1(P1.Y(0.39))}" x2="${f1(P1.X(med + sh))}" y2="${f1(P1.Y(0.39))}" stroke="${ROSE}" stroke-width="1.6" />
    ${halo(P1.X(med + sh / 2), P1.Y(0.39) - 6, '中央値の差', ROSE, { anchor: 'middle', bold: true })}
    ${P2.line(gam, INDIGO, 2)}${P2.line(wide, '#b45309', 2)}
    ${vline(P2, med, INDIGO)}${vline(P2, medW, '#b45309')}
    ${P1.xAxis([])}${P2.xAxis([])}
    ${halo(P1.X(0.3), P1.Y(0.3), 'A', INDIGO, { bold: true })}${halo(P1.X(5.2), P1.Y(0.2), 'B', '#b45309', { bold: true })}
    ${halo(P2.X(0.3), P2.Y(0.3), 'A', INDIGO, { bold: true })}${halo(P2.X(6), P2.Y(0.1), 'B', '#b45309', { bold: true })}
    ${footLines(W, H, [{ s: '左：順位和検定＝中央値の差の検定と読める' }, { s: '右：「どちらが大きくなりやすいか」までしか言えない' }])}
  </svg>`;
  const cap = `横軸は値、縦の点線は中央値です。左のように形が同じで位置だけずれているなら、「B の方が大きくなりやすい」は「中央値が大きい」と同じことです。右のように広がりが違うと、そう言い換えられません。`;
  return fig(svg, cap);
}

// ============ 1.20c：t 検定に対する順位和検定の効率（漸近相対効率） ============
function rankEfficiency(): string {
  const W = 350, H = 236;
  // ARE = 12 σ² (∫ f² dx)²（f の分散 σ²）。数値積分で計算する
  const integ = (fn: (x: number) => number, a: number, b: number, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i <= n; i++) s += (i === 0 || i === n ? 0.5 : 1) * fn(a + i * h); return s * h; };
  const tPdf = (nu: number) => (x: number) => Math.exp(lgamma((nu + 1) / 2) - lgamma(nu / 2)) / Math.sqrt(nu * Math.PI) * (1 + (x * x) / nu) ** (-(nu + 1) / 2);
  const lap = (x: number) => 0.5 * Math.exp(-Math.abs(x));
  const logi = (x: number) => Math.exp(-x) / (1 + Math.exp(-x)) ** 2;
  const are = (f: (x: number) => number, v: number) => 12 * v * integ((x) => f(x) ** 2, -200, 200) ** 2;
  const rows = [
    { name: '正規分布', v: are(normPdf, 1) },
    { name: 'ロジスティック分布', v: are(logi, Math.PI ** 2 / 3) },
    { name: 'ラプラス分布', v: are(lap, 2) },
    { name: '自由度3の t 分布', v: are(tPdf(3), 3) },
  ];
  const x0 = 130, xw = 200, xmax = 2;
  const X = (v: number) => x0 + (v / xmax) * xw;
  const bars = rows.map((r, i) => {
    const y = 30 + i * 36;
    const c = r.v < 1 ? SLATE : ROSE;
    return `<text x="${x0 - 8}" y="${y + 15}" text-anchor="end" font-size="12.4" fill="${INK}">${r.name}</text>
      <rect x="${x0}" y="${y}" width="${f1(X(r.v) - x0)}" height="22" fill="${c}" fill-opacity="0.75" />
      ${halo(Math.max(X(r.v), X(1)) + 4, y + 16, f2(r.v), c, { bold: true })}`;
  }).join('');
  const svg = `${svgOpen(W, H, `t 検定に対する順位和検定の効率。正規分布 ${f2(rows[0].v)}、ロジスティック分布 ${f2(rows[1].v)}、ラプラス分布 ${f2(rows[2].v)}、自由度3の t 分布 ${f2(rows[3].v)}`)}
    ${bars}
    <line x1="${f1(X(1))}" y1="24" x2="${f1(X(1))}" y2="${30 + 4 * 36}" stroke="${INK}" stroke-dasharray="4 3" />
    <line x1="${x0}" y1="${30 + 4 * 36}" x2="${x0 + xw}" y2="${30 + 4 * 36}" stroke="${SLATE}" />
    ${[0, 1, 2].map((t) => `<text x="${f1(X(t))}" y="${30 + 4 * 36 + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    ${halo(X(1) + 4, 20, '1＝同じ', INK, {})}
    <text x="8" y="20" font-size="12" fill="${SLATE}">裾：上ほど軽く、下ほど重い</text>
    ${footLines(W, H, [{ s: 't 検定に要る人数 ÷ 順位和検定に要る人数' }, { s: '（同じ検出力を得るとき・人数が多いときの値）' }])}
  </svg>`;
  const cap = `母集団の分布ごとに、同じ検出力を得るのに $t$ 検定が順位和検定の何倍の人数を要するかを示しました。正規分布なら ${f2(rows[0].v)} 倍で、順位和検定の損はわずかです。裾の重い分布では1を大きく超え、順位和検定の方が少ない人数で差を見つけます。`.replace('$t$', '<i>t</i>');
  return fig(svg, cap);
}

// ============ 1.20c：スピアマンの順位相関（曲がった関係でも順位にすると一直線） ============
function spearmanRanks(): string {
  const W = 350, H = 220;
  const xs = [1, 2, 3, 4, 5, 6], ys = xs.map((x) => x ** 3);
  const P1 = plane({ x0: 30, y0: 30, w: 130, h: 130, xMin: 0, xMax: 7, yMin: 0, yMax: 230 });
  const P2 = plane({ x0: 208, y0: 30, w: 130, h: 130, xMin: 0, xMax: 7, yMin: 0, yMax: 7 });
  const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
  const r = (a: number[], b: number[]) => { const ma = mean(a), mb = mean(b); let sab = 0, saa = 0, sbb = 0; a.forEach((v, i) => { sab += (v - ma) * (b[i] - mb); saa += (v - ma) ** 2; sbb += (b[i] - mb) ** 2; }); return sab / Math.sqrt(saa * sbb); };
  const pr = r(xs, ys);
  const svg = `${svgOpen(W, H, `y=x³ の6点。値のままの相関係数は ${f2(pr)}、順位に置き換えると一直線で順位相関は1`)}
    <text x="95" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">値のまま（y＝x³）</text>
    <text x="273" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">順位に置き換える</text>
    ${P1.line((x) => x ** 3, SLATE, 1, 0, 6.1, '3 3')}
    ${xs.map((x, i) => `<circle cx="${f1(P1.X(x))}" cy="${f1(P1.Y(ys[i]))}" r="4" fill="${INDIGO}" />`).join('')}
    <line x1="${f1(P2.X(0.5))}" y1="${f1(P2.Y(0.5))}" x2="${f1(P2.X(6.5))}" y2="${f1(P2.Y(6.5))}" stroke="${SLATE}" stroke-dasharray="3 3" />
    ${xs.map((x) => `<circle cx="${f1(P2.X(x))}" cy="${f1(P2.Y(x))}" r="4" fill="${TEAL}" />`).join('')}
    ${P1.xAxis([1, 3, 6])}${P2.xAxis([1, 3, 6])}
    ${halo(P1.X(0.3), P1.Y(200), `相関係数 ${f2(pr)}`, INDIGO, { bold: true })}
    ${halo(P2.X(0.3), P2.Y(6.4), '順位相関 1', TEAL, { bold: true })}
    ${footLines(W, H, [{ s: '一方が増えると他方も必ず増えれば、順位は一致する' }])}
  </svg>`;
  const cap = `左は y＝x³ の6点で、曲がっているので値のままの相関係数は ${f2(pr)} です。右は x と y をそれぞれ順位に置き換えた図で、6点が一直線に並びます。スピアマンの順位相関係数は、この順位どうしの相関係数なので1です。`;
  return fig(svg, cap);
}

// ============ 1.21c：交互作用プロット（トッピング×立地の2×2）と、立地を平均した値 ============
const TW_CELLS = { nit: [50, 54] as [number, number], cha: [60, 52] as [number, number] };
const TW_BROWN = '#b45309';
function twPanel(T: number, PH: number) {
  const py = (v: number) => T + ((63 - v) / (63 - 45)) * PH;
  const dot = (x: number, v: number, c: string, r = 4.5) => `<circle cx="${f1(x)}" cy="${f1(py(v))}" r="${r}" fill="${c}" />`;
  const seg = (x1: number, x2: number, v: [number, number], c: string, dash = '', w = 2.4) => `<line x1="${x1}" y1="${f1(py(v[0]))}" x2="${x2}" y2="${f1(py(v[1]))}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const grid = (x1: number, x2: number) => [46, 50, 54, 58, 62].map((v) => `<line x1="${x1}" y1="${f1(py(v))}" x2="${x2}" y2="${f1(py(v))}" stroke="${SLATE}" stroke-opacity="0.18" /><text x="${x1 - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('');
  return { py, dot, seg, grid };
}
function interactionPlot(): string {
  const W = 350, H = 262, T = 34, PH = 160;
  const { py, dot, seg, grid } = twPanel(T, PH);
  const xO = 78, xR = 190, xM = 298;
  const { nit, cha } = TW_CELLS;
  const mN = (nit[0] + nit[1]) / 2, mC = (cha[0] + cha[1]) / 2;
  const lab = (x: number, v: number, c: string, dy: number, s = String(v)) => halo(x, py(v) + dy, s, c, { anchor: 'middle', bold: true });
  const svg = `${svgOpen(W, H, `組み合わせごとの平均。オフィス街ではチャーシュー60・煮玉子50、住宅街では煮玉子54・チャーシュー52で線が交わる。立地を平均するとチャーシュー${mC}・煮玉子${mN}`)}
    ${grid(36, 330)}
    <line x1="${xM - 30}" y1="${T - 6}" x2="${xM - 30}" y2="${T + PH + 4}" stroke="${SLATE}" stroke-width="0.8" stroke-dasharray="3 3" />
    <text x="${(xO + xR) / 2}" y="${T - 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">組み合わせごと</text>
    <text x="${xM + 6}" y="${T - 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">立地を平均</text>
    ${seg(xO, xR, nit, TW_BROWN)}${seg(xO, xR, cha, INDIGO)}
    ${dot(xO, nit[0], TW_BROWN)}${dot(xR, nit[1], TW_BROWN)}${dot(xO, cha[0], INDIGO)}${dot(xR, cha[1], INDIGO)}
    ${lab(xO, cha[0], INDIGO, -9)}${lab(xO, nit[0], TW_BROWN, 18)}${lab(xR, nit[1], TW_BROWN, -9)}${lab(xR, cha[1], INDIGO, 18)}
    ${dot(xM, mC, INDIGO, 5.5)}${dot(xM, mN, TW_BROWN, 5.5)}
    ${lab(xM + 22, mC, INDIGO, 4)}${lab(xM + 22, mN, TW_BROWN, 4)}
    <text x="${xO}" y="${T + PH + 18}" text-anchor="middle" font-size="12.4" fill="${SLATE}">オフィス街</text>
    <text x="${xR}" y="${T + PH + 18}" text-anchor="middle" font-size="12.4" fill="${SLATE}">住宅街</text>
    <text x="${xM}" y="${T + PH + 18}" text-anchor="middle" font-size="12.4" fill="${SLATE}">差 ${mC - mN}</text>
    <line x1="80" y1="${H - 12}" x2="102" y2="${H - 12}" stroke="${INDIGO}" stroke-width="2.4" />
    <text x="108" y="${H - 8}" font-size="12.4" font-weight="700" fill="${INDIGO}">チャーシュー</text>
    <line x1="200" y1="${H - 12}" x2="222" y2="${H - 12}" stroke="${TW_BROWN}" stroke-width="2.4" />
    <text x="228" y="${H - 8}" font-size="12.4" font-weight="700" fill="${TW_BROWN}">煮玉子</text>
  </svg>`;
  const cap = `縦は各組み合わせ3日分の平均売上（万円）です。左の2本の線は交わり、オフィス街ではチャーシューが${cha[0] - nit[0]}万円高く、住宅街では煮玉子が${nit[1] - cha[1]}万円高くなります。右は2つの立地を平均した値で、チャーシュー${mC}・煮玉子${mN}の差${mC - mN}だけが残り、交差は見えなくなります。`;
  return fig(svg, cap);
}

// ============ 1.21c：交互作用が無いときの予測（平行な破線）と実際のずれ ±3 ============
function interactionPred(): string {
  const W = 350, H = 278, T = 30, PH = 170;
  const { py, dot, seg, grid } = twPanel(T, PH);
  const xO = 96, xR = 256;
  const { nit, cha } = TW_CELLS;
  const g = (nit[0] + nit[1] + cha[0] + cha[1]) / 4;
  const mN = (nit[0] + nit[1]) / 2 - g, mC = (cha[0] + cha[1]) / 2 - g;
  const mO = (nit[0] + cha[0]) / 2 - g, mR = (nit[1] + cha[1]) / 2 - g;
  const pN: [number, number] = [g + mN + mO, g + mN + mR], pC: [number, number] = [g + mC + mO, g + mC + mR];
  const ss = [nit[0] - pN[0], nit[1] - pN[1], cha[0] - pC[0], cha[1] - pC[1]].reduce((a, d) => a + d * d * 3, 0);
  const arrow = (x: number, from: number, to: number, c: string) => {
    const d = to - from;
    return `<line x1="${x}" y1="${f1(py(from))}" x2="${x}" y2="${f1(py(to) + (d > 0 ? 5 : -5))}" stroke="${c}" stroke-width="1.6" marker-end="url(#tw-ar-${c === INDIGO ? 'i' : 'b'})" />
      ${halo(x, py(to) + (d > 0 ? -9 : 17), (d > 0 ? '+' : '−') + Math.abs(d), c, { anchor: 'middle', bold: true })}`;
  };
  const hollow = (x: number, v: number, c: string, dx: number, below = false) => `<circle cx="${x}" cy="${f1(py(v))}" r="4" fill="#fff" stroke="${c}" stroke-width="1.8" />${halo(x + dx, py(v) + (below ? 16 : -6), String(v), c, { anchor: dx > 0 ? 'start' : 'end' })}`;
  const mk = (id: string, c: string) => `<marker id="${id}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}" /></marker>`;
  const svg = `${svgOpen(W, H, `交互作用が無いときの予測は平行な破線で、オフィス街 煮玉子${pN[0]}・チャーシュー${pC[0]}、住宅街 煮玉子${pN[1]}・チャーシュー${pC[1]}。実際の点は4か所とも3ずつずれる`)}
    <defs>${mk('tw-ar-i', INDIGO)}${mk('tw-ar-b', TW_BROWN)}</defs>
    ${grid(36, 330)}
    ${seg(xO, xR, pN, TW_BROWN, '5 4', 1.8)}${seg(xO, xR, pC, INDIGO, '5 4', 1.8)}
    ${seg(xO, xR, nit, TW_BROWN, '', 2.4)}${seg(xO, xR, cha, INDIGO, '', 2.4)}
    ${dot(xO, nit[0], TW_BROWN)}${dot(xR, nit[1], TW_BROWN)}${dot(xO, cha[0], INDIGO)}${dot(xR, cha[1], INDIGO)}
    ${arrow(xO - 14, pN[0], nit[0], TW_BROWN)}${arrow(xO - 14, pC[0], cha[0], INDIGO)}
    ${arrow(xR + 14, pN[1], nit[1], TW_BROWN)}${arrow(xR + 30, pC[1], cha[1], INDIGO)}
    ${hollow(xO, pC[0], INDIGO, 8)}${hollow(xO, pN[0], TW_BROWN, 8)}${hollow(xR, pC[1], INDIGO, -8)}${hollow(xR, pN[1], TW_BROWN, -8, true)}
    <text x="${xO}" y="${T + PH + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">オフィス街</text>
    <text x="${xR}" y="${T + PH + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">住宅街</text>
    ${footLines(W, H, [{ s: `破線＝交互作用が無いときの予測（平行）`, color: INK }, { s: '実線＝実際の平均、青＝チャーシュー、橙＝煮玉子' }, { s: `ずれ²×3日×4組＝${(nit[0] - pN[0]) ** 2}×3×4＝${ss}`, color: ROSE }])}
  </svg>`;
  const cap = `破線は「全体平均${g}＋トッピングの差＋立地の差」で作った予測です。オフィス街のチャーシューなら ${g}＋(56−54)＋(55−54)＝${pC[0]} です。実際の点は4か所とも予測から3ずつずれ、このずれが交互作用です。`;
  return fig(svg, cap);
}

// ============ 1.21c：平方和の分け方（全体200 → トッピング・立地・交互作用・誤差） ============
function twoWaySS(): string {
  const W = 344, H = 196, x0 = 14, bw = 316, total = 200;
  const parts = [
    { t: 'トッピング', v: 48, df: 1, c: AMBER },
    { t: '立地', v: 12, df: 1, c: TEAL },
    { t: '交互作用', v: 108, df: 1, c: ROSE },
    { t: '誤差', v: 32, df: 8, c: SLATE },
  ];
  const ms = parts.map((p) => p.v / p.df), mse = ms[3];
  let x = x0;
  const bar = parts.map((p) => {
    const w = (p.v / total) * bw;
    const s = `<rect x="${f1(x)}" y="24" width="${f1(w)}" height="32" fill="${p.c === AMBER ? '#b45309' : p.c}" fill-opacity="0.9" />` +
      `<text x="${f1(x + w / 2)}" y="45" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">${p.v}</text>`;
    x += w;
    return s;
  }).join('');
  const rows = parts.map((p, i) => `<rect x="${x0}" y="${78 + i * 26}" width="12" height="12" fill="${p.c}" fill-opacity="0.82" />
    <text x="${x0 + 18}" y="${89 + i * 26}" font-size="12.4" fill="${INK}">${p.t}</text>
    <text x="${x0 + 104}" y="${89 + i * 26}" font-size="12.4" fill="${INK}">${p.v}÷${p.df}＝${num(ms[i])}</text>
    <text x="${x0 + 206}" y="${89 + i * 26}" font-size="12.4" font-weight="700" fill="${i < 3 ? p.c : SLATE}">${i < 3 ? `F＝${num(ms[i])}÷${mse}＝${(ms[i] / mse).toFixed(1)}` : '（Fの分母）'}</text>`).join('');
  const svg = `${svgOpen(W, H, '全体の平方和200を、トッピング48・立地12・交互作用108・誤差32に分ける。自由度で割った平均平方を誤差の4で割るとFは12.0・3.0・27.0')}
    <text x="${x0}" y="16" font-size="12.4" font-weight="700" fill="${INK}">全体の平方和 200（自由度 11）</text>
    ${bar}
    <text x="${x0 + 18}" y="72" font-size="12" fill="${SLATE}">要因</text><text x="${x0 + 104}" y="72" font-size="12" fill="${SLATE}">平方和÷自由度＝平均平方</text>
    ${rows}
  </svg>`;
  const cap = `棒の長さが平方和で、4つを足すと全体の200に戻ります。自由度はトッピング・立地が 2−1＝1、交互作用が (2−1)(2−1)＝1、誤差が 12日−4組＝8 です。各要因の平均平方を、誤差の平均平方4で割ったものが F です。`;
  return fig(svg, cap);
}

// ============ 1.21c：F(1,8) 分布と、3つの F の位置 ============
function twoWayF(): string {
  const W = 344, H = 230, crit = 5.32;
  const b: Box = { x: 14, y: 30, w: 316, h: 140, xMin: 0, xMax: 30, yMax: 0.5 };
  const f = fPdf(1, 8);
  let a0 = 0.02;
  while (f(a0) > 0.49) a0 += 0.005;
  const ps = [{ v: 3, t: '立地', p: '0.12', c: TEAL, y: 18 }, { v: 12, t: 'トッピング', p: '0.0085', c: AMBER, y: 60 }, { v: 27, t: '交互作用', p: '0.0008', c: ROSE, y: 18 }];
  const vl = (o: typeof ps[number]) => `<line x1="${f1(PX(b, o.v))}" y1="${b.y + 6}" x2="${f1(PX(b, o.v))}" y2="${b.y + b.h}" stroke="${o.c}" stroke-width="2" />
    ${halo(PX(b, o.v) + (o.v > 25 ? -4 : 4), b.y + o.y, `${o.t} ${o.v.toFixed(1)}`, o.c, { anchor: o.v > 25 ? 'end' : 'start', bold: true })}
    ${halo(PX(b, o.v) + (o.v > 25 ? -4 : 4), b.y + o.y + 16, `P値 ${o.p}`, o.c, { anchor: o.v > 25 ? 'end' : 'start' })}`;
  const svg = `${svgOpen(W, H, 'F(1,8) 分布。上側5%点は5.32で、立地の3.0はその左、トッピングの12.0と交互作用の27.0はその右の棄却域に入る')}
    <rect x="${f1(PX(b, crit))}" y="${b.y}" width="${f1(PX(b, 30) - PX(b, crit))}" height="${b.h}" fill="${ROSE}" fill-opacity="0.07" />
    ${area(b, f, crit, 30, ROSE, 0.5)}${curve(b, f, INDIGO, a0, 30, 2.2)}
    <line x1="${f1(PX(b, crit))}" y1="${b.y + 44}" x2="${f1(PX(b, crit))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${halo(PX(b, 13), b.y + 118, '5.32 より右＝棄却域', ROSE, { bold: true })}
    ${ps.map(vl).join('')}
    ${axes(b, [0, 5, 10, 15, 20, 25, 30])}
    ${footLines(W, H, [{ s: '横軸 F／曲線 F(1, 8)：効果が無いときの F の分布' }])}
  </svg>`;
  const cap = `効果が無いとき（帰無仮説のもと）の F は0の近くに集まり、5.32 を超えるのは5%だけです。立地の3.0は5.32の左で、効果が無くても12%は出る値です。トッピングの12.0と交互作用の27.0は右の棄却域に入ります。`;
  return fig(svg, cap);
}

// ============ 1.21c：反復がある／ないとき（マスの中の散らばり＝誤差） ============
function twoWayRep(): string {
  const W = 350, H = 250;
  const data = { ON: [48, 50, 52], OC: [58, 60, 62], RN: [52, 54, 56], RC: [50, 52, 54] };
  const pred = { ON: 53, OC: 57, RN: 51, RC: 55 };
  const cw = 70, ch = 120, top = 42;
  const grid = (x0: number, title: string, rep: boolean) => {
    const cells: [keyof typeof data, number, number, string][] = [['ON', 0, 0, TW_BROWN], ['OC', 1, 0, INDIGO], ['RN', 0, 1, TW_BROWN], ['RC', 1, 1, INDIGO]];
    return `<text x="${x0 + cw}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      <text x="${x0 + cw / 2}" y="34" text-anchor="middle" font-size="12" fill="${TW_BROWN}">煮玉子</text>
      <text x="${x0 + cw * 1.5}" y="34" text-anchor="middle" font-size="12" fill="${INDIGO}">チャーシュー</text>
      ${cells.map(([k, c, r, col]) => {
        const xs = x0 + c * cw, ys = top + r * (ch / 2);
        const vs = rep ? data[k] : [data[k][1]];
        const sub = (v: number) => ys + 4 + ((64 - v) / (64 - 46)) * (ch / 2 - 8);
        const pts = vs.map((v, i) => `<circle cx="${f1(xs + cw / 2 + (rep ? (i - 1) * 14 : 0))}" cy="${f1(sub(v))}" r="4" fill="${col}" />`).join('') +
          (rep ? '' : `<circle cx="${f1(xs + cw / 2 + 16)}" cy="${f1(sub(pred[k]))}" r="4" fill="#fff" stroke="${col}" stroke-width="1.6" /><line x1="${f1(xs + cw / 2 + 8)}" y1="${f1(sub(pred[k]))}" x2="${f1(xs + cw / 2 + 2)}" y2="${f1(sub(vs[0]))}" stroke="${col}" stroke-width="1" stroke-dasharray="2 2" />`);
        const span = rep ? `<line x1="${f1(xs + 10)}" y1="${f1(sub(vs[0]))}" x2="${f1(xs + 10)}" y2="${f1(sub(vs[2]))}" stroke="${SLATE}" stroke-width="2" />` : '';
        return `<rect x="${xs}" y="${ys}" width="${cw}" height="${ch / 2}" fill="none" stroke="${SLATE}" stroke-width="0.9" />${pts}${span}`;
      }).join('')}`;
  };
  const svg = `${svgOpen(W, H, '左は各マスに3日分の点があり、マスの中の散らばりが誤差になる。右は各マス1日だけで、マスの中に散らばりが無く誤差を測れない')}
    <text x="10" y="${top + ch / 4 + 4}" font-size="12" fill="${SLATE}" transform="rotate(-90 10 ${top + ch / 4})" text-anchor="middle">オフィス街</text>
    <text x="12" y="${top + ch * 0.75 + 4}" font-size="12" fill="${SLATE}" transform="rotate(-90 12 ${top + ch * 0.75})" text-anchor="middle">住宅街</text>
    ${grid(24, '各組3日（反復あり）', true)}
    ${grid(194, '各組1日（反復なし）', false)}
    <text x="94" y="${top + ch + 20}" text-anchor="middle" font-size="12.4" fill="${SLATE}">灰の縦線＝マスの中の幅</text>
    <text x="94" y="${top + ch + 38}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">→ 誤差を測れる（32）</text>
    <text x="264" y="${top + ch + 20}" text-anchor="middle" font-size="12.4" fill="${SLATE}">白丸＝予測、ずれ±3</text>
    <text x="264" y="${top + ch + 38}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">→ 平行からのずれは</text>
    <text x="264" y="${top + ch + 56}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">交互作用か誤差か不明</text>
  </svg>`;
  const cap = '左は各組み合わせを3日ずつ試した場合で、マスの中の3点の散らばりが日ごとの揺れ（誤差）です。右は1日ずつで、マスの中に散らばりが無く、誤差を別に測れません。白丸の予測からのずれ ±3 が、組み合わせの効果なのか日ごとの揺れなのか見分けられません。';
  return fig(svg, cap);
}

// ============ 1.21c：平方和の出どころ（全体平均54からのずれを2乗して日数を掛ける） ============
function twoWayDev(): string {
  const W = 350, H = 318, xL = 34, xRt = 246;
  const row = (y0: number, h: number, lo: number, hi: number) => (v: number) => y0 + ((hi - v) / (hi - lo)) * h;
  const base = (Y: (v: number) => number, x1: number, x2: number) => `<line x1="${x1}" y1="${f1(Y(54))}" x2="${x2}" y2="${f1(Y(54))}" stroke="${SLATE}" stroke-dasharray="4 3" />${halo(x1 - 4, Y(54) + 4, '54', SLATE, { anchor: 'end', size: 12 })}`;
  const arr = (x: number, Y: (v: number) => number, v: number, c: string, t: string) => `<line x1="${x}" y1="${f1(Y(54))}" x2="${x}" y2="${f1(Y(v))}" stroke="${c}" stroke-width="1.6" />
    <circle cx="${x}" cy="${f1(Y(v))}" r="4.5" fill="${c}" />${halo(x + 8, Y(v) + (v > 54 ? -2 : 10), t, c, { bold: true })}`;
  const right = (y: number, a: string, b: string, c: string) => `<text x="${xRt}" y="${y}" font-size="12.4" fill="${INK}">${a}</text><text x="${xRt}" y="${y + 18}" font-size="12.4" font-weight="700" fill="${c}">${b}</text>`;
  const Y1 = row(30, 56, 51, 57), Y2 = row(124, 56, 51, 57), Y3 = row(214, 64, 47, 63);
  const cells = [{ v: [48, 50, 52], c: TW_BROWN, t: 'オ煮' }, { v: [58, 60, 62], c: INDIGO, t: 'オチ' }, { v: [52, 54, 56], c: TW_BROWN, t: '住煮' }, { v: [50, 52, 54], c: INDIGO, t: '住チ' }];
  const cellSvg = cells.map((k, i) => {
    const cx = 56 + i * 44, m = (k.v[0] + k.v[1] + k.v[2]) / 3;
    return `<line x1="${cx - 14}" y1="${f1(Y3(m))}" x2="${cx + 14}" y2="${f1(Y3(m))}" stroke="${k.c}" stroke-width="2" />
      ${k.v.map((v, j) => `<circle cx="${cx - 9 + j * 9}" cy="${f1(Y3(v))}" r="3.2" fill="${k.c}" fill-opacity="0.75" />`).join('')}`;
  }).join('');
  const svg = `${svgOpen(W, H, '平方和の出どころ。トッピングの平均52・56は54から±2で、2²+2²=8に6日を掛けて48。立地の55・53は±1で、2に6日を掛けて12。誤差は各組の平均からのずれ−2・0・+2で、8を4組分足して32')}
    <text x="6" y="16" font-size="12.4" font-weight="700" fill="${AMBER}">トッピング：平均と54のずれ</text>
    ${base(Y1, xL, 236)}${arr(60, Y1, 52, TW_BROWN, '−2 煮玉子')}${arr(132, Y1, 56, INDIGO, '+2 チャーシュー')}
    ${right(52, '2²＋2²＝8', '×6日＝48', AMBER)}
    <text x="6" y="110" font-size="12.4" font-weight="700" fill="${TEAL}">立地：平均と54のずれ</text>
    ${base(Y2, xL, 236)}${arr(60, Y2, 55, TEAL, '+1 オフィス街')}${arr(158, Y2, 53, TEAL, '−1 住宅街')}
    ${right(146, '1²＋1²＝2', '×6日＝12', TEAL)}
    <text x="6" y="204" font-size="12.4" font-weight="700" fill="${SLATE}">誤差：各組の平均（横線）からのずれ</text>
    ${cellSvg}
    ${right(240, '2²＋0²＋2²＝8', '×4組＝32', SLATE)}
    ${footLines(W, H, [{ s: '1組の3日は平均から −2・0・+2（4組とも同じ）' }])}
  </svg>`;
  const cap = 'どの平方和も「平均からのずれを2乗して、その平均に入る日数を掛ける」作り方です。トッピングと立地は全体平均54からのずれで、各水準に6日ずつ入ります。誤差は各組の平均からの日ごとのずれです。';
  return fig(svg, cap);
}

// ============ 1.21c：結論の出し方（反復の有無と交互作用の有意で分かれる） ============
function twoWayFlow(): string {
  const W = 350, H = 266;
  const box = (x: number, y: number, w: number, h: number, lines: string[], c: string, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${c}" stroke-width="1.4" />
    ${lines.map((s, i) => `<text x="${x + w / 2}" y="${y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 17}" text-anchor="middle" font-size="12.4" fill="${INK}">${s}</text>`).join('')}`;
  const ar = (x1: number, y1: number, x2: number, y2: number, t: string, tx: number, ty: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2 - 4}" stroke="${SLATE}" stroke-width="1.4" marker-end="url(#tw-flow)" />
    <text x="${tx}" y="${ty}" font-size="12" font-weight="700" fill="${SLATE}">${t}</text>`;
  const svg = `${svgOpen(W, H, '結論の出し方。反復が無ければ交互作用を誤差に回して主効果だけを検定し、反復があり交互作用が有意なら立地ごとに比べ、有意でなければ主効果で結論する')}
    <defs><marker id="tw-flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    ${box(40, 6, 270, 34, ['各組に2日以上のデータ（反復）がある？'], INK)}
    ${ar(110, 40, 88, 72, 'いいえ', 30, 60)}${ar(240, 40, 262, 72, 'はい', 262, 60)}
    ${box(6, 72, 164, 52, ['交互作用を誤差に回し', '主効果だけを検定'], SLATE)}
    ${box(180, 72, 164, 52, ['交互作用の F は有意？', '（この例 27.0）'], ROSE)}
    ${ar(240, 124, 200, 156, 'はい', 168, 146)}${ar(300, 124, 300, 214, 'いいえ', 306, 176)}
    ${box(6, 156, 200, 48, ['立地ごとに比べる', 'オフィス街 +10・住宅街 −2'], ROSE, '#fff1f2')}
    ${box(112, 214, 232, 46, ['主効果で結論：チャーシュー +4', '交互作用を誤差に足して検定し直す'], AMBER, '#fffbeb')}
  </svg>`;
  const cap = 'この例は反復があり、交互作用が有意なので、赤い枠の「立地ごとに比べる」に進みます。立地を平均したチャーシューの +4 で結論するのは、交互作用が有意でないときです。そのときは交互作用の平方和と自由度を誤差に足して検定し直すこともあり、これを<strong>プーリング</strong>と呼びます。';
  return fig(svg, cap);
}

// ============ 1.21c：交互作用の自由度が1になる理由（ずれは行・列ごとに足すと0） ============
function twoWayDf(): string {
  const W = 340, H = 196, x0 = 110, y0 = 30, cw = 74, ch = 46;
  const d = [[-3, 3], [3, -3]];
  const cell = (r: number, c: number) => {
    const v = d[r][c], x = x0 + c * cw, y = y0 + r * ch, first = r === 0 && c === 0;
    return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${first ? '#fff1f2' : '#fff'}" stroke="${first ? ROSE : SLATE}" stroke-width="${first ? 2.6 : 1}" />
      <text x="${x + cw / 2}" y="${y + ch / 2 + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="${v > 0 ? INDIGO : TW_BROWN}">${v > 0 ? '+' : '−'}${Math.abs(v)}</text>`;
  };
  const svg = `${svgOpen(W, H, '交互作用のずれを2×2のマスに並べると、オフィス街は−3と+3、住宅街は+3と−3で、行も列も足すと0。左上の1マスが決まれば残り3つも決まるので自由度は1')}
    <text x="${x0 + cw / 2}" y="22" text-anchor="middle" font-size="12.4" fill="${TW_BROWN}">煮玉子</text>
    <text x="${x0 + cw * 1.5}" y="22" text-anchor="middle" font-size="12.4" fill="${INDIGO}">チャーシュー</text>
    <text x="${x0 - 8}" y="${y0 + ch / 2 + 4}" text-anchor="end" font-size="12.4" fill="${SLATE}">オフィス街</text>
    <text x="${x0 - 8}" y="${y0 + ch * 1.5 + 4}" text-anchor="end" font-size="12.4" fill="${SLATE}">住宅街</text>
    ${cell(0, 0)}${cell(0, 1)}${cell(1, 0)}${cell(1, 1)}
    <text x="${x0 + 2 * cw + 8}" y="${y0 + ch / 2 + 4}" font-size="12.4" fill="${SLATE}">和 0</text>
    <text x="${x0 + 2 * cw + 8}" y="${y0 + ch * 1.5 + 4}" font-size="12.4" fill="${SLATE}">和 0</text>
    <text x="${x0 + cw / 2}" y="${y0 + 2 * ch + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">和 0</text>
    <text x="${x0 + cw * 1.5}" y="${y0 + 2 * ch + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">和 0</text>
    ${footLines(W, H, [{ s: '赤枠の1マスが決まると、和0から残り3つも決まる', color: ROSE }, { s: '→ 交互作用の自由度は1＝(2−1)(2−1)', color: INK }])}
  </svg>`;
  const cap = '予測からのずれを、表と同じ並びのマスに入れました。予測は行と列の平均を使って作るので、ずれは行ごとにも列ごとにも足すと0になります。自由に決められるのは1マスだけで、これが交互作用の自由度1です。';
  return fig(svg, cap);
}

// ============ 1.20：ポアソン分布の検定（年平均4件のとき9件以上） ============
function poissonTest(): string {
  const W = 340, H = 226, lam = 4, obs = 9;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: -0.5, xMax: 13.5, yMax: 0.22 };
  const ks = range(0, 13);
  let fact = 1;
  const ps = ks.map((k) => { if (k > 0) fact *= k; return Math.exp(-lam) * lam ** k / fact; });
  const tail = 1 - ps.slice(0, obs).reduce((s, p) => s + p, 0);
  const svg = `${svgOpen(W, H, '平均4のポアソン分布。4件前後が最も出やすく、9件以上の棒を足すと約0.021で、これがP値')}
    ${axes(b, [0, 2, 4, 6, 8, 10, 12])}
    ${bars(b, ks.slice(0, obs), ps.slice(0, obs), INDIGO, 0.3)}${bars(b, ks.slice(obs), ps.slice(obs), ROSE, 0.3)}
    <line x1="${f1(PX(b, obs - 0.5))}" y1="${b.y + 20}" x2="${f1(PX(b, obs - 0.5))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 11))}" y="${f1(PY(b, 0.075))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">9件以上の合計</text>
    <text x="${f1(PX(b, 11))}" y="${f1(PY(b, 0.075) + 16)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">P値 ＝ ${tail.toFixed(3)}</text>
    <text x="${f1(PX(b, 4))}" y="${b.y - 10}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">平均 λ ＝ 4 件</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 1年の事故の件数／高さ ＝ 確率（H<tspan baseline-shift="-2.5" font-size="11">0</tspan>: λ ＝ 4）</text>
  </svg>`;
  const cap = `年平均4件が正しいとしたときの、1年の事故の件数の分布です。今年の9件以上になる赤い棒をすべて足した約${(tail * 100).toFixed(1)}%が P値です。左右対称でなく、右に裾を引いている形にも注目します。`;
  return fig(svg, cap);
}

// ============ 1.14：尤度関数（10回中7回表） ============
function likelihood(): string {
  const W = 350, H = 220;
  const b: Box = { x: 30, y: 24, w: 304, h: 150, xMin: 0, xMax: 1, yMax: 1.08 };
  const L = (n: number, k: number) => (p: number) => Math.exp(k * Math.log(p) + (n - k) * Math.log(1 - p) - (k * Math.log(k / n) + (n - k) * Math.log(1 - k / n)));
  const svg = `${svgOpen(W, H, '尤度関数：10回中7回表なら p=0.7 で最大、100回中70回なら同じ場所でずっと鋭い山になる')}
    ${axes(b, [0, 0.2, 0.4, 0.6, 0.8, 1])}
    ${area(b, L(10, 7), 0.001, 0.999, INDIGO, 0.12)}
    ${curve(b, L(10, 7), INDIGO, 0.001, 0.999)}
    ${curve(b, L(100, 70), AMBER, 0.001, 0.999)}
    <line x1="${f1(PX(b, 0.7))}" y1="${b.y}" x2="${f1(PX(b, 0.7))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 0.7) + 4)}" y="${b.y + 10}" font-size="12.4" fill="${ROSE}">p̂ = 0.7</text>
    <text x="${f1(PX(b, 0.3))}" y="${f1(PY(b, 0.62))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">10回中7回</text>
    <text x="${f1(PX(b, 0.655))}" y="${f1(PY(b, 0.95))}" text-anchor="end" font-size="13.2" font-weight="700" fill="#b45309">100回中70回</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝p の候補、縦軸＝尤度（最大を1にそろえた）</text>
  </svg>`;
  const cap = `10回中7回表なら、山の頂上の p = 0.7 が最尤推定値です。同じ7割でも100回中70回なら、頂上は同じ位置のまま山が鋭くなり、p の候補を狭く絞り込めます。`;
  return fig(svg, cap);
}

// ============ 1.14：推定量の流れ（母集団 → 標本 → 推定量 → 推定値） ============
function estimatorFlow(): string {
  const W = 344, H = 250;
  const rows = [
    { t: '母集団（母数 θ は未知）', e: '表の確率 p', c: SLATE },
    { t: '標本 X₁, …, Xₙ', e: '10回投げた結果', c: TEAL },
    { t: '推定量 θ<tspan dx="-6.5" dy="-7" font-size="11">^</tspan><tspan dx="0.5" dy="7"> ＝ データの関数</tspan>', e: '表の割合 X̄', c: INDIGO },
    { t: '推定値（1つの数）', e: '0.7', c: ROSE },
  ];
  const bx = 12, bw = 200, bh = 36, gap = 20, y0 = 28;
  const svg = `${svgOpen(W, H, '母集団から標本をとり、推定量という関数に入れて、推定値という1つの数を得る流れ。右はコインの例')}
    <text x="${bx + bw / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${SLATE}">一般</text>
    <text x="${bx + bw + 66}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${SLATE}">コインの例</text>
    ${rows.map(({ t, e, c }, i) => {
      const y = y0 + i * (bh + gap);
      return `<rect x="${bx}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${c}" fill-opacity="0.1" stroke="${c}" stroke-width="1.4" />
        <text x="${bx + bw / 2}" y="${y + bh / 2 + 5}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${c === SLATE ? INK : c}">${t}</text>
        <text x="${bx + bw + 66}" y="${y + bh / 2 + 5}" text-anchor="middle" font-size="12.4" fill="${INK}">${e}</text>
        ${i < 3 ? `<line x1="${bx + bw / 2}" y1="${y + bh + 2}" x2="${bx + bw / 2}" y2="${y + bh + gap - 4}" stroke="${SLATE}" stroke-width="1.4" />
        <polygon points="${bx + bw / 2 - 4},${y + bh + gap - 8} ${bx + bw / 2 + 4},${y + bh + gap - 8} ${bx + bw / 2},${y + bh + gap - 2}" fill="${SLATE}" />` : ''}`;
    }).join('')}
  </svg>`;
  const cap = `推定量はデータを入れると数が出てくる関数で、出てきた1つの数が推定値です。標本が変われば推定値も変わります。`;
  return fig(svg, cap);
}

// ============ 1.14：尤度と対数尤度は同じ所で最大（10回中7回表） ============
function likelihoodLog(): string {
  const W = 344, H = 350;
  const T: Box = { x: 40, y: 30, w: 290, h: 110, xMin: 0.2, xMax: 1, yMax: 1.1 };
  const B = { x: 40, y: 212, w: 290, h: 100, xMin: 0.2, xMax: 1, yMin: -6, yMax: 0.6 };
  const lr = (p: number) => 7 * Math.log(p / 0.7) + 3 * Math.log((1 - p) / 0.3);
  const BX = (p: number) => B.x + ((p - B.xMin) / (B.xMax - B.xMin)) * B.w;
  const BY = (v: number) => B.y + B.h - ((v - B.yMin) / (B.yMax - B.yMin)) * B.h;
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) { const p = 0.2 + (0.78 * i) / 120; pts.push(`${f1(BX(p))},${f1(BY(lr(p)))}`); }
  const ticks = [0.2, 0.4, 0.6, 0.8, 1];
  const svg = `${svgOpen(W, H, '10回中7回表のときの尤度（上）と対数尤度（下）。どちらも p=0.7 で最大になり、頂上では傾きが0')}
    <text x="${T.x}" y="${T.y - 12}" font-size="13.2" font-weight="700" fill="${INDIGO}">尤度 L(p)（最大を1にそろえた）</text>
    ${area(T, (p) => Math.exp(lr(p)), 0.2, 0.999, INDIGO, 0.12)}${curve(T, (p) => Math.exp(lr(p)), INDIGO, 0.2, 0.999)}
    ${axes(T, ticks)}
    <text x="${B.x}" y="${B.y - 12}" font-size="13.2" font-weight="700" fill="${TEAL}">対数尤度 ℓ(p) ＝ log L(p)</text>
    <polyline points="${pts.join(' ')}" fill="none" stroke="${TEAL}" stroke-width="2" />
    <line x1="${f1(BX(0.58))}" y1="${f1(BY(0))}" x2="${f1(BX(0.82))}" y2="${f1(BY(0))}" stroke="${INK}" stroke-width="1.6" />
    <text x="${f1(BX(0.84))}" y="${f1(BY(0) + 4)}" font-size="12.4" fill="${INK}">傾き 0</text>
    <line x1="${B.x}" y1="${B.y + B.h}" x2="${B.x + B.w}" y2="${B.y + B.h}" stroke="${SLATE}" />
    ${ticks.map((v) => `<text x="${f1(BX(v))}" y="${B.y + B.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <line x1="${f1(PX(T, 0.7))}" y1="${T.y}" x2="${f1(BX(0.7))}" y2="${B.y + B.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(T, 0.7) + 4)}" y="${T.y + 8}" font-size="12.4" fill="${ROSE}">p̂ = 0.7</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝表の確率 p の候補</text>
  </svg>`;
  const cap = `対数をとると山の形は変わりますが、頂上の位置は p = 0.7 のままです。頂上では傾きが0なので、対数尤度を微分して0とおけば頂上が求まります。`;
  return fig(svg, cap);
}

// ============ 1.14：微分で求まらない尤度（一様分布の跳び・山が2つ） ============
function likelihoodTrouble(): string {
  const W = 344, H = 250;
  const L: Box = { x: 10, y: 40, w: 150, h: 130, xMin: 0, xMax: 8, yMax: 1.1 };
  const R: Box = { x: 186, y: 40, w: 150, h: 130, xMin: -6, xMax: 6, yMax: 1.1 };
  const xs = UNIF5, mx = Math.max(...xs);
  const lu = (th: number) => (th < mx ? 0 : (mx / th) ** xs.length);
  // コーシー分布の位置 θ の尤度（データが2か所に分かれる）
  const cd = [-3.3, -2.1, 2.3, 2.9];
  const ll = (th: number) => -cd.reduce((s, x) => s + Math.log(1 + (x - th) ** 2), 0);
  const grid = Array.from({ length: 1201 }, (_, i) => -6 + (12 * i) / 1200);
  const top = Math.max(...grid.map(ll));
  const lc = (th: number) => Math.exp(ll(th) - top);
  const peaks = grid.filter((g, i) => i > 0 && i < grid.length - 1 && ll(g) > ll(grid[i - 1]) && ll(g) >= ll(grid[i + 1]));
  const svg = `${svgOpen(W, H, '左：一様分布の尤度は最大の観測値で跳び、そこが最大。右：データが2か所に分かれると尤度の山が2つできる')}
    <text x="${L.x + L.w / 2}" y="${L.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">一様分布 U(0, θ)</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">山が2つある尤度</text>
    <line x1="${f1(PX(L, 0))}" y1="${f1(PY(L, 0))}" x2="${f1(PX(L, mx))}" y2="${f1(PY(L, 0))}" stroke="${INDIGO}" stroke-width="2.4" />
    ${curve(L, lu, INDIGO, mx, 8, 2.4)}
    <line x1="${f1(PX(L, mx))}" y1="${f1(PY(L, 0))}" x2="${f1(PX(L, mx))}" y2="${f1(PY(L, 1))}" stroke="${INDIGO}" stroke-width="1" stroke-dasharray="2 2" />
    <circle cx="${f1(PX(L, mx))}" cy="${f1(PY(L, 1))}" r="4" fill="${ROSE}" />
    <text x="${f1(PX(L, mx) + 6)}" y="${f1(PY(L, 1) + 12)}" font-size="12.4" font-weight="700" fill="${ROSE}">最大値 ${mx}</text>
    ${xs.map((x) => `<circle cx="${f1(PX(L, x))}" cy="${f1(PY(L, 0) - 6)}" r="2.6" fill="${TEAL}" />`).join('')}
    ${axes(L, [0, 4, 8])}
    ${curve(R, lc, INDIGO, -6, 6, 2.2)}
    ${cd.map((x) => `<circle cx="${f1(PX(R, x))}" cy="${f1(PY(R, 0) - 6)}" r="2.6" fill="${TEAL}" />`).join('')}
    ${peaks.map((p) => `<circle cx="${f1(PX(R, p))}" cy="${f1(PY(R, lc(p)))}" r="3.6" fill="${lc(p) > 0.999 ? ROSE : AMBER}" />`).join('')}
    ${axes(R, [-4, 0, 4])}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">緑の点＝観測値　縦軸＝尤度（最大を1にそろえた）</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">右は裾の重いコーシー分布の位置 θ の尤度</text>
  </svg>`;
  const lo = peaks.find((p) => lc(p) < 0.999), hi = peaks.find((p) => lc(p) > 0.999);
  const cap = `左は第3節と同じ5個の尤度で、最大値 ${mx} で跳び、傾きが0になる点がありません。右は頂上 θ ≈ ${f1(hi ?? 0)} のほかに、θ ≈ ${f1(lo ?? 0)} にも山があります。`;
  return fig(svg, cap);
}

// ============ 1.14：一様分布 U(0, θ) の5個で、モーメント法 4.0 と最尤 4.9（数直線と尤度） ============
const UNIF5 = [1.2, 4.9, 0.6, 2.8, 0.5];
function uniformMmMle(): string {
  const W = 344, H = 286;
  const xs = UNIF5, n = xs.length, mx = Math.max(...xs), mean = xs.reduce((a, b) => a + b, 0) / n, mm = 2 * mean;
  const T = plane({ x0: 30, y0: 26, w: 290, h: 74, xMin: 0, xMax: 7, yMin: 0, yMax: 1 });
  const B = plane({ x0: 30, y0: 152, w: 290, h: 84, xMin: 0, xMax: 7, yMin: 0, yMax: 1.12 });
  const lik = (th: number) => (th < mx ? 0 : (mx / th) ** n);
  const base = T.Y(0);
  const svg = `${svgOpen(W, H, `一様分布 U(0, θ) から5個 ${xs.join('・')}。上：数直線にデータ、平均 ${f1(mean)}、モーメント法 ${f1(mm)}、最尤 ${f1(mx)}。θ が ${f1(mx)} 未満はありえません。下：尤度は θ < ${f1(mx)} で0、${f1(mx)} で跳び上がり、そこから下がる`)}
    <rect x="${f1(T.X(0))}" y="26" width="${f1(T.X(mx) - T.X(0))}" height="${f1(base - 26)}" fill="${ROSE}" fill-opacity="0.08" />
    ${halo(T.X(0) + 4, 42, `θ < ${f1(mx)} はありえない`, ROSE, { bold: true })}
    ${halo(T.X(0) + 4, 57, `（${f1(mx)} が出ているので）`, ROSE)}
    <line x1="${T.X(0)}" y1="${base}" x2="${T.X(7)}" y2="${base}" stroke="${SLATE}" />
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((v) => `<text x="${f1(T.X(v))}" y="${base + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${xs.map((x) => `<circle cx="${f1(T.X(x))}" cy="${base - 6}" r="3.2" fill="${TEAL}" />`).join('')}
    <line x1="${f1(T.X(mean))}" y1="${base - 14}" x2="${f1(T.X(mean))}" y2="${base}" stroke="${SLATE}" stroke-width="2" />
    ${halo(T.X(mean), base - 26, `平均 ${f1(mean)}`, INK, { anchor: 'middle' })}
    <line x1="${f1(T.X(mm))}" y1="${base - 34}" x2="${f1(T.X(mm))}" y2="${base}" stroke="${AMBER}" stroke-width="2.4" />
    ${halo(T.X(mm), base - 38, `2X̄ = ${f1(mm)}`, '#b45309', { anchor: 'middle', bold: true })}
    <line x1="${f1(T.X(mx))}" y1="${base - 52}" x2="${f1(T.X(mx))}" y2="${B.Y(0)}" stroke="${INDIGO}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${halo(T.X(mx) + 5, base - 50, `最大値 ${f1(mx)}`, INDIGO, { bold: true })}
    <text x="${B.X(0)}" y="${B.Y(1.12) - 6}" font-size="12.4" font-weight="700" fill="${INDIGO}">尤度 L(θ)（最大を1にそろえた）</text>
    <line x1="${f1(B.X(0))}" y1="${f1(B.Y(0))}" x2="${f1(B.X(mx))}" y2="${f1(B.Y(0))}" stroke="${INDIGO}" stroke-width="2.6" />
    ${B.line(lik, INDIGO, 2.4, mx, 7)}
    <circle cx="${f1(B.X(mx))}" cy="${f1(B.Y(1))}" r="4" fill="${ROSE}" />
    ${halo(B.X(mx) + 7, B.Y(1) + 4, `最尤 ${f1(mx)}`, ROSE, { bold: true })}
    <circle cx="${f1(B.X(mm))}" cy="${f1(B.Y(0))}" r="4" fill="${AMBER}" />
    ${halo(B.X(mm) - 2, B.Y(0) - 10, `${f1(mm)} では尤度 0`, '#b45309', { anchor: 'end' })}
    <line x1="${B.X(0)}" y1="${f1(B.Y(0))}" x2="${B.X(7)}" y2="${f1(B.Y(0))}" stroke="${SLATE}" stroke-opacity="0.4" />
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((v) => `<text x="${f1(B.X(v))}" y="${f1(B.Y(0) + 15)}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝θ の候補（上下で共通）／緑の点＝データ' }])}
  </svg>`;
  const cap = `${f1(mx)} が出ている以上、θ は ${f1(mx)} 以上です。モーメント法の ${f1(mm)} は塗った範囲に入り、尤度は0です。尤度は θ = ${f1(mx)} で跳び上がり、そこから 1/θ を5回掛けた θ⁻⁵ で下がります。`;
  return fig(svg, cap);
}

// ============ 1.14：ずれの二乗和は X̄ で最小（真の μ から測ると大きい） ============
function sumSqMin(): string {
  const W = 344, H = 252;
  const d = [4, 6, 7, 9, 9], n = d.length, xb = d.reduce((a, b) => a + b, 0) / n, mu = 8;
  const ss = (c: number) => d.reduce((a, x) => a + (x - c) ** 2, 0);
  const P = plane({ x0: 40, y0: 26, w: 286, h: 150, xMin: 4.5, xMax: 9.5, yMin: 0, yMax: 50 });
  const svg = `${svgOpen(W, H, `データ ${d.join('・')} について、候補の値 c からのずれの二乗和。c = 平均 ${xb} で最小の ${ss(xb)}、真の μ = ${mu} では ${ss(mu)}。差は ${n}×(${mu}−${xb})² = ${ss(mu) - ss(xb)}`)}
    ${P.yTicks([0, 20, 40])}
    ${P.line(ss, INDIGO, 2.2)}
    <line x1="${f1(P.X(xb))}" y1="${f1(P.Y(ss(xb)))}" x2="${f1(P.X(xb))}" y2="${f1(P.Y(0))}" stroke="${TEAL}" stroke-dasharray="3 3" />
    <line x1="${f1(P.X(mu))}" y1="${f1(P.Y(ss(mu)))}" x2="${f1(P.X(mu))}" y2="${f1(P.Y(0))}" stroke="${ROSE}" stroke-dasharray="3 3" />
    <circle cx="${f1(P.X(xb))}" cy="${f1(P.Y(ss(xb)))}" r="4" fill="${TEAL}" />
    <circle cx="${f1(P.X(mu))}" cy="${f1(P.Y(ss(mu)))}" r="4" fill="${ROSE}" />
    ${halo(P.X(xb) - 6, P.Y(ss(xb)) + 18, `X̄ = ${xb}：${ss(xb)}（最小）`, TEAL, { anchor: 'end', bold: true })}
    ${halo(P.X(mu) + 6, P.Y(ss(mu)) - 8, `真の μ = ${mu}：${ss(mu)}`, ROSE, { bold: true })}
    ${P.xAxis([5, 6, 7, 8, 9])}
    ${footLines(W, H, [{ s: '横軸＝ずれを測る点 c／縦軸＝Σ(x − c)²' }, { s: `データ ${d.join('・')}（5個）` }])}
  </svg>`;
  const cap = `ずれの二乗和は、データの平均 X̄ = ${xb} で一番小さくなります。真の μ = ${mu} から測ると ${ss(mu)} で、X̄ から測った ${ss(xb)} より ${ss(mu) - ss(xb)}＝${n}×(${mu}−${xb})² だけ大きくなります。この差は平均すると n × Var[X̄] ＝ σ² なので、X̄ から測った和の平均は nσ² − σ² ＝ (n−1)σ² です。`;
  return fig(svg, cap);
}

// ============ 1.14：正規分布の σ̂²（n で割る）は平均すると (n−1)/n 倍 ============
function mleVarBias(): string {
  const W = 344, H = 228;
  const P = plane({ x0: 40, y0: 22, w: 286, h: 136, xMin: 0, xMax: 32, yMin: 0, yMax: 1.1 });
  const r = (n: number) => (n - 1) / n;
  const marks = [2, 5, 10, 30];
  const svg = `${svgOpen(W, H, `n で割る分散 σ̂² の平均と真の σ² の比 (n−1)/n。n=2 で 0.50、5 で 0.80、10 で 0.90、30 で 0.97 と1に近づく`)}
    ${P.yTicks([0, 0.5, 1])}
    <line x1="${P.X(0)}" y1="${f1(P.Y(1))}" x2="${P.X(32)}" y2="${f1(P.Y(1))}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${halo(P.X(13), P.Y(1) - 6, '真の σ²（比 1）', ROSE)}
    ${Array.from({ length: 29 }, (_, i) => i + 2).filter((n) => !marks.includes(n)).map((n) => `<circle cx="${f1(P.X(n))}" cy="${f1(P.Y(r(n)))}" r="1.8" fill="${INDIGO}" fill-opacity="0.45" />`).join('')}
    ${marks.map((n) => `<circle cx="${f1(P.X(n))}" cy="${f1(P.Y(r(n)))}" r="4" fill="${INDIGO}" />${halo(P.X(n) + (n === 30 ? -2 : 6), P.Y(r(n)) + 17, `n=${n}：${f2(r(n))}`, INDIGO, { anchor: n === 30 ? 'end' : 'start', bold: true })}`).join('')}
    ${P.xAxis([2, 5, 10, 20, 30])}
    ${footLines(W, H, [{ s: '横軸＝データの数 n' }, { s: '縦軸＝（n で割った分散の平均）÷ σ²' }])}
  </svg>`;
  const cap = `n で割った分散（最尤推定量）は、平均すると真の σ² の (n−1)/n 倍です。n = 2 では半分ですが、n = 30 では ${f2(r(30))} 倍で、n が大きければ偏りはほぼ消えます。`;
  return fig(svg, cap);
}

// ============ 1.14：モーメント法と最尤推定の比較（一様分布 U(0, θ)・θ = 1・n = 10） ============
function mmVsMle(): string {
  const W = 344, H = 250, n = 10;
  const b: Box = { x: 14, y: 30, w: 316, h: 160, xMin: 0.4, xMax: 1.6, yMax: 10.5 };
  // 10個の和 S の密度（アーウィン・ホール分布）。2X̄ = S/5 なので密度は 5 f_S(5t)
  const fact = (k: number) => Math.exp(lgamma(k + 1));
  const fS = (s: number) => {
    if (s <= 0 || s >= n) return 0;
    let v = 0;
    for (let k = 0; k <= Math.floor(s); k++) v += (-1) ** k * choose(n, k) * (s - k) ** (n - 1);
    return v / fact(n - 1);
  };
  const fMM = (t: number) => 5 * fS(5 * t);
  const fML = (t: number) => (t <= 0 || t > 1 ? 0 : n * t ** (n - 1));
  const sdMM = 2 * Math.sqrt(1 / 12 / n), mML = n / (n + 1), vML = n / ((n + 1) ** 2 * (n + 2));
  const rmseML = Math.sqrt(vML + (mML - 1) ** 2);
  const svg = `${svgOpen(W, H, '一様分布 U(0,1) から10個とったときの、モーメント推定量 2X̄ と最尤推定量（最大値）の分布。最尤推定量は1の少し手前に鋭く集まり、モーメント推定量は広く散らばる')}
    <line x1="${f1(PX(b, 1))}" y1="${b.y - 4}" x2="${f1(PX(b, 1))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 1) + 4)}" y="${b.y + 6}" font-size="12.4" fill="${ROSE}">真の θ = 1</text>
    ${area(b, fMM, 0.4, 1.6, AMBER, 0.25)}${curve(b, fMM, AMBER, 0.4, 1.6, 2)}
    ${area(b, fML, 0.4, 1, INDIGO, 0.2)}${curve(b, fML, INDIGO, 0.4, 1, 2.2)}
    <line x1="${f1(PX(b, 1))}" y1="${f1(PY(b, 10))}" x2="${f1(PX(b, 1))}" y2="${f1(PY(b, 0))}" stroke="${INDIGO}" stroke-width="2.2" />
    ${axes(b, [0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6])}
    <text x="${f1(PX(b, 0.88))}" y="${f1(PY(b, 6.5))}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">最尤：最大値</text>
    <text x="${f1(PX(b, 1.22))}" y="${f1(PY(b, 2.3))}" font-size="12.4" font-weight="700" fill="#b45309">モーメント：2X̄</text>
    <text x="${b.x + b.w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝推定値／縦軸＝密度</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">U(0, 1) から10個とった場合</text>
  </svg>`;
  const cap = `10個ずつ何度もとると、2X̄ は1を中心に広く散らばり、最大値は1の少し手前（平均 ${f2(mML)}）に偏るものの鋭く集まります。真の値からのずれの大きさ（二乗誤差の平方根）は、最尤 ${f2(rmseML)}、モーメント ${f2(sdMM)} です。`;
  return fig(svg, cap);
}

// ============ 1.15：ダーツ（偏りとばらつき） ============
function darts(): string {
  const W = 350, H = 330;
  const g = gaussFrom(mulberry32(1515));
  const cells = [
    { bx: 0, by: 0, sd: 0.12, t: '偏りなし・ばらつき小', s: '不偏で有効' },
    { bx: 0, by: 0, sd: 0.34, t: '偏りなし・ばらつき大', s: '不偏だが有効とは限らない' },
    { bx: 0.42, by: -0.3, sd: 0.12, t: '偏りあり・ばらつき小', s: 'まとまっているが的外れ' },
    { bx: 0.42, by: -0.3, sd: 0.34, t: '偏りあり・ばらつき大', s: '最悪' },
  ];
  const body = cells.map((c, i) => {
    const cx = 92 + (i % 2) * 170, cy = 92 + Math.floor(i / 2) * 150, R = 56;
    const pts = Array.from({ length: 12 }, () => [c.bx + c.sd * g(), c.by + c.sd * g()]);
    const mx = pts.reduce((s, p) => s + p[0], 0) / 12, my = pts.reduce((s, p) => s + p[1], 0) / 12;
    return `${[1, 0.66, 0.33].map((k) => `<circle cx="${cx}" cy="${cy}" r="${f1(R * k)}" fill="none" stroke="#cbd5e1" />`).join('')}
      ${pts.map(([x, y]) => `<circle cx="${f1(cx + x * R)}" cy="${f1(cy - y * R)}" r="2.6" fill="${INDIGO}" />`).join('')}
      <path d="M${f1(cx + mx * R - 5)},${f1(cy - my * R)} h10 M${f1(cx + mx * R)},${f1(cy - my * R - 5)} v10" stroke="${AMBER}" stroke-width="2" />
      <circle cx="${cx}" cy="${cy}" r="7" fill="none" stroke="${ROSE}" stroke-width="2" />
      <text x="${cx}" y="${cy + R + 16}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${c.t}</text>
      <text x="${cx}" y="${cy + R + 30}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${c.s}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, 'ダーツのたとえ：偏りの有無とばらつきの大小の4通り')}${body}</svg>`;
  const cap = `赤い輪が真の値（的の中心）、青い点が1回分のデータから計算した推定値、橙の十字が推定値の平均です。`;
  return fig(svg, cap);
}

// ============ 1.15：不偏分散 S² と n で割る分散の分布（正規分布・n = 5・σ² = 1） ============
function varianceEstimators(): string {
  const W = 344, H = 250, n = 5, k = n - 1;
  const b: Box = { x: 14, y: 40, w: 316, h: 150, xMin: 0, xMax: 3.5, yMax: 1.05 };
  // (n−1)S²/σ² ～ χ²(k)。S² = V/k、σ̂² = V/n（V ～ χ²(k)）
  const chi = (v: number) => (v <= 0 ? 0 : Math.exp((k / 2 - 1) * Math.log(v) - v / 2 - (k / 2) * Math.log(2) - lgamma(k / 2)));
  const fS = (x: number) => k * chi(k * x);
  const fH = (x: number) => n * chi(n * x);
  const mS = 1, mH = k / n;
  const vS = 2 / k, vH = (k / n) ** 2 * (2 / k);
  const svg = `${svgOpen(W, H, '正規分布から5個とったときの、不偏分散 S² と n で割った分散の分布。S² の平均は真の値1、n で割った方は0.8で、少し左にずれるが幅は狭い')}
    <line x1="${f1(PX(b, 1))}" y1="${b.y - 4}" x2="${f1(PX(b, 1))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, 1) + 4)}" y="${b.y + 4}" font-size="12.4" fill="${ROSE}">真の σ² = 1</text>
    ${curve(b, fS, INDIGO, 0.001, 3.5, 2.2)}${curve(b, fH, AMBER, 0.001, 3.5, 2.2)}
    ${[{ m: mS, c: INDIGO }, { m: mH, c: AMBER }].map(({ m, c }) => `<line x1="${f1(PX(b, m))}" y1="${f1(PY(b, 0))}" x2="${f1(PX(b, m))}" y2="${f1(PY(b, 0) + 8)}" stroke="${c}" stroke-width="3" />`).join('')}
    ${axes(b, [0, 0.5, 1, 1.5, 2, 2.5, 3])}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="#b45309">n で割る（平均 ${f2(mH)}）</text>
    <text x="${W - 2}" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">S²：n−1 で割る（平均 1）</text>
    <text x="${b.x + b.w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝推定値／軸の下の短い線＝分布の平均</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">正規分布から5個とった場合</text>
  </svg>`;
  const cap = `5個とるたびに計算した値が、どこにどれだけ出るかを表しています。`;
  return fig(svg, cap);
}

// ============ 1.15：一致性（X̄ は n とともに真の値に集まる、X₁ は集まらない） ============
function consistency(): string {
  const W = 344, H = 262;
  const L: Box = { x: 10, y: 44, w: 150, h: 150, xMin: -3, xMax: 3, yMax: 1.9 };
  const R: Box = { x: 186, y: 44, w: 150, h: 150, xMin: -3, xMax: 3, yMax: 1.9 };
  const ns = [{ n: 1, c: SLATE }, { n: 4, c: TEAL }, { n: 16, c: INDIGO }];
  const lab = (b: Box, n: number, c: string, i: number) => `<text x="${f1(b.x + b.w - 2)}" y="${b.y + 14 + i * 15}" text-anchor="end" font-size="12.4" font-weight="700" fill="${c}">n = ${n}</text>`;
  const svg = `${svgOpen(W, H, '左：標本平均は n を増やすと真の値0に集まる（一致）。右：最初の1個だけを使う推定量は n を増やしても広がったまま（不偏だが一致しない）')}
    <text x="${L.x + L.w / 2}" y="${L.y - 24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">標本平均 X̄</text>
    <text x="${R.x + R.w / 2}" y="${R.y - 24}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">最初の1個 X₁</text>
    ${ns.map(({ n, c }) => curve(L, (x) => normPdf(x, 0, 1 / Math.sqrt(n)), c, -3, 3, 2)).join('')}
    ${ns.map(({ n, c }, i) => lab(L, n, c, i)).join('')}
    ${curve(R, (x) => normPdf(x), SLATE, -3, 3, 2)}
    ${ns.map(({ n, c }, i) => lab(R, n, c, i)).join('')}
    <text x="${f1(PX(R, 0))}" y="${f1(PY(R, 0.75))}" text-anchor="middle" font-size="12.4" fill="${SLATE}">3本とも同じ</text>
    ${axes(L, [-2, 0, 2])}${axes(R, [-2, 0, 2])}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">N(0, 1) から n 個とったときの推定値の分布</text>
    <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">真の値＝0</text>
  </svg>`;
  const cap = `左は n 個の平均、右は最初の1個だけを使った推定値です。どちらも平均は真の値0です。`;
  return fig(svg, cap);
}

// ============ 1.15：有効性（正規分布で平均と中央値のばらつきを比べる） ============
function meanVsMedian(): string {
  const W = 344, H = 236, n = 25;
  const b: Box = { x: 14, y: 30, w: 316, h: 150, xMin: -1, xMax: 1, yMax: 2.2 };
  const sM = 1 / Math.sqrt(n), sMed = Math.sqrt(Math.PI / (2 * n));
  const p = (s: number) => 2 * Phi(-0.2 / s);
  const svg = `${svgOpen(W, H, '正規分布から25個とったときの標本平均と標本中央値の分布。どちらも中心は真の値0だが、中央値の方が広い')}
    ${curve(b, (x) => normPdf(x, 0, sMed), AMBER, -1, 1, 2.2)}
    ${curve(b, (x) => normPdf(x, 0, sM), INDIGO, -1, 1, 2.2)}
    ${axes(b, [-1, -0.5, 0, 0.5, 1])}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${INDIGO}">平均 X̄（分散 σ²/n）</text>
    <text x="${W - 2}" y="14" text-anchor="end" font-size="12.4" font-weight="700" fill="#b45309">中央値（分散 約1.57倍）</text>
    <text x="${b.x + b.w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝推定値（真の値 0）</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">N(0, 1) から25個（中央値は近似）</text>
  </svg>`;
  const cap = `真の値から0.2以上ずれる確率は、平均が ${pct(p(sM))}、中央値が ${pct(p(sMed))} です。`;
  return fig(svg, cap);
}

// ============ 1.15b：対数尤度の山の鋭さ（25個、σ = 1 と σ = 2） ============
function infoSharpness(): string {
  const W = 344, H = 262, n = 25, top = 3.2;
  const b: Box = { x: 34, y: 44, w: 300, h: 160, xMin: -0.5, xMax: 0.5, yMax: top };
  const drop = (d: number, s: number) => (n * d * d) / (2 * s * s);
  const h = (s: number) => (d: number) => top - drop(d, s);
  const yT = (v: number) => PY(b, top + v);
  const mark = (s: number, c: string) => [-0.2, 0.2].map((d) => `<circle cx="${f1(PX(b, d))}" cy="${f1(PY(b, h(s)(d)))}" r="3.4" fill="${c}" />`).join('');
  const svg = `${svgOpen(W, H, '部品25個の対数尤度。標準偏差1 g の山は鋭く、2 g の山はなだらか。頂上から0.2ずれたとき、下がり方は0.5と0.125')}
    ${[0, -1, -2, -3].map((v) => `<line x1="${b.x}" y1="${f1(yT(v))}" x2="${b.x + b.w}" y2="${f1(yT(v))}" stroke="#e2e8f0" />
    <text x="${b.x - 6}" y="${f1(yT(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${[-0.2, 0.2].map((d) => `<line x1="${f1(PX(b, d))}" y1="${b.y}" x2="${f1(PX(b, d))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="3 3" />`).join('')}
    ${curve(b, h(2), AMBER, -0.5, 0.5, 2.2)}${curve(b, h(1), INDIGO, -0.5, 0.5, 2.2)}
    ${mark(2, AMBER)}${mark(1, INDIGO)}
    ${axes(b, [-0.4, -0.2, 0, 0.2, 0.4])}
    <text x="2" y="14" font-size="12.4" font-weight="700" fill="${INDIGO}">σ = 1 g：鋭い山</text>
    <text x="2" y="31" font-size="12.4" font-weight="700" fill="#b45309">σ = 2 g：なだらかな山</text>
    <text x="${b.x + b.w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝μ と標本平均の差（g）</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">縦軸＝対数尤度（頂上を0とした値）</text>
  </svg>`;
  const cap = `点線は頂上から0.2 g ずれた所で、対数尤度は ${num(drop(0.2, 1))} と ${drop(0.2, 2).toFixed(3)} 下がります。分散の下限は σ = 1 g で 0.04、σ = 2 g で 0.16 です。`;
  return fig(svg, cap);
}

// ============ 2.1：推定量の範囲の入れ子（ガウス＝マルコフと MVUE） ============
function estimatorClasses(): string {
  const W = 344, H = 250;
  const box = (x: number, y: number, w: number, h: number, c: string, t: string, s: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" fill-opacity="0.08" stroke="${c}" stroke-width="1.5" />
    <text x="${x + 10}" y="${y + 18}" font-size="13.2" font-weight="700" fill="${c === SLATE ? INK : c}">${t}</text>
    ${s ? `<text x="${x + 10}" y="${y + 34}" font-size="12.4" fill="${SLATE}">${s}</text>` : ''}`;
  const svg = `${svgOpen(W, H, 'すべての推定量の中に不偏推定量があり、その中に線形不偏推定量がある。ガウス＝マルコフの定理は線形不偏の中で最小分散、正規誤差ならすべての不偏の中で最小分散')}
    ${box(6, 6, 332, 238, SLATE, 'すべての推定量', '偏りがあるもの（リッジ回帰など）も含む')}
    ${box(22, 50, 300, 184, TEAL, '不偏推定量', '正規誤差なら OLS がこの中で最小分散')}
    ${box(38, 98, 268, 126, INDIGO, '線形不偏推定量', 'y の1次式で、不偏なもの')}
    <circle cx="172" cy="182" r="22" fill="${ROSE}" fill-opacity="0.15" stroke="${ROSE}" stroke-width="1.6" />
    <text x="172" y="187" text-anchor="middle" font-size="13.2" font-weight="700" fill="${ROSE}">OLS</text>
    <text x="204" y="178" font-size="12.4" fill="${ROSE}">← この中で</text>
    <text x="204" y="194" font-size="12.4" fill="${ROSE}">分散が最小</text>
  </svg>`;
  const cap = `ガウス＝マルコフの定理が言えるのは、藍の枠（線形不偏推定量）の中で OLS の分散が最小ということです。誤差が正規分布なら、緑の枠（すべての不偏推定量）の中でも最小になります。`;
  return fig(svg, cap);
}

// ============ 2.1 節1：偏回帰係数（週末をそろえた傾きと、気温だけの傾き） ============
function partialCoefData() {
  // 2.1 節2 の手計算と同じ8日（イベントの無い日）
  const pts = [[16, 0, 20.0], [18, 0, 20.3], [20, 0, 20.8], [22, 0, 21.5], [24, 0, 22.4], [26, 1, 26.5], [28, 1, 26.5], [30, 1, 27.7]].map(([t, w, y]) => ({ t, w, y }));
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const slope = (xs: number[], ys: number[]) => { const mx = mean(xs), my = mean(ys); return xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0); };
  // 気温だけの単回帰
  const bAll = slope(pts.map((d) => d.t), pts.map((d) => d.y));
  const aAll = mean(pts.map((d) => d.y)) - bAll * mean(pts.map((d) => d.t));
  // 週末を入れた重回帰：傾きは平日・週末それぞれの中での傾きをまとめたもの
  const grp = [0, 1].map((w) => pts.filter((d) => d.w === w));
  let sxy = 0, sxx = 0;
  for (const G of grp) { const mx = mean(G.map((d) => d.t)), my = mean(G.map((d) => d.y)); for (const d of G) { sxy += (d.t - mx) * (d.y - my); sxx += (d.t - mx) ** 2; } }
  const b = sxy / sxx;
  const a = grp.map((G) => mean(G.map((d) => d.y)) - b * mean(G.map((d) => d.t)));
  return { pts, bAll, aAll, b, a };
}
function partialCoef(): string {
  const { pts, bAll, aAll, b, a } = partialCoefData();
  const W = 350, H = 270;
  const P = plane({ x0: 34, y0: 30, w: 304, h: 186, xMin: 8, xMax: 34, yMin: 16, yMax: 30 });
  const svg = `${svgOpen(W, H, '暑い日に週末が多いと、気温だけの直線は急になる。週末かどうかをそろえると平日と週末の2本の直線は同じ傾きになる')}
    ${P.yTicks([18, 22, 26, 30])}${P.xAxis([10, 15, 20, 25, 30])}
    <text x="4" y="18" font-size="12.4" fill="${SLATE}">売上（万円）</text>
    ${P.line((x) => aAll + bAll * x, SLATE, 2, 12, 33, '5 4')}
    ${P.line((x) => a[0] + b * x, INDIGO, 2.2, 9, 33)}
    ${P.line((x) => a[1] + b * x, AMBER, 2.2, 9, 33)}
    ${pts.map((d) => d.w ? `<circle cx="${f1(P.X(d.t))}" cy="${f1(P.Y(d.y))}" r="3.6" fill="#fff" stroke="${AMBER}" stroke-width="1.8" />` : `<circle cx="${f1(P.X(d.t))}" cy="${f1(P.Y(d.y))}" r="3.4" fill="${INDIGO}" />`).join('')}
    ${halo(P.X(9), P.Y(a[1] + b * 16.5) - 8, `週末　傾き ${f2(b)}`, '#b45309', { bold: true })}
    ${halo(P.X(17), P.Y(a[0] + b * 17) + 22, `平日　共通の傾き ${f2(b)}`, INDIGO, { bold: true })}
    ${halo(P.X(33), P.Y(aAll + bAll * 33) - 10, `気温だけ　傾き ${f2(bAll)}`, INK, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '横軸 ＝ 気温（℃）　イベントの無い8日' }])}
  </svg>`;
  const cap = `白丸の週末は暑い日に偏っています。気温だけで直線を引くと（灰の破線）、週末の上乗せまで気温のせいになり、傾きは ${f2(bAll)} です。週末かどうかを式に入れると、平日の中・週末の中で比べた傾き ${f2(b)} が残ります。これが偏回帰係数です。`;
  return fig(svg, cap);
}

// ============ 1.18：P値＝帰無分布の裾の面積 ============
function rejectRegion(): string {
  const W = 350, H = 230;
  const b: Box = { x: 14, y: 36, w: 322, h: 140, xMin: -4, xMax: 4, yMax: 0.44 };
  const c = 1.96, z = 2.19;
  const svg = `${svgOpen(W, H, '棄却域：帰無仮説のもとで左右合わせて5%しか出ない範囲と、観測した z')}
    ${area(b, normPdf, -4, -c, ROSE, 0.45)}${area(b, normPdf, c, 4, ROSE, 0.45)}
    ${curve(b, normPdf, INDIGO)}
    ${axes(b, [-4, -3, -1, 0, 1, 3, 4])}
    ${[-c, c].map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 50}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1" stroke-dasharray="3 2" />
    <text x="${f1(PX(b, x))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">${x < 0 ? '−' : ''}${c}</text>`).join('')}
    <line x1="${f1(PX(b, z))}" y1="${b.y + 6}" x2="${f1(PX(b, z))}" y2="${b.y + b.h}" stroke="${INK}" stroke-width="1.6" />
    <text x="${f1(PX(b, z) + 4)}" y="${b.y + 16}" font-size="13.2" font-weight="700" fill="${INK}">z ＝ ${z}</text>
    <text x="${f1(PX(b, 3.2))}" y="${f1(PY(b, 0.06))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">2.5%</text>
    <text x="${f1(PX(b, -3.2))}" y="${f1(PY(b, 0.06))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">2.5%</text>
    <text x="${f1(PX(b, 0))}" y="${f1(PY(b, 0.15))}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INDIGO}">95%</text>
    <text x="${W / 2}" y="16" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">棄却域 ＝ 赤い左右の端（|z| ≥ 1.96）</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">帰無仮説（差は0）のもとでの z の分布</text>
  </svg>`;
  const cap = `赤い左右の端が棄却域、黒い線が新薬の z です。`;
  return fig(svg, cap);
}

function ciVsTest(): string {
  const W = 350, H = 136;
  const x0 = 20, x1 = 330, lo = -1, hi = 8;
  const X = (v: number) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  const m = 3.5, h = 1.96 * 1.6, L = m - h, U = m + h, y = 58;
  const svg = `${svgOpen(W, H, '差の95%信頼区間 [0.36, 6.64] と0の位置：区間が0を含まないので両側5%で棄却')}
    <line x1="${x0}" y1="${y + 30}" x2="${x1}" y2="${y + 30}" stroke="${SLATE}" stroke-width="1" />
    ${[0, 2, 4, 6, 8].map((t) => `<line x1="${f1(X(t))}" y1="${y + 27}" x2="${f1(X(t))}" y2="${y + 33}" stroke="${SLATE}" /><text x="${f1(X(t))}" y="${y + 47}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <line x1="${f1(X(0))}" y1="${y - 30}" x2="${f1(X(0))}" y2="${y + 30}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    <text x="${f1(X(0) + 4)}" y="${y - 20}" font-size="12.4" fill="${ROSE}">差＝0</text>
    <line x1="${f1(X(L))}" y1="${y}" x2="${f1(X(U))}" y2="${y}" stroke="${INDIGO}" stroke-width="3" />
    <line x1="${f1(X(L))}" y1="${y - 7}" x2="${f1(X(L))}" y2="${y + 7}" stroke="${INDIGO}" stroke-width="2" />
    <line x1="${f1(X(U))}" y1="${y - 7}" x2="${f1(X(U))}" y2="${y + 7}" stroke="${INDIGO}" stroke-width="2" />
    <circle cx="${f1(X(m))}" cy="${y}" r="4.5" fill="${INDIGO}" />
    <text x="${f1(X(L) + 3)}" y="${y + 21}" font-size="12.4" fill="${INDIGO}">${f2(L)}</text>
    <text x="${f1(X(U) - 3)}" y="${y + 21}" text-anchor="end" font-size="12.4" fill="${INDIGO}">${f2(U)}</text>
    <text x="${f1(X(m))}" y="${y - 12}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">観測した差 3.5</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">新薬とプラセボの差（mmHg）</text>
  </svg>`;
  const cap = `横線が差の95%信頼区間です。左の端 ${f2(L)} が0より右にあるので、区間は0を含みません。`;
  return fig(svg, cap);
}

// ============ 1.18c：1標本 t 検定（自由度9、t = 2.64 と棄却域 ±2.262） ============
function tTestOne(): string {
  const W = 350, H = 220;
  const b: Box = { x: 14, y: 30, w: 322, h: 140, xMin: -4, xMax: 4, yMax: 0.42 };
  const f = tPdf(9), c = 2.262, t = 2.64;
  const svg = `${svgOpen(W, H, '自由度9の t 分布。両側5%の棄却域は ±2.262 より外側で、観測した t = 2.64 は棄却域に入る')}
    ${area(b, f, -4, -c, ROSE, 0.4)}${area(b, f, c, 4, ROSE, 0.4)}
    ${curve(b, f, INDIGO)}
    ${axes(b, [-4, -2, 0, 2, 4])}
    ${[-c, c].map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 60}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="2 2" />`).join('')}
    <text x="${f1(PX(b, -c) + 4)}" y="${b.y + 70}" font-size="12.4" fill="${SLATE}">−2.262</text>
    <text x="${f1(PX(b, c) - 4)}" y="${b.y + 70}" text-anchor="end" font-size="12.4" fill="${SLATE}">2.262</text>
    <line x1="${f1(PX(b, t))}" y1="${b.y + 6}" x2="${f1(PX(b, t))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.6" />
    <text x="${f1(PX(b, t) + 4)}" y="${b.y + 16}" font-size="13.2" font-weight="700" fill="${ROSE}">t = ${t}</text>
    <text x="${f1(PX(b, -3.2))}" y="${f1(PY(b, 0.05))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">2.5%</text>
    <text x="${f1(PX(b, 3.2))}" y="${f1(PY(b, 0.05))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">2.5%</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（下がった量の平均は0）のもとでの t の分布（自由度9）</text>
  </svg>`;
  const cap = `赤い部分が両側5%の棄却域で、±2.262 より外側です。観測した t = ${t} は右の棄却域に入ります。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11 で2段に）：上＝片側（16.92 以上に5%）、下＝両側（2.70 以下と 19.02 以上に2.5%ずつ）。観測 17.64 ============
function chi2Test(): string {
  const W = 344, H = 356, obs = 17.64, c1 = 16.92, lo = 2.70, hi = 19.02;
  const f = chi2Pdf(9);
  const panel = (y: number, two: boolean) => {
    const b: Box = { x: 14, y, w: 316, h: 100, xMin: 0, xMax: 30, yMax: 0.115 };
    const shade = two ? `${area(b, f, 0.01, lo, ROSE, 0.4)}${area(b, f, hi, 30, ROSE, 0.4)}` : area(b, f, c1, 30, ROSE, 0.4);
    const lines = (two ? [lo, hi] : [c1]).map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 30}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="2 2" />`).join('');
    const labels = two
      ? `${halo(PX(b, lo) - 3, b.y + 40, '2.70', ROSE, { anchor: 'end', bold: true })}${halo(PX(b, hi) + 3, b.y + 40, '19.02', ROSE, { bold: true })}${halo(PX(b, 30), b.y + 62, '左右に2.5%ずつ', ROSE, { anchor: 'end', size: 12 })}`
      : `${halo(PX(b, c1) - 3, b.y + 40, '16.92', ROSE, { anchor: 'end', bold: true })}${halo(PX(b, 30), b.y + 62, '右に5%', ROSE, { anchor: 'end', size: 12 })}${halo(PX(b, 30), b.y + 78, '入る：P ＝ 0.040', INDIGO, { anchor: 'end', size: 12 })}${halo(PX(b, 9), b.y + b.h + 30, 's ＝ 0.05（σ₀）', SLATE, { anchor: 'middle', size: 12 }).replace('σ₀', 'σ<tspan baseline-shift="-2.5" font-size="11">0</tspan>')}${halo(PX(b, 17.64), b.y + b.h + 30, 's ＝ 0.07', INDIGO, { anchor: 'middle', size: 12 })}${halo(PX(b, 30), b.y + b.h + 30, '右ほど s が大', SLATE, { anchor: 'end', size: 12 })}`;
    return `${shade}${curve(b, f, INDIGO, 0.01, 30, 2.2)}${lines}
      <line x1="${f1(PX(b, obs))}" y1="${b.y + 6}" x2="${f1(PX(b, obs))}" y2="${b.y + b.h}" stroke="${INDIGO}" stroke-width="1.6" />
      ${halo(PX(b, obs) + 3, b.y + 16, '観測 17.64', INDIGO, { bold: true })}
      ${labels}${axes(b, [0, 5, 10, 15, 20, 25, 30])}`;
  };
  const svg = `${svgOpen(W, H, '自由度9のカイ二乗分布を2段に。上の片側検定では16.92以上の5%が棄却域で、観測17.64は入る。下の両側検定では2.70以下と19.02以上の2.5%ずつが棄却域で、17.64は届かない')}
    <text x="14" y="16" font-size="12.4" font-weight="700" fill="${INK}">片側（大きくなったか）</text>
    ${panel(26, false)}
    <text x="14" y="176" font-size="12.4" font-weight="700" fill="${INK}">両側（変わったか）</text>${halo(330, 176, '届かない：P ＝ 0.040×2 ≈ 0.08', SLATE, { anchor: 'end', size: 12 })}
    ${panel(186, true)}
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（σ = 0.05）のもとでの (n−1)s²/σ<tspan baseline-shift="-2.5" font-size="11">0</tspan>² の分布（自由度9）</text>
  </svg>`;
  const cap = `同じ17.64でも、5%を右にまとめる片側では棄却域に入り、左右に2.5%ずつ分ける両側では右の境19.02に届きません。`;
  return fig(svg, cap);
}

// ============ 1.18d：F(9,15) の上で、両側5%の棄却域（0.265 以下と 3.12 以上）と観測 4.0 ============
function fTest(): string {
  const W = 344, H = 230, a = 9, c = 15, obs = 4.0, lo = 0.265, hi = 3.12;
  const b: Box = { x: 14, y: 34, w: 316, h: 150, xMin: 0, xMax: 5, yMax: 0.86 };
  const f = fPdf(a, c);
  const svg = `${svgOpen(W, H, 'F(9,15) 分布。両側5%の棄却域は0.265以下と3.12以上で、観測した比4.0は右の棄却域に入る')}
    ${area(b, f, 0.001, lo, ROSE, 0.45)}${area(b, f, hi, 5, ROSE, 0.8)}${curve(b, f, INDIGO, 0.01, 5, 2.2)}
    <line x1="${f1(PX(b, hi))}" y1="${b.y + 70}" x2="${f1(PX(b, hi))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="2 2" />
    
    <text x="${f1(PX(b, lo) + 2)}" y="${b.y + b.h - 18}" font-size="12.4" fill="${ROSE}">0.265</text>
    <line x1="${f1(PX(b, obs))}" y1="${b.y + 96}" x2="${f1(PX(b, obs))}" y2="${b.y + b.h}" stroke="${INDIGO}" stroke-width="1.6" />
    <text x="${f1(PX(b, obs) + 4)}" y="${b.y + 108}" font-size="13.2" font-weight="700" fill="${INDIGO}">F = 4.0</text>
    <text x="${f1(PX(b, hi) + 4)}" y="${b.y + 80}" font-size="12.4" fill="${ROSE}">3.12より右が2.5%</text>
    ${axes(b, [0, 1, 2, 3, 4, 5])}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（2台の母分散は等しい）のもとでの分散の比の分布</text>
  </svg>`;
  const cap = `F(9, 15) の赤い部分が両側5%の棄却域で、0.265 より左と 3.12 より右に2.5%ずつあります。観測した比 4.0 は右の棄却域に入ります。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11）：両側95%区間と片側の下側限界を、σ² の軸（対数目盛）で 0.0025 と比べる ============
function varCiSides(): string {
  const W = 344, H = 220, s2 = 0.0049;
  const lo2 = 9 * s2 / 19.02, hi2 = 9 * s2 / 2.70, lo1 = 9 * s2 / 16.92;
  const L = (v: number) => Math.log10(v);
  const P = plane({ x0: 16, y0: 20, w: 312, h: 140, xMin: L(0.0018), xMax: L(0.02), yMin: 0, yMax: 1 });
  const X = (v: number) => P.X(L(v));
  const y1 = 72, y2 = 132;
  const svg = `${svgOpen(W, H, `σ² の軸。両側95%の区間 ${lo2.toFixed(5)} から ${hi2.toFixed(4)} は 0.0025 をまたぐ。片側の下側限界 ${lo1.toFixed(5)} は 0.0025 の右にある`)}
    <line x1="${f1(X(0.0025))}" y1="22" x2="${f1(X(0.0025))}" y2="${P.Y(0)}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${f1(X(0.0025) + 4)}" y="30" font-size="12.4" font-weight="700" fill="${ROSE}">σ<tspan baseline-shift="-2.5" font-size="11">0</tspan>² ＝ 0.0025</text>
    ${halo(X(0.0025) + 6, y1 - 12, `両側95%：[${lo2.toFixed(5)}, ${hi2.toFixed(4)}]`, SLATE, { bold: true })}
    <line x1="${f1(X(lo2))}" y1="${y1}" x2="${f1(X(hi2))}" y2="${y1}" stroke="${SLATE}" stroke-width="4" stroke-linecap="round" />
    ${halo(X(0.0025) + 6, y1 + 20, '0.0025 をまたぐ → 両側では棄却しない', SLATE, { size: 12 })}
    ${halo(X(0.0025) + 6, y2 - 12, `片側の下側限界：${lo1.toFixed(5)} より大きい`, TEAL, { bold: true })}
    <line x1="${f1(X(lo1))}" y1="${y2}" x2="${f1(X(0.0195))}" y2="${y2}" stroke="${TEAL}" stroke-width="4" stroke-linecap="round" />
    <polygon points="${f1(X(0.02))},${y2} ${f1(X(0.02) - 9)},${y2 - 6} ${f1(X(0.02) - 9)},${y2 + 6}" fill="${TEAL}" />
    ${halo(X(0.0025) + 6, y2 + 20, '0.0025 の右だけ → 片側では棄却する', TEAL, { size: 12 })}
    <circle cx="${f1(X(s2))}" cy="${y1}" r="4" fill="#fff" stroke="${SLATE}" stroke-width="2" />
    <line x1="${16}" y1="${P.Y(0)}" x2="${16 + 312}" y2="${P.Y(0)}" stroke="${SLATE}" />
    ${[0.002, 0.005, 0.01, 0.02].map((v) => `<text x="${f1(X(v))}" y="${P.Y(0) + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝母分散 σ²（対数目盛）、○＝s² ＝ 0.0049' }])}
  </svg>`;
  const cap = `区間が 0.0025 を含むかどうかが、同じ向きの検定で棄却するかどうかと一致します。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11）：結果を見てから向きを選ぶと、左右の5%がどちらも棄却域になり合計10% ============
function chi2BothTails(): string {
  const W = 344, H = 244, lo = 3.33, hi = 16.92;
  const b: Box = { x: 14, y: 34, w: 316, h: 140, xMin: 0, xMax: 30, yMax: 0.115 };
  const f = chi2Pdf(9);
  const svg = `${svgOpen(W, H, '自由度9のカイ二乗分布。3.33以下の左の5%と16.92以上の右の5%を塗り、合わせて10%')}
    ${area(b, f, 0.01, lo, ROSE, 0.45)}${area(b, f, hi, 30, ROSE, 0.45)}${curve(b, f, INDIGO, 0.01, 30, 2.2)}
    ${[lo, hi].map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 40}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="2 2" />`).join('')}
    ${halo(PX(b, lo) - 3, b.y + 34, '3.33', ROSE, { anchor: 'end', bold: true })}
    ${halo(PX(b, hi) + 3, b.y + 34, '16.92', ROSE, { bold: true })}
    ${halo(PX(b, 0) + 2, b.y + b.h + 34, '↑ 小さくなった：5%', ROSE, { size: 12 })}
    ${halo(PX(b, 30), b.y + b.h + 34, '大きくなった：5% ↑', ROSE, { anchor: 'end', size: 12 })}
    ${halo(b.x + b.w / 2 + 40, b.y - 12, '後から向きを選ぶと 5% ＋ 5% ＝ 10%', ROSE, { anchor: 'middle', bold: true })}
    ${axes(b, [0, 5, 10, 15, 20, 25, 30])}
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">H<tspan baseline-shift="-2.5" font-size="11">0</tspan>（σ = 0.05）のもとでの (n−1)s²/σ<tspan baseline-shift="-2.5" font-size="11">0</tspan>² の分布（自由度9）</text>
  </svg>`;
  const cap = `向きを前もって決めれば、棄却域は左右どちらか一方の5%です。データを見てから外れた側を選ぶと、左右の両方で棄却することになり、本当は変わっていないのに棄却する確率が10%になります。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11）：裾の重い母集団（自由度5の t 分布、尖度9）では s²/σ² が広く揺れ、本数を増やすと誤った棄却がかえって増える ============
// 数値は numpy の模擬（各20万回、種 700+n）。両側5%の χ² 検定で、本当は σ = σ₀。上段は n = 10 の s²/σ² の度数（幅0.1）
const KURT_HIST = [0.014, 0.176, 0.455, 0.716, 0.889, 0.94, 0.92, 0.847, 0.755, 0.656, 0.569, 0.476, 0.392, 0.333, 0.278, 0.232, 0.193, 0.158, 0.139, 0.112, 0.097, 0.08, 0.069, 0.059, 0.052, 0.044, 0.038, 0.031, 0.031, 0.025];
// [n, 正規の χ² 検定, t5 の χ² 検定, t5 の平均の t 検定]（棄却する割合 %）
const KURT_RATE: [number, number, number, number][] = [[5, 5.0, 9.5, 4.3], [10, 5.0, 12.9, 4.5], [20, 5.0, 15.8, 4.7], [50, 5.1, 19.2, 4.8], [100, 5.1, 21.2, 5.0], [200, 5.0, 23.2, 4.9]];
function varKurtosis(): string {
  const W = 344, H = 446;
  const b: Box = { x: 14, y: 40, w: 316, h: 120, xMin: 0, xMax: 3, yMax: 1.05 };
  const lo = 2.70 / 9, hi = 19.02 / 9;
  const norm = (x: number) => 9 * chi2Pdf(9)(9 * x);
  const bw = PX(b, 0.1) - PX(b, 0);
  const histBars = KURT_HIST.map((d, i) => `<rect x="${f1(PX(b, i * 0.1))}" y="${f1(PY(b, d))}" width="${f1(bw - 0.6)}" height="${f1(b.y + b.h - PY(b, d))}" fill="${AMBER}" fill-opacity="0.45" />`).join('');
  const PB = { x0: 40, y0: 262, w: 284, h: 120 };
  const P = plane({ ...PB, xMin: Math.log10(5), xMax: Math.log10(200), yMin: 0, yMax: 25 });
  const LX = (n: number) => P.X(Math.log10(n));
  const poly = (j: number, c: string, dash = '') => `<polyline points="${KURT_RATE.map((r) => `${f1(LX(r[0]))},${f1(P.Y(r[j]))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"${dash ? ` stroke-dasharray="${dash}"` : ''} />${KURT_RATE.map((r) => `<circle cx="${f1(LX(r[0]))}" cy="${f1(P.Y(r[j]))}" r="3" fill="${c}" />`).join('')}`;
  const svg = `${svgOpen(W, H, '上：10本の s²/σ² の分布。正規母集団は曲線どおりで両側の境の外が5%、裾の重い母集団は広く揺れ12.9%。下：本数を増やすと、裾の重い母集団での χ² 検定の誤った棄却は9.5%から23.2%へ増える。平均の t 検定は5%前後のまま')}
    <text x="${b.x}" y="16" font-size="12.4" font-weight="700" fill="${INK}">10本の s²/σ² の分布（本当は σ = σ<tspan baseline-shift="-2.5" font-size="11">0</tspan>）</text>
    ${histBars}${curve(b, norm, INDIGO, 0.01, 3, 2.2)}
    ${[lo, hi].map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="3 3" />`).join('')}
    ${halo(PX(b, hi) + 4, b.y + 12, '2.11', ROSE, { size: 12 })}${halo(PX(b, hi) + 4, b.y + 27, '＝19.02/9', ROSE, { size: 12 })}
    ${halo(PX(b, 1.2), PY(b, 0.9), '正規：外は5%', INDIGO, { bold: true, size: 12 })}
    ${halo(PX(b, 2.07), PY(b, 0.7), '裾の重い分布', AMBER, { anchor: 'end', bold: true, size: 12 })}${halo(PX(b, 2.07), PY(b, 0.7) + 15, '外は12.9%', AMBER, { anchor: 'end', bold: true, size: 12 })}
    ${axes(b, [1, 2, 3])}
    ${halo(PX(b, lo) - 12, b.y + b.h + 14, '0.30＝2.70/9', ROSE, { size: 12 })}
    <text x="${b.x + b.w / 2}" y="${b.y + b.h + 32}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝s²/σ²（1 なら母分散どおり）</text>
    <text x="${b.x}" y="240" font-size="12.4" font-weight="700" fill="${INK}">本数を増やすと、誤って棄却する割合は</text>
    ${P.yTicks([0, 5, 10, 15, 20, 25])}
    <line x1="${PB.x0}" y1="${f1(P.Y(5))}" x2="${PB.x0 + PB.w}" y2="${f1(P.Y(5))}" stroke="${ROSE}" stroke-dasharray="4 3" />
    ${poly(2, AMBER)}${poly(1, INDIGO)}${poly(3, TEAL, '5 4')}
    ${halo(LX(5) + 4, P.Y(22), '裾の重い分布：χ² 検定', AMBER, { bold: true, size: 12 })}
    ${halo(LX(200) - 2, P.Y(5) - 8, '正規：χ² 検定', INDIGO, { anchor: 'end', bold: true, size: 12 })}
    ${halo(LX(5) + 2, P.Y(5) + 22, '裾の重い分布：平均の t 検定', TEAL, { bold: true, size: 12 })}
    <line x1="${PB.x0}" y1="${PB.y0 + PB.h}" x2="${PB.x0 + PB.w}" y2="${PB.y0 + PB.h}" stroke="${SLATE}" />
    ${[5, 10, 20, 50, 100, 200].map((n) => `<text x="${f1(LX(n))}" y="${PB.y0 + PB.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${n}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝本数 n、縦軸＝棄却する割合（%）' }, { s: '裾の重い分布＝自由度5の t 分布（尖度9）。各20万回' }])}
  </svg>`;
  const cap = `裾の重い母集団では、10本の s² が正規分布の前提より広く揺れ、両側5%の境の外に12.9%が出ます。本数を増やすと誤った棄却はかえって増え、200本で23.2%です。平均の t 検定は同じ母集団でも5%前後に収まります。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11）：分子と分母を入れ替えると、目盛りが逆数になるだけ（上 s_A²/s_B²、下 s_B²/s_A²。下は右ほど小さい） ============
function fRecip(): string {
  const W = 344, H = 256;
  const L = Math.log10;
  const P = plane({ x0: 20, y0: 0, w: 304, h: 10, xMin: L(0.2), xMax: L(5), yMin: 0, yMax: 1 });
  const X = (v: number) => P.X(L(v));
  const yA = 70, yB = 170;
  const tick = (v: number, y: number, s: string, c: string, up: boolean, bold = false, an: 'start' | 'middle' | 'end' = 'middle') => `<line x1="${f1(X(v))}" y1="${y - 6}" x2="${f1(X(v))}" y2="${y + 6}" stroke="${c}" stroke-width="2" />${halo(X(v) + (an === 'start' ? 2 : an === 'end' ? -2 : 0), up ? y - 12 : y + 22, s, c, { anchor: an, bold, size: 12 })}`;
  const pairs: [number, string, string, string][] = [[0.265, '0.265', '3.77', ROSE], [3.12, '3.12', '0.32', ROSE], [4.0, '4.0', '0.25', INDIGO]];
  const svg = `${svgOpen(W, H, '上の目盛りは s_A²/s_B²、下の目盛りは s_B²/s_A²。下は上の逆数なので、0.265 と 3.77、3.12 と 0.32、4.0 と 0.25 が縦に並ぶ。観測は上で境3.12の右、下で境0.32の左')}
    <text x="14" y="18" font-size="12.4" font-weight="700" fill="${INK}">s<tspan baseline-shift="-2.5" font-size="11">A</tspan>²/s<tspan baseline-shift="-2.5" font-size="11">B</tspan>² ～ F(9, 15)：境 0.265 と 3.12</text>
    <line x1="${f1(X(0.2))}" y1="${yA}" x2="${f1(X(5))}" y2="${yA}" stroke="${SLATE}" />
    <line x1="${f1(X(0.2))}" y1="${yB}" x2="${f1(X(5))}" y2="${yB}" stroke="${SLATE}" />
    <rect x="${f1(X(3.12))}" y="${yA - 3}" width="${f1(X(5) - X(3.12))}" height="6" fill="${ROSE}" fill-opacity="0.35" /><rect x="${f1(X(0.2))}" y="${yA - 3}" width="${f1(X(0.265) - X(0.2))}" height="6" fill="${ROSE}" fill-opacity="0.35" />
    <rect x="${f1(X(3.12))}" y="${yB - 3}" width="${f1(X(5) - X(3.12))}" height="6" fill="${ROSE}" fill-opacity="0.35" /><rect x="${f1(X(0.2))}" y="${yB - 3}" width="${f1(X(0.265) - X(0.2))}" height="6" fill="${ROSE}" fill-opacity="0.35" />
    ${pairs.map(([v, a, bb, c]) => `${tick(v, yA, a, c, c !== INDIGO, c === INDIGO, v === 3.12 ? 'end' : c === INDIGO ? 'start' : 'middle')}${tick(v, yB, bb, c, c === INDIGO, c === INDIGO, v === 3.12 ? 'end' : c === INDIGO ? 'start' : 'middle')}<line x1="${f1(X(v))}" y1="${yA + 10}" x2="${f1(X(v))}" y2="${yB - 10}" stroke="${c}" stroke-opacity="0.5" stroke-dasharray="3 3" />`).join('')}
    ${halo(X(1), (yA + yB) / 2 + 4, '↕ 逆数（1/x）', SLATE, { anchor: 'middle', bold: true })}
    <text x="14" y="${yB + 48}" font-size="12.4" font-weight="700" fill="${INK}">s<tspan baseline-shift="-2.5" font-size="11">B</tspan>²/s<tspan baseline-shift="-2.5" font-size="11">A</tspan>² ～ F(15, 9)：境 0.32 と 3.77（右ほど小さい）</text>
    ${footLines(W, H, [{ s: '赤の帯＝棄却域、青＝観測した比' }])}
  </svg>`;
  const cap = `下の目盛りは上の逆数なので、棄却域も観測値も同じ位置に並びます。4.0 が境 3.12 の右にあることと、0.25 が境 0.32 の左にあることは、同じことです。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11）：分散の比 σA²/σB² の95%区間 [1.28, 15.1] と 1 の線（対数目盛） ============
function fRatioCi(): string {
  const W = 344, H = 150;
  const L = Math.log10, lo = 4 / 3.12, hi = 4 / 0.265;
  const P = plane({ x0: 16, y0: 20, w: 312, h: 70, xMin: L(0.5), xMax: L(20), yMin: 0, yMax: 1 });
  const X = (v: number) => P.X(L(v));
  const y = 64;
  const svg = `${svgOpen(W, H, `分散の比の95%区間 ${lo.toFixed(2)} から ${hi.toFixed(1)}。1 の線をまたがない`)}
    <line x1="${f1(X(1))}" y1="20" x2="${f1(X(1))}" y2="${P.Y(0)}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" />
    ${halo(X(1) - 4, 30, '1＝等分散', ROSE, { anchor: 'end', bold: true })}
    <line x1="${f1(X(lo))}" y1="${y}" x2="${f1(X(hi))}" y2="${y}" stroke="${INDIGO}" stroke-width="4" stroke-linecap="round" />
    <circle cx="${f1(X(4))}" cy="${y}" r="4" fill="#fff" stroke="${INDIGO}" stroke-width="2" />
    ${halo(X(lo), y - 12, `4.0/3.12 ＝ ${lo.toFixed(2)}`, INDIGO, { anchor: 'start', size: 12 })}
    ${halo(X(hi), y + 22, `4.0/0.265 ＝ ${hi.toFixed(1)}`, INDIGO, { anchor: 'end', size: 12 })}
    <line x1="16" y1="${P.Y(0)}" x2="328" y2="${P.Y(0)}" stroke="${SLATE}" />
    ${[0.5, 1, 2, 5, 10, 20].map((v) => `<text x="${f1(X(v))}" y="${P.Y(0) + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝分散の比 σA²/σB²（対数目盛）、○＝4.0' }])}
  </svg>`;
  const cap = `区間は1をまたがず、すべて1より右にあります。両側5%の F 検定で棄却することと同じです。`;
  return fig(svg, cap);
}

// ============ 1.18d（12-11）：2段の選び方（×）と、はじめからウェルチ（○） ============
function varPretest(): string {
  const W = 344, H = 190;
  const box = (x: number, y: number, w: number, s: string, c: string) => `<rect x="${x}" y="${y}" width="${w}" height="28" rx="6" fill="#fff" stroke="${c}" stroke-width="1.6" />${halo(x + w / 2, y + 19, s, c, { anchor: 'middle', size: 12 })}`;
  const arrow = (x1: number, y1: number, x2: number, y2: number) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${SLATE}" stroke-width="1.4" marker-end="url(#ar-vp)" />`;
  const svg = `${svgOpen(W, H, '勧めない：等分散の F 検定で棄却しなければプール、棄却すればウェルチ。勧める：はじめからウェルチの t 検定')}
    <defs><marker id="ar-vp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${SLATE}" /></marker></defs>
    ${halo(14, 18, '× 勧めない（2段）', ROSE, { bold: true })}
    ${box(14, 28, 130, '等分散の F 検定', SLATE)}
    ${arrow(144, 36, 196, 36)}${arrow(144, 50, 196, 82)}
    ${box(200, 24, 130, '棄却しない→プール', AMBER)}
    ${box(200, 70, 130, '棄却する→ウェルチ', INDIGO)}
    ${halo(14, 112, '全体の有意水準が5%からずれる', ROSE, { size: 12 })}
    ${halo(14, 140, '○ 勧める', TEAL, { bold: true })}
    ${box(14, 150, 316, 'はじめからウェルチの t 検定', TEAL)}
  </svg>`;
  const cap = `F 検定で棄却されないことは、分散が等しい証明になりません。分散が等しいか分からないときは、はじめからウェルチの t 検定を使います。`;
  return fig(svg, cap);
}

// ============ 3.3b：相関0.8の2変量正規分布の上で、メトロポリス法とギブスサンプリングの経路 ============
// 経路は本文と同じ値（固定の乱数から作り、小数2桁に丸めたもの）。メトロポリス法は歩幅0.5で60歩のうち37回移る、移動回数が中央値の経路（12-01 に作り直し）
const MC_MH: number[][] = [[-2,2],[-2,2],[-2,2],[-1.95,1.72],[-1.95,1.72],[-1.75,1.49],[-1.85,1.18],[-1.85,1.18],[-1.85,1.18],[-1.85,1.18],[-1.85,1.18],[-1.95,0.83],[-1.96,0.43],[-2.15,-0.12],[-2.15,-0.12],[-1.72,-0.55],[-1.46,-1.36],[-0.91,-1.73],[-0.91,-1.73],[-1.05,-1.74],[-1.06,-1.59],[-1.06,-1.59],[-1.27,-2.09],[-0.78,-1.52],[-0.78,-1.52],[-1.03,-1.65],[-0.46,-1.9],[-0.51,-1.19],[-0.53,-0.36],[-0.74,-0.29],[-0.74,-0.29],[-0.74,-0.29],[-0.74,-0.29],[-0.74,-0.29],[-0.74,-0.29],[-0.17,-0.32],[-0.02,0.03],[-0.37,0.19],[-0.53,0],[-0.53,0],[-0.41,-0.18],[0.48,0.72],[0.13,1.02],[0.13,1.02],[0.13,1.02],[0.29,1.31],[0.45,0.89],[1,0.64],[0.79,0.97],[0.79,0.97],[0.65,1.05],[1.04,0.77],[1.17,0.6],[1.29,1.02],[1.16,0.03],[1.16,0.03],[1.16,0.03],[0.84,0.9],[0.38,0.63],[0.38,0.63],[0.78,0.29]];
const MC_GB: number[][] = [[-2,2],[1.21,2],[1.21,0.86],[1.69,0.86],[1.69,1.75],[0.42,1.75],[0.42,0.33],[-0.11,0.33],[-0.11,0],[-0.96,0],[-0.96,-0.62],[-0.35,-0.62],[-0.35,0.67],[0.73,0.67],[0.73,0.89],[-0.18,0.89],[-0.18,1.21],[-0.18,1.21],[-0.18,0.52],[0.22,0.52],[0.22,-0.35],[-0.67,-0.35],[-0.67,-0.94],[-0.52,-0.94],[-0.52,-0.48],[0.51,-0.48],[0.51,-0.69],[-0.55,-0.69],[-0.55,-0.98],[-0.32,-0.98],[-0.32,-1.53]];
function mcPlane(title: string, pts: number[][], color: string, aria: string, cap: string, stair: boolean): string {
  const W = 344, H = 318;
  const P0 = { x0: 52, y0: 16, w: 250, h: 250, xMin: -3, xMax: 3, yMin: -3, yMax: 3 };
  const pl = plane(P0);
  const ell = (c: number) => {
    const p: string[] = [];
    for (let i = 0; i <= 72; i++) {
      const t = (2 * Math.PI * i) / 72, a = Math.sqrt(c * 1.8) * Math.cos(t), b = Math.sqrt(c * 0.2) * Math.sin(t);
      p.push(`${f1(pl.X((a + b) / Math.SQRT2))},${f1(pl.Y((a - b) / Math.SQRT2))}`);
    }
    return `<polygon points="${p.join(' ')}" fill="${SLATE}" fill-opacity="0.08" stroke="${SLATE}" stroke-width="1" />`;
  };
  const line = pts.map((q) => `${f1(pl.X(q[0]))},${f1(pl.Y(q[1]))}`).join(' ');
  const dots = stair ? pts.filter((_, i) => i % 2 === 0) : pts;
  const svg = `${svgOpen(W, H, aria)}
    ${pl.yTicks([-2, 0, 2])}${ell(5.991)}${ell(1.386)}
    <polyline points="${line}" fill="none" stroke="${color}" stroke-width="1.4" stroke-opacity="0.85" />
    ${dots.map((q) => `<circle cx="${f1(pl.X(q[0]))}" cy="${f1(pl.Y(q[1]))}" r="2.6" fill="${color}" />`).join('')}
    <circle cx="${f1(pl.X(-2))}" cy="${f1(pl.Y(2))}" r="5" fill="none" stroke="${ROSE}" stroke-width="2" />
    ${halo(pl.X(-2) + 8, pl.Y(2) - 8, '出発点 (−2, 2)', ROSE, { bold: true })}
    ${pl.xAxis([-2, 0, 2])}
    <text x="${P0.x0 + P0.w / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${title}</text>
    <text x="14" y="${P0.y0 + P0.h / 2}" text-anchor="middle" font-size="12.4" fill="${SLATE}" transform="rotate(-90 14 ${P0.y0 + P0.h / 2})">θ₂</text>
  </svg>`;
  return fig(svg, cap);
}
function mhPath(): string {
  let moved = 0;
  for (let i = 1; i < MC_MH.length; i++) if (MC_MH[i][0] !== MC_MH[i - 1][0] || MC_MH[i][1] !== MC_MH[i - 1][1]) moved++;
  return mcPlane('横軸 θ₁：メトロポリス法の60歩', MC_MH, INDIGO,
    '相関0.8の2変量正規分布の等高線の上に、出発点(−2,2)からのメトロポリス法60歩の経路。左上から中心へ向かい、右下の方へ広がる',
    `灰色の楕円は事後分布の内側50%と95%の範囲です。60歩のうち移ったのは${moved}回で、残りは候補を断ってその場にとどまりました。初めの15歩ほどは、外れの出発点から95%の楕円に入るまでの道のりです。`, false);
}
function gibbsPath(): string {
  return mcPlane('横軸 θ₁：ギブスサンプリングの15巡', MC_GB, TEAL,
    '相関0.8の2変量正規分布の等高線の上に、出発点(−2,2)からのギブスサンプリング15巡の経路。横と縦に交互に動く階段状の線',
    '横に動くのが θ₁ を、縦に動くのが θ₂ を引き直した1回です。最初の横の1歩で、出発点から θ₁ = 1.21 へ一気に移っています。', true);
}

// ============ 1.20e 節1：短くなった時間 d を数直線に置き、絶対値の順位を添える（40 は軸を切って右端に） ============
const RK_D = [3, 5, -1, 4, 7, 2, 40, 6];
function signedRank(): string {
  const W = 344, H = 172, x0 = 26, base = 92;
  const X = (v: number) => (v <= 10 ? x0 + ((v + 4) / 14) * 228 : x0 + 290);
  const sorted = [...RK_D].sort((a, b) => Math.abs(a) - Math.abs(b));
  const rank = (v: number) => sorted.indexOf(v) + 1;
  const tMinus = RK_D.filter((v) => v < 0).reduce((a, v) => a + rank(v), 0);
  const brk = x0 + 254;
  const svg = `${svgOpen(W, H, '短くなった時間8人分を数直線に置いた図。マイナスは−1の1人だけで順位1。40分は右端に離れているが順位は8')}
    <line x1="${x0}" y1="${base}" x2="${brk - 6}" y2="${base}" stroke="${SLATE}" />
    <line x1="${brk + 6}" y1="${base}" x2="${x0 + 304}" y2="${base}" stroke="${SLATE}" />
    <text x="${brk}" y="${base + 5}" text-anchor="middle" font-size="13.2" fill="${SLATE}">≈</text>
    <line x1="${f1(X(0))}" y1="${base - 40}" x2="${f1(X(0))}" y2="${base + 6}" stroke="${SLATE}" stroke-dasharray="3 2" />
    ${[-4, -2, 0, 2, 4, 6, 8, 10, 40].map((t) => `<text x="${f1(X(t))}" y="${base + 20}" text-anchor="middle" font-size="12" fill="${SLATE}">${t < 0 ? '−' + -t : t}</text>`).join('')}
    ${RK_D.map((v) => `<circle cx="${f1(X(v))}" cy="${base - 8}" r="5" fill="${v < 0 ? ROSE : INDIGO}" />
      <text x="${f1(X(v))}" y="${base - 20}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${v < 0 ? ROSE : INDIGO}">${rank(v)}</text>`).join('')}
    <text x="${f1(X(0) - 4)}" y="${base - 46}" text-anchor="end" font-size="12.4" fill="${ROSE}">長くなった</text>
    <text x="${f1(X(0) + 4)}" y="${base - 46}" font-size="12.4" fill="${INDIGO}">短くなった</text>
    ${footLines(W, H, [{ s: '横軸＝短くなった時間 d（分）、点の上の数字＝|d| の順位' }, { s: `赤の順位の和 T₋ = ${tMinus}、青の順位の和 T₊ = ${36 - tMinus}` }])}
  </svg>`;
  const cap = `40分は数直線では遠く離れていますが、順位は8で、7分の人の次にすぎません。`;
  return fig(svg, cap);
}

// ============ 1.20e 節2：15人の作業時間を手順ごとの段に置き、全体での順位を添える ============
function kwRanks(): string {
  const W = 344, H = 236, x0 = 30, x1 = 330;
  const G = [{ n: 'A', v: [12, 14, 15, 17, 20], c: INDIGO }, { n: 'B', v: [16, 19, 21, 23, 24], c: AMBER }, { n: 'C', v: [22, 25, 26, 28, 40], c: ROSE }];
  const all = G.flatMap((g) => g.v).sort((a, b) => a - b);
  const X = (v: number) => x0 + ((v - 10) / 32) * (x1 - x0);
  const rows = G.map((g, i) => {
    const y = 50 + i * 54;
    const ranks = g.v.map((v) => all.indexOf(v) + 1);
    const mean = ranks.reduce((a, r) => a + r, 0) / ranks.length;
    return `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${SLATE}" stroke-opacity="0.25" />
      <text x="${x0 - 10}" y="${y + 5}" text-anchor="end" font-size="13.2" font-weight="700" fill="${g.c}">${g.n}</text>
      ${g.v.map((v, k) => `<circle cx="${f1(X(v))}" cy="${y}" r="5" fill="${g.c}" />
        <text x="${f1(X(v))}" y="${k % 2 === 0 ? y - 10 : y + 20}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${g.c}">${ranks[k]}</text>`).join('')}
      ${halo(i === 2 ? X(34) : X(v0(g.v)) , y + 5, `順位の平均 ${num(mean)}`, g.c, { anchor: i === 2 ? 'middle' : 'start' })}`;
  }).join('');
  function v0(v: number[]) { return v[v.length - 1] + 2; }
  const svg = `${svgOpen(W, H, '3つの手順の作業時間を段に分けて数直線に置き、15人の中での順位を添えた図。A は1〜7位、B は4〜11位、C は9〜15位で、順位の平均は3.6、7.8、12.6')}
    ${rows}
    <line x1="${x0}" y1="${H - 50}" x2="${x1}" y2="${H - 50}" stroke="${SLATE}" />
    ${[10, 20, 30, 40].map((t) => `<text x="${f1(X(t))}" y="${H - 34}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝作業時間（分）、点の上下の数字＝15人の中の順位' }])}
  </svg>`;
  const cap = `A は短い方に、C は長い方に固まっています。`;
  return fig(svg, cap);
}

// ============ 1.20e 節3：経験年数と作業時間の散布図（減り方が鈍る曲がった関係。同じ向きの1組を強調） ============
function rankScatter(): string {
  const W = 344, H = 262;
  const xs = [1, 2, 3, 5, 8, 12], ys = [30, 24, 25, 20, 19, 18];
  const pl = plane({ x0: 44, y0: 24, w: 284, h: 170, xMin: 0, xMax: 13, yMin: 15, yMax: 32 });
  const sorted = [...ys].sort((a, b) => a - b);
  const svg = `${svgOpen(W, H, '経験年数と作業時間の散布図。経験が長いほど時間は短いが、減り方は初めに大きく後で小さい。2年と3年の2人だけは経験の長い方が時間も長い')}
    ${pl.yTicks([15, 20, 25, 30])}
    <line x1="${f1(pl.X(2))}" y1="${f1(pl.Y(24))}" x2="${f1(pl.X(3))}" y2="${f1(pl.Y(25))}" stroke="${AMBER}" stroke-width="3" />
    ${xs.map((x, i) => `<circle cx="${f1(pl.X(x))}" cy="${f1(pl.Y(ys[i]))}" r="4.5" fill="${INDIGO}" />
      ${halo(pl.X(x) + 7, pl.Y(ys[i]) + (x === 2 ? 18 : -7), `${sorted.indexOf(ys[i]) + 1}位`, INDIGO)}`).join('')}
    ${halo(pl.X(3.4), pl.Y(27.6), '2年と3年は同じ向き', '#b45309')}
    ${pl.xAxis([0, 2, 4, 6, 8, 10, 12])}
    ${footLines(W, H, [{ s: '横軸＝経験年数、縦軸＝作業時間（分）' }, { s: '点の横＝時間の順位（短い順）' }])}
  </svg>`;
  const cap = `線で結んだ2年と3年の2人だけは、経験の長い方が時間も長くなっています。`;
  return fig(svg, cap);
}

// ============ 2.1e：週末・イベントなしの日の式に、平均の売上の信頼区間（細い帯）と予測区間（広い帯） ============
function predInterval(): string {
  const W = 350, H = 262;
  const pl = plane({ x0: 40, y0: 30, w: 296, h: 170, xMin: 14, xMax: 36, yMin: 17, yMax: 33 });
  const fit = (x: number) => 18.5 + 0.3 * x;           // 本文の式で、週末＝1・イベント＝0
  const s = 1.69, t = 2.056, se0 = 0.48, seb = 0.064;   // 本文の値（自由度26）。データの中心は25度
  const seFit = (x: number) => Math.sqrt(se0 ** 2 + (seb * (x - 25)) ** 2);
  const ci = (x: number) => t * seFit(x), pi = (x: number) => t * Math.sqrt(s ** 2 + seFit(x) ** 2);
  const band = (hw: (x: number) => number, color: string, op: number) => {
    const up: string[] = [], dn: string[] = [];
    for (let i = 0; i <= 60; i++) { const x = 15 + (20 * i) / 60; up.push(`${f1(pl.X(x))},${f1(pl.Y(fit(x) + hw(x)))}`); dn.unshift(`${f1(pl.X(x))},${f1(pl.Y(fit(x) - hw(x)))}`); }
    return `<polygon points="${[...up, ...dn].join(' ')}" fill="${color}" fill-opacity="${op}" />`;
  };
  // 週末・イベントなしの日（固定の乱れ）
  const xs = [17, 19, 20.5, 22, 23, 24.5, 26, 27.5, 29, 31, 33];
  const e = [1.2, -1.9, 0.8, 2.1, -0.6, -1.4, 1.6, -0.3, -2.2, 0.9, 1.1];
  const x0 = 25, y0 = fit(x0);
  const svg = `${svgOpen(W, H, '週末でイベントの無い日の売上の式に、平均の売上の95%信頼区間（細い帯）と1日の売上の95%予測区間（広い帯）を重ねた図。25度では予測26万円、平均の区間25.0〜27.0、予測区間22.4〜29.6')}
    ${pl.yTicks([20, 25, 30])}
    ${band(pi, AMBER, 0.22)}${band(ci, INDIGO, 0.35)}
    ${pl.line(fit, INDIGO, 2, 15, 35)}
    ${xs.map((x, i) => `<circle cx="${f1(pl.X(x))}" cy="${f1(pl.Y(fit(x) + e[i]))}" r="3" fill="${INK}" />`).join('')}
    <line x1="${f1(pl.X(x0))}" y1="${f1(pl.Y(y0 + pi(x0)))}" x2="${f1(pl.X(x0))}" y2="${f1(pl.Y(y0 - pi(x0)))}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="3 2" />
    <circle cx="${f1(pl.X(x0))}" cy="${f1(pl.Y(y0))}" r="4" fill="${ROSE}" />
    ${halo(pl.X(x0) + 6, pl.Y(y0 + pi(x0)) - 4, '25度：26万円', ROSE, { bold: true })}
    ${halo(pl.X(15), pl.Y(32.2), '広い帯＝1日の売上の予測区間', '#b45309')}
    ${halo(pl.X(35), pl.Y(17.8), '細い帯＝平均の売上の信頼区間', INDIGO, { anchor: 'end' })}
    ${pl.xAxis([15, 20, 25, 30, 35], 25)}
    ${footLines(W, H, [{ s: '横軸＝気温（度）、縦軸＝売上（万円）' }, { s: '週末でイベントのない日（点はその日の売上）' }])}
  </svg>`;
  const cap = `細い帯は、その気温の日の平均の売上の95%信頼区間です。広い帯は、1日の売上の95%予測区間で、点のほとんどがこの中に入ります。25度はデータの中心で、細い帯はここがいちばん細くなります。`;
  return fig(svg, cap);
}

// ============ 2.1e 共通：t 分布の上側の点（コーニッシュ・フィッシャー展開。ν≥10 で誤差 0.001 未満） ============
function tQuant975(nu: number): number {
  const z = 1.959964;
  return z + (z ** 3 + z) / (4 * nu) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * nu ** 2) + (3 * z ** 7 + 19 * z ** 5 + 17 * z ** 3 - 15 * z) / (384 * nu ** 3);
}
// 2.1e 用の決まった乱数（毎回同じ図になるように）
function seededNormals(seed: number, n: number): number[] {
  let s = seed >>> 0;
  const u = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
  const out: number[] = [];
  while (out.length < n) { const a = u(), b = u(); out.push(Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b)); }
  return out;
}

// ============ 2.1e 節1：残差と ±s の帯（30日分。残差平方和 74.3 にそろえた模擬の点） ============
function residBand(): string {
  const W = 344, H = 244, s = Math.sqrt(74.3 / 26);
  const P = plane({ x0: 40, y0: 24, w: 252, h: 160, xMin: 18, xMax: 34, yMin: -4.5, yMax: 4.5 });
  const z = seededNormals(21, 30);
  const m = z.reduce((a, v) => a + v, 0) / 30;
  const c = z.map((v) => v - m);
  const k = Math.sqrt(74.3 / c.reduce((a, v) => a + v * v, 0));
  const r = c.map((v) => v * k);
  const yhat = seededNormals(7, 30).map((v) => 26 + 3.2 * v).map((v) => Math.max(19, Math.min(33, v)));
  const inside = r.filter((v) => Math.abs(v) <= s).length;
  const svg = `${svgOpen(W, H, `30日分の残差を予測値に対して描いた図。0の線の上下に ±${f2(s)} の帯があり、${inside}点が帯の中`)}
    <rect x="${P.X(18)}" y="${f1(P.Y(s))}" width="${P.X(34) - P.X(18)}" height="${f1(P.Y(-s) - P.Y(s))}" fill="${INDIGO}" fill-opacity="0.13" />
    ${P.yTicks([-4, -2, 0, 2, 4])}
    <line x1="${P.X(18)}" y1="${f1(P.Y(0))}" x2="${P.X(34)}" y2="${f1(P.Y(0))}" stroke="${INK}" stroke-width="1.2" />
    ${r.map((v, i) => `<circle cx="${f1(P.X(yhat[i]))}" cy="${f1(P.Y(v))}" r="3" fill="${Math.abs(v) <= s ? INK : ROSE}" />`).join('')}
    <text x="296" y="${f1(P.Y(s) + 4)}" font-size="12.4" font-weight="700" fill="${INDIGO}">＋${f2(s)}</text>
    <text x="296" y="${f1(P.Y(-s) + 4)}" font-size="12.4" font-weight="700" fill="${INDIGO}">−${f2(s)}</text><text x="296" y="${f1(P.Y(0) + 4)}" font-size="12.4" fill="${INDIGO}">±s</text>
    ${halo(P.X(18.2), P.Y(4.1), `帯の中 ${inside}点・外 ${30 - inside}点（赤）`, INK)}
    ${P.xAxis([18, 22, 26, 30, 34])}
    ${footLines(W, H, [{ s: '横軸＝式の予測（万円）、縦軸＝残差（万円）' }, { s: '説明用の模擬データ30日（残差平方和 74.3）' }])}
  </svg>`;
  const cap = `点は1日ごとの残差（実際の売上−式の予測）です。多くの日が ±${f2(s)} 万円の帯に入ります。`;
  return fig(svg, cap);
}

// ============ 2.1e 節2：x の散らばりと傾きの揺れ（同じ誤差で、データを取り直した直線を20本ずつ） ============
function seSpread(): string {
  const W = 344, H = 384, s = 1.69, n = 10, reps = 20;
  const panel = (top: number, lo: number, hi: number, title: string, seed: number, color: string, id: string) => {
    const P = plane({ x0: 40, y0: top + 20, w: 292, h: 112, xMin: 12, xMax: 38, yMin: 16, yMax: 34 });
    // 範囲の外へ出る直線は端に止めず、枠で切る（張り付いて見えないように）
    const raw = (fn: (x: number) => number) => { const pts: string[] = []; for (let i = 0; i <= 40; i++) { const x = 12 + (26 * i) / 40; pts.push(`${f1(P.X(x))},${f1(top + 20 + 112 - ((fn(x) - 16) / 18) * 112)}`); } return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="1" />`; };
    const xs = Array.from({ length: n }, (_, i) => lo + ((hi - lo) * i) / (n - 1));
    const xb = xs.reduce((a, v) => a + v, 0) / n, sxx = xs.reduce((a, v) => a + (v - xb) ** 2, 0);
    const z = seededNormals(seed, n * reps);
    let lines = '';
    for (let r = 0; r < reps; r++) {
      const ys = xs.map((x, i) => 18.5 + 0.3 * x + s * z[r * n + i]);
      const yb = ys.reduce((a, v) => a + v, 0) / n;
      const b1 = xs.reduce((a, x, i) => a + (x - xb) * (ys[i] - yb), 0) / sxx;
      lines += raw((x) => yb + b1 * (x - xb));
    }
    const se = s / Math.sqrt(sxx);
    return `<text x="4" y="${top + 12}" font-size="12.4" font-weight="700" fill="${color}">${title}：傾きの標準誤差 ${f2(se)}</text>
      <rect x="${f1(P.X(lo))}" y="${top + 20}" width="${f1(P.X(hi) - P.X(lo))}" height="112" fill="${color}" fill-opacity="0.08" />
      ${P.yTicks([20, 25, 30])}
      <clipPath id="${id}"><rect x="40" y="${top + 20}" width="292" height="112" /></clipPath><g stroke-opacity="0.55" clip-path="url(#${id})">${lines}</g>
      ${P.line((x) => 18.5 + 0.3 * x, INK, 2, 12, 38, '5 3')}
      ${P.xAxis([15, 20, 25, 30, 35])}`;
  };
  const svg = `${svgOpen(W, H, 'x が22〜28度に集まったデータと、15〜35度に広がったデータで、取り直した直線を20本ずつ重ねた図。狭い方は扇形に大きく開き、広い方はほぼ重なる')}
    ${panel(0, 22, 28, '気温が22〜28度に集まる', 3, ROSE, 'clip-se-narrow')}
    ${panel(166, 15, 35, '気温が15〜35度に広がる', 3, INDIGO, 'clip-se-wide')}
    ${footLines(W, H, [{ s: '横軸＝気温（度）、縦軸＝売上（万円）' }, { s: '色の帯＝データの範囲、黒の点線＝本当の直線' }, { s: '各10日・誤差 s＝1.69 で20回作り直した' }])}
  </svg>`;
  const cap = `本文の30日とは別に、10日ずつ作り直した例です。誤差の大きさが同じでも、気温が狭い範囲に集まると、データを取り直すたびに直線の傾きが大きく変わります。広く散らばっていれば、傾きはほとんど変わりません。`;
  return fig(svg, cap);
}

// ============ 2.1e 節2：t(26) と係数の t（±2.056 の外が棄却域） ============
function coefT(): string {
  const W = 344, H = 250, c = 2.056;
  const b: Box = { x: 14, y: 44, w: 316, h: 140, xMin: -3.5, xMax: 5.5, yMax: 0.42 };
  const f = tPdf(26);
  const mark = (v: number, color: string, lab: string, dy: number, anchor: 'start' | 'end' | 'middle') =>
    `<line x1="${f1(PX(b, v))}" y1="${b.y - 2 + dy}" x2="${f1(PX(b, v))}" y2="${b.y + b.h}" stroke="${color}" stroke-width="2" />${halo(PX(b, v) + (anchor === 'end' ? -3 : anchor === 'start' ? 3 : 0), b.y - 6 + dy, lab, color, { anchor, bold: true })}`;
  const svg = `${svgOpen(W, H, '自由度26のt分布。±2.056より外を棄却域として塗り、気温4.69と週末4.86は外、イベント2.02は境のすぐ内側')}
    ${area(b, f, -3.5, -c, ROSE, 0.35)}${area(b, f, c, 5.5, ROSE, 0.35)}
    ${curve(b, f, INDIGO, -3.5, 5.5, 2.2)}
    <line x1="${f1(PX(b, -c))}" y1="${b.y + 40}" x2="${f1(PX(b, -c))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="3 3" />
    <line x1="${f1(PX(b, c))}" y1="${b.y + 40}" x2="${f1(PX(b, c))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="3 3" />
    ${mark(2.02, AMBER, 'イベント 2.02＜2.056', 100, 'end')}
    ${mark(4.69, TEAL, '気温 4.69', 0, 'end')}
    ${mark(4.86, TEAL, '週末 4.86', 22, 'end').replace(/<text x="[\d.]+"/, `<text x="${f1(PX(b, 4.69) - 3)}"`)}
    ${halo(PX(b, -c) - 3, PY(b, 0.06), '2.5%', ROSE, { anchor: 'end', bold: true })}
    ${halo(PX(b, 3.15), PY(b, 0.06), '2.5%', ROSE, { anchor: 'middle', bold: true })}
    ${axes(b, [-2.056, 0, 2.056, 4])}
    ${footLines(W, H, [{ s: 'H₀（係数＝0）のもとでの t の分布：t(26)' }, { s: '赤＝棄却域（外に出たら H₀ を棄却）' }])}
  </svg>`;
  const cap = `赤い棄却域に落ちたのは気温と週末の t で、イベントの 2.02 は境の 2.056 のわずかに内側です。`;
  return fig(svg, cap);
}

// ============ 2.1e 節2：係数の95%信頼区間と0の位置 ============
function coefCI(): string {
  const W = 344, H = 262, t = 2.056;
  const rows = [
    { name: '気温', est: 0.3, se: 0.064, lo: -0.1, hi: 0.5, ticks: [0, 0.2, 0.4], unit: '1度あたり' },
    { name: '週末', est: 3.5, se: 0.72, lo: -1, hi: 5.5, ticks: [0, 2, 4], unit: '上乗せ' },
    { name: 'イベント', est: 2.1, se: 1.04, lo: -1, hi: 5.5, ticks: [0, 2, 4], unit: '上乗せ' },
  ];
  const x0 = 84, w = 248;
  const body = rows.map((r, i) => {
    const top = 14 + i * 72, y = top + 26;
    const X = (v: number) => x0 + ((v - r.lo) / (r.hi - r.lo)) * w;
    const a = r.est - t * r.se, z = r.est + t * r.se, hit = a <= 0;
    const col = hit ? AMBER : TEAL;
    return `<text x="4" y="${y + 4}" font-size="12.4" font-weight="700" fill="${INK}">${r.name}</text>
      <text x="4" y="${y + 20}" font-size="11" fill="${SLATE}">${r.unit}</text>
      <line x1="${x0}" y1="${y + 18}" x2="${x0 + w}" y2="${y + 18}" stroke="${SLATE}" />
      ${r.ticks.map((v) => `<text x="${f1(X(v))}" y="${y + 32}" text-anchor="middle" font-size="12" fill="${v === 0 ? ROSE : SLATE}">${v}</text>`).join('')}
      <line x1="${f1(X(0))}" y1="${top + 4}" x2="${f1(X(0))}" y2="${y + 18}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
      <line x1="${f1(X(a))}" y1="${y}" x2="${f1(X(z))}" y2="${y}" stroke="${col}" stroke-width="5" stroke-linecap="round" />
      <circle cx="${f1(X(r.est))}" cy="${y}" r="4.5" fill="#fff" stroke="${col}" stroke-width="2" />
      ${halo(X(a) + (a < 0 ? -4 : 0), y - 9, a < 0 ? '−' + f2(-a) : f2(a), col, { anchor: a < 0 ? 'end' : 'middle' })}${halo(X(z), y - 9, f2(z), col, { anchor: 'middle' })}`;
  }).join('');
  const svg = `${svgOpen(W, H, '係数の95%信頼区間。気温0.17〜0.43、週末2.02〜4.98は0を含まず、イベント−0.04〜4.24は0をわずかに含む')}
    ${body}
    ${footLines(W, H, [{ s: '白丸＝係数、棒＝95%信頼区間、赤の点線＝0' }, { s: '行ごとに目盛りが違う（単位は万円）', color: SLATE }])}
  </svg>`;
  const cap = `気温と週末の区間は0より右にあり、イベントの区間だけが0をわずかに含みます。`;
  return fig(svg, cap);
}

// ============ 2.1e 節3：F(3,26) と回帰全体の F＝23.6 ============
function regF(): string {
  const W = 344, H = 230, c = 2.975;
  const b: Box = { x: 14, y: 30, w: 300, h: 140, xMin: 0, xMax: 6, yMax: 0.75 };
  const f = fPdf(3, 26);
  const svg = `${svgOpen(W, H, '自由度3と26のF分布。2.975より右の5%を塗り、観測したF＝23.6はずっと右（図の外）')}
    ${area(b, f, c, 6, ROSE, 0.4)}${curve(b, f, INDIGO, 0, 6, 2.2)}
    <line x1="${f1(PX(b, c))}" y1="${b.y + 30}" x2="${f1(PX(b, c))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="3 3" />
    ${halo(PX(b, c) + 3, b.y + 42, '5%の点 2.975', SLATE)}
    ${halo(PX(b, 3.6), PY(b, 0.08), '5%', ROSE, { bold: true })}
    <line x1="${f1(PX(b, 4.6))}" y1="${b.y + 6}" x2="${f1(PX(b, 6) + 22)}" y2="${b.y + 6}" stroke="${ROSE}" stroke-width="2" />
    <polygon points="${f1(PX(b, 6) + 26)},${b.y + 6} ${f1(PX(b, 6) + 18)},${b.y + 1} ${f1(PX(b, 6) + 18)},${b.y + 11}" fill="${ROSE}" />
    ${halo(PX(b, 6) + 26, b.y + 24, 'F＝23.6 は', ROSE, { anchor: 'end', bold: true })}
    ${halo(PX(b, 6) + 26, b.y + 40, 'ずっと右', ROSE, { anchor: 'end', bold: true })}
    ${axes(b, [0, 1, 2, 3, 4, 5, 6])}
    ${footLines(W, H, [{ s: 'H₀（係数がどれも0）のもとでの F の分布：F(3, 26)' }])}
  </svg>`;
  const cap = `係数がどれも0なら、F はたいてい 0〜3 に収まります。`;
  return fig(svg, cap);
}

// ============ 2.1e 節4：データを増やしたときの2つの区間の半幅 ============
function predByN(): string {
  const W = 344, H = 262, s = 1.69, se30 = 0.48;
  const P = plane({ x0: 40, y0: 24, w: 290, h: 170, xMin: 1, xMax: 3, yMin: 0, yMax: 4.5 });
  const ci = (n: number) => tQuant975(n - 4) * se30 * Math.sqrt(30 / n);
  const pi = (n: number) => tQuant975(n - 4) * Math.sqrt(s * s + se30 * se30 * 30 / n);
  const lim = 1.96 * s;
  const L = (fn: (n: number) => number) => (u: number) => fn(10 ** u);
  const svg = `${svgOpen(W, H, `データの数を10から1000に増やしたときの区間の半幅。平均の売上の信頼区間は30日で${f2(ci(30))}から0へ下がり、予測区間は30日で${f2(pi(30))}、${f2(lim)}の線で止まる`)}
    ${P.yTicks([0, 1, 2, 3, 4])}
    <line x1="${P.X(1)}" y1="${f1(P.Y(lim))}" x2="${P.X(3)}" y2="${f1(P.Y(lim))}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="5 3" />
    ${P.line(L(pi), AMBER, 2.6, Math.log10(12), 3)}
    ${P.line(L(ci), INDIGO, 2.6, Math.log10(12), 3)}
    <circle cx="${f1(P.X(Math.log10(30)))}" cy="${f1(P.Y(pi(30)))}" r="4.5" fill="${AMBER}" />
    <circle cx="${f1(P.X(Math.log10(30)))}" cy="${f1(P.Y(ci(30)))}" r="4.5" fill="${INDIGO}" />
    ${halo(P.X(Math.log10(30)) + 7, P.Y(pi(30)) - 8, `30日：±${f2(pi(30))}`, '#b45309', { bold: true })}
    ${halo(P.X(Math.log10(30)) + 7, P.Y(ci(30)) - 8, `30日：±${f2(ci(30))}`, INDIGO, { bold: true })}
    ${halo(P.X(3) - 2, P.Y(lim) + 16, `1.96×1.69＝${f2(lim)} で止まる`, SLATE, { anchor: 'end' })}
    ${halo(P.X(3) - 2, P.Y(pi(1000)) - 8, '予測区間', '#b45309', { anchor: 'end', bold: true })}
    ${halo(P.X(3) - 2, P.Y(ci(1000)) - 18, '平均の売上の信頼区間 → 0', INDIGO, { anchor: 'end', bold: true })}
    <line x1="40" y1="194" x2="330" y2="194" stroke="${SLATE}" />
    ${[10, 30, 100, 300, 1000].map((v) => `<text x="${f1(P.X(Math.log10(v)))}" y="209" text-anchor="middle" font-size="12" fill="${v === 30 ? ROSE : SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝データの日数（目盛りは対数）、縦軸＝半幅（万円）' }, { s: '明日と同じ条件（25度・週末・イベントなし）' }])}
  </svg>`;
  const cap = `同じ条件のデータを増やすと、平均の売上の信頼区間（藍）は0へ縮み続けます。予測区間（橙）は点線の ±${f2(lim)} より狭くなりません。`;
  return fig(svg, cap);
}

// ============ 2.1e 節3：1日のずれを「説明できた分」と「残差」に分け、平方和を自由度で割って F へ ============
function regSSSplit(): string {
  const W = 344, H = 360;
  const P = plane({ x0: 40, y0: 22, w: 140, h: 150, xMin: 14, xMax: 36, yMin: 18, yMax: 34 });
  const ybar = 25.6, fit = (x: number) => 18.5 + 0.3 * x - 0.5, x1 = 32, y1 = 31.6;
  const yh = fit(x1);
  const left = `${P.yTicks([20, 25, 30])}
    <line x1="${P.X(14)}" y1="${f1(P.Y(ybar))}" x2="${P.X(36)}" y2="${f1(P.Y(ybar))}" stroke="${SLATE}" stroke-dasharray="4 3" />
    ${P.line(fit, INDIGO, 2, 14, 36)}
    <line x1="${f1(P.X(x1) + 4)}" y1="${f1(P.Y(ybar))}" x2="${f1(P.X(x1) + 4)}" y2="${f1(P.Y(yh))}" stroke="${TEAL}" stroke-width="4" />
    <line x1="${f1(P.X(x1) + 4)}" y1="${f1(P.Y(yh))}" x2="${f1(P.X(x1) + 4)}" y2="${f1(P.Y(y1))}" stroke="${ROSE}" stroke-width="4" />
    <circle cx="${f1(P.X(x1))}" cy="${f1(P.Y(y1))}" r="4" fill="${INK}" />
    ${halo(P.X(14.5), P.Y(ybar) - 5, '平均 ȳ', SLATE)}
    ${halo(P.X(20), P.Y(fit(20)) + 18, '式の予測 ŷ', INDIGO)}
    ${P.xAxis([15, 25, 35])}
    <text x="190" y="${f1(P.Y((y1 + yh) / 2) + 4)}" font-size="12.4" font-weight="700" fill="${ROSE}">y−ŷ：残差</text>
    <text x="190" y="${f1(P.Y((yh + ybar) / 2) + 4)}" font-size="12.4" font-weight="700" fill="${TEAL}">ŷ−ȳ：説明できた分</text>
    <text x="190" y="${f1(P.Y(ybar) + 30)}" font-size="12" fill="${SLATE}">1日のずれ y−ȳ ＝ 2本の和</text>
    <text x="190" y="${f1(P.Y(ybar) + 46)}" font-size="12" fill="${SLATE}">30日分を2乗して足す ↓</text>`;
  const bx = 8, bw = 328, by = 222, tot = 276.7, reg = 202.4;
  const wr = (bw * reg) / tot;
  const bar = `<text x="${bx}" y="${by - 8}" font-size="12.4" font-weight="700" fill="${INK}">総平方和 276.7（自由度 29）</text>
    <rect x="${bx}" y="${by}" width="${f1(wr)}" height="26" fill="${TEAL}" fill-opacity="0.75" />
    <rect x="${f1(bx + wr)}" y="${by}" width="${f1(bw - wr)}" height="26" fill="${ROSE}" fill-opacity="0.75" />
    <text x="${f1(bx + wr / 2)}" y="${by + 18}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">回帰 202.4（73%）</text>
    <text x="${f1(bx + wr + (bw - wr) / 2)}" y="${by + 18}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">残差 74.3</text>
    <text x="${f1(bx + wr / 2)}" y="${by + 46}" text-anchor="middle" font-size="12.4" fill="${TEAL}">÷ 自由度 3 ＝ 67.5</text>
    <text x="${f1(bx + wr + (bw - wr) / 2)}" y="${by + 46}" text-anchor="middle" font-size="12.4" fill="${ROSE}">÷ 26 ＝ 2.858</text>
    <text x="${W / 2}" y="${by + 72}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">F ＝ 67.5 ÷ 2.858 ≈ 23.6</text>`;
  const svg = `${svgOpen(W, H, '上：1日の売上の平均からのずれを、式で説明できた分と残差の2本に分ける図。下：総平方和276.7を回帰202.4と残差74.3に分け、自由度3と26で割って67.5と2.858、比がF＝23.6')}
    ${left}${bar}
    ${footLines(W, H, [{ s: '上の横軸＝気温（度）、縦軸＝売上（万円）' }])}
  </svg>`;
  const cap = `1日ごとの平均からのずれは、式で説明できた分（緑）と残差（赤）の和です。30日分を2乗して足すと、総平方和が回帰と残差に分かれます。`;
  return fig(svg, cap);
}

// ============ 2.1e 節3：1つの係数の部分 F は t の2乗（t(26) の両側と F(1,26) の右側が対応） ============
function partialFt(): string {
  const W = 344, H = 344, c = 2.056, c2 = c * c;
  const bt: Box = { x: 14, y: 34, w: 316, h: 90, xMin: -4, xMax: 4, yMax: 0.42 };
  const bf: Box = { x: 14, y: 210, w: 316, h: 90, xMin: 0, xMax: 8, yMax: 1.6 };
  const ft = tPdf(26), ff = fPdf(1, 26);
  const svg = `${svgOpen(W, H, '上：t(26) の ±2.056 の外とイベントの t＝2.02。下：F(1,26) の 4.23 より右とイベントの部分F＝4.08。2.02の2乗が4.08、2.056の2乗が4.23')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INDIGO}">t(26)：イベントの t ＝ 2.02、境 ±2.056</text>
    ${area(bt, ft, -4, -c, ROSE, 0.35)}${area(bt, ft, c, 4, ROSE, 0.35)}${curve(bt, ft, INDIGO, -4, 4, 2)}
    <line x1="${f1(PX(bt, 2.02))}" y1="${bt.y + 20}" x2="${f1(PX(bt, 2.02))}" y2="${bt.y + bt.h}" stroke="${AMBER}" stroke-width="2.2" />
    ${axes(bt, [-2.056, 0, 2.02])}
    <text x="4" y="${bf.y - 22}" font-size="12.4" font-weight="700" fill="${INDIGO}">F(1, 26)：部分 F ＝ 2.02² ≈ 4.08、境 2.056² ≈ ${f2(c2)}</text>
    ${area(bf, ff, c2, 8, ROSE, 0.35)}${curve(bf, ff, INDIGO, 0.08, 8, 2)}
    <line x1="${f1(PX(bf, 4.08))}" y1="${bf.y + 10}" x2="${f1(PX(bf, 4.08))}" y2="${bf.y + bf.h}" stroke="${AMBER}" stroke-width="2.2" />
    ${halo(PX(bf, c2) + 30, PY(bf, 0.12) - 4, '5%（2.5%×2）', ROSE, { bold: true })}
    <line x1="${f1(PX(bt, c))}" y1="${bt.y + 30}" x2="${f1(PX(bt, c))}" y2="${bt.y + bt.h}" stroke="${SLATE}" stroke-dasharray="3 3" />${halo(PX(bt, c) + 4, bt.y + 40, '2.056', SLATE)}
    <line x1="${f1(PX(bf, c2))}" y1="${bf.y + 20}" x2="${f1(PX(bf, c2))}" y2="${bf.y + bf.h}" stroke="${SLATE}" stroke-dasharray="3 3" />${halo(PX(bf, c2) + 4, bf.y + 30, f2(c2), SLATE)}
    ${axes(bf, [0, 2, 4.08, 6, 8])}
    <text x="${W / 2}" y="${bt.y + bt.h + 36}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${AMBER}">↓ t を2乗する（左右の裾が右に重なる）</text>
    ${footLines(W, H, [{ s: 'どちらもイベントは境のわずかに内側＝同じ結論' }])}
  </svg>`;
  const cap = `t を2乗すると、左右の裾（赤）が F(1, 26) の右の裾1つに重なります。イベントは t でも F でも境のわずかに内側です。`;
  return fig(svg, cap);
}

// ============ 2.1e 節4：予測区間の幅は2つの揺れを2乗して足す（直角三角形） ============
function predTriangle(): string {
  const W = 344, H = 250, se = 0.48, s = 1.69, t = 2.056, k = 80;
  const ox = 70, oy = 196;
  const hyp = Math.sqrt(se * se + s * s);
  const svg = `${svgOpen(W, H, `直角三角形。底辺0.48は係数の揺れ、高さ1.69は1日の誤差 s、斜辺は ${f2(hyp)}。2.056を掛けると平均の区間は ±0.99、予測区間は ±3.61`)}
    <polygon points="${ox},${oy} ${f1(ox + se * k)},${oy} ${ox},${f1(oy - s * k)}" fill="${AMBER}" fill-opacity="0.12" />
    <line x1="${ox}" y1="${oy}" x2="${f1(ox + se * k)}" y2="${oy}" stroke="${INDIGO}" stroke-width="5" />
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${f1(oy - s * k)}" stroke="${ROSE}" stroke-width="5" />
    <line x1="${f1(ox + se * k)}" y1="${oy}" x2="${ox}" y2="${f1(oy - s * k)}" stroke="${AMBER}" stroke-width="3" />
    <rect x="${ox}" y="${oy - 10}" width="10" height="10" fill="none" stroke="${SLATE}" />
    ${halo(ox + (se * k) / 2, oy + 18, '0.48', INDIGO, { anchor: 'middle', bold: true })}
    ${halo(ox - 8, oy - (s * k) / 2, '1.69', ROSE, { anchor: 'end', bold: true })}

    <text x="150" y="${oy - 92}" font-size="12.4" fill="${INDIGO}">底辺＝係数の揺れ</text>
    <text x="150" y="${oy - 76}" font-size="12.4" fill="${INDIGO}">×2.056 ＝ ±0.99（平均の区間）</text>
    <text x="150" y="${oy - 54}" font-size="12.4" fill="#b45309">斜辺＝√(0.48²＋1.69²) ≈ ${f2(hyp)}</text>
    <text x="150" y="${oy - 38}" font-size="12.4" fill="#b45309">×2.056 ＝ ±3.61（予測区間）</text>
    <text x="150" y="${oy - 16}" font-size="12.4" fill="${ROSE}">高さ＝1日の誤差 s（データを</text>
    <text x="150" y="${oy}" font-size="12.4" fill="${ROSE}">増やしても縮まない）</text>
    ${footLines(W, H, [{ s: '単位は万円。底辺は0.48、高さは1.69' }])}
  </svg>`;
  const cap = `2つの揺れは独立なので、分散（長さの2乗）を足します。斜辺の大部分は高さ 1.69 が占め、底辺 0.48 が0に縮んでも 1.69 は残ります。`;
  return fig(svg, cap);
}

// ============ 2.1e 節2：別の30日で求め直した気温の係数の散らばり（標準誤差 0.064） ============
function coefSampling(): string {
  const W = 344, H = 230, se = 0.064, est = 0.3, N = 200;
  const z = seededNormals(11, N);
  const xMin = -0.05, xMax = 0.55, x0 = 14, w = 316, base = 150;
  const X = (v: number) => x0 + ((v - xMin) / (xMax - xMin)) * w;
  const bw = 0.02, cnt: Record<number, number> = {};
  const dots = z.map((v) => { const b = Math.round((est + se * v) / bw); cnt[b] = (cnt[b] || 0) + 1; return `<circle cx="${f1(X(b * bw))}" cy="${base - 4 - (cnt[b] - 1) * 4.2}" r="2" fill="${INDIGO}" fill-opacity="0.75" />`; }).join('');
  const svg = `${svgOpen(W, H, '模擬の30日を200回取り直して求めた気温の係数の点。0.30を中心に±0.064ほど散らばり、0からは標準誤差の約4.7個分離れている')}
    ${dots}
    <line x1="${x0}" y1="${base}" x2="${x0 + w}" y2="${base}" stroke="${SLATE}" />
    ${[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((v) => `<text x="${f1(X(v))}" y="${base + 15}" text-anchor="middle" font-size="12" fill="${v === 0 ? ROSE : SLATE}">${v}</text>`).join('')}
    <line x1="${f1(X(0))}" y1="${base - 100}" x2="${f1(X(0))}" y2="${base}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" />
    <line x1="${f1(X(est - se))}" y1="${base + 26}" x2="${f1(X(est + se))}" y2="${base + 26}" stroke="${AMBER}" stroke-width="3" />
    ${halo(X(est + se) + 4, base + 30, '±0.064＝標準誤差', '#b45309', { bold: true })}
    ${halo(X(0) + 4, base - 90, '0（効果なし）', ROSE, { bold: true })}
    ${halo(X(0.02), base - 66, '0.30 は0から', INK)}
    ${halo(X(0.02), base - 50, '0.064 の約4.7個分', INK)}
    ${footLines(W, H, [{ s: '1点＝別の30日で求め直した気温の係数（模擬で200回）' }])}
  </svg>`;
  const cap = `データを取り直すたびに、気温の係数は0.30のまわりで揺れます。この揺れの大きさが標準誤差 0.064 です。`;
  return fig(svg, cap);
}

// ============ 2.1e 節1：残差平方和は本当の誤差の2乗和より小さく出る（30σ² と 26σ²） ============
function dfShrink(): string {
  const W = 344, H = 200, s2 = 74.3 / 26;
  const a = 30 * s2, b = 26 * s2, x0 = 118, k = 2.5;
  const svg = `${svgOpen(W, H, `本当の式からのずれの2乗和は平均して30σ²（約${num(a)}）、当てはめた式からの残差平方和は平均して26σ²（74.3）。差は係数4個分の約${num(a - b)}`)}
    <text x="4" y="40" font-size="12.4" fill="${INK}">本当の式からの</text><text x="4" y="56" font-size="12.4" fill="${INK}">ずれ²の和</text>
    <rect x="${x0}" y="30" width="${f1(a * k)}" height="26" fill="${SLATE}" fill-opacity="0.55" />
    ${halo(x0 + a * k - 4, 48, `平均 30σ² ≈ ${num(a)}`, INK, { anchor: 'end', bold: true })}
    <text x="4" y="98" font-size="12.4" fill="${INK}">当てはめた式の</text><text x="4" y="114" font-size="12.4" fill="${INK}">残差平方和</text>
    <rect x="${x0}" y="88" width="${f1(b * k)}" height="26" fill="${INDIGO}" fill-opacity="0.7" />
    ${halo(x0 + b * k - 8, 106, `平均 26σ²（今回 74.3）`, '#fff', { anchor: 'end', bold: true }).replace('stroke="#fff"', `stroke="${INDIGO}"`)}
    <rect x="${f1(x0 + b * k)}" y="88" width="${f1((a - b) * k)}" height="26" fill="none" stroke="${ROSE}" stroke-dasharray="4 3" />
    ${halo(W - 4, 136, `係数4個分（4σ² ≈ ${num(a - b)}）小さい`, ROSE, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '式が点に寄る分だけ残差は縮む→26で割るとσ²に合う' }])}
  </svg>`;
  const cap = `当てはめた式はデータに寄るので、残差平方和は本当の誤差の2乗和より、係数の数ぶん小さく出ます。だから 30 でなく 26 で割ります。`;
  return fig(svg, cap);
}

// ============ 2.1e 節5：明日の売上の答え（2つの区間を1本の数直線に） ============
function answerLine(): string {
  const W = 344, H = 160, xMin = 21, xMax = 31, x0 = 16, w = 312;
  const X = (v: number) => x0 + ((v - xMin) / (xMax - xMin)) * w;
  const svg = `${svgOpen(W, H, '明日の売上の予測26万円、平均の売上の信頼区間25.0〜27.0、1日の売上の予測区間22.4〜29.6を1本の数直線に描いた図')}
    <rect x="${f1(X(22.4))}" y="40" width="${f1(X(29.6) - X(22.4))}" height="30" rx="4" fill="${AMBER}" fill-opacity="0.25" />
    <rect x="${f1(X(25.0))}" y="46" width="${f1(X(27.0) - X(25.0))}" height="18" rx="3" fill="${INDIGO}" fill-opacity="0.45" />
    <circle cx="${f1(X(26))}" cy="55" r="4.5" fill="${ROSE}" />
    ${halo(X(26), 32, '予測 26', ROSE, { anchor: 'middle', bold: true })}
    ${halo(X(22.4), 88, '22.4', '#b45309', { anchor: 'middle', bold: true })}${halo(X(29.6), 88, '29.6', '#b45309', { anchor: 'middle', bold: true })}
    ${halo(X(25.0), 88, '25.0', INDIGO, { anchor: 'middle', bold: true })}${halo(X(27.0), 88, '27.0', INDIGO, { anchor: 'middle', bold: true })}
    <line x1="${x0}" y1="100" x2="${x0 + w}" y2="100" stroke="${SLATE}" />
    ${[22, 24, 26, 28, 30].map((v) => `<text x="${f1(X(v))}" y="115" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '藍＝平均の売上の信頼区間（万円）' }, { s: '橙＝1日の売上の予測区間' }])}
  </svg>`;
  const cap = `同じ予測26万円でも、この条件の日の平均なら幅は狭く、明日1日の売上なら広い幅を見込みます。`;
  return fig(svg, cap);
}

// ============ 2.1e 節2：区間が0を含む ⇔ t が境の内側（標準誤差の個数で並べる） ============
function ciTLink(): string {
  const W = 344, H = 200, c = 2.056, tv = 2.1 / 1.04;
  const xMin = -2.6, xMax = 4.6, x0 = 16, w = 316;
  const X = (v: number) => x0 + ((v - xMin) / (xMax - xMin)) * w;
  const row = (y: number, lo: number, hi: number, col: string, dot: number, lab: string) => `
    <line x1="${f1(X(lo))}" y1="${y}" x2="${f1(X(hi))}" y2="${y}" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-opacity="0.75" />
    <circle cx="${f1(X(dot))}" cy="${y}" r="4.5" fill="#fff" stroke="${col}" stroke-width="2" />
    ${halo(4, y - 12, lab, col === SLATE ? INK : '#b45309', { bold: true })}`;
  const svg = `${svgOpen(W, H, 'イベントについて、上は0を中心に±2.056の幅とt＝2.02、下は2.02を中心に±2.056の区間。どちらも距離2.02と幅2.056を比べている')}
    <line x1="${f1(X(0))}" y1="20" x2="${f1(X(0))}" y2="140" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" />
    ${row(52, -c, c, SLATE, 0, '検定：0のまわり ±2.056 に t は入るか')}
    <line x1="${f1(X(tv))}" y1="40" x2="${f1(X(tv))}" y2="64" stroke="${AMBER}" stroke-width="2.4" />
    ${halo(X(tv) + 5, 72, 't＝2.02（内側）', '#b45309', { bold: true })}
    ${row(118, tv - c, tv + c, AMBER, tv, '区間：2.02 のまわり ±2.056 に0は入るか')}
    ${halo(X(tv - c) - 2, 138, '左端 −0.04（0を含む）', ROSE, { bold: true })}
    <line x1="${x0}" y1="156" x2="${x0 + w}" y2="156" stroke="${SLATE}" />
    ${[-2, 0, 2, 4].map((v) => `<text x="${f1(X(v))}" y="171" text-anchor="middle" font-size="12" fill="${v === 0 ? ROSE : SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝標準誤差1.04の何個分か（イベントの係数）' }])}
  </svg>`;
  const cap = `どちらも「0と2.02の距離」と「幅2.056」を比べています。t が境の内側なら、区間は必ず0を含みます。`;
  return fig(svg, cap);
}

// ============ 2.1e 節3：部分 F の中身（イベントを除くと残差平方和が増える） ============
function partialSS(): string {
  const W = 344, H = 190, s2 = 74.3 / 26, inc = 2.02 ** 2 * s2, full = 74.3, red = full + inc;
  const x0 = 120, k = 2.2;
  const svg = `${svgOpen(W, H, `全部入りの式の残差平方和74.3、イベントを除いた式は約${num(red)}。増えた約${num(inc)}を自由度1で割り、誤差の分散2.858で割るとF＝4.08`)}
    <text x="4" y="40" font-size="12.4" fill="${INK}">3変数の式</text>
    <rect x="${x0}" y="26" width="${f1(full * k)}" height="24" fill="${ROSE}" fill-opacity="0.75" />
    ${halo(x0 + full * k - 4, 43, '残差 74.3', '#fff', { anchor: 'end', bold: true }).replace('stroke="#fff"', `stroke="${ROSE}"`)}
    <text x="4" y="86" font-size="12.4" fill="${INK}">イベントを除く</text>
    <rect x="${x0}" y="72" width="${f1(full * k)}" height="24" fill="${ROSE}" fill-opacity="0.75" />
    <rect x="${f1(x0 + full * k)}" y="72" width="${f1(inc * k)}" height="24" fill="${AMBER}" fill-opacity="0.35" stroke="${AMBER}" stroke-dasharray="4 3" />
    ${halo(x0 + full * k - 4, 89, `約 ${num(red)}`, '#fff', { anchor: 'end', bold: true }).replace('stroke="#fff"', `stroke="${ROSE}"`)}
    ${halo(W - 4, 116, `増えた分 ${num(inc)}`, '#b45309', { anchor: 'end', bold: true })}
    <text x="${W / 2}" y="146" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">F ＝ (${num(inc)} ÷ 1) ÷ 2.858 ≈ 4.08</text>
    ${footLines(W, H, [{ s: '÷1＝除いた係数の数、÷2.858＝3変数の式の誤差の分散' }])}
  </svg>`;
  const cap = `イベントを除くと、説明できなくなった分だけ残差平方和が増えます。増えた分が誤差の分散の何倍かが部分 F です。`;
  return fig(svg, cap);
}

// ============ 2.1c 共通：変数増加法の道（30日の模擬データ。総平方和 276.7） ============
const SEL = (() => {
  const n = 30, tss = 276.7;
  // 気温・週末の 85.95 は、2.1e の部分 F（イベントを除くと 74.3＋11.65）と同じ値
  const rss = [276.7, 30 * Math.exp((56.4 - 4) / 30), 85.95, 74.3, 73.05];
  const names = ['なし', '気温', '＋週末', '＋イベント', '＋湿度'];
  return rss.map((r, p) => {
    const r2 = 1 - r / tss, k = p + 1, fitT = n * Math.log(r / n);
    return { p, k, name: names[p], rss: r, r2, adj: 1 - (1 - r2) * (n - 1) / (n - p - 1), fitT, aic: fitT + 2 * k, bic: fitT + k * Math.log(n) };
  });
})();
const f3 = (x: number) => x.toFixed(3);

// ============ 2.1c 節1：変数を足すと R² は上がるだけ（湿度でも 0.731→0.736） ============
function r2Steps(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 40, y0: 34, w: 284, h: 160, xMin: -0.5, xMax: 4.5, yMin: 0, yMax: 0.85 });
  const pts = SEL.map((s) => `${f1(P.X(s.p))},${f1(P.Y(s.r2))}`);
  const svg = `${svgOpen(W, H, `変数増加法の順に変数を足したときの決定係数。0、${f3(SEL[1].r2)}、${f3(SEL[2].r2)}、${f3(SEL[3].r2)}、${f3(SEL[4].r2)} と上がるだけで、関係の無い湿度でも下がらない`)}
    ${P.yTicks([0, 0.2, 0.4, 0.6, 0.8])}
    <polyline points="${SEL.map((s) => `${f1(P.X(s.p))},${f1(P.Y(s.adj))}`).join(' ')}" fill="none" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="5 3" />
    <polyline points="${pts.slice(0, 4).join(' ')}" fill="none" stroke="${INDIGO}" stroke-width="2.4" />
    <polyline points="${pts.slice(3).join(' ')}" fill="none" stroke="${ROSE}" stroke-width="2.4" />
    ${SEL.map((s, i) => `<circle cx="${f1(P.X(s.p))}" cy="${f1(P.Y(s.r2))}" r="4.5" fill="${i === 4 ? ROSE : INDIGO}" />`).join('')}
    ${SEL.slice(1, 4).map((s) => halo(P.X(s.p) - 2, P.Y(s.r2) - 11, f3(s.r2), INDIGO, { anchor: 'end', bold: true })).join('')}
    ${halo(P.X(4) + 4, P.Y(SEL[4].r2) - 11, f3(SEL[4].r2), ROSE, { anchor: 'end', bold: true })}
    ${halo(P.X(4) + 4, P.Y(SEL[4].r2) + 34, '湿度でも下がらない', ROSE, { anchor: 'end' })}
    <line x1="40" y1="194" x2="324" y2="194" stroke="${SLATE}" />
    ${SEL.map((s) => `<text x="${f1(P.X(s.p))}" y="210" text-anchor="middle" font-size="12" fill="${s.p === 4 ? ROSE : SLATE}">${s.name}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝式に入れた変数（左から1つずつ足す）' }, { s: '実線＝決定係数 R²、灰の点線＝自由度調整済み（第2節）' }])}
  </svg>`;
  const cap = `気温を入れると ${f3(SEL[1].r2)}、週末を足すと ${f3(SEL[2].r2)}、イベントで ${f3(SEL[3].r2)} です。売上に関係しない湿度を足しても、${f3(SEL[4].r2)} とわずかに上がります。`;
  return fig(svg, cap);
}

// ============ 2.1c 節2：自由度調整済み R² が下がる理由（1−R² の減りと、掛ける数の増え） ============
function adjR2Why(): string {
  const W = 344, H = 244, x0 = 14, sc = 700;
  const row = (y: number, s: (typeof SEL)[number], title: string) => {
    const u = 1 - s.r2, v = 1 - s.adj, fac = 29 / (29 - s.p);
    return `<text x="${x0}" y="${y}" font-size="13" font-weight="700" fill="${INK}">${title}</text>
      ${halo(W - 4, y, `調整済み ${f3(s.adj)}`, ROSE, { anchor: 'end', bold: true })}
      <rect x="${x0}" y="${y + 8}" width="${f1(u * sc)}" height="16" fill="${TEAL}" fill-opacity="0.75" />
      ${halo(x0 + u * sc + 5, y + 21, `1−R²＝${f3(u)}`, TEAL, { bold: true })}
      <text x="${x0 + 4}" y="${y + 42}" font-size="12.4" fill="${SLATE}">× (30−1)/(30−${s.p}−1)＝29/${29 - s.p}（＝${f3(fac)}）</text>
      <rect x="${x0}" y="${y + 50}" width="${f1(v * sc)}" height="16" fill="${ROSE}" fill-opacity="0.75" />
      ${halo(x0 + v * sc + 5, y + 63, f3(v), ROSE, { bold: true })}`;
  };
  const svg = `${svgOpen(W, H, `湿度を足すと、説明できない割合 1−R² は ${f3(1 - SEL[3].r2)} から ${f3(1 - SEL[4].r2)} へ少し減るが、掛ける数が 29/26 から 29/25 に増え、自由度調整済み決定係数は ${f3(SEL[3].adj)} から ${f3(SEL[4].adj)} に下がる`)}
    ${row(18, SEL[3], '気温・週末・イベント（p＝3）')}
    ${row(118, SEL[4], '＋湿度（p＝4）')}
    ${footLines(W, H, [{ s: '緑＝説明できない割合 1−R²、赤＝掛けた後' }, { s: '調整済み＝1−（赤の長さ）。n＝30' }])}
  </svg>`;
  const cap = `湿度で緑の棒は ${f3(1 - SEL[3].r2)} から ${f3(1 - SEL[4].r2)} へ約2%縮みますが、掛ける数は ${f3(29 / 26)} から ${f3(29 / 25)} へ約4%増えます。赤の棒は長くなり、調整済みの値は下がります。`;
  return fig(svg, cap);
}

// ============ 2.1c 節2：AIC＝当てはまりの項＋罰則 2k（係数4つで最小） ============
function aicParts(): string {
  const W = 344, H = 290;
  const P = plane({ x0: 40, y0: 30, w: 290, h: 180, xMin: -0.5, xMax: 4.5, yMin: 0, yMax: 75 });
  const bw = 34;
  const best = SEL.reduce((a, s) => (s.aic < a.aic ? s : a));
  const bars = SEL.map((s) => {
    const x = P.X(s.p) - bw / 2;
    return `<rect x="${f1(x)}" y="${f1(P.Y(s.fitT))}" width="${bw}" height="${f1(P.Y(0) - P.Y(s.fitT))}" fill="${INDIGO}" fill-opacity="0.7" />
      <rect x="${f1(x)}" y="${f1(P.Y(s.aic))}" width="${bw}" height="${f1(P.Y(s.fitT) - P.Y(s.aic))}" fill="${AMBER}" fill-opacity="0.85" />
      ${halo(P.X(s.p), P.Y(s.aic) - 6, num(s.aic), s === best ? TEAL : INK, { anchor: 'middle', bold: true })}`;
  }).join('');
  const svg = `${svgOpen(W, H, `AIC を当てはまりの項と罰則 2k に分けた積み上げ棒。当てはまりの項は ${SEL.map((s) => num(s.fitT)).join('・')} と下がり、罰則は 2 ずつ増え、合計の AIC は ${SEL.map((s) => num(s.aic)).join('・')} で係数4つが最小`)}
    ${P.yTicks([0, 20, 40, 60])}
    ${bars}
    <rect x="${f1(P.X(best.p) - bw / 2 - 4)}" y="${f1(P.Y(best.aic) - 22)}" width="${bw + 8}" height="${f1(P.Y(0) - P.Y(best.aic) + 22)}" fill="none" stroke="${TEAL}" stroke-width="1.6" stroke-dasharray="4 3" />
    ${halo(P.X(4) + 20, P.Y(52), `紫 −${num(SEL[3].fitT - SEL[4].fitT)}`, INDIGO, { anchor: 'end', bold: true })}
    ${halo(P.X(4) + 20, P.Y(46), '橙 +2', '#b45309', { anchor: 'end', bold: true })}
    <line x1="40" y1="210" x2="330" y2="210" stroke="${SLATE}" />
    ${SEL.map((s) => `<text x="${f1(P.X(s.p))}" y="226" text-anchor="middle" font-size="12" fill="${s === best ? TEAL : SLATE}">${s.name}</text>`).join('')}
    <rect x="30" y="${H - 52}" width="12" height="12" fill="${INDIGO}" fill-opacity="0.7" /><text x="46" y="${H - 42}" font-size="12.4" fill="${INK}">当てはまりの項</text>
    <rect x="160" y="${H - 52}" width="12" height="12" fill="${AMBER}" fill-opacity="0.85" /><text x="176" y="${H - 42}" font-size="12.4" fill="${INK}">罰則 2×係数の数</text>
    ${footLines(W, H, [{ s: '棒の上の数＝AIC（低いほど良い）。点線の枠＝最小' }])}
  </svg>`;
  const cap = `紫は当てはまりの項 n log(残差平方和/n)、橙は罰則です。湿度を足すと紫は ${num(SEL[3].fitT - SEL[4].fitT)} しか縮まず、罰則の増える 2 に届きません。`;
  return fig(svg, cap);
}

// ============ 2.1c 節3：候補4つの16通りと、変数増加法がたどる道 ============
function selectLattice(): string {
  const W = 344, H = 404;
  const aic: Record<string, number> = { '': 68.7, 気: 56.4, 週: 58.8, イ: 58.8, 湿: 70.4, 気週: 37.6, 気イ: 52.6, 気湿: 58.2, 気週イ: 35.2, 気週湿: 39.1, 気週イ湿: 36.7 };
  const levels = [[''], ['気', '週', 'イ', '湿'], ['気週', '気イ', '気湿', '週イ', '週湿', 'イ湿'], ['気週イ', '気週湿', '気イ湿', '週イ湿'], ['気週イ湿']];
  const path = ['', '気', '気週', '気週イ'];
  const pos: Record<string, [number, number]> = {};
  const bw = 50, bh = 36, bwOf = (c: string) => (c.length >= 4 ? 60 : bw);
  levels.forEach((lv, i) => lv.forEach((c, j) => { pos[c] = [W / 2 + (j - (lv.length - 1) / 2) * 56, 22 + i * 66]; }));
  const sub = (a: string, b: string) => [...a].every((ch) => b.includes(ch)) && b.length === a.length + 1;
  let edges = '';
  for (let i = 0; i < 4; i++) for (const a of levels[i]) for (const b of levels[i + 1]) if (sub(a, b)) {
    const on = path.includes(a) && path.includes(b);
    const rej = a === '気週イ' && b === '気週イ湿';
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    edges += `<line x1="${f1(x1)}" y1="${y1 + bh}" x2="${f1(x2)}" y2="${y2}" stroke="${on ? INDIGO : rej ? ROSE : SLATE}" stroke-width="${on ? 3.2 : rej ? 2 : 0.8}" stroke-opacity="${on || rej ? 1 : 0.3}"${rej ? ' stroke-dasharray="4 3"' : ''} />`;
  }
  const nodes = Object.entries(pos).map(([c, [x, y]]) => {
    const has = c in aic, on = path.includes(c);
    const fill = on ? '#e0e7ff' : '#fff', stroke = on ? INDIGO : has ? SLATE : '#cbd5e1';
    return `<rect x="${f1(x - bwOf(c) / 2)}" y="${y}" width="${bwOf(c)}" height="${bh}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${on ? 2 : 1}"${has ? '' : ' stroke-dasharray="3 2"'} />
      <text x="${f1(x)}" y="${y + 15}" text-anchor="middle" font-size="12" font-weight="${on ? 700 : 400}" fill="${has ? INK : SLATE}">${c === '' ? 'なし' : c}</text>
      <text x="${f1(x)}" y="${y + 30}" text-anchor="middle" font-size="12" font-weight="${on ? 700 : 400}" fill="${on ? INDIGO : c === '気週イ湿' ? ROSE : has ? SLATE : SLATE}">${has ? aic[c].toFixed(1) : '—'}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '候補4つの組み合わせ16通りを、入れた変数の数で段に並べた図。変数増加法は、なし68.7→気温56.4→気温・週末37.6→気温・週末・イベント35.2と下り、湿度を足すと36.7に上がるので止まる。計算したのは11通り')}
    ${edges}${nodes}
    <text x="${W / 2 + 34}" y="38" font-size="12" font-weight="700" fill="${INDIGO}">増加法：ここから下へ ↓</text>
    <text x="${W / 2 + 34}" y="${22 + 4 * 66 + 24}" font-size="12" font-weight="700" fill="#b45309">減少法：ここから上へ ↑</text>
    ${footLines(W, H, [{ s: '気＝気温 週＝週末 イ＝イベント 湿＝湿度' }, { s: '数＝AIC、太線＝変数増加法の道' }, { s: '— と点線の枠＝変数増加法では計算しない組み合わせ' }])}
  </svg>`;
  const cap = `上から1段ずつ、AIC が最も下がる変数を足していきます。各段で計算するのは、今の式に1つ足した組み合わせだけです。最後に湿度を足すと 36.7 に上がる（赤の点線）ので、気温・週末・イベントで止まります。`;
  return fig(svg, cap);
}

// ============ 2.1c 節3：湿度を足すと、3つの物差しはどちらを向くか ============
function humidThree(): string {
  const W = 344, H = 262;
  const a = SEL[3], b = SEL[4];
  const panel = (x0: number, title: string, v0: number, v1: number, lo: number, hi: number, d: (v: number) => string, goodUp: boolean) => {
    const y = (v: number) => 64 + (1 - (v - lo) / (hi - lo)) * 110;
    const better = goodUp ? v1 > v0 : v1 < v0;
    const col = better ? TEAL : ROSE;
    const xa = x0 + 22, xb = x0 + 84;
    return `<text x="${x0 + 53}" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${title}</text>
      <text x="${x0 + 53}" y="36" text-anchor="middle" font-size="12" fill="${SLATE}">${goodUp ? '高いほど良い ↑' : '低いほど良い ↓'}</text>
      <line x1="${xa}" y1="${f1(y(v0))}" x2="${xb}" y2="${f1(y(v1))}" stroke="${col}" stroke-width="2.6" />
      <circle cx="${xa}" cy="${f1(y(v0))}" r="4.5" fill="${INK}" /><circle cx="${xb}" cy="${f1(y(v1))}" r="4.5" fill="${col}" />
      ${halo(xa, y(v0) + (v1 > v0 ? 20 : -10), d(v0), INK, { anchor: 'middle', bold: true })}
      ${halo(xb, y(v1) + (v1 > v0 ? -10 : 20), d(v1), col, { anchor: 'middle', bold: true })}
      <text x="${xa}" y="206" text-anchor="middle" font-size="12" fill="${SLATE}">3変数</text>
      <text x="${xb}" y="206" text-anchor="middle" font-size="12" fill="${SLATE}">＋湿度</text>
      <text x="${x0 + 53}" y="228" text-anchor="middle" font-size="12.4" font-weight="700" fill="${col}">${better ? '良くなる' : '悪くなる'}</text>`;
  };
  const svg = `${svgOpen(W, H, `湿度を足したときの3つの物差し。決定係数は ${f3(a.r2)} から ${f3(b.r2)} へ上がり良く見えるが、自由度調整済み決定係数は ${f3(a.adj)} から ${f3(b.adj)} へ下がり、AIC は ${num(a.aic)} から ${num(b.aic)} へ上がって、どちらも悪くなる`)}
    ${panel(0, 'R²', a.r2, b.r2, 0.725, 0.742, f3, true)}
    ${panel(118, '調整済み R²', a.adj, b.adj, 0.688, 0.706, f3, true)}
    ${panel(236, 'AIC', a.aic, b.aic, 34.5, 37.4, num, false)}
    <line x1="114" y1="10" x2="114" y2="230" stroke="#e2e8f0" /><line x1="232" y1="10" x2="232" y2="230" stroke="#e2e8f0" />
    ${footLines(W, H, [{ s: '縦軸は図ごとに拡大（差の向きを見る図）' }])}
  </svg>`;
  const cap = `R² だけが良くなったように見えます。変数の数に罰をつけた2つは、どちらも湿度を入れると悪くなります。`;
  return fig(svg, cap);
}

// ============ 2.1c 節3：AIC と BIC の罰則（2k と k log 30） ============
function penaltyLines(): string {
  const W = 344, H = 250, L30 = Math.log(30);
  const P = plane({ x0: 40, y0: 24, w: 238, h: 160, xMin: 1, xMax: 5, yMin: 0, yMax: 18 });
  const svg = `${svgOpen(W, H, `係数の数を1から5に増やしたときの罰則。AIC は 2k で 2 から 10、BIC は k log 30 で約 3.4 から 17.0。係数1つあたり BIC の方が約1.7倍重い`)}
    ${P.yTicks([0, 5, 10, 15])}
    ${P.line((k) => 2 * k, INDIGO, 2.4)}
    ${P.line((k) => k * L30, AMBER, 2.4)}
    ${[1, 2, 3, 4, 5].map((k) => `<circle cx="${f1(P.X(k))}" cy="${f1(P.Y(2 * k))}" r="3.6" fill="${INDIGO}" /><circle cx="${f1(P.X(k))}" cy="${f1(P.Y(k * L30))}" r="3.6" fill="${AMBER}" />`).join('')}
    ${halo(P.X(5) + 6, P.Y(5 * L30) + 4, `BIC ${num(5 * L30)}`, '#b45309', { bold: true })}
    ${halo(P.X(5) + 6, P.Y(10) + 4, 'AIC 10', INDIGO, { bold: true })}
    ${halo(P.X(1.05), P.Y(13.5), '1つ増えるごとに +3.4', '#b45309')}
    ${halo(P.X(3.2), P.Y(6.4) + 22, '1つ増えるごとに +2', INDIGO, { anchor: 'start' })}
    ${P.xAxis([1, 2, 3, 4, 5])}
    ${footLines(W, H, [{ s: '横軸＝係数の数（切片を含む）、縦軸＝罰則' }, { s: 'n＝30 のとき log 30 ≒ 3.4' }])}
  </svg>`;
  const cap = `係数を1つ増やすたびに、AIC の罰則は 2、BIC の罰則は約 3.4 上がります。この例の BIC は ${SEL.map((s) => num(s.bic)).join('・')} で、AIC と同じく気温・週末・イベントの3つ（係数4つ）が最小です。`;
  return fig(svg, cap);
}

// ============ 2.1c 節1：R² が下がらない理由（湿度の係数を動かしたときの残差平方和。0 の点が湿度なしの式） ============
function rssProfile(): string {
  const W = 344, H = 262, r0 = SEL[3].rss, rmin = SEL[4].rss, bh = 1;
  const P = plane({ x0: 40, y0: 30, w: 290, h: 160, xMin: -1.2, xMax: 2.6, yMin: 72.5, yMax: 78.5 });
  const f = (b: number) => rmin + (r0 - rmin) * ((b - bh) / bh) ** 2;
  const svg = `${svgOpen(W, H, `湿度の係数を横軸に、ほかの係数を選び直したときの残差平方和を描いた下に凸の曲線。係数0の点が湿度なしの式で ${num(r0)}、曲線の底が湿度ありの最小二乗の式で ${f2(rmin)}。底は0の点より高くなれない`)}
    ${P.yTicks([73, 74, 75, 76, 77, 78])}
    ${P.line(f, INDIGO, 2.4, -1.05, 2.6)}
    <line x1="${f1(P.X(0))}" y1="30" x2="${f1(P.X(0))}" y2="190" stroke="${SLATE}" stroke-dasharray="3 3" />
    <circle cx="${f1(P.X(0))}" cy="${f1(P.Y(r0))}" r="5" fill="${INK}" />
    <circle cx="${f1(P.X(bh))}" cy="${f1(P.Y(rmin))}" r="5" fill="${ROSE}" />
    ${halo(P.X(0) + 10, P.Y(r0) - 10, `係数0＝湿度なし ${num(r0)}`, INK, { bold: true })}
    ${halo(P.X(bh), P.Y(rmin) - 12, `底＝湿度あり ${f2(rmin)}`, ROSE, { anchor: 'middle', bold: true })}
    <line x1="40" y1="190" x2="330" y2="190" stroke="${SLATE}" />
    <text x="${f1(P.X(0))}" y="206" text-anchor="middle" font-size="12" fill="${INK}">0</text>
    ${footLines(W, H, [{ s: '横軸＝湿度の係数（0 以外の目盛りは省略）' }, { s: '縦軸＝ほかの係数を選び直した残差平方和' }])}
  </svg>`;
  const cap = `湿度を入れた式は、係数を0にすれば湿度なしの式（黒の点）になります。最小二乗法は曲線の底（赤）を選ぶので、底が黒の点より高くなることはありません。残差平方和が増えないので、R² も下がりません。`;
  return fig(svg, cap);
}

// ============ 2.1c 節3：選んだ変数の t は大きく出る（関係の無い候補5つから選ぶシミュレーション） ============
function selectedT(): string {
  const W = 344, H = 330, n = 30, m = 5, reps = 2000, crit = tQuant975(n - 2);
  const g = gaussFrom(mulberry32(20261218));
  const tOf = (x: number[], y: number[]) => {
    const xb = x.reduce((a, v) => a + v, 0) / n, yb = y.reduce((a, v) => a + v, 0) / n;
    let sxx = 0, sxy = 0, syy = 0;
    for (let i = 0; i < n; i++) { sxx += (x[i] - xb) ** 2; sxy += (x[i] - xb) * (y[i] - yb); syy += (y[i] - yb) ** 2; }
    const b = sxy / sxx, rss = syy - b * sxy;
    return Math.abs(b / Math.sqrt(rss / (n - 2) / sxx));
  };
  const fixed: number[] = [], chosen: number[] = [];
  for (let r = 0; r < reps; r++) {
    const y = Array.from({ length: n }, () => g());
    const ts = Array.from({ length: m }, () => tOf(Array.from({ length: n }, () => g()), y));
    fixed.push(ts[0]); chosen.push(Math.max(...ts));
  }
  const top = 4, bins = 16, bwid = crit / 8; // 境 crit をちょうど区間の端にする
  const panel = (vals: number[], y0: number, title: string, col: string) => {
    const cnt = Array(bins).fill(0);
    vals.forEach((v) => { cnt[Math.min(bins - 1, Math.floor(v / bwid))]++; });
    const mx = 420, bw = (bwid / top) * 290, hh = 78;
    const over = vals.filter((v) => v > crit).length / reps;
    return `<text x="40" y="${y0 - 8}" font-size="13" font-weight="700" fill="${INK}">${title}</text>
      ${halo(330, y0 - 8, `境の外 ${Math.round(over * 100)}%`, ROSE, { anchor: 'end', bold: true })}
      ${cnt.map((c, i) => { const h = (Math.min(c, mx) / mx) * hh, x = 40 + i * bw; const out = i >= 8; return `<rect x="${f1(x + 1)}" y="${f1(y0 + hh - h)}" width="${f1(bw - 2)}" height="${f1(h)}" fill="${out ? ROSE : col}" fill-opacity="0.75" />`; }).join('')}
      <line x1="40" y1="${y0 + hh}" x2="330" y2="${y0 + hh}" stroke="${SLATE}" />
      <line x1="${f1(40 + (crit / top) * 290)}" y1="${y0 - 2}" x2="${f1(40 + (crit / top) * 290)}" y2="${y0 + hh}" stroke="${ROSE}" stroke-dasharray="4 3" />
      ${[0, 1, 2, 3, 4].map((v) => `<text x="${f1(40 + (v / top) * 290)}" y="${y0 + hh + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}`;
  };
  const pf = fixed.filter((v) => v > crit).length / reps, pc = chosen.filter((v) => v > crit).length / reps;
  const svg = `${svgOpen(W, H, `売上と関係の無い候補5つから |t| の最も大きいものを選ぶシミュレーション2000回。先に決めた1つなら境 ${f2(crit)} の外は約${Math.round(pf * 100)}%、選んだものでは約${Math.round(pc * 100)}%`)}
    ${panel(fixed, 34, '先に決めた1つの |t|', INDIGO)}
    ${panel(chosen, 168, '5つから選んだ1つの |t|', AMBER)}
    ${footLines(W, H, [{ s: `横軸＝|t|、赤の点線＝5%の境 ${f2(crit)}（自由度28）` }, { s: '30日・関係の無い候補5つ・2000回のシミュレーション' }])}
  </svg>`;
  const cap = `どの候補も売上と関係が無いのに、|t| の大きいものを選んでから検定すると、5%の境を超える割合は約${Math.round(pf * 100)}%から約${Math.round(pc * 100)}%に増えます。選ぶ段階で、偶然大きく出たものを拾っているからです。`;
  return fig(svg, cap);
}


// ============ 2.1c 節3：AIC の境 |t|≈1.34 と検定の境 2.056（イベント 2.02 はその間） ============
function aicTBorder(): string {
  const W = 344, H = 270, df = 26, b = Math.sqrt(df * (Math.exp(1 / 15) - 1)), c = 2.056;
  const P = plane({ x0: 40, y0: 40, w: 290, h: 150, xMin: 0, xMax: 3, yMin: -7.2, yMax: 3 });
  const d = (t: number) => 2 - 30 * Math.log(1 + (t * t) / df);
  const tE = 2.02, tH = Math.sqrt(((SEL[3].rss - SEL[4].rss) / SEL[4].rss) * 25);
  const svg = `${svgOpen(W, H, `足す変数の |t| と AIC の変化。|t| が約${f2(b)}を超えると AIC は下がり、検定の境は2.056。イベント2.02はその間で AIC は約−${num(SEL[2].aic - SEL[3].aic)}、湿度${f2(tH)}では +${num(SEL[4].aic - SEL[3].aic)}`)}
    <rect x="${f1(P.X(b))}" y="40" width="${f1(P.X(c) - P.X(b))}" height="150" fill="${TEAL}" fill-opacity="0.12" />
    ${P.yTicks([-6, -4, -2, 0, 2])}
    <line x1="40" y1="${f1(P.Y(0))}" x2="330" y2="${f1(P.Y(0))}" stroke="${SLATE}" />
    ${P.line(d, INDIGO, 2.4)}
    <line x1="${f1(P.X(b))}" y1="40" x2="${f1(P.X(b))}" y2="190" stroke="${TEAL}" stroke-dasharray="4 3" />
    <line x1="${f1(P.X(c))}" y1="40" x2="${f1(P.X(c))}" y2="190" stroke="${ROSE}" stroke-dasharray="4 3" />
    ${halo(P.X(b) - 3, 34, `AIC の境 ${f2(b)}`, TEAL, { anchor: 'end', bold: true })}
    ${halo(P.X(c) + 3, 34, `検定の境 ${c}`, ROSE, { bold: true })}
    <circle cx="${f1(P.X(tH))}" cy="${f1(P.Y(SEL[4].aic - SEL[3].aic))}" r="4.5" fill="${ROSE}" />
    ${halo(P.X(tH) + 8, P.Y(SEL[4].aic - SEL[3].aic) - 8, `湿度 +${num(SEL[4].aic - SEL[3].aic)}`, ROSE, { bold: true })}
    <circle cx="${f1(P.X(tE))}" cy="${f1(P.Y(SEL[3].aic - SEL[2].aic))}" r="4.5" fill="${INK}" />
    ${halo(P.X(tE) - 8, P.Y(SEL[3].aic - SEL[2].aic) + 18, `イベント −${num(SEL[2].aic - SEL[3].aic)}`, INK, { anchor: 'end', bold: true })}
    ${[0, 1, 2, 3].map((v) => `<text x="${f1(P.X(v))}" y="206" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝足す変数の |t|、縦軸＝足したときの AIC の変化' }, { s: '緑の帯＝AIC は残すが、検定では有意でない' }])}
  </svg>`;
  const cap = `0より下なら AIC は下がり、その変数を足します。イベントの |t|＝2.02 は緑の帯に入り、AIC は ${num(SEL[2].aic)} から ${num(SEL[3].aic)} に下がります。湿度の |t|＝${f2(tH)} では上がります。`;
  return fig(svg, cap);
}
// ============ 1.4c：天気と遅れのモザイク（横幅＝天気の周辺確率、縦＝遅れの条件付き確率、面積＝同時確率） ============
function jointMosaic(): string {
  const W = 340, H = 220, x0 = 20, y0 = 34, w = 300, h = 160;
  const pX = [0.7, 0.3], pYgX = [0.08 / 0.7, 0.4];
  const names = ['晴れ', '雨'], cols = [INDIGO, ROSE];
  let x = x0;
  const parts = pX.map((px, i) => {
    const ww = w * px - 3, hd = h * pYgX[i];
    const g = `<rect x="${f1(x)}" y="${y0}" width="${f1(ww)}" height="${f1(h - hd)}" fill="${cols[i]}" fill-opacity="0.18" stroke="${cols[i]}" />
      <rect x="${f1(x)}" y="${f1(y0 + h - hd)}" width="${f1(ww)}" height="${f1(hd)}" fill="${cols[i]}" fill-opacity="0.6" stroke="${cols[i]}" />
      <text x="${f1(x + ww / 2)}" y="${y0 - 8}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${names[i]}（${px}）</text>
      ${halo(x + ww / 2, y0 + (h - hd) / 2 + 4, `遅れなし ${f2(px * (1 - pYgX[i]))}`, INK, { anchor: 'middle' })}
      ${halo(x + ww / 2, y0 + h - hd / 2 + 4, `遅れあり ${f2(px * pYgX[i])}`, INK, { anchor: 'middle', bold: true })}
      <text x="${f1(x + ww / 2)}" y="${y0 + h + 18}" text-anchor="middle" font-size="12.4" fill="${cols[i] === ROSE ? ROSE : INDIGO}">高さ ${pYgX[i] < 0.2 ? '約0.11' : '0.4'}</text>`;
    x += ww + 3;
    return g;
  }).join('');
  const svg = `${svgOpen(W, H, '天気と遅れのモザイク図。横幅は晴れ0.7と雨0.3、各列の下の濃い部分は遅れの割合で、晴れは0.11、雨は0.4。面積が同時確率')}
    ${parts}
  </svg>`;
  const cap = `横幅が天気の周辺確率（晴れ0.7、雨0.3）、各列の濃い部分の高さが、その天気で遅れありになる条件付き確率です。四角の面積が同時確率になります。`;
  return fig(svg, cap);
}


// ============ 1.4c 節4：独立ならこうなる（モザイク） ============
function jointMosaicIndep(): string {
  const W = 340, H = 236, x0 = 20, y0 = 34, w = 300, h = 160;
  const pX = [0.7, 0.3], q = 0.2;
  const names = ['晴れ', '雨'], cols = [INDIGO, ROSE];
  let x = x0;
  const parts = pX.map((px, i) => {
    const ww = w * px - 3, hd = h * q;
    const g = `<rect x="${f1(x)}" y="${y0}" width="${f1(ww)}" height="${f1(h - hd)}" fill="${cols[i]}" fill-opacity="0.18" stroke="${cols[i]}" />
      <rect x="${f1(x)}" y="${f1(y0 + h - hd)}" width="${f1(ww)}" height="${f1(hd)}" fill="${cols[i]}" fill-opacity="0.6" stroke="${cols[i]}" />
      <text x="${f1(x + ww / 2)}" y="${y0 - 8}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${names[i]}（${px}）</text>
      ${halo(x + ww / 2, y0 + (h - hd) / 2 + 4, `遅れなし ${f2(px * (1 - q))}`, INK, { anchor: 'middle' })}
      ${halo(x + ww / 2, y0 + h - hd / 2 + 4, `遅れあり ${f2(px * q)}`, INK, { anchor: 'middle', bold: true })}
      <text x="${f1(x + ww / 2)}" y="${y0 + h + 18}" text-anchor="middle" font-size="12.4" fill="${cols[i]}">高さ 0.2</text>`;
    x += ww + 3;
    return g;
  }).join('');
  const rx = x0 + w * 0.7, rw = w * 0.3 - 3, yAct = y0 + h - h * 0.4;
  const svg = `${svgOpen(W, H, '天気と遅れが独立だった場合のモザイク図。晴れも雨も遅れありの高さが0.2でそろう。雨の列の点線は実際の高さ0.4')}
    ${parts}
    <line x1="${f1(rx)}" y1="${f1(yAct)}" x2="${f1(rx + rw)}" y2="${f1(yAct)}" stroke="${ROSE}" stroke-width="2" stroke-dasharray="4 3" />
    ${halo(rx + rw / 2, yAct - 6, '実際は 0.4', ROSE, { anchor: 'middle', bold: true })}
    ${footLines(W, H, [{ s: '独立なら、濃い部分の上の境目が1本の横線になる' }])}
  </svg>`;
  const cap = `独立なら、どちらの天気の列でも遅れありの高さが0.2でそろいます。雨の列の点線は、実際の高さ0.4です。`;
  return fig(svg, cap);
}

// ============ 1.4c 節5：同時密度 x+y と4つの区画の確率 ============
function jointDensityGrid(): string {
  const W = 340, H = 300, x0 = 70, y0 = 20, s = 220;
  const cells = `<defs><linearGradient id="jd-xy" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${INDIGO}" stop-opacity="0" /><stop offset="1" stop-color="${INDIGO}" stop-opacity="0.62" /></linearGradient></defs>
    <rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="url(#jd-xy)" />`;
  const m = x0 + s / 2, my = y0 + s / 2;
  const q = [
    { cx: x0 + s / 4, cy: y0 + (3 * s) / 4, v: '1/8' },
    { cx: x0 + (3 * s) / 4, cy: y0 + (3 * s) / 4, v: '1/4' },
    { cx: x0 + s / 4, cy: y0 + s / 4, v: '1/4' },
    { cx: x0 + (3 * s) / 4, cy: y0 + s / 4, v: '3/8' },
  ];
  const svg = `${svgOpen(W, H, '0から1の正方形で同時密度 x+y を色の濃さで示した図。4つの区画の確率は左下1/8、右下1/4、左上1/4、右上3/8')}
    ${cells}
    <rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="${SLATE}" />
    <line x1="${m}" y1="${y0}" x2="${m}" y2="${y0 + s}" stroke="${INK}" stroke-width="1.2" />
    <line x1="${x0}" y1="${my}" x2="${x0 + s}" y2="${my}" stroke="${INK}" stroke-width="1.2" />
    <rect x="${x0 + 1.5}" y="${f1(my + 1.5)}" width="${s / 2 - 3}" height="${s / 2 - 3}" fill="none" stroke="${ROSE}" stroke-width="3" />
    ${q.map((c, k) => halo(c.cx, c.cy + 6, c.v, k === 0 ? ROSE : INK, { anchor: 'middle', bold: true, size: 17 })).join('')}
    ${[0, 0.5, 1].map((v) => `<text x="${f1(x0 + v * s)}" y="${y0 + s + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v === 0.5 ? '1/2' : v}</text><text x="${x0 - 6}" y="${f1(y0 + s - v * s + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v === 0.5 ? '1/2' : v}</text>`).join('')}
    <text x="${x0 + s + 10}" y="${y0 + s + 4}" font-size="13.2" font-weight="700" fill="${INK}">x</text>
    <text x="${x0 - 30}" y="${y0 + 8}" font-size="13.2" font-weight="700" fill="${INK}">y</text>
    ${halo(x0 + 4, y0 + s - 6, '密度 0', SLATE, { size: 12 })}
    ${halo(x0 + s - 4, y0 + 14, '密度 2', INK, { anchor: 'end', size: 12 })}
    ${footLines(W, H, [{ s: '色が濃いほど密度 f(x, y) = x + y が高い' }, { s: '区画の中の数字＝その上の体積＝確率（合計 1）' }])}
  </svg>`;
  const cap = `左下（赤い枠）は面積が全体の1/4でも、密度が低いので確率は1/8です。`;
  return fig(svg, cap);
}

// ============ 1.4c 節6：値の範囲が長方形か三角形か ============
function jointRangeShape(): string {
  const W = 340, H = 250, s = 120, y0 = 40;
  const panel = (x0: number, tri: boolean, title: string, sub: string, col: string) => {
    const X = (v: number) => x0 + v * s, Y = (v: number) => y0 + s - v * s;
    const region = tri
      ? `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(1)} ${X(1)},${Y(1)}" fill="${col}" fill-opacity="0.18" stroke="${col}" />`
      : `<rect x="${X(0)}" y="${Y(1)}" width="${s}" height="${s}" fill="${col}" fill-opacity="0.18" stroke="${col}" />`;
    const lo = tri ? 0.5 : 0;
    return `${region}
      <line x1="${X(0.5)}" y1="${Y(0) + 2}" x2="${X(0.5)}" y2="${Y(1) + 2}" stroke="${SLATE}" stroke-dasharray="3 3" />
      <line x1="${X(0.5)}" y1="${Y(lo)}" x2="${X(0.5)}" y2="${Y(1)}" stroke="${col}" stroke-width="5" />
      <text x="${x0 + s / 2}" y="${y0 - 22}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${title}</text>
      <text x="${x0 + s / 2}" y="${y0 - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${sub}</text>
      ${[0, 1].map((v) => `<text x="${X(v)}" y="${Y(0) + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text><text x="${x0 - 5}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
      <text x="${X(0.5)}" y="${Y(0) + 16}" text-anchor="middle" font-size="12" fill="${INK}">x=1/2</text>
      <text x="${x0 + s / 2}" y="${Y(0) + 36}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${col}">y は ${tri ? '1/2〜1' : '0〜1'}</text>`;
  };
  const svg = `${svgOpen(W, H, '左は正方形の範囲で、x=1/2 のとき y は0から1。右は x が y より小さい三角形の範囲で、x=1/2 のとき y は1/2から1に狭まる')}
    ${panel(30, false, '4xy（正方形）', '0&lt;x&lt;1、0&lt;y&lt;1', TEAL)}
    ${panel(200, true, '8xy（三角形）', '0&lt;x&lt;y&lt;1', ROSE)}
    ${footLines(W, H, [{ s: '太線＝x=1/2 と分かったときの y の範囲' }])}
  </svg>`;
  const cap = `正方形では、x が分かっても y の範囲は0〜1のままです。三角形では x=1/2 と分かると y は1/2〜1に狭まるので、x を知ると y の分布が変わり、独立ではありません。`;
  return fig(svg, cap);
}

// ============ 1.4c 節6：x=0 の切り口を周辺密度で割ると条件付き密度 ============
function jointCondSlice(): string {
  const W = 340, H = 236, s = 110, y0 = 50;
  const panel = (x0: number, k: number, title: string, area: string, col: string) => {
    const X = (v: number) => x0 + v * s, Y = (v: number) => y0 + s - (v / 2) * s;
    return `<polygon points="${X(0)},${Y(0)} ${X(1)},${Y(k)} ${X(1)},${Y(0)}" fill="${col}" fill-opacity="0.25" />
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(k)}" stroke="${col}" stroke-width="2.4" />
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1) + 6}" y2="${Y(0)}" stroke="${SLATE}" />
      <line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(2) - 4}" stroke="${SLATE}" />
      ${[0, 1, 2].map((v) => `<text x="${X(0) - 5}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
      ${[0, 1].map((v) => `<text x="${X(v)}" y="${Y(0) + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
      <text x="${X(1) + 10}" y="${Y(0) + 4}" font-size="12.4" fill="${INK}">y</text>
      <text x="${x0 + s / 2}" y="${y0 - 26}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${col}">${title}</text>
      ${halo(X(0.62), Y(0) - 8, area, INK, { anchor: 'middle', bold: true })}`;
  };
  const svg = `${svgOpen(W, H, 'x=0 の切り口 f(0,y)=y は面積1/2。周辺密度1/2で割ると 2y になり面積1')}
    ${panel(36, 1, '切り口 f(0, y) = y', '面積 1/2', INDIGO)}
    ${panel(206, 2, '割ったもの 2y', '面積 1', ROSE)}
    <text x="${172}" y="${y0 + s / 2}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">÷ 1/2</text>
    <text x="${172}" y="${y0 + s / 2 + 14}" text-anchor="middle" font-size="16" fill="${INK}">→</text>
    ${footLines(W, H, [{ s: '1/2 は周辺密度 f<tspan dy="3">X</tspan><tspan dy="-3">(0)＝切り口の面積</tspan>' }])}
  </svg>`;
  const cap = `x=0 で正方形を切ると、切り口の高さは f(0, y) = y で、面積は周辺密度の1/2です。1/2で割ると 2y になり、面積が1の分布（条件付き密度）になります。`;
  return fig(svg, cap);
}
function pValue(): string {
  const W = 350, H = 220;
  const b: Box = { x: 14, y: 30, w: 322, h: 140, xMin: -4, xMax: 4, yMax: 0.44 };
  const z = 2.19, c = 1.96;
  const p = 2 * (1 - Phi(z));
  const svg = `${svgOpen(W, H, 'P値は帰無仮説のもとでの分布で、観測値より外側の面積。棄却域の境 ±1.96 より外にある')}
    ${area(b, normPdf, -4, -z, ROSE, 0.45)}${area(b, normPdf, z, 4, ROSE, 0.45)}
    ${curve(b, normPdf, INDIGO)}
    ${axes(b, [-4, -3, -2, -1, 0, 1, 2, 3, 4])}
    ${[-c, c].map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 52}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="2 2" />`).join('')}
    <text x="${f1(PX(b, c) - 4)}" y="${b.y + 62}" text-anchor="end" font-size="12.4" fill="${SLATE}">1.96</text>
    <text x="${f1(PX(b, -c) + 4)}" y="${b.y + 62}" font-size="12.4" fill="${SLATE}">−1.96</text>
    <line x1="${f1(PX(b, z))}" y1="${b.y + 6}" x2="${f1(PX(b, z))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.6" />
    <text x="${f1(PX(b, z) + 4)}" y="${b.y + 16}" font-size="13.2" font-weight="700" fill="${ROSE}">観測値 ${z}</text>
    <line x1="${f1(PX(b, -z))}" y1="${b.y + 40}" x2="${f1(PX(b, -z))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1" stroke-dasharray="3 2" />
    <text x="${f1(PX(b, -z) - 4)}" y="${b.y + 50}" text-anchor="end" font-size="12.4" fill="${ROSE}">−${z}</text>
    <text x="${f1(PX(b, 3.1))}" y="${f1(PY(b, 0.06))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">${(1 - Phi(z)).toFixed(3)}</text>
    <text x="${f1(PX(b, -3.1))}" y="${f1(PY(b, 0.06))}" text-anchor="middle" font-size="12.4" fill="${ROSE}">${(1 - Phi(z)).toFixed(3)}</text>
    <text x="${W / 2}" y="16" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">P値 ＝ 赤い面積の合計 ＝ ${p.toFixed(3)}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">帰無仮説（差は0）のもとでの z の分布</text>
  </svg>`;
  const cap = `赤い面積は、観測値 ${z} より外側（左右とも）です。灰色の点線は棄却域の境 ±1.96 です。`;
  return fig(svg, cap);
}

// ============ 1.21：分散分析（群間と群内） ============
function anovaDots(): string {
  const W = 350, H = 250;
  const base: Record<string, number[]> = { 煮玉子: [52, 48, 55, 51, 49], チャーシュー: [58, 61, 57, 60, 59], メンマ: [50, 52, 48, 51, 49] };
  const groups = Object.entries(base).map(([k, v]) => { const m = v.reduce((s, x) => s + x, 0) / v.length; return [k, [...v, ...v.map((x) => 2 * m - x)]] as [string, number[]]; });
  const all = groups.flatMap(([, v]) => v);
  const G = all.reduce((s, x) => s + x, 0) / all.length;
  const means = groups.map(([, v]) => v.reduce((s, x) => s + x, 0) / v.length);
  const ssb = groups.reduce((s, [, v], i) => s + v.length * (means[i] - G) ** 2, 0);
  const ssw = groups.reduce((s, [, v], i) => s + v.reduce((t, x) => t + (x - means[i]) ** 2, 0), 0);
  const k = groups.length, n = all.length;
  const F = (ssb / (k - 1)) / (ssw / (n - k));
  const b: Box = { x: 40, y: 24, w: 296, h: 170, xMin: 0, xMax: 3, yMax: 1 };
  const yMin = 44, yMax = 64;
  const py = (y: number) => b.y + b.h - ((y - yMin) / (yMax - yMin)) * b.h;
  const cols = [AMBER, ROSE, TEAL];
  const dots = groups.map(([name, v], i) => {
    const cx = PX(b, i + 0.5);
    const seen: Record<number, number> = {};
    return `${v.map((y) => { const j = (seen[y] = (seen[y] || 0) + 1) - 1; return `<circle cx="${f1(cx - 12 + j * 7)}" cy="${f1(py(y))}" r="3.2" fill="${cols[i]}" fill-opacity="0.8" />`; }).join('')}
      <line x1="${f1(cx - 34)}" y1="${f1(py(means[i]))}" x2="${f1(cx + 34)}" y2="${f1(py(means[i]))}" stroke="${cols[i]}" stroke-width="2.4" />
      <text x="${f1(cx)}" y="${b.y + b.h + 16}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">${name}</text>
      <text x="${f1(cx + 36)}" y="${f1(py(means[i]) + 4)}" font-size="12.4" fill="${cols[i]}">${means[i]}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '3つのトッピングの日ごとの売上：群の平均どうしの離れ方（群間）と、群の中の散らばり（群内）')}
    ${[45, 50, 55, 60].map((v) => `<text x="${b.x - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text><line x1="${b.x}" y1="${f1(py(v))}" x2="${b.x + b.w}" y2="${f1(py(v))}" stroke="#f1f5f9" />`).join('')}
    <line x1="${b.x}" y1="${f1(py(G))}" x2="${b.x + b.w}" y2="${f1(py(G))}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${b.x + b.w - 2}" y="${f1(py(G) - 5)}" text-anchor="end" font-size="12.4" fill="${SLATE}">全体平均 ${f1(G)}</text>
    ${dots}
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">点＝1日の売上（万円）・太線＝そのトッピングの平均</text>
  </svg>`;
  const cap = `<strong>群間変動</strong>は太線が全体平均（点線）からどれだけ離れているか、<strong>群内変動</strong>は同じ色の点が太線のまわりにどれだけ散らばっているかです。チャーシューの太線が群内の散らばりよりはるかに大きく離れているので、F が大きくなります。`;
  return fig(svg, cap);
}

// ============ 2.5：クラスター分析。第2〜4節は同じ9人の客（来店回数・購入額）を通して使う ============
const CL_PTS: [string, number, number][] = [['A', 1, 2], ['B', 2, 1], ['C', 2.5, 2.5], ['D', 7, 1], ['E', 8.5, 2], ['F', 6.5, 3], ['G', 3, 6.5], ['H', 3.5, 8.5], ['I', 5.5, 7]];
const CL_XY: number[][] = CL_PTS.map(([, x, y]) => [x, y]);
const CL_COL = [AMBER, TEAL, INDIGO];
const CL_COLD = ['#b45309', TEAL, INDIGO];
const clD = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const clCen = (Q: number[][]) => [Q.reduce((s, p) => s + p[0], 0) / Q.length, Q.reduce((s, p) => s + p[1], 0) / Q.length];
const clNearest = (P: number[][], C: number[][]) => P.map((p) => C.reduce((b, c, k) => (clD(p, c) < clD(p, C[b]) - 1e-12 ? k : b), 0));
const clW = (P: number[][], C: number[][], a: number[]) => P.reduce((s, p, i) => s + (p[0] - C[a[i]][0]) ** 2 + (p[1] - C[a[i]][1]) ** 2, 0);
// k-means。1段（割り当て・重心の更新）ごとの重心・割り当て・平方和を残す
function clKmeans(P: number[][], C0: number[][]) {
  let C = C0.map((c) => [...c]), a: number[] = [];
  const log: { kind: 'a' | 'c'; C: number[][]; a: number[]; w: number }[] = [];
  for (let it = 0; it < 60; it++) {
    const b = clNearest(P, C);
    if (a.length && b.every((v, i) => v === a[i])) break;
    a = b;
    log.push({ kind: 'a', C, a, w: clW(P, C, a) });
    C = C.map((c, k) => { const m = P.filter((_, i) => a[i] === k); return m.length ? clCen(m) : c; });
    log.push({ kind: 'c', C, a, w: clW(P, C, a) });
  }
  return { C, a, w: clW(P, C, a), log };
}
// 初めの重心をデータ点の全組み合わせから選び、平方和が最小の結果を返す
function clBest(P: number[][], k: number) {
  let best: ReturnType<typeof clKmeans> | undefined;
  const rec = (st: number, cur: number[]) => {
    if (cur.length === k) { const r = clKmeans(P, cur.map((i) => P[i])); if (!best || r.w < best.w - 1e-9) best = r; return; }
    for (let i = st; i < P.length; i++) rec(i + 1, [...cur, i]);
  };
  rec(0, []);
  return best!;
}
// 凝集型の階層型。併合の記録と、k 群に切ったときの群を返す
type ClNode = { ids: number[]; h: number; l?: ClNode; r?: ClNode };
function clAgglo(P: number[][], method: 'single' | 'complete' | 'average' | 'ward', k = 1) {
  let cs: ClNode[] = P.map((_, i) => ({ ids: [i], h: 0 }));
  const link = (a: ClNode, b: ClNode) => {
    if (method === 'ward') return ((a.ids.length * b.ids.length) / (a.ids.length + b.ids.length)) * clD(clCen(a.ids.map((i) => P[i])), clCen(b.ids.map((i) => P[i]))) ** 2;
    const v = a.ids.flatMap((i) => b.ids.map((j) => clD(P[i], P[j])));
    return method === 'single' ? Math.min(...v) : method === 'complete' ? Math.max(...v) : v.reduce((s, x) => s + x, 0) / v.length;
  };
  while (cs.length > k) {
    let bi = 0, bj = 1, bd = Infinity;
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const v = link(cs[i], cs[j]); if (v < bd - 1e-12) { bd = v; bi = i; bj = j; } }
    const nn: ClNode = { ids: [...cs[bi].ids, ...cs[bj].ids], h: bd, l: cs[bi], r: cs[bj] };
    cs = cs.filter((_, i) => i !== bi && i !== bj).concat(nn);
  }
  return cs;
}
const clSil = (P: number[][], a: number[]) => P.map((p, i) => {
  const mean = (g: number) => { const m = P.filter((_, j) => j !== i && a[j] === g); return m.length ? m.reduce((s, q) => s + clD(p, q), 0) / m.length : NaN; };
  const ai = mean(a[i]);
  if (isNaN(ai)) return { a: NaN, b: NaN, s: 0 };
  const bi = Math.min(...[...new Set(a)].filter((g) => g !== a[i]).map(mean));
  return { a: ai, b: bi, s: (bi - ai) / Math.max(ai, bi) };
});
// 9人の散布図の枠（0〜9.5 の正方形）
function clPanel(x0: number, y0: number, s: number, lim = 9.5) {
  const X = (x: number) => x0 + (x / lim) * s, Y = (y: number) => y0 + s - (y / lim) * s;
  const frame = `<rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="#fff" stroke="#cbd5e1" />`;
  const ln = (p: number[], q: number[], c: string, w = 1.2, dash = '', op = 1) => `<line x1="${f1(X(p[0]))}" y1="${f1(Y(p[1]))}" x2="${f1(X(q[0]))}" y2="${f1(Y(q[1]))}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}${op < 1 ? ` stroke-opacity="${op}"` : ''} />`;
  const dot = (p: number[], c: string, r = 4) => `<circle cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="${r}" fill="${c}" />`;
  const cross = (p: number[], c: string, r = 5) => `<path d="M${f1(X(p[0]) - r)},${f1(Y(p[1]) - r)} l${2 * r},${2 * r} m0,${-2 * r} l${-2 * r},${2 * r}" stroke="${c}" stroke-width="2.8" fill="none" />`;
  return { X, Y, frame, ln, dot, cross };
}

// ---- 節1：同じ3人でも、測り方で「近い方」が変わる ----
function distFour(): string {
  const W = 344, H = 440, s = 138;
  const S = [2, 2], P = [5, 2], Q = [4, 4], rho = 0.8;
  const mah = (p: number[]) => { const u = p[0] - S[0], v = p[1] - S[1]; return Math.sqrt((u * u - 2 * rho * u * v + v * v) / (1 - rho * rho)); };
  const cos = (p: number[]) => (p[0] * S[0] + p[1] * S[1]) / (Math.hypot(p[0], p[1]) * Math.hypot(S[0], S[1]));
  const eu = [clD(S, P), clD(S, Q)], mn = [P, Q].map((p) => Math.abs(p[0] - S[0]) + Math.abs(p[1] - S[1])), mh = [mah(P), mah(Q)], cs = [cos(P), cos(Q)];
  const panel = (i: number, title: string, draw: (p: ReturnType<typeof clPanel>) => string, v: number[], near: 'P' | 'Q') => {
    const x0 = 24 + (i % 2) * 172, y0 = 26 + Math.floor(i / 2) * 202;
    const p = clPanel(x0, y0, s, 6);
    const id = `df${i}`;
    return `<text x="${x0}" y="${y0 - 9}" font-size="13" font-weight="700" fill="${INK}">${title}</text>${p.frame}
      <clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${s}" height="${s}" /></clipPath><g clip-path="url(#${id})">${draw(p)}</g>
      ${p.dot(S, INK, 4.5)}${p.dot(P, TEAL, 4.5)}${p.dot(Q, ROSE, 4.5)}
      ${halo(p.X(S[0]) - 7, p.Y(S[1]) + 14, 'S', INK, { anchor: 'middle', bold: true })}${halo(p.X(P[0]) + 8, p.Y(P[1]) + 14, 'P', TEAL, { anchor: 'middle', bold: true })}${halo(p.X(Q[0]) + 7, p.Y(Q[1]) - 7, 'Q', ROSE, { anchor: 'middle', bold: true })}
      ${i % 2 ? '' : [2, 4, 6].map((t) => `<text x="${x0 - 5}" y="${f1(p.Y(t) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
      ${[0, 2, 4, 6].map((t) => `<text x="${f1(p.X(t))}" y="${y0 + s + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
      <text x="${x0 + s / 2}" y="${y0 + s + 32}" text-anchor="middle" font-size="12.4" fill="${INK}"><tspan fill="${TEAL}"${near === 'P' ? ' font-weight="700"' : ''}>P ${f2(v[0])}</tspan>　<tspan fill="${ROSE}"${near === 'Q' ? ' font-weight="700"' : ''}>Q ${f2(v[1])}</tspan>　→ <tspan font-weight="700">${near}</tspan></text>`;
  };
  const poly = (p: ReturnType<typeof clPanel>, pts: number[][]) => `<polygon points="${pts.map((q) => `${f1(p.X(q[0]))},${f1(p.Y(q[1]))}`).join(' ')}" fill="${SLATE}" fill-opacity="0.12" stroke="${SLATE}" stroke-width="1.6" />`;
  const ring = (fn: (t: number) => number[]) => Array.from({ length: 72 }, (_, i) => fn((i / 72) * 2 * Math.PI));
  const ell = (t: number) => { const r = mh[1]; return [S[0] + r * Math.cos(t), S[1] + r * (rho * Math.cos(t) + Math.sqrt(1 - rho * rho) * Math.sin(t))]; };
  const svg = `${svgOpen(W, H, '基準のSから、PとQのどちらが近いか。ユークリッド距離ではQ、マンハッタン距離ではP、相関0.8のマハラノビス距離ではQ、コサイン類似度ではQが近い。灰の線はSから同じ距離の点の集まりで、円、ひし形、傾いた楕円、原点からの直線になる')}
    ${panel(0, 'ユークリッド：円', (p) => poly(p, ring((t) => [S[0] + eu[1] * Math.cos(t), S[1] + eu[1] * Math.sin(t)])), eu, 'Q')}
    ${panel(1, 'マンハッタン：ひし形', (p) => poly(p, [[S[0] + mn[0], S[1]], [S[0], S[1] + mn[0]], [S[0] - mn[0], S[1]], [S[0], S[1] - mn[0]]]), mn, 'P')}
    ${panel(2, 'マハラノビス：楕円', (p) => poly(p, ring(ell)), mh, 'Q')}
    ${panel(3, 'コサイン：向き', (p) => p.ln([0, 0], [6, 6], SLATE, 1.8) + p.ln([0, 0], [6, 2.4], SLATE, 1.4, '4 3'), cs, 'Q')}
    ${footLines(W, H, [{ s: '横軸＝商品1の個数／縦軸＝商品2の個数' }, { s: '→＝S に近い方', color: INK }])}
  </svg>`;
  return fig(svg, '灰の円・ひし形・楕円は、S からの距離が等しい点の集まりです。コサイン類似度だけは大きいほど似ていて、原点から見た向きが同じ S と Q は1になります（マハラノビス距離は、2商品の標準偏差が1、相関が0.8のとき）。');
}

// ---- 節1：標準化の前後で近い人が入れ替わる ----
function scaleStd(): string {
  const W = 344, H = 250, s = 140, y0 = 46;
  const raw: [string, number, number, string][] = [['U', 30, 500, INK], ['V', 32, 540, TEAL], ['T', 60, 505, ROSE]];
  const sd = [15, 200];
  const z = raw.map(([, a, b]) => [(a - 30) / sd[0], (b - 500) / sd[1]]);
  const dr = [1, 2].map((i) => Math.hypot(raw[i][1] - 30, raw[i][2] - 500)), dz = [1, 2].map((i) => Math.hypot(...z[i]));
  const panel = (x0: number, title: string, pts: number[][], span: number, unit: string[], d: number[], fmt: (v: number) => string, near: number) => {
    const X = (v: number) => x0 + 18 + (v / span) * (s - 36), Y = (v: number) => y0 + s - 18 - (v / span) * (s - 36);
    const seg = (i: number) => `<line x1="${f1(X(0))}" y1="${f1(Y(0))}" x2="${f1(X(pts[i][0]))}" y2="${f1(Y(pts[i][1]))}" stroke="${raw[i][3]}" stroke-width="2"${i === near ? '' : ' stroke-dasharray="5 3"'} />`;
    return `<text x="${x0}" y="${y0 - 28}" font-size="13" font-weight="700" fill="${INK}">${title}</text>
      <text x="${x0}" y="${y0 - 10}" font-size="12.4" fill="${INK}"><tspan fill="${TEAL}"${near === 1 ? ' font-weight="700"' : ''}>UV ${fmt(d[0])}</tspan>　<tspan fill="${ROSE}"${near === 2 ? ' font-weight="700"' : ''}>UT ${fmt(d[1])}</tspan></text>
      <rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="#fff" stroke="#cbd5e1" />
      ${seg(1)}${seg(2)}
      ${pts.map((p, i) => `<circle cx="${f1(X(p[0]))}" cy="${f1(Y(p[1]))}" r="4.5" fill="${raw[i][3]}" />${halo(X(p[0]) + (i === 0 ? -9 : 0), Y(p[1]) + (i === 0 ? 14 : -9), raw[i][0], raw[i][3], { anchor: 'middle', bold: true })}`).join('')}
      <text x="${x0 + s / 2}" y="${y0 + s + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横：${unit[0]}</text>
      <text x="${x0 + s / 2}" y="${y0 + s + 32}" text-anchor="middle" font-size="12.4" fill="${SLATE}">縦：${unit[1]}</text>`;
  };
  const svg = `${svgOpen(W, H, '30歳500万円のU、32歳540万円のV、60歳505万円のT。そのままの数ではUに近いのは30歳離れたT。標準化するとVの方がずっと近い')}
    ${panel(16, 'そのままの数', raw.map(([, a, b]) => [a - 30, b - 500]), 42, ['年齢（歳）', '年収（万円）'], dr, f1, 2)}
    ${panel(188, '標準化した後', z, 2.1, ['年齢（標準化）', '年収（標準化）'], dz, f1, 1)}
    ${footLines(W, H, [{ s: 'U 30歳・500万円、V 32歳・540万円、T 60歳・505万円' }])}
  </svg>`;
  return fig(svg, 'そのままの数では、年齢が30歳も離れた T の方が U に近くなります。標準偏差（年齢15歳、年収200万円とした）で割ると、V が近くなります。');
}

// ---- 節2：9人の距離行列 ----
function distMatrix(): string {
  const W = 344, H = 296, c = 33, x0 = 32, y0 = 6, n = 9;
  const D = CL_XY.map((p) => CL_XY.map((q) => clD(p, q)));
  let mn = [1, 0];
  let out = '';
  for (let i = 1; i < n; i++) for (let j = 0; j < i; j++) if (D[i][j] < D[mn[0]][mn[1]] - 1e-12) mn = [i, j];
  for (let i = 0; i < n; i++) {
    out += `<text x="${x0 - 8}" y="${y0 + i * 29 + 19}" text-anchor="end" font-size="13" font-weight="700" fill="${CL_COLD[Math.floor(i / 3)]}">${CL_PTS[i][0]}</text>`;
    for (let j = 0; j < i; j++) {
      const near = D[i][j] < 3, hit = i === mn[0] && j === mn[1];
      out += `<rect x="${x0 + j * c}" y="${y0 + i * 29}" width="${c - 2}" height="27" fill="${near ? CL_COL[Math.floor(i / 3)] : SLATE}" fill-opacity="${near ? 0.28 : 0.08}"${hit ? ` stroke="${ROSE}" stroke-width="2.4"` : ''} /><text x="${x0 + j * c + (c - 2) / 2}" y="${y0 + i * 29 + 18}" text-anchor="middle" font-size="12.4"${near ? ' font-weight="700"' : ''} fill="${INK}">${f1(D[i][j])}</text>`;
    }
    out += `<text x="${x0 + i * c + (c - 2) / 2}" y="${y0 + i * 29 + 19}" text-anchor="middle" font-size="13" font-weight="700" fill="${CL_COLD[Math.floor(i / 3)]}">${CL_PTS[i][0]}</text>`;
  }
  const svg = `${svgOpen(W, H, `9人の距離行列。最も小さいのは ${CL_PTS[mn[1]][0]} と ${CL_PTS[mn[0]][0]} の ${f1(D[mn[0]][mn[1]])}。A・B・C、D・E・F、G・H・I の中の距離は3より小さく、それ以外は4以上`)}
    ${out}${footLines(W, H, [{ s: '赤枠＝最も近い組' }])}
  </svg>`;
  return fig(svg, `行と列の交わるマスが、その2人のユークリッド距離です。色の付いた9マスは3より小さく、ほかは4以上です。`);
}

// ---- 節2：散布図とデンドログラム（群平均法） ----
function dendrogram(): string {
  const root = clAgglo(CL_XY, 'average')[0];
  const order: number[] = [];
  const walk = (n: ClNode) => { if (!n.l) order.push(n.ids[0]); else { walk(n.l); walk(n.r!); } };
  walk(root);
  const hs: number[] = [];
  const all = (n: ClNode) => { if (n.l) { hs.push(n.h); all(n.l); all(n.r!); } };
  all(root); hs.sort((a, b) => a - b);
  const W = 344, H = 478, S = clPanel(84, 8, 180);
  const T = { x: 34, y: 246, w: 300, h: 176 }, hMax = 7;
  const dy = (h: number) => T.y + T.h - (h / hMax) * T.h;
  const lx = (i: number) => T.x + 12 + (order.indexOf(i) * (T.w - 78)) / 8;
  const col = (n: ClNode) => (n.h < 3 ? CL_COL[Math.floor(n.ids[0] / 3)] : INK);
  const draw = (n: ClNode): { s: string; x: number } => {
    if (!n.l) return { s: '', x: lx(n.ids[0]) };
    const a = draw(n.l), b = draw(n.r!);
    return { s: `${a.s}${b.s}<path d="M${f1(a.x)},${f1(dy(n.l.h))} V${f1(dy(n.h))} H${f1(b.x)} V${f1(dy(n.r!.h))}" fill="none" stroke="${col(n)}" stroke-width="2" />${halo(a.x - 10, dy(n.h) + 10, '①②③④⑤⑥⑦⑧'[hs.indexOf(n.h)], col(n), { anchor: 'middle', bold: true, size: 13 })}`, x: (a.x + b.x) / 2 };
  };
  const cut = (h: number, t: string) => `<line x1="${T.x}" y1="${f1(dy(h))}" x2="${T.x + T.w - 50}" y2="${f1(dy(h))}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="5 3" /><text x="${T.x + T.w - 46}" y="${f1(dy(h) + 4)}" font-size="12.4" font-weight="700" fill="${ROSE}">${t}</text>`;
  const hB = (hs[6] + hs[7]) / 2;
  const svg = `${svgOpen(W, H, `9人の散布図とデンドログラム。AとBが距離${f2(hs[0])}で最初に結ばれ、3人ずつの群が${f2(hs[5])}までにでき、群どうしは${f2(hs[6])}と${f2(hs[7])}で結ばれる。高さ4で切ると3群、高さ${f1(hB)}で切ると2群`)}
    ${S.frame}
    ${[0, 3, 6, 9].map((t) => `<text x="${f1(S.X(t))}" y="203" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>${t ? `<text x="79" y="${f1(S.Y(t) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${t}</text>` : ''}`).join('')}
    <text x="174" y="219" text-anchor="middle" font-size="12.4" fill="${SLATE}">横＝来店回数（回/月）／縦＝購入額（千円/回）</text>
    ${CL_PTS.map(([n, x, y], i) => S.dot([x, y], CL_COL[Math.floor(i / 3)], 4.5) + halo(S.X(x) + 8, S.Y(y) + 4, n, INK, { bold: true })).join('')}
    <text x="4" y="238" font-size="13" font-weight="700" fill="${INK}">デンドログラム</text>
    ${[0, 2, 4, 6].map((v) => `<text x="${T.x - 6}" y="${f1(dy(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text><line x1="${T.x}" y1="${f1(dy(v))}" x2="${T.x + T.w - 50}" y2="${f1(dy(v))}" stroke="${SLATE}" stroke-opacity="0.15" />`).join('')}
    ${draw(root).s}
    ${cut(4, '3群')}${cut(hB, '2群')}
    ${order.map((i) => `<text x="${f1(lx(i))}" y="${T.y + T.h + 16}" text-anchor="middle" font-size="13" font-weight="700" fill="${CL_COLD[Math.floor(i / 3)]}">${CL_PTS[i][0]}</text>`).join('')}
    ${footLines(W, H, [{ s: '縦軸＝まとめたときの距離（群平均法）' }, { s: '赤い破線の高さで切ると、線より下のまとまりが群になる', color: ROSE }])}
  </svg>`;
  return fig(svg, `横線の高さが、その2つをまとめたときの距離です。①〜⑧はまとめた順番で、群どうしの距離の測り方は次で説明します。距離4で切れば3群、${f1(hB)} で切れば2群になります。`);
}

// ---- 節2：リンク法（A・B・C の群と D・E・F の群） ----
function linkage(): string {
  const W = 344, H = 330;
  const L = [0, 1, 2], R = [3, 4, 5];
  const pairs = L.flatMap((i) => R.map((j) => ({ i, j, v: clD(CL_XY[i], CL_XY[j]) })));
  const mn = pairs.reduce((a, b) => (b.v < a.v ? b : a)), mx = pairs.reduce((a, b) => (b.v > a.v ? b : a));
  const avg = pairs.reduce((s, p) => s + p.v, 0) / pairs.length;
  const row = (k: number, title: string, desc: string, v: number, c: string, segs: typeof pairs, w: number) => {
    const y0 = 8 + k * 100, u = 21;
    const X = (x: number) => 6 + x * u, Y = (y: number) => y0 + 84 - y * u;
    return `<rect x="4" y="${y0}" width="200" height="88" fill="#fff" stroke="#cbd5e1" />
      ${segs.map((p) => `<line x1="${f1(X(CL_XY[p.i][0]))}" y1="${f1(Y(CL_XY[p.i][1]))}" x2="${f1(X(CL_XY[p.j][0]))}" y2="${f1(Y(CL_XY[p.j][1]))}" stroke="${c}" stroke-width="${w}" />`).join('')}
      ${[...L, ...R].map((i) => `<circle cx="${f1(X(CL_XY[i][0]))}" cy="${f1(Y(CL_XY[i][1]))}" r="4.5" fill="${CL_COL[Math.floor(i / 3)]}" />${halo(X(CL_XY[i][0]), Y(CL_XY[i][1]) + (i === 1 || i === 3 ? 17 : -7), CL_PTS[i][0], INK, { anchor: 'middle', bold: true })}`).join('')}
      <text x="214" y="${y0 + 24}" font-size="13" font-weight="700" fill="${c}">${title}</text>
      <text x="214" y="${y0 + 44}" font-size="12.4" fill="${INK}">${desc}</text>
      <text x="214" y="${y0 + 64}" font-size="13" font-weight="700" fill="${INK}">${f1(v)}</text>`;
  };
  const nm = (p: { i: number; j: number }) => `${CL_PTS[p.i][0]}–${CL_PTS[p.j][0]}`;
  const svg = `${svgOpen(W, H, `A・B・Cの群とD・E・Fの群の距離。単リンク法は最も近い組${nm(mn)}の${f1(mn.v)}、完全リンク法は最も遠い組${nm(mx)}の${f1(mx.v)}、群平均法は9組の平均の${f1(avg)}`)}
    ${row(0, '単リンク法', `最も近い組 ${nm(mn)}`, mn.v, ROSE, [mn], 2.6)}
    ${row(1, '完全リンク法', `最も遠い組 ${nm(mx)}`, mx.v, '#7c3aed', [mx], 2.6)}
    ${row(2, '群平均法', '9組の平均', avg, SLATE, pairs, 1)}
    ${footLines(W, H, [{ s: '線＝距離を測る組' }])}
  </svg>`;
  return fig(svg, '同じ2つの群でも、どの組で測るかで距離が変わります。まとめる順番も変わることがあります。');
}

// ---- 節2：ウォード法（まとめたときの平方和の増え方） ----
function wardMerge(): string {
  const W = 344, H = 232, s = 106;
  const G = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
  const base = G.reduce((t, g) => { const Q = g.map((i) => CL_XY[i]), c = clCen(Q); return t + Q.reduce((a, p) => a + clD(p, c) ** 2, 0); }, 0);
  const cand = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => {
    const gs = [[...G[a], ...G[b]], G[3 - a - b]];
    const w = gs.reduce((t, g) => { const Q = g.map((i) => CL_XY[i]), c = clCen(Q); return t + Q.reduce((u, p) => u + clD(p, c) ** 2, 0); }, 0);
    return { a, b, gs, inc: w - base };
  });
  const best = cand.reduce((x, y) => (y.inc < x.inc ? y : x));
  const name = ['ABC', 'DEF', 'GHI'];
  const body = cand.map((q, k) => {
    const x0 = 4 + k * 115, p = clPanel(x0, 28, s);
    const hit = q === best;
    return `<text x="${x0 + s / 2}" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${name[q.a]}＋${name[q.b]}</text>${p.frame}
      ${q.gs.map((g, t) => { const c = clCen(g.map((i) => CL_XY[i])); return g.map((i) => p.ln(CL_XY[i], c, t === 0 ? ROSE : SLATE, 1.2, '', 0.7)).join('') + g.map((i) => p.dot(CL_XY[i], CL_COL[Math.floor(i / 3)], 3.8)).join('') + p.cross(c, t === 0 ? ROSE : SLATE, 4); }).join('')}
      <text x="${x0 + s / 2}" y="${28 + s + 20}" text-anchor="middle" font-size="12.4" fill="${INK}">平方和の増分</text>
      <text x="${x0 + s / 2}" y="${28 + s + 40}" text-anchor="middle" font-size="14" font-weight="700" fill="${hit ? ROSE : INK}">＋${f1(q.inc)}${hit ? '（最小）' : ''}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, `3つの群のうち2つをまとめる3通り。平方和の増分は ABC＋DEF が ${f1(cand[0].inc)}、ABC＋GHI が ${f1(cand[1].inc)}、DEF＋GHI が ${f1(cand[2].inc)} で、最小の ABC＋DEF をまとめる`)}
    ${body}
    ${footLines(W, H, [{ s: '×＝重心／線の長さの2乗の合計＝群の中の平方和' }, { s: `まとめる前の平方和は、3群の合計で ${f1(base)}` }])}
  </svg>`;
  return fig(svg, `3群から2群にするときの3つの候補です。平方和の増分が最も小さい ABC と DEF をまとめます。`);
}

// ---- 節2：リンク法で分かれ方が変わる（帯2本・橋のある2つのかたまり） ----
function linkShapes(): string {
  const W = 344, H = 304, w = 106, h = 92;
  const bands: number[][] = [];
  for (let i = 0; i < 18; i++) { const x = 0.5 + (9 * i) / 17; bands.push([x, 2.4 + 0.25 * Math.sin(3 * x)], [x, 5.6 + 0.25 * Math.cos(2.7 * x)]); }
  const r = normals(60, 11), blobs: number[][] = [];
  for (let i = 0; i < 14; i++) { blobs.push([2 + 0.62 * r[2 * i], 4 + 0.75 * r[2 * i + 1]], [8 + 0.62 * r[28 + 2 * i], 4 + 0.75 * r[29 + 2 * i]]); }
  [3.5, 4.2, 5, 5.8, 6.5].forEach((x, i) => blobs.push([x, 4 + [0.15, -0.1, 0.1, -0.12, 0.05][i]]));
  const ms: ['single' | 'complete' | 'ward', string][] = [['single', '単リンク法'], ['complete', '完全リンク法'], ['ward', 'ウォード法']];
  const row = (P: number[][], y0: number) => ms.map(([m], k) => {
    const x0 = 4 + k * 115, gs = clAgglo(P, m, 2).sort((a, b) => Math.min(...a.ids) - Math.min(...b.ids));
    const X = (x: number) => x0 + 3 + (x / 10) * (w - 6), Y = (y: number) => y0 + h - (y / 8) * h;
    return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#fff" stroke="#cbd5e1" />${gs.map((g, t) => g.ids.map((i) => t === 0 ? `<circle cx="${f1(X(P[i][0]))}" cy="${f1(Y(P[i][1]))}" r="3" fill="${AMBER}" />` : `<rect x="${f1(X(P[i][0]) - 2.8)}" y="${f1(Y(P[i][1]) - 2.8)}" width="5.6" height="5.6" fill="${TEAL}" />`).join('')).join('')}`;
  }).join('');
  const svg = `${svgOpen(W, H, '同じ点を3つのリンク法で2群に分けた結果。上の細長い帯2本は単リンク法だけが帯ごとに分け、下の点の列でつながった2つのかたまりは、単リンク法だと1つにつながり、完全リンク法とウォード法は左右に分ける')}
    ${ms.map(([, t], k) => `<text x="${4 + k * 115 + w / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${t}</text>`).join('')}
    <text x="4" y="38" font-size="12.4" fill="${SLATE}">細長い帯が2本あるデータ</text>${row(bands, 46)}
    <text x="4" y="160" font-size="12.4" fill="${SLATE}">2つのかたまりが、点の列でつながるデータ</text>${row(blobs, 168)}
    ${footLines(W, H, [{ s: '橙の丸と緑の四角＝2群に分けた結果' }])}
  </svg>`;
  return fig(svg, '単リンク法は近い点をたどるので、帯は正しく分けますが、点の列があると2つのかたまりを1つにつなぎ、端の1点だけを別の群にします。');
}

// ---- 節3：k-means の1段ごとの動きと平方和 ----
function kmeansSteps(): string {
  const { log } = clKmeans(CL_XY, [0, 1, 6].map((i) => CL_XY[i]));
  if (log.length !== 4) throw new Error('f-kmeans-steps：4段でない');
  const W = 344, H = 454, s = 146;
  const ttl = ['① 近い重心に割り当てる', '② 重心を平均へ移す', '③ 割り当て直す', '④ 重心を平均へ移す'];
  const body = log.map((st, k) => {
    const x0 = 8 + (k % 2) * 176, y0 = 26 + Math.floor(k / 2) * 206, p = clPanel(x0, y0, s);
    const prev = k > 0 ? log[k - 1] : undefined;
    return `<text x="${x0}" y="${y0 - 9}" font-size="12.4" font-weight="700" fill="${INK}">${ttl[k]}</text>${p.frame}
      ${CL_XY.map((q, i) => p.ln(q, st.C[st.a[i]], CL_COL[st.a[i]], 1.3, '', 0.6)).join('')}
      ${st.kind === 'c' && prev ? st.C.map((c, g) => (clD(c, prev.C[g]) > 0.05 ? p.ln(prev.C[g], c, INK, 1.4, '3 2') : '')).join('') : ''}
      ${CL_XY.map((q, i) => p.dot(q, CL_COL[st.a[i]], 4)).join('')}
      ${st.C.map((c, g) => p.cross(c, CL_COLD[g])).join('')}
      ${k === 0 ? [0, 1, 6].map((i) => halo(p.X(CL_XY[i][0]) - 9, p.Y(CL_XY[i][1]) + (i === 1 ? 14 : -4), CL_PTS[i][0], INK, { anchor: 'middle', bold: true })).join('') : ''}${k === 2 ? halo(p.X(2) + 14, p.Y(1) + 5, 'B', ROSE, { bold: true }) : ''}
      ${st.kind === 'a' && prev ? CL_XY.map((q, i) => (st.a[i] !== prev.a[i] ? `<circle cx="${f1(p.X(q[0]))}" cy="${f1(p.Y(q[1]))}" r="9" fill="none" stroke="${ROSE}" stroke-width="2" />` : '')).join('') : ''}
      <rect x="${x0}" y="${y0 + s + 8}" width="${f1((st.w / log[0].w) * 70)}" height="14" fill="${SLATE}" fill-opacity="0.6" />
      <text x="${f1(x0 + (st.w / log[0].w) * 70 + 5)}" y="${y0 + s + 20}" font-size="12.4" font-weight="700" fill="${INK}">W＝${f1(st.w)}</text>`;
  }).join('');
  const moved = CL_PTS.filter((_, i) => log[2].a[i] !== log[1].a[i]).map((q) => q[0]).join('・');
  const svg = `${svgOpen(W, H, `9人をk＝3で分ける4段。平方和Wは ${log.map((q) => f1(q.w)).join('、')} と、どの段でも減る。③で${moved}が別の群に移る`)}
    ${body}
    ${footLines(W, H, [{ s: '×＝重心／実線＝割り当て先まで／点線＝重心の動き' }, { s: '灰の帯＝W（実線の長さの2乗の合計）' }])}
  </svg>`;
  return fig(svg, `初めの重心は A・B・G の位置です。③で赤い丸の ${moved} が群を移ります。④の後は割り当て直しても誰も移らないので、ここで止まります。`);
}

// ---- 節3：初めの重心で結果が変わる ----
function kmeansInit(): string {
  const W = 344, H = 246, s = 146;
  const runs = [[0, 1, 6], [1, 6, 7]].map((c) => ({ c, r: clKmeans(CL_XY, c.map((i) => CL_XY[i])) }));
  const body = runs.map(({ c, r }, k) => {
    const x0 = 8 + k * 176, y0 = 26, p = clPanel(x0, y0, s);
    return `<text x="${x0}" y="${y0 - 9}" font-size="12.4" font-weight="700" fill="${INK}">初めの重心 ${c.map((i) => CL_PTS[i][0]).join('・')}</text>${p.frame}
      ${CL_XY.map((q, i) => p.ln(q, r.C[r.a[i]], CL_COL[r.a[i]], 1.3, '', 0.6)).join('')}
      ${CL_XY.map((q, i) => p.dot(q, CL_COL[r.a[i]], 4)).join('')}
      ${c.map((i) => `<circle cx="${f1(p.X(CL_XY[i][0]))}" cy="${f1(p.Y(CL_XY[i][1]))}" r="8" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 2" />${halo(p.X(CL_XY[i][0]) - 13, p.Y(CL_XY[i][1]) + (i === 0 ? -5 : i === 1 ? 10 : 4), CL_PTS[i][0], INK, { anchor: 'middle', bold: true })}`).join('')}
      ${r.C.map((q, g) => p.cross(q, CL_COLD[g])).join('')}
      <text x="${x0 + s / 2}" y="${y0 + s + 20}" text-anchor="middle" font-size="13" font-weight="700" fill="${k ? ROSE : INK}">止まった所の W＝${f1(r.w)}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, `初めの重心をA・B・Gに置くとW＝${f1(runs[0].r.w)}で3つのまとまりに分かれ、B・G・Hに置くとW＝${f1(runs[1].r.w)}で止まり、左下と右下の6人が1つの群のまま残る`)}
    ${body}
    ${footLines(W, H, [{ s: '破線の丸＝初めの重心／×＝止まったときの重心' }])}
  </svg>`;
  return fig(svg, '右は、上のまとまりに重心が2つ入ったまま止まりました。下の6人は、1つの重心を分け合っています。');
}

// ---- 節3：k-means が苦手な形（三日月・大きさの違い） ----
function kmeansShape(): string {
  const W = 344, H = 232, s = 160;
  const r = normals(400, 5);
  const moons: number[][] = [], mt: number[] = [];
  for (let i = 0; i < 26; i++) {
    const t = (Math.PI * i) / 25;
    moons.push([3.6 + 2.6 * Math.cos(t) + 0.14 * r[4 * i], 4.6 + 2.6 * Math.sin(t) + 0.14 * r[4 * i + 1]]); mt.push(0);
    moons.push([6.2 - 2.6 * Math.cos(t) + 0.14 * r[4 * i + 2], 5.6 - 2.6 * Math.sin(t) + 0.14 * r[4 * i + 3]]); mt.push(1);
  }
  const big: number[][] = [], bt: number[] = [];
  for (let i = 0; i < 70; i++) { const a = i * 2.39996, q = 3 * Math.sqrt((i + 0.5) / 70); big.push([3.5 + q * Math.cos(a), 5 + q * Math.sin(a)]); bt.push(0); }
  for (let i = 0; i < 12; i++) { const a = i * 2.39996, q = 0.75 * Math.sqrt((i + 0.5) / 12); big.push([8 + q * Math.cos(a), 5 + q * Math.sin(a)]); bt.push(1); }
  const panel = (k: number, title: string, P: number[][], truth: number[]) => {
    const x0 = 6 + k * 172, y0 = 26, p = clPanel(x0, y0, s, 10), b = clBest(P, 2);
    if (b.C[0][0] > b.C[1][0]) { b.C.reverse(); b.a = b.a.map((v) => 1 - v); }
    const [c0, c1] = b.C, m = [(c0[0] + c1[0]) / 2, (c0[1] + c1[1]) / 2], d = [-(c1[1] - c0[1]), c1[0] - c0[0]];
    const id = `ks${k}`;
    return `<text x="${x0}" y="${y0 - 9}" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>${p.frame}
      <clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${s}" height="${s}" /></clipPath>
      ${P.map((q, i) => { const c = b.a[i] ? TEAL : AMBER; return truth[i] ? `<rect x="${f1(p.X(q[0]) - 2.8)}" y="${f1(p.Y(q[1]) - 2.8)}" width="5.6" height="5.6" fill="${c}" />` : `<circle cx="${f1(p.X(q[0]))}" cy="${f1(p.Y(q[1]))}" r="3" fill="${c}" />`; }).join('')}
      <g clip-path="url(#${id})">${p.ln([m[0] - 9 * d[0], m[1] - 9 * d[1]], [m[0] + 9 * d[0], m[1] + 9 * d[1]], ROSE, 1.8)}</g>
      ${p.cross(c0, '#b45309')}${p.cross(c1, TEAL)}`;
  };
  const svg = `${svgOpen(W, H, 'k-means を k＝2 で当てた結果。左のかみ合った2つの三日月は、2つの重心の真ん中の直線で切られ、どちらの三日月も割れる。右の大きい円と小さい円では、境界が大きい円に食い込む')}
    ${panel(0, 'かみ合った三日月', moons, mt)}${panel(1, '大きさが違う', big, bt)}
    ${footLines(W, H, [{ s: '丸と四角＝本当のまとまり／色＝k-means の答え' }, { s: '赤い線＝2つの重心（×）から等しい距離の線', color: ROSE }])}
  </svg>`;
  return fig(svg, '近い方の重心に割り当てるので、2群の境目は重心どうしの真ん中を通る直線になります。三日月は両方とも割れ、大きい円は端が小さい円の群に取られます。');
}

// ---- 節4：エルボー法（k＝1〜5 の平方和と分かれ方） ----
function elbowCurve(): string {
  const ks = [1, 2, 3, 4, 5], res = ks.map((k) => clBest(CL_XY, k));
  const W = 344, H = 366;
  const P = plane({ x0: 40, y0: 14, w: 290, h: 150, xMin: 0.8, xMax: 5.2, yMin: 0, yMax: 125 });
  const small = [2, 3, 4].map((k, t) => {
    const x0 = 4 + t * 115, y0 = 226, p = clPanel(x0, y0, 106), r = res[k - 1];
    const cols = [AMBER, TEAL, INDIGO, SLATE];
    // 色は、群の先頭の人の並び順で決める
    const firsts = [...new Set(r.a)];
    const pal = k === 2 ? [AMBER, INDIGO] : cols;
    return `<text x="${x0 + 53}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k === 3 ? ROSE : INK}">k＝${k}</text>${p.frame}
      ${CL_XY.map((q, i) => p.ln(q, r.C[r.a[i]], pal[firsts.indexOf(r.a[i])], 1.2, '', 0.6)).join('')}${CL_XY.map((q, i) => p.dot(q, pal[firsts.indexOf(r.a[i])], 3.8)).join('')}`;
  }).join('');
  const svg = `${svgOpen(W, H, `9人のデータの平方和Wは、k＝1から順に ${res.map((r) => f1(r.w)).join('、')}。k＝3までは大きく減り、その後はほとんど減らない`)}
    ${P.yTicks([0, 50, 100])}
    <polyline points="${res.map((r, i) => `${f1(P.X(i + 1))},${f1(P.Y(r.w))}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="2" />
    ${res.map((r, i) => `<circle cx="${f1(P.X(i + 1))}" cy="${f1(P.Y(r.w))}" r="${i === 2 ? 6 : 4}" fill="${i === 2 ? ROSE : INK}" />${halo(P.X(i + 1) + (i < 2 ? 9 : i === 2 ? 4 : 0), P.Y(r.w) - (i < 2 ? 2 : 12), i === 2 ? `肘 ${f1(r.w)}` : f1(r.w), i === 2 ? ROSE : INK, { anchor: i < 3 ? 'start' : 'middle', bold: i === 2 })}`).join('')}
    ${P.xAxis(ks, 3)}
    <text x="185" y="196" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝クラスターの数 k／縦軸＝平方和 W</text>
    ${small}
    ${footLines(W, H, [{ s: '下＝それぞれの k での分かれ方' }])}
  </svg>`;
  return fig(svg, 'k＝3 までは離れたまとまりが分かれるので W が大きく減ります。k＝4 はまとまりの1つを割るだけなので、ほとんど減りません。');
}

// ---- 節4：シルエット係数の a と b（C さん） ----
function silAB(): string {
  const W = 344, H = 258, s = 158;
  const good = [0, 0, 0, 1, 1, 1, 2, 2, 2], bad = [0, 0, 1, 1, 1, 1, 2, 2, 2];
  const body = [good, bad].map((a, k) => {
    const x0 = 6 + k * 173, y0 = 26, p = clPanel(x0, y0, s), v = clSil(CL_XY, a)[2], c = CL_XY[2];
    const other = a[2] === 0 ? 1 : 0;
    const chk = [0, 1, 2].filter((g) => g !== a[2]).map((g) => ({ g, m: CL_XY.filter((_, i) => i !== 2 && a[i] === g).reduce((t, q) => t + clD(c, q), 0) / CL_XY.filter((_, i) => i !== 2 && a[i] === g).length })).sort((u, w) => u.m - w.m)[0].g;
    if (chk !== other) throw new Error('f-sil-ab：隣の群が違う');
    return `<text x="${x0}" y="${y0 - 9}" font-size="12.4" font-weight="700" fill="${INK}">${k ? 'C を緑の群に入れると' : 'C が橙の群にいるとき'}</text>${p.frame}
      ${CL_XY.map((q, i) => (i !== 2 && a[i] === a[2] ? p.ln(c, q, INK, 1.8) : a[i] === other ? p.ln(c, q, ROSE, 1.6, '4 3') : '')).join('')}
      ${CL_XY.map((q, i) => p.dot(q, CL_COL[a[i]], i === 2 ? 6 : 4.2)).join('')}
      ${halo(p.X(c[0]) + 1, p.Y(c[1]) - 10, 'C', INK, { anchor: 'middle', bold: true })}
      ${k ? '' : `<text x="${x0 + s - 6}" y="${f1(p.Y(5.2))}" text-anchor="end" font-size="12.4" fill="${INDIGO}">藍までは平均 ${f2([6, 7, 8].reduce((t, j) => t + clD(c, CL_XY[j]), 0) / 3)}</text>`}
      <text x="${x0}" y="${y0 + s + 18}" font-size="12.4" fill="${INK}">a＝${f2(v.a)}、<tspan fill="${ROSE}">b＝${f2(v.b)}</tspan></text>
      <text x="${x0}" y="${y0 + s + 36}" font-size="13" font-weight="700" fill="${INK}">s＝${v.s < 0 ? '−' : ''}${f2(Math.abs(v.s))}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, 'Cさんのシルエット係数。自分の群にいるとaが1.58、bが4.93でs＝0.68。隣の群に入れるとaとbが入れ替わりs＝−0.68')}
    ${body}
    ${footLines(W, H, [{ s: '黒い線の平均＝a／赤い破線の平均＝b' }])}
  </svg>`;
  return fig(svg, 'a は同じ群の人までの平均、b は最も近い別の群の人までの平均です。右のように、隣の群の方が近いと s は負になります。');
}

// ---- 節4：1人ずつのシルエット係数と平均（k＝2〜4） ----
function silK(): string {
  const W = 344, H = 236;
  const cols = [[AMBER, INDIGO], [AMBER, TEAL, INDIGO], [AMBER, TEAL, INDIGO, SLATE]];
  const means: number[] = [];
  const body = [2, 3, 4].map((k, t) => {
    const r = clBest(CL_XY, k), v = clSil(CL_XY, r.a), firsts = [...new Set(r.a)];
    const x0 = 20 + t * 111, w = 90, X = (u: number) => x0 + u * w, m = v.reduce((u, q) => u + q.s, 0) / 9;
    means.push(m);
    return `<text x="${x0 + w / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${k === 3 ? ROSE : INK}">k＝${k}：平均 ${f2(m)}</text>
      ${v.map((q, i) => { const y = 28 + i * 17; return `${t === 0 ? `<text x="10" y="${y + 11}" text-anchor="middle" font-size="12" fill="${INK}">${CL_PTS[i][0]}</text>` : ''}<rect x="${f1(X(0))}" y="${y}" width="${f1(Math.max(0, q.s) * w)}" height="13" fill="${cols[t][firsts.indexOf(r.a[i])]}" fill-opacity="0.75" />`; }).join('')}
      <line x1="${x0}" y1="24" x2="${x0}" y2="184" stroke="${SLATE}" /><line x1="${x0}" y1="184" x2="${x0 + w}" y2="184" stroke="${SLATE}" />
      <line x1="${f1(X(m))}" y1="24" x2="${f1(X(m))}" y2="184" stroke="${INK}" stroke-width="1.8" stroke-dasharray="4 3" />
      ${[0, 0.5, 1].map((u) => `<text x="${f1(X(u))}" y="199" text-anchor="middle" font-size="12" fill="${SLATE}">${u}</text>`).join('')}`;
  }).join('');
  const svg = `${svgOpen(W, H, `9人のシルエット係数。平均は k＝2 で ${f2(means[0])}、k＝3 で ${f2(means[1])}、k＝4 で ${f2(means[2])}。k＝3 が最大`)}
    ${body}
    ${footLines(W, H, [{ s: '帯＝1人ずつの s（色は群）／破線＝9人の平均' }])}
  </svg>`;
  return fig(svg, '平均が最も大きいのは k＝3 です。k＝4 では、2つに割られた群の3人の s が小さくなります（1人だけの群の s は0とします）。');
}

// ============ 3.2：時系列（トレンドと季節性） ============
function timeSeries(): string {
  const W = 350, H = 230;
  const a = 181.25, base = 331.25, s = 1.25;
  const y = (t: number) => base + s * t - a * Math.cos((2 * Math.PI * t) / 12);
  const b: Box = { x: 40, y: 24, w: 296, h: 150, xMin: 0, xMax: 35, yMax: 1 };
  const yMin = 0, yMax = 600;
  const py = (v: number) => b.y + b.h - ((v - yMin) / (yMax - yMin)) * b.h;
  const pts = Array.from({ length: 36 }, (_, t) => `${f1(PX(b, t))},${f1(py(y(t)))}`).join(' ');
  const svg = `${svgOpen(W, H, 'アイスクリームの月次売上：夏に高く冬に低い季節性と、少しずつ伸びるトレンド')}
    ${[100, 300, 500].map((v) => `<text x="${b.x - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text><line x1="${b.x}" y1="${f1(py(v))}" x2="${b.x + b.w}" y2="${f1(py(v))}" stroke="#f1f5f9" />`).join('')}
    <polyline points="${pts}" fill="none" stroke="${INDIGO}" stroke-width="2" />
    ${Array.from({ length: 36 }, (_, t) => `<circle cx="${f1(PX(b, t))}" cy="${f1(py(y(t)))}" r="2.2" fill="${INDIGO}" />`).join('')}
    <line x1="${f1(PX(b, 0))}" y1="${f1(py(base))}" x2="${f1(PX(b, 35))}" y2="${f1(py(base + s * 35))}" stroke="${AMBER}" stroke-width="1.8" stroke-dasharray="5 3" />
    <text x="${f1(PX(b, 24))}" y="${f1(py(base + s * 24) - 10)}" text-anchor="middle" font-size="12.4" fill="#b45309">トレンド</text>
    ${[0, 12, 24].map((t, i) => `<text x="${f1(PX(b, t))}" y="${b.y + b.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${i + 1}年目1月</text>`).join('')}
    <text x="${f1(PX(b, 6))}" y="${f1(py(y(6)) - 8)}" text-anchor="middle" font-size="12.4" fill="${INK}">7月 ${Math.round(y(6))}</text>
    <text x="${f1(PX(b, 0) + 4)}" y="${f1(py(y(0)) + 16)}" font-size="12.4" fill="${INK}">1月 ${Math.round(y(0))}</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">月次売上（万円）の3年分</text>
  </svg>`;
  const cap = `説明のための数字（1月 ${Math.round(y(0))}万円・7月 ${Math.round(y(6))}万円・翌1月 ${Math.round(y(12))}万円）に合わせて3年分を描いたものです（不規則な揺れは省いています）。12か月ごとに山と谷をくり返す波が<strong>季節性</strong>、波の中心が少しずつ上がっていく橙の点線が<strong>トレンド</strong>です。`;
  return fig(svg, cap);
}

// ============ 3.5：カプラン・マイヤー曲線（本文の表と同じ10人） ============
function kaplanMeier(): string {
  // 10人の追跡（か月）。true＝死亡、false＝打ち切り。10か月で調査終了（4人まだ生存）
  const data: [number, boolean][] = [[2, true], [3, false], [5, true], [6, false], [8, true], [8, true], [10, false], [10, false], [10, false], [10, false]];
  let S = 1, atRisk = data.length;
  const steps: [number, number][] = [[0, 1]];
  const cens: [number, number][] = [];
  const times = [...new Set(data.map((d) => d[0]))].sort((a, b) => a - b);
  for (const t of times) {
    const d = data.filter((x) => x[0] === t && x[1]).length;
    const c = data.filter((x) => x[0] === t && !x[1]).length;
    if (d > 0) { S = S * (1 - d / atRisk); steps.push([t, S]); }
    if (c > 0 && t < 10) cens.push([t, S]);
    atRisk -= d + c;
  }
  const W = 350, H = 236;
  const b: Box = { x: 36, y: 26, w: 296, h: 160, xMin: 0, xMax: 10.5, yMax: 1.05 };
  let path = `M${f1(PX(b, 0))},${f1(PY(b, 1))}`;
  for (let i = 1; i < steps.length; i++) path += ` H${f1(PX(b, steps[i][0]))} V${f1(PY(b, steps[i][1]))}`;
  path += ` H${f1(PX(b, 10))}`;
  const svg = `${svgOpen(W, H, 'カプラン・マイヤー曲線：死亡のたびに階段状に下がり、打ち切りは印だけで下がらない')}
    ${axes(b, [0, 2, 4, 6, 8, 10])}
    ${[0, 0.5, 1].map((v) => `<text x="${b.x - 6}" y="${f1(PY(b, v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <path d="${path}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    ${steps.slice(1).map(([, s], i) => { const next = i + 2 < steps.length ? steps[i + 2][0] : 10; return `<text x="${f1(PX(b, next - 1))}" y="${f1(PY(b, s) + 16)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">${f2(s)}</text>`; }).join('')}
    ${cens.map(([t, s]) => `<line x1="${f1(PX(b, t))}" y1="${f1(PY(b, s) - 7)}" x2="${f1(PX(b, t))}" y2="${f1(PY(b, s) + 7)}" stroke="${AMBER}" stroke-width="2.4" />`).join('')}
    <text x="${b.x + b.w}" y="${b.y - 10}" text-anchor="end" font-size="12.4" fill="#b45309">｜＝打ち切り（下がらない）</text>
    <text x="${b.x + b.w / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝追跡か月／縦軸＝推定した生存割合 Ŝ(t)</text>
  </svg>`;
  const cap = `上の表の10人を描いた曲線です。下がるのは死亡が起きた2・5・8か月だけで、橙の打ち切り（3・6か月）では下がらずに次の段の分母が1人減ります。10か月で調査が終わったとき、4人はまだ生存しています。`;
  return fig(svg, cap);
}

// ============ 3.5：ハザードの3つの形と生存関数 ============
function hazardShapes(): string {
  // 3本とも累積ハザード H(5)=1 → 5年生存割合 e^{-1}
  const hs: { h: (t: number) => number; S: (t: number) => number; c: string; name: string; a: number }[] = [
    { h: () => 0.2, S: (t) => Math.exp(-0.2 * t), c: INDIGO, name: '一定', a: 0 },
    { h: (t) => (2 * t) / 25, S: (t) => Math.exp(-((t / 5) ** 2)), c: ROSE, name: '増える', a: 0 },
    { h: (t) => 0.5 / Math.sqrt(5 * t), S: (t) => Math.exp(-Math.sqrt(t / 5)), c: TEAL, name: '減る', a: 0.6 },
  ];
  const W = 350, H = 238;
  const L: Box = { x: 34, y: 34, w: 130, h: 140, xMin: 0, xMax: 5, yMax: 0.45 };
  const R: Box = { x: 210, y: 34, w: 130, h: 140, xMin: 0, xMax: 5, yMax: 1.05 };
  const e1 = Math.exp(-1);
  const svg = `${svgOpen(W, H, 'ハザードが一定・増える・減るの3通りと、それぞれの生存関数。5年での生存割合はどれも0.37')}
    <text x="${L.x}" y="16" font-size="12.4" font-weight="700" fill="${INK}">ハザード h(t)</text>
    <text x="${R.x}" y="16" font-size="12.4" font-weight="700" fill="${INK}">生存関数 S(t)</text>
    ${axes(L, [0, 1, 2, 3, 4, 5])}${axes(R, [0, 1, 2, 3, 4, 5])}
    ${[0, 0.2, 0.4].map((v) => `<text x="${L.x - 5}" y="${f1(PY(L, v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${[0, 0.37, 1].map((v) => `<text x="${R.x - 5}" y="${f1(PY(R, v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <line x1="${R.x}" y1="${f1(PY(R, e1))}" x2="${R.x + R.w}" y2="${f1(PY(R, e1))}" stroke="${SLATE}" stroke-dasharray="3 3" />
    ${hs.map((z) => curve(L, z.h, z.c, z.a || 0.001, 5, 2.2)).join('')}
    ${hs.map((z) => curve(R, z.S, z.c, 0, 5, 2.2)).join('')}
    <circle cx="${f1(PX(R, 5))}" cy="${f1(PY(R, e1))}" r="3.5" fill="${INK}" />
    ${hs.map((z, i) => `<line x1="${34 + i * 108}" y1="${H - 22}" x2="${52 + i * 108}" y2="${H - 22}" stroke="${z.c}" stroke-width="3" /><text x="${56 + i * 108}" y="${H - 18}" font-size="12.4" fill="${z.c}" font-weight="700">${z.name}</text>`).join('')}
    <text x="${L.x + L.w}" y="${L.y + L.h + 30}" text-anchor="end" font-size="12" fill="${SLATE}">（年）</text>
    <text x="${R.x + R.w}" y="${R.y + R.h + 30}" text-anchor="end" font-size="12" fill="${SLATE}">（年）</text>
  </svg>`;
  const cap = `3本とも5年までのハザードの面積（累積ハザード）が1なので、5年での生存割合は同じ e<sup>−1</sup> ≈ ${f2(e1)} です。ハザードが減る（初期の故障が多い）と最初に急に下がり、増える（摩耗・老化）と後で急に下がります。`;
  return fig(svg, cap);
}

// ============ 3.5：Cox モデルの比例ハザード（HR 0.61） ============
function coxPH(): string {
  const HR = Math.exp(-0.5);
  const H0 = (t: number) => Math.LN2 * (t / 5) ** 2; // 5年で S0 = 0.50
  const h0 = (t: number) => (2 * Math.LN2 * t) / 25;
  const S0 = (t: number) => Math.exp(-H0(t));
  const S1 = (t: number) => Math.exp(-HR * H0(t));
  const W = 350, H = 244;
  const L: Box = { x: 34, y: 34, w: 130, h: 140, xMin: 0, xMax: 5, yMax: 0.3 };
  const R: Box = { x: 206, y: 34, w: 104, h: 140, xMin: 0, xMax: 5, yMax: 1.05 };
  const arrow = (t: number) => `<line x1="${f1(PX(L, t))}" y1="${f1(PY(L, h0(t)) + 3)}" x2="${f1(PX(L, t))}" y2="${f1(PY(L, HR * h0(t)) - 4)}" stroke="${SLATE}" stroke-width="1.2" marker-end="url(#arCox)" />`;
  const svg = `${svgOpen(W, H, 'Cox モデル：新薬群のハザードはどの時点でも従来薬群の0.61倍で、5年生存割合は0.50から0.66になる')}
    <defs><marker id="arCox" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${SLATE}" /></marker></defs>
    <text x="${L.x}" y="16" font-size="12.4" font-weight="700" fill="${INK}">ハザード h(t)</text>
    <text x="${R.x}" y="16" font-size="12.4" font-weight="700" fill="${INK}">生存関数 S(t)</text>
    ${axes(L, [0, 1, 2, 3, 4, 5])}${axes(R, [0, 1, 2, 3, 4, 5])}
    ${[0, 0.1, 0.2].map((v) => `<text x="${L.x - 5}" y="${f1(PY(L, v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${[0, 0.5, 1].map((v) => `<text x="${R.x - 5}" y="${f1(PY(R, v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${curve(L, h0, AMBER, 0, 5, 2.2)}${curve(L, (t) => HR * h0(t), INDIGO, 0, 5, 2.2)}
    ${arrow(2.5)}${arrow(4.5)}
    <text x="${f1(PX(L, 2.5) + 5)}" y="${f1(PY(L, 0.8 * h0(3.1)) + 5)}" font-size="12" fill="${SLATE}">×${f2(HR)}</text>
    <text x="${f1(PX(L, 4.5) - 5)}" y="${f1(PY(L, 0.8 * h0(4.5)) + 5)}" text-anchor="end" font-size="12" fill="${SLATE}">×${f2(HR)}</text>
    ${curve(R, S0, AMBER, 0, 5, 2.2)}${curve(R, S1, INDIGO, 0, 5, 2.2)}
    <circle cx="${f1(PX(R, 5))}" cy="${f1(PY(R, S0(5)))}" r="3.5" fill="${AMBER}" /><circle cx="${f1(PX(R, 5))}" cy="${f1(PY(R, S1(5)))}" r="3.5" fill="${INDIGO}" />
    <text x="${f1(PX(R, 5) + 6)}" y="${f1(PY(R, S1(5)) + 4)}" font-size="12.4" font-weight="700" fill="${INDIGO}">${f2(S1(5))}</text>
    <text x="${f1(PX(R, 5) + 6)}" y="${f1(PY(R, S0(5)) + 4)}" font-size="12.4" font-weight="700" fill="#b45309">${f2(S0(5))}</text>
    <line x1="40" y1="${H - 22}" x2="58" y2="${H - 22}" stroke="${AMBER}" stroke-width="3" /><text x="62" y="${H - 18}" font-size="12.4" fill="#b45309" font-weight="700">従来薬（x=0）</text>
    <line x1="190" y1="${H - 22}" x2="208" y2="${H - 22}" stroke="${INDIGO}" stroke-width="3" /><text x="212" y="${H - 18}" font-size="12.4" fill="${INDIGO}" font-weight="700">新薬（x=1）</text>
    <text x="${L.x + L.w}" y="${L.y + L.h + 30}" text-anchor="end" font-size="12" fill="${SLATE}">（年）</text>
    <text x="${R.x + R.w}" y="${R.y + R.h + 30}" text-anchor="end" font-size="12" fill="${SLATE}">（年）</text>
  </svg>`;
  const cap = `左：新薬群のハザードは、どの時点でも従来薬群の ${f2(HR)} 倍（比が時間で変わらない＝比例ハザード）。右：同じ比でも生存割合は ${f2(S0(5))} → ${f2(S1(5))} で、6割にはなりません。`;
  return fig(svg, cap);
}

// ============ 3.6：モンテカルロ法で円周率 ============
function monteCarloPi(): string {
  const r = mulberry32(3606);
  const N = 500;
  const pts = Array.from({ length: N }, () => [r(), r()]);
  const inside = pts.filter(([x, y]) => x * x + y * y <= 1).length;
  const est = (4 * inside) / N;
  const W = 340, H = 250;
  const S = 190, x0 = 20, y0 = 20;
  const arc = Array.from({ length: 61 }, (_, k) => { const t = (Math.PI / 2) * (k / 60); return `${f1(x0 + Math.cos(t) * S)},${f1(y0 + S - Math.sin(t) * S)}`; }).join(' ');
  const svg = `${svgOpen(W, H, '正方形に500点を打ち、四分円の内側に入った割合から円周率を推定する')}
    <rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="${SLATE}" />
    <polyline points="${arc}" fill="none" stroke="${INK}" stroke-width="1.6" />
    ${pts.map(([x, y]) => `<circle cx="${f1(x0 + x * S)}" cy="${f1(y0 + S - y * S)}" r="1.7" fill="${x * x + y * y <= 1 ? INDIGO : AMBER}" />`).join('')}
    <text x="${x0 + S + 14}" y="${y0 + 20}" font-size="13.2" fill="${INK}">点の数 ${N}</text>
    <text x="${x0 + S + 14}" y="${y0 + 40}" font-size="13.2" fill="${INDIGO}">内側 ${inside}</text>
    <text x="${x0 + S + 14}" y="${y0 + 60}" font-size="13.2" fill="#b45309">外側 ${N - inside}</text>
    <text x="${x0 + S + 14}" y="${y0 + 92}" font-size="13.2" font-weight="700" fill="${INK}">4 × ${inside} ÷ ${N}</text>
    <text x="${x0 + S + 14}" y="${y0 + 110}" font-size="13.2" font-weight="700" fill="${INK}">＝ ${est.toFixed(3)}</text>
    <text x="${x0 + S + 14}" y="${y0 + 134}" font-size="12.4" fill="${SLATE}">（π ＝ 3.142）</text>
  </svg>`;
  const cap = `一辺1の正方形に ${N} 個の点を一様にばらまき、半径1の四分円の内側に落ちた点（青）を数えました。四分円の面積は π/4 なので、内側に落ちる割合の4倍が π の推定値です。`;
  return fig(svg, cap);
}

// ============ 1.6 節1：離散一様分布（サイコロ） ============
function uniformDice(): string {
  const W = 340, H = 200;
  const b: Box = { x: 30, y: 26, w: 296, h: 120, xMin: 0.5, xMax: 6.5, yMax: 0.25 };
  const mean = 3.5, v = 35 / 12;
  const svg = `${svgOpen(W, H, 'サイコロの目は1から6まで同じ確率1/6の離散一様分布')}
    ${axes(b, [1, 2, 3, 4, 5, 6])}
    ${bars(b, [1, 2, 3, 4, 5, 6], Array(6).fill(1 / 6), INDIGO, 0.4)}
    <text x="${b.x - 4}" y="${f1(PY(b, 1 / 6) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">1/6</text>
    <line x1="${f1(PX(b, mean))}" y1="${b.y}" x2="${f1(PX(b, mean))}" y2="${b.y + b.h}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, mean))}" y="${b.y - 8}" text-anchor="middle" font-size="13.2" font-weight="700" fill="#b45309">期待値 3.5</text>
    <line x1="${f1(PX(b, mean - Math.sqrt(v)))}" y1="${b.y + b.h + 26}" x2="${f1(PX(b, mean + Math.sqrt(v)))}" y2="${b.y + b.h + 26}" stroke="${TEAL}" stroke-width="2" />
    <text x="${f1(PX(b, mean))}" y="${b.y + b.h + 42}" text-anchor="middle" font-size="12.4" fill="${TEAL}">期待値 ± 標準偏差 √(35/12) ≈ ${f2(Math.sqrt(v))}</text>
  </svg>`;
  const cap = `サイコロの目の分布です。棒の高さはどれも 1/6 で、山も谷もない平らな形が<strong>一様</strong>という名前の意味です。緑の線は、期待値から標準偏差 ${f2(Math.sqrt(v))} だけ左右に広げた範囲です。`;
  return fig(svg, cap);
}

// ============ 1.6 節2：ベルヌーイ分布と分散 p(1−p) ============
function bernoulli(): string {
  const W = 350, H = 220;
  const L: Box = { x: 22, y: 36, w: 120, h: 130, xMin: -0.5, xMax: 1.5, yMax: 1 };
  const R: Box = { x: 186, y: 36, w: 150, h: 130, xMin: 0, xMax: 1, yMax: 0.3 };
  const p = 0.2;
  const svg = `${svgOpen(W, H, 'ベルヌーイ分布は0と1の2本の棒。分散 p(1−p) は p=0.5 で最大の0.25')}
    <text x="${L.x}" y="16" font-size="13.2" font-weight="700" fill="${INK}">p = ${p} のとき</text>
    ${axes(L, [0, 1])}
    ${bars(L, [0, 1], [1 - p, p], INDIGO, 0.45)}
    <text x="${f1(PX(L, 0))}" y="${f1(PY(L, 1 - p) - 6)}" text-anchor="middle" font-size="13.2" fill="${INK}">${1 - p}</text>
    <text x="${f1(PX(L, 1))}" y="${f1(PY(L, p) - 6)}" text-anchor="middle" font-size="13.2" fill="${INK}">${p}</text>
    <text x="${f1(PX(L, 0))}" y="${L.y + L.h + 28}" text-anchor="middle" font-size="12.4" fill="${SLATE}">良品</text>
    <text x="${f1(PX(L, 1))}" y="${L.y + L.h + 28}" text-anchor="middle" font-size="12.4" fill="${SLATE}">不良</text>
    <text x="${R.x}" y="16" font-size="13.2" font-weight="700" fill="${INK}">分散 p(1−p) と p の関係</text>
    ${axes(R, [0, 0.5, 1])}
    ${curve(R, (x) => x * (1 - x), TEAL)}
    <circle cx="${f1(PX(R, 0.5))}" cy="${f1(PY(R, 0.25))}" r="3.5" fill="${TEAL}" />
    <text x="${f1(PX(R, 0.5))}" y="${f1(PY(R, 0.25) - 8)}" text-anchor="middle" font-size="12.4" fill="${TEAL}">p=0.5 で最大 0.25</text>
    <circle cx="${f1(PX(R, p))}" cy="${f1(PY(R, p * (1 - p)))}" r="3.5" fill="${INDIGO}" />
    ${halo(PX(R, p) + 6, PY(R, p * (1 - p)) + 16, `p=${p}：${f2(p * (1 - p))}`, INDIGO, { size: 12 })}
    <text x="${R.x + R.w / 2}" y="${R.y + R.h + 28}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 不良の確率 p</text>
  </svg>`;
  const cap = `左は p = ${p} のベルヌーイ分布で、1（不良）の棒が ${p}、0（良品）の棒が ${1 - p} です。右は分散 p(1−p) を p の関数として描いたものです。分散は p = 0.5 のとき最大の 0.25 になります。不良か良品か、どちらが出るかいちばん予想しにくいからです。p が0や1に近いと結果がほぼ決まるので、分散は0に近づきます。`;
  return fig(svg, cap);
}

// ============ 1.6 節4：超幾何分布と二項分布 ============
function hypergeo(): string {
  const N = 50, K = 10, n = 10;
  const hg = (k: number) => (choose(K, k) * choose(N - K, n - k)) / choose(N, n);
  const bn = (k: number) => binom(n, K / N, k);
  const ks = range(0, 6);
  const W = 340, H = 276;
  const b: Box = { x: 30, y: 30, w: 296, h: 140, xMin: -0.5, xMax: 6.5, yMax: 0.46 };
  const w = (PX(b, 1) - PX(b, 0)) * 0.34;
  const bar = (k: number, v: number, dx: number, c: string) => { const y = PY(b, v); return `<rect x="${f1(PX(b, k) + dx)}" y="${f1(y)}" width="${f1(w)}" height="${f1(b.y + b.h - y)}" fill="${c}" fill-opacity="0.8" />`; };
  const vh = n * (K / N) * ((N - K) / N) * ((N - n) / (N - 1));
  const vb = n * (K / N) * (1 - K / N);
  const svg = `${svgOpen(W, H, '不良品10個・良品40個の箱から10個取り出す超幾何分布と、大量生産から10個調べる二項分布 B(10, 0.2) の比較')}
    ${axes(b, ks)}
    ${ks.map((k) => bar(k, hg(k), -w, ROSE) + bar(k, bn(k), 0, INDIGO)).join('')}
    <rect x="${b.x + 104}" y="${b.y - 24}" width="10" height="10" fill="${INDIGO}" /><text x="${b.x + 118}" y="${b.y - 15}" font-size="12.4" fill="${INK}">大量生産から（二項 B(10, 0.2)）</text>
    <rect x="${b.x + 104}" y="${b.y - 6}" width="10" height="10" fill="${ROSE}" /><text x="${b.x + 118}" y="${b.y + 3}" font-size="12.4" fill="${INK}">50個の箱から（超幾何）</text>
    ${halo(PX(b, 2) - w / 2, PY(b, hg(2)) - 4, f2(hg(2)), ROSE, { anchor: 'middle', size: 12, bold: true })}
    ${halo(PX(b, 2) + w / 2 + 8, PY(b, bn(2)) + 14, f2(bn(2)), INDIGO, { anchor: 'start', size: 12, bold: true })}
    <text x="${b.x + b.w / 2}" y="${b.y + b.h + 30}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 ＝ 10個のうちの不良品の数 k（7個以上はほぼ0）</text>
    ${[[vb, INDIGO, '分散 1.6'], [vh, ROSE, `分散 ${f2(vh)}`]].map(([v, c, t], i) => { const sd = Math.sqrt(v as number), y = b.y + b.h + 52 + i * 20; return `<line x1="${f1(PX(b, 2 - sd))}" y1="${y}" x2="${f1(PX(b, 2 + sd))}" y2="${y}" stroke="${c}" stroke-width="3" /><circle cx="${f1(PX(b, 2))}" cy="${y}" r="3" fill="${c}" />${halo(PX(b, 2 + sd) + 6, y + 4, `2 ± ${f2(sd)}（${t}）`, c as string, { size: 12 })}`; }).join('')}
  </svg>`;
  const cap = `紫が大量に作られる部品から調べる場合（二項分布 B(${n}, 0.2)、第3節の図と同じ色）、赤が50個の箱から取り出す場合（超幾何分布）です。赤の方が真ん中の2個のあたりに集まり、下の横線（期待値 ± 標準偏差）も短くなっています。`;
  return fig(svg, cap);
}

// ============ 1.6 節3：不良2個の並びはどれも同じ確率（12-09 段落点検 中） ============
function binomPaths(): string {
  const p = 0.2, one = p ** 2 * (1 - p) ** 8, cnt = Math.round(choose(10, 2));
  const W = 340, H = 236, cw = 20, x0 = 66, rh = 26, y0 = 40, BR = '#b45309';
  const rows: [number, number][] = [[1, 2], [1, 3], [1, 4], [9, 10]];
  const row = (pair: [number, number], i: number, y: number) => range(1, 10).map((c) => {
    const bad = pair.includes(c);
    return `<rect x="${x0 + (c - 1) * cw}" y="${y}" width="${cw}" height="${rh - 6}" fill="${bad ? AMBER : '#f1f5f9'}" fill-opacity="${bad ? 0.75 : 1}" stroke="${SLATE}" stroke-width="0.8" />${i === 0 ? `<text x="${x0 + (c - 1) * cw + cw / 2}" y="${y + 14}" text-anchor="middle" font-size="11" fill="${bad ? INK : SLATE}">${bad ? p : 1 - p}</text>` : ''}`;
  }).join('');
  const ys = [y0, y0 + rh, y0 + 2 * rh, y0 + 3 * rh + 22];
  const svg = `${svgOpen(W, H, `10個の部品のうち不良の2個を塗った並び。1・2個目、1・3個目、…、9・10個目のどれも確率は 0.2²×0.8⁸≈${one.toFixed(4)}。並びは${cnt}通りで、合わせて約${f2(cnt * one)}`)}
    <text x="${x0}" y="16" font-size="12.4" font-weight="700" fill="${INK}">どの2個が不良か（橙＝不良）</text>
    <text x="${W - 4}" y="16" text-anchor="end" font-size="12.4" font-weight="700" fill="${INK}">その並びの確率</text>
    ${range(1, 10).map((c) => `<text x="${x0 + (c - 1) * cw + cw / 2}" y="34" text-anchor="middle" font-size="11" fill="${SLATE}">${c}</text>`).join('')}
    ${rows.map((r, i) => `<text x="${x0 - 6}" y="${ys[i] + 14}" text-anchor="end" font-size="12" fill="${INK}">${r[0]}・${r[1]}個目</text>${row(r, i, ys[i])}<text x="${W - 4}" y="${ys[i] + 14}" text-anchor="end" font-size="12.4" fill="${BR}">${one.toFixed(4)}</text>`).join('')}
    <text x="${x0 + 5 * cw}" y="${y0 + 3 * rh + 12}" text-anchor="middle" font-size="12.4" fill="${SLATE}">⋮</text>
    <text x="${W - 4}" y="${y0 + 3 * rh + 12}" text-anchor="end" font-size="12.4" fill="${SLATE}">⋮</text>
    <line x1="${x0}" y1="${ys[3] + 32}" x2="${W - 4}" y2="${ys[3] + 32}" stroke="${SLATE}" />
    <text x="${x0 - 6}" y="${ys[3] + 52}" text-anchor="start" font-size="12.4" fill="${INK}">0.2 を2回、0.8 を8回掛けるのはどの行も同じ</text>
    <text x="${W - 4}" y="${ys[3] + 74}" text-anchor="end" font-size="13.2" font-weight="700" fill="${INDIGO}">${cnt}通り × ${one.toFixed(4)} ≈ ${f2(cnt * one)}</text>
  </svg>`;
  const cap = `1行が、不良の2個の位置の決め方1通りです。`;
  return fig(svg, cap);
}

// ============ 1.6 節4：戻さないと次の確率が変わる（12-09 段落点検 中） ============
function drawChange(): string {
  const W = 340, H = 214, BR = '#b45309';
  const grid = (gx: number, gy: number, removed: boolean) => range(0, 49).map((i) => {
    const cx = gx + (i % 10) * 11 + 5, cy = gy + Math.floor(i / 10) * 11 + 5, bad = i < 10;
    if (removed && i === 0) return `<circle cx="${cx}" cy="${cy}" r="4" fill="none" stroke="${AMBER}" stroke-dasharray="2 1.5" />`;
    return `<circle cx="${cx}" cy="${cy}" r="4" fill="${bad ? AMBER : '#cbd5e1'}" />`;
  }).join('');
  const L = 18, R = 206, gy = 40;
  const svg = `${svgOpen(W, H, `50個の箱（不良10個）から不良を1個取り出すと、次に不良を引く確率は 10/50＝0.20 から 9/49≈${f2(9 / 49)} に下がる。大量に作られる部品では 0.20 のまま`)}
    <text x="${L}" y="16" font-size="12.4" font-weight="700" fill="${INK}">50個の箱（橙＝不良10個）</text>
    <rect x="${L - 4}" y="${gy - 4}" width="118" height="62" rx="4" fill="none" stroke="${SLATE}" />
    ${grid(L, gy, false)}
    <rect x="${R - 4}" y="${gy - 4}" width="118" height="62" rx="4" fill="none" stroke="${SLATE}" />
    ${grid(R, gy, true)}
    <defs><marker id="dc-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    <line x1="${L + 120}" y1="${gy + 27}" x2="${R - 10}" y2="${gy + 27}" stroke="${INK}" stroke-width="1.6" marker-end="url(#dc-ar)" />
    <text x="${(L + R + 110) / 2}" y="${gy + 18}" text-anchor="middle" font-size="12" fill="${INK}">不良を</text>
    <text x="${(L + R + 110) / 2}" y="${gy + 46}" text-anchor="middle" font-size="12" fill="${INK}">1個抜く</text>
    <text x="${L + 55}" y="${gy + 78}" text-anchor="middle" font-size="12.4" fill="${BR}">1個目が不良：10/50</text>
    <text x="${L + 55}" y="${gy + 96}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${BR}">＝ 0.20</text>
    <text x="${R + 55}" y="${gy + 78}" text-anchor="middle" font-size="12.4" fill="${BR}">次に不良：9/49</text>
    <text x="${R + 55}" y="${gy + 96}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${ROSE}">≈ ${f2(9 / 49)}（下がる）</text>
    <line x1="${L - 4}" y1="${gy + 112}" x2="${W - 14}" y2="${gy + 112}" stroke="${SLATE}" stroke-opacity="0.4" />
    <text x="${L}" y="${gy + 134}" font-size="12.4" font-weight="700" fill="${INK}">大量に作られる部品から</text>
    <text x="${L}" y="${gy + 154}" font-size="12.4" fill="${INK}">1個抜いても次に不良：0.20 → <tspan font-weight="700" fill="${INDIGO}">ほぼ 0.20 のまま</tspan></text>
  </svg>`;
  const cap = `箱では、抜いた1個の分だけ残りの中身が変わり、次の1個の確率が変わります。`;
  return fig(svg, cap);
}

// ============ 1.6 節4：超幾何分布の数え方（12-09 段落点検 中） ============
function hgCount(): string {
  const W = 340, H = 206, BR = '#b45309';
  const c1 = choose(10, 2), c2 = choose(40, 8), c0 = choose(50, 10), pr = (c1 * c2) / c0;
  const man = (x: number) => (x >= 1e8 ? `約${(x / 1e8).toFixed(0)}億` : `約${Math.round(x / 1e4)}万`);
  const svg = `${svgOpen(W, H, `50個の箱を不良10個と良品40個の区画に分け、不良から k 個、良品から 10−k 個を選ぶ。k＝2 なら 45×${man(c2)}通りを ${man(c0)}通りで割って約${f2(pr)}`)}
    <defs><marker id="hc-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    <text x="14" y="16" font-size="12.4" font-weight="700" fill="${INK}">50個の箱から10個を選ぶ（全部で ₅₀C₁₀ 通り）</text>
    <rect x="14" y="28" width="80" height="44" rx="4" fill="${AMBER}" fill-opacity="0.3" stroke="${AMBER}" />
    <text x="54" y="47" text-anchor="middle" font-size="12.4" font-weight="700" fill="${BR}">不良</text>
    <text x="54" y="64" text-anchor="middle" font-size="12.4" fill="${BR}">10個</text>
    <rect x="94" y="28" width="232" height="44" rx="4" fill="#e2e8f0" stroke="${SLATE}" />
    <text x="210" y="47" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">良品</text>
    <text x="210" y="64" text-anchor="middle" font-size="12.4" fill="${INK}">40個</text>
    <line x1="54" y1="74" x2="54" y2="98" stroke="${INK}" stroke-width="1.6" marker-end="url(#hc-ar)" />
    <line x1="210" y1="74" x2="210" y2="98" stroke="${INK}" stroke-width="1.6" marker-end="url(#hc-ar)" />
    <text x="54" y="116" text-anchor="middle" font-size="12.4" fill="${BR}">k 個を選ぶ</text>
    <text x="54" y="133" text-anchor="middle" font-size="12.4" fill="${BR}">₁₀Cₖ</text>
    <text x="210" y="116" text-anchor="middle" font-size="12.4" fill="${INK}">残りの 10−k 個を選ぶ</text>
    <text x="210" y="133" text-anchor="middle" font-size="12.4" fill="${INK}">₄₀C₁₀₋ₖ</text>
    <line x1="14" y1="146" x2="326" y2="146" stroke="${SLATE}" stroke-opacity="0.4" />
    <text x="14" y="166" font-size="12.4" fill="${INK}">k＝2：45 × ${man(c2)} 通り ÷ ${man(c0)} 通り</text>
    <text x="326" y="190" text-anchor="end" font-size="13.2" font-weight="700" fill="${ROSE}">P(X＝2) ≈ ${f2(pr)}</text>
  </svg>`;
  const cap = `不良の区画と良品の区画から別々に選び、その数を掛けます。`;
  return fig(svg, cap);
}

// ============ 1.6 節5：二項か超幾何かの分かれ道（12-09 段落点検 中） ============
function binomOrHg(): string {
  const W = 340, H = 236;
  const box = (x: number, y: number, w: number, h: number, col: string, lines: { s: string; b?: boolean }[]) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" fill-opacity="0.08" stroke="${col}" stroke-width="1.5" />` +
    lines.map((l, i) => `<text x="${x + w / 2}" y="${y + 18 + i * 17}" text-anchor="middle" font-size="12.4"${l.b ? ' font-weight="700"' : ''} fill="${l.b ? col : INK}">${l.s}</text>`).join('');
  const svg = `${svgOpen(W, H, '前に何が出たかで次に不良を引く確率が変わるか。変わらない（毎回戻す、または取り出す数が5%未満）なら二項分布、変わるなら超幾何分布')}
    <defs><marker id="bh-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${box(30, 6, 280, 44, INK, [{ s: '前に何が出たかで、次に不良を', b: true }, { s: '引く確率は変わる？', b: true }])}
    <line x1="120" y1="50" x2="86" y2="84" stroke="${INK}" stroke-width="1.6" marker-end="url(#bh-ar)" />
    <line x1="220" y1="50" x2="254" y2="84" stroke="${INK}" stroke-width="1.6" marker-end="url(#bh-ar)" />
    ${box(4, 88, 162, 62, INDIGO, [{ s: '変わらない（とみなせる）', b: true }, { s: '毎回戻す、または' }, { s: '取り出す数が5%未満' }])}
    ${box(174, 88, 162, 62, ROSE, [{ s: '変わる', b: true }, { s: '戻さない、かつ' }, { s: '取り出す数が5%以上' }])}
    <line x1="85" y1="150" x2="85" y2="166" stroke="${INK}" stroke-width="1.6" marker-end="url(#bh-ar)" />
    <line x1="255" y1="150" x2="255" y2="166" stroke="${INK}" stroke-width="1.6" marker-end="url(#bh-ar)" />
    ${box(4, 170, 162, 62, INDIGO, [{ s: '二項分布 B(n, p)', b: true }, { s: '例：大量に作られる' }, { s: '部品から10個' }])}
    ${box(174, 170, 162, 62, ROSE, [{ s: '超幾何分布', b: true }, { s: '例：50個の箱から' }, { s: '10個（20%）' }])}
  </svg>`;
  const cap = `左下が第3節の例、右下が第4節の箱の例です。`;
  return fig(svg, cap);
}

// ============ 1.6 節5：5%の目安＝有限母集団修正がほぼ1（12-09 段落点検 高） ============
function fpcCurve(): string {
  const W = 340, H = 262;
  const P = plane({ x0: 46, y0: 22, w: 280, h: 172, xMin: 0, xMax: 0.25, yMin: 0.6, yMax: 1.02 });
  const N = 1000, f = (r: number) => (N - r * N) / (N - 1);
  const pts = [
    { r: 10 / 1000, v: 990 / 999, c: INDIGO, m: '①', t: '1000個から10個' },
    { r: 50 / 1000, v: 950 / 999, c: INDIGO, m: '②', t: '1000個から50個' },
    { r: 10 / 50, v: 40 / 49, c: ROSE, m: '③', t: '50個の箱から10個' },
  ];
  const svg = `${svgOpen(W, H, `横軸は取り出す数が母集団に占める割合、縦軸は有限母集団修正。5%未満では0.95より大きく、二項分布の1に近い。1000個から10個で${f2(990 / 999)}、50個で${f2(950 / 999)}、50個の箱から10個（20%）で${f2(40 / 49)}`)}
    <rect x="${f1(P.X(0))}" y="22" width="${f1(P.X(0.05) - P.X(0))}" height="172" fill="${INDIGO}" fill-opacity="0.07" />
    ${P.yTicks([0.6, 0.7, 0.8, 0.9, 1])}
    <line x1="${f1(P.X(0))}" y1="${f1(P.Y(1))}" x2="${f1(P.X(0.25))}" y2="${f1(P.Y(1))}" stroke="${INDIGO}" stroke-width="1.6" stroke-dasharray="5 3" />
    ${halo(P.X(0.25), P.Y(1) - 6, '1＝二項分布（修正なし）', INDIGO, { anchor: 'end', size: 12 })}
    ${P.line(f, TEAL, 2.2)}
    <line x1="${f1(P.X(0.05))}" y1="22" x2="${f1(P.X(0.05))}" y2="194" stroke="${SLATE}" stroke-dasharray="3 3" />
    ${pts.map((q) => `<circle cx="${f1(P.X(q.r))}" cy="${f1(P.Y(q.v))}" r="4" fill="${q.c}" />${halo(P.X(q.r) + (q.r > 0.1 ? -20 : 3), P.Y(q.v) + (q.r > 0.1 ? -6 : 18), q.m, q.c, { size: 12, bold: true })}`).join('')}
    ${pts.map((q, i) => halo(P.X(0.065), P.Y(0.7) + i * 17, `${q.m} ${q.t}：${f2(q.v)}`, q.c, { size: 12 })).join('')}
    ${P.xAxis([0, 0.05, 0.1, 0.15, 0.2, 0.25])}
    ${footLines(W, H, [{ s: '横軸 ＝ 取り出す数 ÷ 母集団の数（0.05＝5%）' }, { s: '縦軸 ＝ 有限母集団修正（分散に掛ける比）' }])}
  </svg>`;
  const cap = `緑の線は、1000個の母集団から取り出す数を増やしたときの有限母集団修正です。取り出す割合が5%未満（薄い色の帯）なら0.95より大きく、分散は二項分布とほぼ同じです。③は母集団が50個なので、線から少しずれます。`;
  return fig(svg, cap);
}

// ============ 1.6 節3：二項分布は0/1を10個足したもの（12-09 段落点検 中） ============
function binomSum(): string {
  const W = 340, H = 156, cw = 26, x0 = 20, BR = '#b45309';
  const seq = [0, 1, 0, 0, 0, 0, 1, 0, 0, 0];
  const svg = `${svgOpen(W, H, '部品1個ごとの結果（不良1・良品0）を10個並べて足すと不良品の数 X。1個あたり期待値0.2・分散0.16、10個で期待値2・分散1.6')}
    <text x="${x0}" y="16" font-size="12.4" font-weight="700" fill="${INK}">1個ごとの結果（例）</text>
    ${seq.map((v, i) => `<rect x="${x0 + i * cw}" y="26" width="${cw - 2}" height="26" fill="${v ? AMBER : '#f1f5f9'}" fill-opacity="${v ? 0.75 : 1}" stroke="${SLATE}" stroke-width="0.8" /><text x="${x0 + i * cw + (cw - 2) / 2}" y="44" text-anchor="middle" font-size="12.4" fill="${INK}">${v}</text>`).join('')}
    <text x="${x0 + 10 * cw + 6}" y="44" font-size="13.2" font-weight="700" fill="${INDIGO}">＝ X＝2</text>
    <text x="${x0}" y="74" font-size="12" fill="${SLATE}">どのマスも 期待値 0.2・分散 0.16（ベルヌーイ）</text>
    <line x1="${x0}" y1="84" x2="${x0 + 10 * cw - 2}" y2="84" stroke="${SLATE}" />
    <text x="${x0}" y="104" font-size="12.4" fill="${BR}">期待値：0.2 × 10 ＝ <tspan font-weight="700">2</tspan></text>
    <text x="${x0}" y="124" font-size="12.4" fill="${BR}">分散：0.16 × 10 ＝ <tspan font-weight="700">1.6</tspan>（独立なので足せる）</text>
    <text x="${x0}" y="144" font-size="12.4" fill="${BR}">標準偏差：√1.6 ≈ <tspan font-weight="700">${f2(Math.sqrt(1.6))}</tspan></text>
  </svg>`;
  const cap = `10個のマスの0と1を足すと不良品の数になります。期待値と分散も、マス1つ分を10個足して求まります。`;
  return fig(svg, cap);
}

// ============ 1.6 節4：前を知らなければ2回目も0.2（12-09 段落点検 高） ============
function hgSecond(): string {
  const W = 340, H = 240, BR = '#b45309';
  const svg = `${svgOpen(W, H, '1回目に不良（10/50）なら2回目に不良は9/49、1回目に良品（40/50）なら10/49。2回目に不良の確率は 90/2450＋400/2450＝490/2450＝0.2')}
    <defs><marker id="hs-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <text x="10" y="16" font-size="12.4" font-weight="700" fill="${INK}">1回目</text>
    <text x="128" y="16" font-size="12.4" font-weight="700" fill="${INK}">2回目に不良</text>
    <text x="330" y="16" text-anchor="end" font-size="12.4" font-weight="700" fill="${INK}">2つを掛ける</text>
    <circle cx="16" cy="100" r="5" fill="${INK}" />
    <line x1="20" y1="96" x2="60" y2="56" stroke="${SLATE}" stroke-width="1.4" marker-end="url(#hs-ar)" />
    <line x1="20" y1="104" x2="60" y2="144" stroke="${SLATE}" stroke-width="1.4" marker-end="url(#hs-ar)" />
    <text x="64" y="50" font-size="12.4" fill="${BR}">不良 10/50</text>
    <text x="64" y="158" font-size="12.4" fill="${INK}">良品 40/50</text>
    <line x1="134" y1="46" x2="170" y2="46" stroke="${SLATE}" stroke-width="1.4" marker-end="url(#hs-ar)" />
    <line x1="134" y1="154" x2="170" y2="154" stroke="${SLATE}" stroke-width="1.4" marker-end="url(#hs-ar)" />
    <text x="176" y="50" font-size="12.4" font-weight="700" fill="${ROSE}">9/49</text>
    <text x="176" y="158" font-size="12.4" font-weight="700" fill="${INDIGO}">10/49</text>
    <text x="330" y="50" text-anchor="end" font-size="12.4" fill="${INK}">90/2450</text>
    <text x="330" y="158" text-anchor="end" font-size="12.4" fill="${INK}">400/2450</text>
    <line x1="10" y1="178" x2="330" y2="178" stroke="${SLATE}" />
    <text x="330" y="202" text-anchor="end" font-size="13.2" font-weight="700" fill="${BR}">2回目に不良：490/2450 ＝ 0.2</text>
    <text x="330" y="226" text-anchor="end" font-size="12.4" fill="${INK}">何回目でも0.2 → 10回分で 期待値 10×0.2＝2</text>
  </svg>`;
  const cap = `1回目を知らないまま2回目だけを見ると、2つの道を合わせて元の 10/50＝0.2 に戻ります。`;
  return fig(svg, cap);
}

// ============ 1.6 節4：戻さないと偏りが戻される（12-09 段落点検 中） ============
function hgPull(): string {
  const W = 340, H = 236;
  const P = plane({ x0: 46, y0: 24, w: 280, h: 150, xMin: 0, xMax: 4, yMin: 0.11, yMax: 0.23 });
  const bad = [0, 1, 2, 3, 4].map((j) => (10 - j) / (50 - j));
  const good = [0, 1, 2, 3, 4].map((j) => 10 / (50 - j));
  const pl = (vs: number[], c: string) => `<polyline points="${vs.map((v, j) => `${f1(P.X(j))},${f1(P.Y(v))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2" />${vs.map((v, j) => `<circle cx="${f1(P.X(j))}" cy="${f1(P.Y(v))}" r="3.2" fill="${c}" />`).join('')}`;
  const svg = `${svgOpen(W, H, '50個の箱で、不良が続くと次に不良を引く確率は0.200から0.130へ下がり、良品が続くと0.217へ上がる。1000個中200個の母集団では10個続いても0.192')}
    ${P.yTicks([0.12, 0.14, 0.16, 0.18, 0.2, 0.22])}
    ${pl([0, 1, 2, 3, 4].map((j) => (200 - j) / (1000 - j)), SLATE)}
    ${pl(good, INDIGO)}${pl(bad, ROSE)}
    ${halo(P.X(4) - 4, P.Y(good[4]) - 8, `良品が続く→${good[4].toFixed(3)}`, INDIGO, { anchor: 'end', size: 12 })}
    ${halo(P.X(4), P.Y(0.1165), `不良が続く→${bad[4].toFixed(3)}`, ROSE, { anchor: 'end', size: 12 })}
    ${halo(P.X(0.05), P.Y(0.141), `灰：1000個中200個→${(196 / 996).toFixed(3)}`, SLATE, { size: 12 })}
    ${halo(P.X(0.05), P.Y(0.141) + 16, `（10個続いても ${(190 / 990).toFixed(3)}）`, SLATE, { size: 12 })}
    ${P.xAxis([0, 1, 2, 3, 4])}
    ${footLines(W, H, [{ s: '横軸 ＝ 同じ側（不良か良品）を続けて引いた個数' }, { s: '縦軸 ＝ 次に不良を引く確率（赤・青は50個の箱）' }])}
  </svg>`;
  const cap = `50個の箱では、不良が続くと次は不良が出にくく、良品が続くと出やすくなります。どちらに偏っても逆向きに引き戻されます。灰色の1000個の母集団では、ほとんど動きません。`;
  return fig(svg, cap);
}

// ============ 3.2 節6：ペリオドグラム（48か月の系列と、周期ごとの強さ） ============
function periodogram(): string {
  const n = 48, W = 350, H = 330;
  const y = (t: number) => 3 * Math.cos((2 * Math.PI * t) / 12) + 1.5 * Math.cos((2 * Math.PI * t) / 6);
  const I = (k: number) => {
    let c = 0, sn = 0;
    for (let t = 1; t <= n; t++) { c += y(t) * Math.cos((2 * Math.PI * k * t) / n); sn += y(t) * Math.sin((2 * Math.PI * k * t) / n); }
    return (c * c + sn * sn) / n;
  };
  const top: Box = { x: 30, y: 30, w: 300, h: 90, xMin: 0, xMax: 49, yMax: 1 };
  const ty = (v: number) => top.y + top.h / 2 - (v / 5) * (top.h / 2);
  const pts = Array.from({ length: n }, (_, i) => `${f1(PX(top, i + 1))},${f1(ty(y(i + 1)))}`).join(' ');
  const bot: Box = { x: 30, y: 180, w: 300, h: 100, xMin: 0, xMax: 25, yMax: 120 };
  const bw = (PX(bot, 1) - PX(bot, 0)) * 0.6;
  const bars = Array.from({ length: 24 }, (_, i) => {
    const k = i + 1, v = I(k), yy = PY(bot, v);
    return `<rect x="${f1(PX(bot, k) - bw / 2)}" y="${f1(yy)}" width="${f1(bw)}" height="${f1(Math.max(0.8, bot.y + bot.h - yy))}" fill="${k === 4 || k === 8 ? INDIGO : SLATE}" />`;
  }).join('');
  const svg = `${svgOpen(W, H, '上は48か月の系列で、12か月と6か月の波を足したもの。下はそのペリオドグラムで、k=4（周期12か月）に高さ108、k=8（周期6か月）に高さ27の棒が立ち、ほかは0')}
    <text x="${top.x}" y="${top.y - 10}" font-size="12.4" fill="${INK}">系列（48か月）</text>
    <line x1="${top.x}" y1="${f1(ty(0))}" x2="${top.x + top.w}" y2="${f1(ty(0))}" stroke="${SLATE}" stroke-width="0.8" stroke-dasharray="3 3" />
    <polyline points="${pts}" fill="none" stroke="${TEAL}" stroke-width="1.8" />
    ${[12, 24, 36, 48].map((t) => `<text x="${f1(PX(top, t))}" y="${top.y + top.h + 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${bot.x}" y="${bot.y - 12}" font-size="12.4" fill="${INK}">ペリオドグラム I(f) （k = 1, …, 24）</text>
    ${axes(bot, [1, 4, 8, 12, 16, 20, 24])}
    ${bars}
    <text x="${f1(PX(bot, 4) + 8)}" y="${f1(PY(bot, 108) + 10)}" font-size="12.4" fill="${INDIGO}">k=4：周期12か月（108）</text>
    <text x="${f1(PX(bot, 8) + 8)}" y="${f1(PY(bot, 27) - 4)}" font-size="12.4" fill="${INDIGO}">k=8：周期6か月（27）</text>
    <text x="${W / 2}" y="${H - 4}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸 k ＝ 48か月に入る波の数（周期は 48/k か月）</text>
  </svg>`;
  const cap = `上の系列は、振幅3の12か月の波と、振幅1.5の6か月の波を足したもの（説明のための系列）。下のペリオドグラムは、その2つの周期だけに棒が立ちます。振幅が半分の6か月の波は、高さが4分の1です。`;
  return fig(svg, cap);
}

// ============ 1.22：対数尤度の曲がり具合（フィッシャー情報量） ============
// ============ 1.22 節1：1回分の対数尤度を 7:3 で平均すると山になる ============
function logLikMix(): string {
  const W = 350, H = 232, p0 = 0.7, BROWN = '#b45309';
  const pl = plane({ x0: 40, y0: 22, w: 296, h: 150, xMin: 0.05, xMax: 0.95, yMin: -2.4, yMax: 0 });
  const mix = (p: number) => p0 * Math.log(p) + (1 - p0) * Math.log(1 - p);
  const info = 1 / (p0 * (1 - p0));
  const svg = `${svgOpen(W, H, `コイン1回分の対数尤度。表のときの曲線は右上がり、裏のときは右下がりで、どちらも山になりません。7対3で平均すると 0.7 を頂上とする山になる`)}
    ${pl.yTicks([0, -1, -2])}
    <line x1="${f1(pl.X(p0))}" y1="${f1(pl.Y(mix(p0)))}" x2="${f1(pl.X(p0))}" y2="${f1(pl.Y(-1.2))}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    ${pl.line(Math.log, INDIGO, 1.6)}
    ${pl.line((p) => Math.log(1 - p), TEAL, 1.6)}
    ${pl.line(mix, AMBER, 3)}
    ${halo(pl.X(0.3), pl.Y(-1.93), '表のとき log p', INDIGO)}
    ${halo(pl.X(0.85), pl.Y(-2.27), '裏のとき log(1−p)', TEAL, { anchor: 'end' })}
    ${halo(pl.X(0.47), pl.Y(-1.58), '0.7×表 ＋ 0.3×裏（太線）', BROWN, { anchor: 'middle', bold: true })}
    ${pl.xAxis([0.1, 0.3, 0.5, 0.7, 0.9], p0)}
    ${footLines(W, H, [{ s: '横軸＝p の候補、縦軸＝1回分の対数尤度' }, { s: '仮に真の確率が 0.7 なら', color: ROSE }])}
  </svg>`;
  const cap = `真の確率が仮に ${p0} なら、コインは表を7割、裏を3割出します。その割合で2本の曲線を平均した太線は ${p0} を頂上とする山になり、頂上での曲がり具合が I(${p0}) = ${f2(info)} です。`;
  return fig(svg, cap);
}

// ============ 1.22 節2：推定値の散らばり（正確な分布と正規近似） ============
function mleSampling(): string {
  const W = 350, H = 296, p0 = 0.7;
  const panel = (n: number, top: number, yMax: number, title: string) => {
    const b: Box = { x: 14, y: top, w: 322, h: 84, xMin: 0.3, xMax: 1.1, yMax };
    const se = Math.sqrt((p0 * (1 - p0)) / n);
    const fn = (x: number) => normPdf(x, p0, se);
    const bw = Math.max(1.6, ((PX(b, 1 / n) - PX(b, 0)) * 0.8));
    const ks = range(Math.ceil(0.34 * n), n);
    const rects = ks.map((k) => { const d = binom(n, p0, k) * n, y = PY(b, d); return `<rect x="${f1(PX(b, k / n) - bw / 2)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(b.y + b.h - y)}" fill="${INDIGO}" fill-opacity="0.45" />`; }).join('');
    return `<text x="${b.x}" y="${top - 8}" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      ${rects}${area(b, fn, 1, 1.1, ROSE, 0.55)}${curve(b, fn, AMBER, 0.3, 1.1, 2.2)}
      <line x1="${f1(PX(b, 1))}" y1="${top}" x2="${f1(PX(b, 1))}" y2="${top + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="${b.x + 2}" y="${top + 12}" font-size="12.4" fill="${SLATE}">標準誤差 ${se.toFixed(3)}</text>
      ${axes(b, [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}`;
  };
  const svg = `${svgOpen(W, H, '真の確率0.7のコインで、推定値の出方を二項分布の棒と正規分布の曲線で比べる。10回では棒と曲線が合わず曲線が1の外へはみ出します。100回ではほぼ重なります')}
    ${panel(10, 26, 3.2, '10回：棒と曲線が合わず、1の外へはみ出す')}
    ${panel(100, 156, 10, '100回：棒と曲線がほぼ重なる')}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝推定値（表の割合）</text>
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}"><tspan fill="${INDIGO}">棒</tspan>＝正確な分布、<tspan fill="#b45309">曲線</tspan>＝正規分布での近似</text>
  </svg>`;
  const cap = `真の確率が ${p0} のコインで同じ実験をくり返したときの、推定値の出方です（コインは二項分布で正確に計算できます）。回数が増えると、散らばりは狭くなり、形は正規分布に近づきます。`;
  return fig(svg, cap);
}

// ============ 1.22 節2：√n を掛ける理由 ============
function sqrtNScale(): string {
  const W = 350, H = 206, v = 0.21;
  const L: Box = { x: 12, y: 46, w: 152, h: 112, xMin: -0.45, xMax: 0.45, yMax: 29 };
  const R: Box = { x: 186, y: 46, w: 152, h: 112, xMin: -1.6, xMax: 1.6, yMax: 1 };
  const sd = (n: number) => Math.sqrt(v / n);
  const svg = `${svgOpen(W, H, '推定値と真の値の差の分布は、nが10、100、1000と増えると1点に潰れます。ルートn倍すると、nによらず同じ正規分布になる')}
    <text x="${L.x + L.w / 2}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">推定値 − 真の値</text>
    <text x="${L.x + L.w / 2}" y="31" text-anchor="middle" font-size="12.4" fill="${SLATE}">n が増えると潰れる</text>
    ${curve(L, (x) => normPdf(x, 0, sd(10)), INDIGO, -0.45, 0.45, 2)}
    ${curve(L, (x) => normPdf(x, 0, sd(100)), AMBER, -0.45, 0.45, 2)}
    ${curve(L, (x) => normPdf(x, 0, sd(1000)), ROSE, -0.2, 0.2, 2)}
    <text x="${f1(PX(L, 0.04))}" y="${L.y + 12}" font-size="12.4" fill="${ROSE}">n＝1000</text>
    <text x="${f1(PX(L, 0.08))}" y="${f1(PY(L, 7.5))}" font-size="12.4" fill="#b45309">100</text>
    <text x="${f1(PX(L, 0.2))}" y="${f1(PY(L, 3.2))}" font-size="12.4" fill="${INDIGO}">10</text>
    ${axes(L, [-0.4, 0, 0.4])}
    <text x="${R.x + R.w / 2}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">√n ×（推定値 − 真の値）</text>
    <text x="${R.x + R.w / 2}" y="31" text-anchor="middle" font-size="12.4" fill="${SLATE}">n が大きければ同じ形</text>
    ${area(R, (x) => normPdf(x, 0, Math.sqrt(v)), -1.6, 1.6, TEAL, 0.15)}
    ${curve(R, (x) => normPdf(x, 0, Math.sqrt(v)), TEAL, -1.6, 1.6, 2.4)}
    ${axes(R, [-1, 0, 1])}
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">コイン（p＝0.7）の例。右は N(0, ${v})、${v}＝1/I(0.7)</text>
  </svg>`;
  const cap = `左は n を増やすほど幅が 1/√n に縮みます。√n 倍に引き伸ばすと縮みが打ち消され、右のように n を含まない1つの分布で書けます。`;
  return fig(svg, cap);
}

// ============ 1.22 節3：そのままの区間と、対数オッズで作って戻した区間 ============
function logitInterval(): string {
  const W = 350, H = 196;
  const X = (p: number) => 20 + ((p - 0.4) / 0.75) * 316;
  const logit = (p: number) => Math.log(p / (1 - p)), inv = (t: number) => 1 / (1 + Math.exp(-t));
  const plain = (n: number, ph: number) => { const se = Math.sqrt((ph * (1 - ph)) / n); return [ph - 1.96 * se, ph + 1.96 * se]; };
  const viaLogit = (n: number, ph: number) => { const se = 1 / Math.sqrt(n * ph * (1 - ph)); return [inv(logit(ph) - 1.96 * se), inv(logit(ph) + 1.96 * se)]; };
  const row = (yt: number, label: string, [a, z]: number[], ph: number, col: string) => `
    <text x="20" y="${yt}" font-size="12.4" fill="${col}">${label} ${f2(a)}〜${f2(z)}</text>
    <line x1="${f1(X(a))}" y1="${yt + 10}" x2="${f1(X(Math.min(z, 1)))}" y2="${yt + 10}" stroke="${col}" stroke-width="6" />
    ${z > 1 ? `<line x1="${f1(X(1))}" y1="${yt + 10}" x2="${f1(X(z))}" y2="${yt + 10}" stroke="${ROSE}" stroke-width="6" />` : ''}
    <circle cx="${f1(X(ph))}" cy="${yt + 10}" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.6" />`;
  const svg = `${svgOpen(W, H, '95%区間の比較。10回中9回では、そのまま作った区間は1を超えるが、対数オッズで作って確率に戻した区間は1より下に収まります。100回中70回では2つの区間はほぼ同じ')}
    <line x1="${f1(X(1))}" y1="6" x2="${f1(X(1))}" y2="168" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="20" y="14" font-size="12.4" font-weight="700" fill="${INK}">10回中9回</text>
    ${row(32, 'そのまま', plain(10, 0.9), 0.9, INDIGO)}
    ${row(60, '対数オッズで作って戻す', viaLogit(10, 0.9), 0.9, TEAL)}
    <text x="20" y="98" font-size="12.4" font-weight="700" fill="${INK}">100回中70回</text>
    ${row(116, 'そのまま', plain(100, 0.7), 0.7, INDIGO)}
    ${row(144, '対数オッズで作って戻す', viaLogit(100, 0.7), 0.7, TEAL)}
    <line x1="20" y1="168" x2="336" y2="168" stroke="${SLATE}" />
    ${[0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((t) => `<text x="${f1(X(t))}" y="183" text-anchor="middle" font-size="12" fill="${t === 1 ? ROSE : SLATE}">${t}</text>`).join('')}
  </svg>`;
  const cap = `白丸が推定値、帯が95%区間です。対数オッズで作って戻した区間は、推定値の左右で長さが違い、1に近い側が短くなります。100回中70回は回数が多く1からも遠いので、2つの区間はほぼ同じです。`;
  return fig(svg, cap);
}

// ============ 1.22 節3：デルタ法（同じ横の揺れが、傾きの分だけ縦に伸びる） ============
function deltaSlope(): string {
  const W = 350, H = 282, d = 0.03;
  const x0 = 52, y0 = 14, w = 284, h = 212, pMin = 0.45, pMax = 1, vMin = -0.3, vMax = 3.6;
  const X = (p: number) => x0 + ((p - pMin) / (pMax - pMin)) * w, Y = (v: number) => y0 + h - ((v - vMin) / (vMax - vMin)) * h;
  const g = (p: number) => Math.log(p / (1 - p)), slope = (p: number) => 1 / (p * (1 - p));
  const path = Array.from({ length: 101 }, (_, i) => { const p = pMin + ((0.972 - pMin) * i) / 100; return `${i ? 'L' : 'M'}${f1(X(p))},${f1(Y(g(p)))}`; }).join('');
  const one = (p: number, col: string, dark: string, lx: number, ly: number, anchor: string) => {
    const s = slope(p), dv = s * d, t = 0.075;
    return `<rect x="${f1(X(p - d))}" y="${f1(Y(g(p)))}" width="${f1(X(p + d) - X(p - d))}" height="${f1(y0 + h - Y(g(p)))}" fill="${col}" fill-opacity="0.16" />
      <rect x="${x0}" y="${f1(Y(g(p) + dv))}" width="${f1(X(p) - x0)}" height="${f1(Y(g(p) - dv) - Y(g(p) + dv))}" fill="${col}" fill-opacity="0.16" />
      <line x1="${f1(X(p - t))}" y1="${f1(Y(g(p) - s * t))}" x2="${f1(X(p + t))}" y2="${f1(Y(g(p) + s * t))}" stroke="${INK}" stroke-width="1.2" stroke-dasharray="5 3" />
      <line x1="${f1(X(p - d))}" y1="${y0 + h}" x2="${f1(X(p + d))}" y2="${y0 + h}" stroke="${col}" stroke-width="6" />
      <line x1="${x0}" y1="${f1(Y(g(p) - dv))}" x2="${x0}" y2="${f1(Y(g(p) + dv))}" stroke="${col}" stroke-width="6" />
      <circle cx="${f1(X(p))}" cy="${f1(Y(g(p)))}" r="3.6" fill="${dark}" />
      <text x="${x0 + 8}" y="${f1(Y(g(p)) + 4)}" font-size="12.4" font-weight="700" fill="${dark}">縦の揺れ ±${f2(dv)}</text>
      <text x="${f1(X(lx))}" y="${f1(Y(ly))}" text-anchor="${anchor}" font-size="12.4" font-weight="700" fill="${dark}">傾き ${f1(s)}</text>`;
  };
  const svg = `${svgOpen(W, H, `対数オッズの曲線と接線。横に同じ ±${d} 揺れても、傾き 4.8 の 0.7 では縦に ±0.14、傾き 11.1 の 0.9 では縦に ±0.33 揺れる`)}
    ${[0, 1, 2, 3].map((v) => `<text x="${x0 - 8}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${one(0.7, INDIGO, INDIGO, 0.745, 0.5, 'start')}
    ${one(0.9, AMBER, '#b45309', 0.885, 2.78, 'end')}
    <path d="${path}" fill="none" stroke="${INK}" stroke-width="2.2" />
    <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + h}" stroke="${SLATE}" /><line x1="${x0}" y1="${y0 + h}" x2="${x0 + w}" y2="${y0 + h}" stroke="${SLATE}" />
    ${[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((t) => `<text x="${f1(X(t))}" y="${y0 + h + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${x0 + 8}" y="${y0 + 12}" font-size="12.4" fill="${SLATE}">縦軸＝対数オッズ</text>
    <text x="${x0 + w / 2}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝推定値（表の割合）</text>
    <text x="${x0 + w / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${INK}">横の揺れ（標準誤差）を仮に ±${d} とすると</text>
  </svg>`;
  const cap = `曲線を、その点での接線（点線）で置き換えて考えます。横の揺れが同じでも、接線の傾きが大きい所ほど縦の揺れは大きくなります。`;
  return fig(svg, cap);
}

function logLikCurvature(): string {
  const W = 350, H = 236;
  const b: Box = { x: 30, y: 24, w: 304, h: 144, xMin: 0.4, xMax: 0.95, yMax: 6 };
  const ph = 0.7;
  // 最大値を 0 にそろえた対数尤度 l(p) - l(p̂)。縦軸は上端が 0・下に伸びる値を 6 + l で描く
  const rel = (n: number) => (p: number) => { const v = 6 + n * (ph * Math.log(p / ph) + (1 - ph) * Math.log((1 - p) / (1 - ph))); return v < 0 ? NaN : v; };
  const svg = `${svgOpen(W, H, '対数尤度の曲がり具合：同じ 7 割でも、100回のデータの山は10回のデータの山より鋭く、曲率が10倍になる')}
    ${axes(b, [0.4, 0.5, 0.6, 0.7, 0.8, 0.9])}
    ${curve(b, rel(10), INDIGO, 0.4, 0.95, 2.4)}
    ${curve(b, rel(100), AMBER, 0.4, 0.95, 2.4)}
    <line x1="${f1(PX(b, ph))}" y1="${b.y}" x2="${f1(PX(b, ph))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${f1(PX(b, ph) + 5)}" y="${f1(PY(b, 0.35))}" font-size="12.4" fill="${ROSE}">頂上 ${ph}</text>
    <text x="${f1(PX(b, 0.41))}" y="${b.y + 3}" font-size="13.2" font-weight="700" fill="${INDIGO}">10回中7回</text>
    <text x="${f1(PX(b, 0.55))}" y="${f1(PY(b, 2.0))}" text-anchor="end" font-size="13.2" font-weight="700" fill="#b45309">100回中70回</text>
    <text x="${b.x + b.w / 2}" y="${H - 20}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝p の候補</text>
    <text x="${b.x + b.w / 2}" y="${H - 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">縦軸＝対数尤度（頂上を 0 とし、下は −6 で打ち切り）</text>
  </svg>`;
  const cap = `同じ「表が7割」でも、回数で山の鋭さが変わります。山が鋭いほど、頂上から少しずれた候補はすぐに尤もらしくなくなり、p を狭く絞り込めます。鋭さ（曲がり具合）は回数に比例して10倍、山の幅は約1/3になります。`;
  return fig(svg, cap);
}

// ============ 1.20：正規 Q-Q プロット ============
function qqPlot(): string {
  const W = 350, H = 236;
  const n = 30;
  const rnd = gaussFrom(mulberry32(7));
  const normalSample = Array.from({ length: n }, () => rnd()).sort((a, b) => a - b);
  const pr = (i: number) => (i + 0.5) / n;
  const inv = (cdf: (x: number) => number, p: number) => {
    let lo = -40, hi = 40;
    for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (cdf(m) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  };
  // 右に裾の長いデータ＝指数分布の分位点／両裾が重いデータ＝自由度3の t 分布の分位点
  const skewSample = Array.from({ length: n }, (_, i) => -Math.log(1 - pr(i)));
  const t3cdf = (x: number) => 0.5 + (x / (Math.sqrt(3) * (1 + (x * x) / 3)) + Math.atan(x / Math.sqrt(3))) / Math.PI;
  const heavySample = Array.from({ length: n }, (_, i) => inv(t3cdf, pr(i)));
  const theo = Array.from({ length: n }, (_, i) => inv(Phi, pr(i)));
  const std = (a: number[]) => {
    const m = a.reduce((s, x) => s + x, 0) / a.length;
    const sd = Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1));
    return a.map((x) => (x - m) / sd);
  };
  const S = 96, T = 34, lim = 3.4;
  const xs0 = [18, 132, 246];
  const panels: [number[], string, string, string, string][] = [
    [std(normalSample), INDIGO, '正規分布', '直線上に並ぶ', ''],
    [std(skewSample), '#b45309', '右に裾が長い', '左下は浮き、', '右上は上へそる'],
    [std(heavySample), TEAL, '両裾が重い', '左下は下、', '右上は上へ離れる'],
  ];
  const body = panels.map(([ys, color, title, d1, d2], k) => {
    const L = xs0[k];
    const px = (v: number) => L + ((v + lim) / (2 * lim)) * S;
    const py = (v: number) => T + S - ((v + lim) / (2 * lim)) * S;
    const dots = ys.map((y, i) => `<circle cx="${f1(px(theo[i]))}" cy="${f1(py(Math.max(-lim, Math.min(lim, y))))}" r="2.6" fill="${color}" fill-opacity="0.85" />`).join('');
    const ticks = [-2, 0, 2].map((t) => `<text x="${f1(px(t))}" y="${T + S + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('');
    return `<rect x="${L}" y="${T}" width="${S}" height="${S}" fill="none" stroke="${SLATE}" stroke-width="1" />
    <line x1="${f1(px(-lim))}" y1="${f1(py(-lim))}" x2="${f1(px(lim))}" y2="${f1(py(lim))}" stroke="${SLATE}" stroke-width="1.1" stroke-dasharray="4 3" />
    ${dots}${ticks}
    <text x="${L + S / 2}" y="${T - 10}" text-anchor="middle" font-size="12.8" font-weight="700" fill="${color}">${title}</text>
    <text x="${L + S / 2}" y="${T + S + 32}" text-anchor="middle" font-size="12" fill="${color}">${d1}</text>
    <text x="${L + S / 2}" y="${T + S + 47}" text-anchor="middle" font-size="12" fill="${color}">${d2}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '正規 Q-Q プロット3例：正規分布のデータは直線上、右に裾の長いデータは弓なりで右上が上へそり、両裾の重いデータは左下が下に右上が上に離れる')}
    ${body}
    <text x="${W / 2}" y="${H - 22}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸＝正規分布なら来るはずの値</text>
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12" fill="${SLATE}">縦軸＝データを小さい順に並べて標準化した値</text>
  </svg>`;
  const cap = `どれも30個のデータです。左は正規乱数、中央は指数分布、右は自由度3の t 分布から作りました。正規分布でないデータは、どちらの端がどちら向きに直線から離れるかで見分けられます。`;
  return fig(svg, cap);
}

// ============ 2.4：因子分析のパス図（因子 → 観測変数）と PCA の向きの対比 ============
function factorPath(): string {
  const W = 350, H = 150;
  const lam = [0.8, 0.7, 0.6];
  const names = ['人前で話せる', '友人が多い', 'パーティー好き'];
  const ys = [50, 90, 130];
  const rx = 172, rw = 112, rh = 28;
  const fcx = 62, fcy = 90;
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string) =>
    `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${color}" stroke-width="1.8" marker-end="url(#pa-arrow)" />`;
  const rows = names.map((nm, i) => {
    const y = ys[i];
    const mid = { x: (fcx + 38 + rx) / 2, y: (fcy + y) / 2 };
    // 矢印の線の中点（ラベルを線の上か下へ逃がす）
    const lineMid = (fcy + (y - fcy) * 0.35 + y) / 2;
    return `
    <rect x="${rx}" y="${y - rh / 2}" width="${rw}" height="${rh}" rx="3" fill="#ffffff" stroke="${INDIGO}" stroke-width="1.6" />
    <text x="${rx + rw / 2}" y="${y + 4.5}" text-anchor="middle" font-size="12.3" fill="${INK}">${nm}</text>
    ${arrow(fcx + 38, fcy + (y - fcy) * 0.35, rx - 1, y, INDIGO)}
    <text x="${f1(mid.x - (i === 2 ? 10 : 0))}" y="${f1(lineMid + (i === 2 ? 16 : -7))}" text-anchor="middle" font-size="12.3" font-weight="700" fill="${INDIGO}">${f1(lam[i])}</text>
    ${arrow(318 - 16, y, rx + rw + 1, y, AMBER)}
    <circle cx="322" cy="${y}" r="15" fill="#fff7ed" stroke="${AMBER}" stroke-width="1.6" />
    <text x="322" y="${y + 4.5}" text-anchor="middle" font-size="12.3" fill="#b45309">u${i + 1}</text>`;
  }).join('');

  const svg = `${svgOpen(W, H, '因子分析のパス図：潜在因子から各観測変数へ矢印が出て、各変数には独自因子が付く')}
    <defs><marker id="pa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <text x="10" y="16" font-size="13" font-weight="700" fill="${INK}">因子分析：因子が変数を生む</text>
    <ellipse cx="${fcx}" cy="${fcy}" rx="38" ry="26" fill="#eef2ff" stroke="${INDIGO}" stroke-width="1.8" />
    <text x="${fcx}" y="${fcy - 2}" text-anchor="middle" font-size="12.3" font-weight="700" fill="${INDIGO}">外向性</text>
    <text x="${fcx}" y="${fcy + 12}" text-anchor="middle" font-size="12.3" fill="${INDIGO}">（因子 F）</text>
    ${rows}
  </svg>`;
  const comm = lam.map((l) => f2(l * l));
  const uniq = lam.map((l) => f2(1 - l * l));
  const cap = `矢印の上の数が因子負荷量 λ で、「外向性が高いほど、その行動をとりやすい」強さを表します。各変数を標準化すると、λ の2乗が因子で説明できる割合（共通性）で、${comm.join('・')} になります。残りの ${uniq.join('・')} は、その変数だけに固有の独自因子 u の分です。`;
  return fig(svg, cap);
}

// 主成分分析は矢印の向きが逆（因子分析の図は同じ頁の第1節にあるので、こちらだけを描く）
function pcaPath(): string {
  const names = ['人前で話せる', '友人が多い', 'パーティー好き'];
  const ys = [50, 90, 130], rw = 112, rh = 28, cx = 280, cy = 90;
  const rows = names.map((nm, i) => `
    <rect x="20" y="${ys[i] - rh / 2}" width="${rw}" height="${rh}" rx="3" fill="#ffffff" stroke="${SLATE}" stroke-width="1.6" />
    <text x="${20 + rw / 2}" y="${ys[i] + 4.5}" text-anchor="middle" font-size="12.3" fill="${INK}">${nm}</text>
    <line x1="${20 + rw + 1}" y1="${ys[i]}" x2="${cx - 38}" y2="${f1(cy + (ys[i] - cy) * 0.35)}" stroke="${SLATE}" stroke-width="1.8" marker-end="url(#pca-arrow)" />`).join('');
  const svg = `${svgOpen(350, 150, '主成分分析の図：3つの観測変数から主成分へ矢印が向かい、独自因子は無い')}
    <defs><marker id="pca-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <text x="10" y="16" font-size="13" font-weight="700" fill="${INK}">主成分分析：変数から軸を作る</text>
    ${rows}
    <ellipse cx="${cx}" cy="${cy}" rx="38" ry="26" fill="#f1f5f9" stroke="${SLATE}" stroke-width="1.8" />
    <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="12.3" font-weight="700" fill="${INK}">主成分 Z</text>
  </svg>`;
  return fig(svg, '因子分析の図とは矢印が逆向きで、3つの質問を合成して主成分を作ります。独自因子 u の丸はありません。因子分析は「原因（因子）から結果（変数）」、主成分分析は「結果（変数）から要約（主成分）」の向きです。');
}

// ============ 2.4：因子回転（同じ6点を、軸を回して読み直す） ============
// 回転後の負荷量（本文の表と同じ数）を θ だけ戻したものを初期解として描く
const FACTOR_LOADINGS: [string, number, number][] = [
  ['人前で話せる', 0.8, 0.1], ['友人が多い', 0.7, 0.2], ['パーティー好き', 0.6, 0.0],
  ['計画的', 0.1, 0.7], ['約束を守る', 0.2, 0.8], ['きれい好き', 0.0, 0.5],
];
function factorRotation(): string {
  const W = 340, H = 340, th = (40 * Math.PI) / 180, c = Math.cos(th), s = Math.sin(th);
  const pts = FACTOR_LOADINGS.map(([, a, b]) => ({ u: a * c + b * s, v: -a * s + b * c, a, b }));
  const sc = 190, ox = 70, oy = 175;
  const X = (u: number) => ox + u * sc, Y = (v: number) => oy - v * sc;
  const e1 = [c, -s], e2 = [s, c], L1 = 1.0, L2 = 0.95;
  const p0 = pts[0], h0 = p0.a ** 2 + p0.b ** 2;
  const dots = pts.map((p, i) => {
    const col = i < 3 ? INDIGO : AMBER;
    return `<circle cx="${f1(X(p.u))}" cy="${f1(Y(p.v))}" r="5" fill="${col}" />
    <text x="${f1(X(p.u) + (i === 2 ? -16 : 8))}" y="${f1(Y(p.v) + (i === 2 ? 16 : 4))}" font-size="12" font-weight="700" fill="${col}" stroke="#fff" stroke-width="3" paint-order="stroke">${i + 1}</text>`;
  }).join('');
  const ticks = [-0.5, 0.5].map((v) => `<line x1="${X(-0.04)}" y1="${f1(Y(v))}" x2="${X(0.04)}" y2="${f1(Y(v))}" stroke="${SLATE}" /><text x="${X(-0.06)}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')
    + [0.5, 1].map((u) => `<line x1="${f1(X(u))}" y1="${Y(-0.04)}" x2="${f1(X(u))}" y2="${Y(0.04)}" stroke="${SLATE}" /><text x="${f1(X(u))}" y="${oy - 11}" text-anchor="middle" font-size="12" fill="${SLATE}">${u}</text>`).join('');
  const svg = `${svgOpen(W, H, `因子負荷量を点で描いた図。初期解の軸では6項目とも横軸に0.3から0.7で負荷し、縦軸の符号で2組に分かれる。軸を40度回すと、1から3は回転後の外向性の軸に、4から6は誠実性の軸に乗る。原点からの距離の2乗が共通性で、回転しても変わらない`)}
    <line x1="${X(-0.25)}" y1="${oy}" x2="${X(1.4)}" y2="${oy}" stroke="${SLATE}" stroke-width="1.4" />
    <line x1="${ox}" y1="${Y(-0.72)}" x2="${ox}" y2="${Y(0.82)}" stroke="${SLATE}" stroke-width="1.4" />
    <text x="${X(1.4)}" y="${oy + 16}" text-anchor="end" font-size="12" fill="${SLATE}">初期解 F1</text>
    <text x="${ox - 6}" y="${Y(0.82) + 10}" text-anchor="end" font-size="12" fill="${SLATE}">初期解 F2</text>
    ${ticks}
    <line x1="${ox}" y1="${oy}" x2="${f1(X(e1[0] * L1))}" y2="${f1(Y(e1[1] * L1))}" stroke="${INDIGO}" stroke-width="1.8" stroke-dasharray="6 4" />
    <line x1="${ox}" y1="${oy}" x2="${f1(X(e2[0] * L2))}" y2="${f1(Y(e2[1] * L2))}" stroke="${AMBER}" stroke-width="1.8" stroke-dasharray="6 4" />
    <text x="${f1(X(e1[0] * L1) + 6)}" y="${f1(Y(e1[1] * L1) + 4)}" font-size="12" font-weight="700" fill="${INDIGO}">回転後の軸：外向性</text>
    <text x="${f1(X(e2[0] * L2) + 6)}" y="${f1(Y(e2[1] * L2) + 4)}" font-size="12" font-weight="700" fill="#b45309">回転後の軸：誠実性</text>
    <path d="M${f1(X(0.3))},${oy} A${0.3 * sc},${0.3 * sc} 0 0 1 ${f1(X(0.3 * c))},${f1(Y(-0.3 * s))}" fill="none" stroke="${INK}" stroke-width="1.2" />
    <text x="${f1(X(0.33))}" y="${f1(Y(-0.12))}" font-size="12" fill="${INK}">40°</text>
    <line x1="${ox}" y1="${oy}" x2="${f1(X(p0.u))}" y2="${f1(Y(p0.v))}" stroke="${INK}" stroke-width="1" stroke-dasharray="2 3" />
    ${dots}
    <text x="${X(-0.3)}" y="${H - 8}" font-size="12" fill="${INK}">1 の原点からの距離² ＝ ${f2(h0)}（共通性）</text>
  </svg>`;
  const cap = `点の番号は上の負荷量の表の行です。初期解では、6項目とも F1 に ${f2(Math.min(...pts.map((p) => p.u)))}〜${f2(Math.max(...pts.map((p) => p.u)))} で負荷し、F2 の符号で2組に分かれるだけで、F1 に名前が付けられません。軸を 40° 回すと、1〜3 は外向性の軸に、4〜6 は誠実性の軸に乗ります。`;
  return fig(svg, cap);
}

// ============ 2.8：層化抽出と集落抽出（同じ8個を、どう抜くか） ============
function strataVsCluster(): string {
  const W = 350, H = 286;
  const SH = ['#60a5fa', '#a78bfa', '#f472b6']; // 値の低・中・高（身長の低・中・高のようなイメージ）
  const dotsIn = (x0: number, y0: number, shades: number[], picked: boolean[]) => shades.map((s, k) => {
    const cx = x0 + 12 + (k % 4) * 17, cy = y0 + 16 + Math.floor(k / 4) * 22;
    return picked[k]
      ? `<circle cx="${cx}" cy="${cy}" r="6" fill="${SH[s]}" stroke="${INK}" stroke-width="2.2" />`
      : `<circle cx="${cx}" cy="${cy}" r="6" fill="${SH[s]}" fill-opacity="0.38" />`;
  }).join('');
  const box = (x0: number, y0: number, label: string, shades: number[], picked: boolean[], on: boolean) =>
    `<rect x="${x0}" y="${y0}" width="78" height="58" rx="4" fill="${on ? '#f8fafc' : '#ffffff'}" stroke="${on ? INK : SLATE}" stroke-width="${on ? 2 : 1}" />
    ${dotsIn(x0, y0, shades, picked)}
    <text x="${x0 + 39}" y="${y0 + 74}" text-anchor="middle" font-size="12.3" fill="${SLATE}">${label}</text>`;
  // 層化：層の中は似ている（同じ色）。各層から 2 個ずつ
  const strata = [0, 1, 1, 2].map((s) => Array(8).fill(s));
  const pickedS = (_k: number) => Array.from({ length: 8 }, (_, j) => j === 1 || j === 6);
  // 集落：どの集落も縮図（3色が混ざる）。1 集落を丸ごと
  const mix = [0, 1, 2, 1, 0, 2, 1, 1];
  const xs = [8, 92, 176, 260];
  const top1 = 28, top2 = 172;
  const svg = `${svgOpen(W, H, '層化抽出と集落抽出：層化は似たものどうしの層から少しずつ、集落抽出は縮図になっている集落を丸ごと1つ選ぶ')}
    <text x="8" y="16" font-size="13" font-weight="700" fill="${INK}">層化抽出：各層から 2 個ずつ（計 8 個）</text>
    ${strata.map((sh, i) => box(xs[i], top1, '層' + 'ABCD'[i], sh, pickedS(i), true)).join('')}
    <text x="8" y="${top2 - 12}" font-size="13" font-weight="700" fill="${INK}">集落抽出：集落を丸ごと 1 つ選ぶ（計 8 個）</text>
    ${[0, 1, 2, 3].map((i) => box(xs[i], top2, '集落' + (i + 1), mix, Array(8).fill(i === 2), i === 2)).join('')}
    <text x="8" y="${H - 6}" font-size="12.3" fill="${SLATE}">色＝調べたい値（低・中・高）。濃い輪郭が選ばれた個体</text>
  </svg>`;
  const cap = `どちらも 32 個の母集団から 8 個を選んでいますが、選び方が違います。上の層化抽出は、層の中が似ている（同じ色）ように分け、各層から2個ずつ抜くので、低・中・高がもれなく入ります。下の集落抽出は、集落ごとに低・中・高が混ざっている（全体の縮図になっている）ことを前提に、1つの集落を丸ごと選びます。層化は<strong>層の中が似ているほど</strong>、集落抽出は<strong>集落の中が全体の縮図であるほど</strong>精度がよくなります。逆に集落の中が似た個体ばかりだと、1つ選んだだけでは偏ります。`;
  return fig(svg, cap);
}

// ============ 2.7：多次元尺度法（都市間の距離だけから地図を復元する） ============
function mdsMap(): string {
  const W = 350, H = 252;
  const R = 6371;
  const cities = [
    { n: '東京', lat: 35.68, lon: 139.69 },
    { n: '名古屋', lat: 35.18, lon: 136.91 },
    { n: '大阪', lat: 34.69, lon: 135.5 },
    { n: '福岡', lat: 33.59, lon: 130.4 },
  ];
  const rad = (d: number) => (d * Math.PI) / 180;
  const hav = (a: typeof cities[0], b: typeof cities[0]) => {
    const dl = rad(b.lat - a.lat), dn = rad(b.lon - a.lon);
    const h = Math.sin(dl / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dn / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  };
  const n = cities.length;
  const D = cities.map((a) => cities.map((b) => hav(a, b)));
  // 古典的MDS：二重中心化 B = -1/2 J D² J の上位2固有ベクトル（べき乗法＋縮約）
  const D2 = D.map((r) => r.map((v) => v * v));
  const rowM = D2.map((r) => r.reduce((s, v) => s + v, 0) / n);
  const totM = rowM.reduce((s, v) => s + v, 0) / n;
  const B = D2.map((r, i) => r.map((v, j) => -0.5 * (v - rowM[i] - rowM[j] + totM)));
  const eig: { val: number; vec: number[] }[] = [];
  let M = B.map((r) => r.slice());
  for (let k = 0; k < 2; k++) {
    let v = Array.from({ length: n }, (_, i) => 1 + 0.3 * Math.sin(i * 1.7 + k));
    let val = 0;
    for (let it = 0; it < 400; it++) {
      const w = M.map((r) => r.reduce((s, x, j) => s + x * v[j], 0));
      const nrm = Math.sqrt(w.reduce((s, x) => s + x * x, 0)) || 1;
      v = w.map((x) => x / nrm);
      val = nrm;
    }
    eig.push({ val, vec: v });
    M = M.map((r, i) => r.map((x, j) => x - val * v[i] * v[j]));
  }
  const pts = cities.map((_, i) => ({ x: eig[0].vec[i] * Math.sqrt(eig[0].val), y: eig[1].vec[i] * Math.sqrt(eig[1].val) }));
  // 真の位置（北を上・km）。MDS は回転・反転が決まらないので、真の位置に最も合う向きにそろえて重ねる
  const lat0 = rad(35);
  const truth = cities.map((c) => ({ x: R * Math.cos(lat0) * rad(c.lon), y: R * rad(c.lat) }));
  const cen = (a: { x: number; y: number }[]) => ({ x: a.reduce((s, p) => s + p.x, 0) / n, y: a.reduce((s, p) => s + p.y, 0) / n });
  const tc = cen(truth), pc = cen(pts);
  const T = truth.map((p) => ({ x: p.x - tc.x, y: p.y - tc.y }));
  const align = (flip: boolean) => {
    const P = pts.map((p) => ({ x: p.x - pc.x, y: flip ? -(p.y - pc.y) : p.y - pc.y }));
    let s1 = 0, s2 = 0;
    P.forEach((p, i) => { s1 += p.x * T[i].y - p.y * T[i].x; s2 += p.x * T[i].x + p.y * T[i].y; });
    const th = Math.atan2(s1, s2);
    const Q = P.map((p) => ({ x: p.x * Math.cos(th) - p.y * Math.sin(th), y: p.x * Math.sin(th) + p.y * Math.cos(th) }));
    const err = Q.reduce((s, q, i) => s + (q.x - T[i].x) ** 2 + (q.y - T[i].y) ** 2, 0);
    return { Q, err };
  };
  const a0 = align(false), a1 = align(true);
  const best = a0.err <= a1.err ? a0 : a1;
  const maxDev = Math.max(...best.Q.map((q, i) => Math.hypot(q.x - T[i].x, q.y - T[i].y)));
  const xs = T.map((p) => p.x).concat(best.Q.map((p) => p.x)), ys = T.map((p) => p.y).concat(best.Q.map((p) => p.y));
  const xMin = Math.min(...xs), xMax = Math.max(...xs), yMin = Math.min(...ys), yMax = Math.max(...ys);
  const L = 44, Rr = 300, Tt = 34, Bb = 186;
  const k = Math.min((Rr - L) / (xMax - xMin), (Bb - Tt) / (yMax - yMin));
  const ox = L + ((Rr - L) - (xMax - xMin) * k) / 2, oy = Tt + ((Bb - Tt) - (yMax - yMin) * k) / 2;
  const sx = (x: number) => ox + (x - xMin) * k;
  const sy = (y: number) => oy + (yMax - y) * k;
  const labelDx = [6, 8, -8, -4];
  const anchor = ['start', 'start', 'end', 'start'];
  const dots = best.Q.map((q, i) => `
    <circle cx="${f1(sx(T[i].x))}" cy="${f1(sy(T[i].y))}" r="7" fill="none" stroke="${SLATE}" stroke-width="1.6" />
    <circle cx="${f1(sx(q.x))}" cy="${f1(sy(q.y))}" r="4" fill="${INDIGO}" />
    <text x="${f1(sx(T[i].x) + labelDx[i] * (anchor[i] === 'end' ? 1 : 1.4))}" y="${f1(sy(T[i].y) - 12)}" text-anchor="${anchor[i]}" font-size="12.4" font-weight="700" fill="${INK}">${cities[i].n}</text>`).join('');
  const svg = `${svgOpen(W, H, '多次元尺度法：都市間の距離だけから都市の位置を復元すると、実際の地図の位置にほぼ重なる')}
    <text x="8" y="18" font-size="13" font-weight="700" fill="${INK}">距離（km）だけから位置を復元</text>
    ${dots}
    <text x="8" y="${H - 38}" font-size="12.4" fill="${SLATE}">灰の輪＝実際の位置／青の点＝復元した位置</text>
    <text x="8" y="${H - 22}" font-size="12.4" fill="${SLATE}">入力は上の表の距離 6 個だけ</text>
    <text x="8" y="${H - 6}" font-size="12.4" fill="${SLATE}">北は上（向きは実際にそろえた）</text>
  </svg>`;
  const cap = `復元した位置（青）は、実際の位置（灰の輪）と最大 ${Math.round(maxDev)} km のずれにおさまります。距離から座標を作ると、平行移動・回転・反転の自由度が残ります（距離はずらしても回しても裏返しても変わらないため）。図では実際の向きにそろえて重ねました。表の距離は球面上の値なので平面の距離と少し食い違い、それが次の図の負の固有値に出ますが、食い違いは小さく済みます。`;
  return fig(svg, cap);
}

// ============ 2.3：判別分析のページで通して使う例 ============
// x1＝「無料」の回数、x2＝本文の長さ（どちらも標準化）。正常の平均 (0,0)、スパムの平均 (2,0)、両群とも標準偏差1・相関0.6
// w = Σ⁻¹(2,0) ∝ (5,−3)、得点 z = 5x1 − 3x2 は平均 0 と 10・標準偏差4、閾値5。群平均の間のマハラノビス距離は 2.5
const LDA_RHO = 0.6;
const ldaMd = (u: number, v: number) => Math.sqrt((u * u - 2 * LDA_RHO * u * v + v * v) / (1 - LDA_RHO ** 2));
const LDA_NEW = [0.8, -1];
function ldaPlane(y0 = 14, s = 48) {
  const xMin = -2.6, xMax = 4.2, yMin = -2.4, yMax = 2.4;
  const w = (xMax - xMin) * s, h = (yMax - yMin) * s;
  const P = plane({ x0: 10, y0, w, h, xMin, xMax, yMin, yMax });
  const ell = (mx: number, d: number, color: string, fill = 0, dash = '', width = 1.6) => {
    const pts = range(0, 72).map((k) => {
      const t = (2 * Math.PI * k) / 72, u = d * Math.sqrt(1 + LDA_RHO) * Math.cos(t), v = d * Math.sqrt(1 - LDA_RHO) * Math.sin(t);
      return `${f1(P.X(mx + (u - v) / Math.SQRT2))},${f1(y0 + h / 2 - ((u + v) / Math.SQRT2) * s)}`;
    });
    return `<polygon points="${pts.join(' ')}" fill="${fill ? color : 'none'}" fill-opacity="${fill}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  };
  const yb = (x: number) => (5 * x - 5) / 3; // 境界 5x1 − 3x2 = 5
  const border = `<line x1="${f1(P.X(1 + (3 * yMin) / 5))}" y1="${f1(P.Y(yMin))}" x2="${f1(P.X(1 + (3 * yMax) / 5))}" y2="${f1(P.Y(yMax))}" stroke="${INDIGO}" stroke-width="2.4" />`;
  const frame = `<rect x="10" y="${y0}" width="${f1(w)}" height="${f1(h)}" fill="none" stroke="${SLATE}" stroke-opacity="0.5" />`;
  const mean = (mx: number, color: string) => `<circle cx="${f1(P.X(mx))}" cy="${f1(P.Y(0))}" r="4.5" fill="#fff" stroke="${color}" stroke-width="2" />`;
  const ticks = [-2, -1, 0, 1, 2, 3, 4].map((v) => `<text x="${f1(P.X(v))}" y="${f1(y0 + h + 14)}" text-anchor="middle" font-size="12" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')
    + [-2, -1, 0, 1, 2].map((v) => `<text x="14" y="${f1(P.Y(v) + 4)}" font-size="12" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('');
  return { P, ell, border, frame, mean, ticks, yb, bottom: y0 + h };
}

// 節1：散布図。長さの平均は同じでも、同じ「無料」の回数なら短いメールほどスパム側
function ldaBoundary(): string {
  const W = 346, L = ldaPlane(), H = L.bottom + 74;
  const rnd = gaussFrom(mulberry32(11));
  const pts = (mx: number, color: string) => Array.from({ length: 40 }, () => { const a = rnd(), b = rnd(); return [mx + a, LDA_RHO * a + Math.sqrt(1 - LDA_RHO ** 2) * b]; })
    .filter(([x, y]) => x > -2.2 && x < 4.1 && Math.abs(y) < 2.3)
    .map(([x, y]) => `<circle cx="${f1(L.P.X(x))}" cy="${f1(L.P.Y(y))}" r="2.6" fill="${color}" fill-opacity="0.75" />`).join('');
  const svg = `${svgOpen(W, H, '横軸が「無料」の回数、縦軸が本文の長さの散布図。正常とスパムはどちらも右上がりの楕円に広がり、縦の平均は同じ。「無料」だけで分ける縦の破線より、右上がりに傾いた線の方が2群をよく分ける')}
    ${L.frame}${L.ell(0, 1.8, TEAL, 0.1)}${L.ell(2, 1.8, ROSE, 0.1)}${pts(0, TEAL)}${pts(2, ROSE)}
    <line x1="${f1(L.P.X(1))}" y1="14" x2="${f1(L.P.X(1))}" y2="${f1(L.bottom)}" stroke="${SLATE}" stroke-width="2" stroke-dasharray="5 4" />
    ${L.border}${L.mean(0, TEAL)}${L.mean(2, ROSE)}${L.ticks}
    ${halo(L.P.X(-2.1), L.P.Y(1.3), '正常', TEAL, { bold: true, size: 13 })}${halo(L.P.X(3.3), L.P.Y(-1.3), 'スパム', ROSE, { bold: true, size: 13, anchor: 'middle' })}
    ${footLines(W, H, [{ s: '横軸＝「無料」x₁／縦軸＝長さ x₂' }, { s: '灰の破線＝「無料」だけで分ける', color: SLATE }, { s: '藍の線＝長さも使って分ける', color: INDIGO }])}
  </svg>`;
  return fig(svg, '輪は各群の平均、楕円は各群の点の大半が入る範囲です（点は模擬）。「無料」の回数が同じなら、短いメールほどスパムの側に入ります。');
}

// 節1：同じ「無料」1.2 でも、長いメールなら長さから見込まれる分（0.6x2）で説明がつく
function ldaDiscount(): string {
  const W = 346, L = ldaPlane(), H = L.bottom + 56;
  const X = L.P.X, Y = L.P.Y;
  const mail = (y: number, name: string, color: string) => {
    const e = LDA_RHO * y, r = 0.9 - e;
    return `${r > 0.01 ? `<line x1="${f1(X(e))}" y1="${f1(Y(y))}" x2="${f1(X(0.9))}" y2="${f1(Y(y))}" stroke="${ROSE}" stroke-width="5" stroke-opacity="0.75" /><circle cx="${f1(X(e))}" cy="${f1(Y(y))}" r="3.5" fill="${TEAL}" />` : ''}
      <circle cx="${f1(X(0.9))}" cy="${f1(Y(y))}" r="5" fill="${INK}" />
      ${halo(X(0.9) + 10, Y(y) + 1, name, INK, { bold: true })}${halo(X(0.9) + 10, Y(y) + 17, `見込みとの差 ${r > 0.01 ? '+' + f1(r) : '0'}`, color)}`;
  };
  const svg = `${svgOpen(W, H, '「無料」がどちらも0.9の2通。長さ1.5の長いメールは、長さから見込まれる「無料」が0.9なので差は0。長さ−1の短いメールは見込みが−0.6なので差は1.5')}
    ${L.frame}${L.ell(0, 1.8, TEAL, 0.1)}
    <line x1="${f1(X(-1.44))}" y1="${f1(Y(-2.4))}" x2="${f1(X(1.44))}" y2="${f1(Y(2.4))}" stroke="${TEAL}" stroke-width="2" />
    ${mail(1.5, '長いメール', SLATE)}${mail(-1, '短いメール', ROSE)}${L.ticks}
    ${halo(X(-2.1), Y(1.3), '正常', TEAL, { bold: true, size: 13 })}
    ${footLines(W, H, [{ s: '横軸＝「無料」x₁／縦軸＝長さ x₂' }, { s: '緑の線＝正常なら長さから見込まれる「無料」（0.6x₂）', color: TEAL }])}
  </svg>`;
  return fig(svg, 'どちらも「無料」は 0.9 です。長いメールは長さから見込まれるとおりですが、短いメールは見込みより 1.5 多く、正常の楕円から外れます。');
}

// 節1：点を得点 z = 5x1 − 3x2 の軸に落とす。境界は z = 5 で軸と直角。メール A は 7
function ldaProject(): string {
  const s = 45, xMin = -3.1, xMax = 4.2, yMin = -4.7, yMax = 1.7, W = 346, x0 = 10, y0 = 10;
  const h = (yMax - yMin) * s, H = y0 + h + 40;
  const X = (x: number) => x0 + (x - xMin) * s, Y = (y: number) => y0 + (yMax - y) * s;
  const n = Math.sqrt(34);
  // 軸の上の得点 z の位置（z = 5x1 − 3x2 を満たし、群の外側へずらした直線）。off は軸から外側への距離
  const at = (z: number, off = 0) => { const k = 0.47 + off / n; return [-3 * k + (5 * z) / 34, -5 * k - (3 * z) / 34]; };
  const p = ([x, y]: number[]) => `${f1(X(x))},${f1(Y(y))}`;
  const seg = (a: number[], b: number[], c: string, w = 1.5, d = '') => `<line x1="${f1(X(a[0]))}" y1="${f1(Y(a[1]))}" x2="${f1(X(b[0]))}" y2="${f1(Y(b[1]))}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} />`;
  const ell = (mx: number, color: string) => `<polygon points="${range(0, 72).map((k) => { const t = (2 * Math.PI * k) / 72, u = 1.25 * Math.sqrt(1 + LDA_RHO) * Math.cos(t), v = 1.25 * Math.sqrt(1 - LDA_RHO) * Math.sin(t); return p([mx + (u - v) / Math.SQRT2, (u + v) / Math.SQRT2]); }).join(' ')}" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="1.5" />`;
  const hill = (m: number, color: string) => `<polygon points="${range(0, 60).map((i) => { const z = m - 11 + (22 * i) / 60; return p(at(z, normPdf(z, m, 4) * 9)); }).join(' ')}" fill="${color}" fill-opacity="0.3" stroke="${color}" stroke-width="1.6" />`;
  const lab = (z: number, t: string, c: string, dx = 5) => { const [a, b] = at(z); return halo(X(a) + dx, Y(b) - 8, t, c, { bold: true, anchor: dx < 0 ? 'end' : 'start' }); };
  const top = [1 + (3 * yMax) / 5, yMax];
  const svg = `${svgOpen(W, H, '平面の点を得点 z=5x1−3x2 の軸へまっすぐ下ろす。正常の平均は0、スパムの平均は10、メールAは7に落ちる。境界は軸と直角に z=5 を通り、Aは境界のスパム側にある')}
    ${ell(0, TEAL)}${ell(2, ROSE)}${hill(0, TEAL)}${hill(10, ROSE)}
    ${seg(at(-11), at(21), INK, 1.8)}
    ${seg([0, 0], at(0), TEAL, 1.4, '4 3')}${seg([2, 0], at(10), ROSE, 1.4, '4 3')}${seg(LDA_NEW, at(7), INK, 1.4, '4 3')}
    ${seg(top, at(5), INDIGO, 2.4)}
    ${[[0, TEAL], [5, INDIGO], [7, INK], [10, ROSE]].map(([z, c]) => { const [a, b] = at(z as number); return `<circle cx="${f1(X(a))}" cy="${f1(Y(b))}" r="3.6" fill="${c}" />`; }).join('')}
    ${lab(0, '0', TEAL, -5)}${lab(5, '5', INDIGO, -5)}${lab(7, '7', INK, 6)}${lab(10, '10', ROSE, 8)}
    ${[[0, TEAL], [2, ROSE]].map(([m, c]) => `<circle cx="${f1(X(m as number))}" cy="${f1(Y(0))}" r="4.5" fill="#fff" stroke="${c}" stroke-width="2" />`).join('')}
    <circle cx="${f1(X(0.8))}" cy="${f1(Y(-1))}" r="5" fill="${INK}" />${halo(X(0.8) + 9, Y(-1) + 5, 'A', INK, { bold: true, size: 13 })}
    ${halo(X(-1.6), Y(1.1), '正常', TEAL, { bold: true, size: 13 })}${halo(X(3.3), Y(1.1), 'スパム', ROSE, { bold: true, size: 13 })}
    ${halo(X(at(21)[0]) + 6, Y(at(21)[1]) - 4, '得点 z の軸', INK, { bold: true })}
    ${footLines(W, H, [{ s: '藍の線＝境界（z = 5）。軸と直角に交わる', color: INDIGO }, { s: '破線＝点を軸へ下ろした所が、その点の得点' }])}
  </svg>`;
  return fig(svg, '平均は 0 と 10 に、メール A は 7 に落ちます。A は境界よりスパムの側です。軸の外側の山は、各群の得点の分布です。');
}

// 節4：正常800・スパム200 の通数で山を描くと、2つの山の交点は 5 より右（5 + 1.6 ln 4 ≈ 7.2）
function priorThreshold(): string {
  const W = 344, H = 250;
  const P = plane({ x0: 14, y0: 34, w: 316, h: 146, xMin: -10, xMax: 20, yMin: 0, yMax: 84 });
  const n0 = (z: number) => 800 * normPdf(z, 0, 4), n1 = (z: number) => 200 * normPdf(z, 10, 4);
  const cross = 5 + 1.6 * Math.log(4);
  const area = (fn: (z: number) => number, a: number, z: number, c: string) => `<polygon points="${f1(P.X(a))},${f1(P.Y(0))} ${range(0, 60).map((i) => { const x = a + ((z - a) * i) / 60; return `${f1(P.X(x))},${f1(P.Y(fn(x)))}`; }).join(' ')} ${f1(P.X(z))},${f1(P.Y(0))}" fill="${c}" fill-opacity="0.45" />`;
  const v = (z: number, c: string, d = '') => `<line x1="${f1(P.X(z))}" y1="${P.y0}" x2="${f1(P.X(z))}" y2="${P.y0 + P.h}" stroke="${c}" stroke-width="1.8"${d ? ` stroke-dasharray="${d}"` : ''} />`;
  const svg = `${svgOpen(W, H, `正常800通とスパム200通の得点の山を通数の高さで描く。交点は約${f1(cross)}で、中点の5より右にある。誤りの合計は閾値5で106通、7で77通`)}
    ${area(n0, 7, 20, TEAL)}${area(n1, -10, 7, ROSE)}
    ${P.line(n0, TEAL)}${P.line(n1, ROSE)}${v(5, SLATE, '4 3')}${v(7, INK)}
    <circle cx="${f1(P.X(cross))}" cy="${f1(P.Y(n0(cross)))}" r="4" fill="${INDIGO}" />
    ${halo(P.X(-9.9), P.Y(66), '正常 800通', TEAL, { bold: true })}${halo(P.X(19.5), P.Y(26), 'スパム 200通', ROSE, { bold: true, anchor: 'end' })}
    ${halo(P.X(7) + 6, P.y0 + 12, '閾値7：誤り 77通', INK, { bold: true })}${halo(P.X(7) + 6, P.y0 + 30, '閾値5：誤り 106通', SLATE)}
    ${P.xAxis([-5, 0, 5, 7, 10, 15], 7, INK).replace(/>-/g, '>−')}
    ${footLines(W, H, [{ s: '横軸＝得点 z／山の高さ＝通数' }, { s: '塗り＝閾値7のときの誤り（見逃し45＋誤検知32）' }])}
  </svg>`;
  return fig(svg, `正常が4倍多いと、2つの山の高さが並ぶ所（藍の点、約 ${f1(cross)}）は中点の5より右へ動きます。そのあたりを閾値にすると、誤りの合計が最も少なくなります。`);
}

// 節1：長さの重み c を動かしたときの「平均の差 ÷ 標準偏差」
function ldaRatio(): string {
  const W = 344, H = 236;
  const P = plane({ x0: 34, y0: 26, w: 298, h: 140, xMin: -2, xMax: 1.6, yMin: 0, yMax: 2.8 });
  const g = (c: number) => 2 / Math.sqrt(1 + 2 * LDA_RHO * c + c * c);
  const dot = (c: number, color: string) => `<line x1="${f1(P.X(c))}" y1="${f1(P.Y(g(c)))}" x2="${f1(P.X(c))}" y2="${f1(P.Y(0))}" stroke="${color}" stroke-dasharray="4 3" /><circle cx="${f1(P.X(c))}" cy="${f1(P.Y(g(c)))}" r="4.5" fill="${color}" />`;
  const svg = `${svgOpen(W, H, `得点 x1+c·x2 の、平均の差÷標準偏差。c=0（「無料」だけ）で2.0、c=−0.6 で最大の${g(-0.6).toFixed(1)}、c=1 では${g(1).toFixed(1)}に下がる`)}
    ${P.yTicks([0, 1, 2])}${P.line(g, INDIGO, 2.2)}
    ${dot(-0.6, INDIGO)}${dot(0, SLATE)}
    ${halo(P.X(-0.6), P.Y(2.5) - 9, '長さを0.6引く：2.5（最大）', INDIGO, { anchor: 'middle', bold: true })}
    ${halo(P.X(0) + 8, P.Y(2) + 2, '「無料」だけ：2.0', SLATE)}
    ${P.xAxis([-2, -1, 0, 1]).replace(/>-/g, '>−')}
    <text x="${f1(P.X(-0.6))}" y="${P.y0 + P.h + 15}" text-anchor="middle" font-size="12" font-weight="700" fill="${INDIGO}">−0.6</text>
    ${footLines(W, H, [{ s: '横軸＝長さの重み c（得点は x₁ + c x₂）' }, { s: '縦軸＝平均の差 ÷ 群の中の標準偏差' }])}
  </svg>`;
  return fig(svg, '長さを引く（c が負）と比が上がり、c = −0.6 で最大になります。足すと（c が正）下がります。');
}

// 節1：得点の分布を2段で。平均の差は同じ2、標準偏差が 1 → 0.8
function ldaScores(): string {
  const W = 344, H = 288;
  const row = (y0: number, sd: number, title: string, tail: number) => {
    const P = plane({ x0: 14, y0, w: 316, h: 84, xMin: -3, xMax: 5, yMin: 0, yMax: 0.52 });
    const area = (m: number, a: number, z: number, color: string) => `<polygon points="${f1(P.X(a))},${f1(P.Y(0))} ${range(0, 60).map((i) => { const x = a + ((z - a) * i) / 60; return `${f1(P.X(x))},${f1(P.Y(normPdf(x, m, sd)))}`; }).join(' ')} ${f1(P.X(z))},${f1(P.Y(0))}" fill="${color}" fill-opacity="0.45" />`;
    return `<text x="4" y="${y0 - 8}" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      ${area(0, 1, 5, TEAL)}${area(2, -3, 1, ROSE)}
      ${P.line((x) => normPdf(x, 0, sd), TEAL)}${P.line((x) => normPdf(x, 2, sd), ROSE)}
      <line x1="${f1(P.X(1))}" y1="${y0}" x2="${f1(P.X(1))}" y2="${y0 + 84}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3" />
      ${halo(P.X(-2.9), y0 + 14, '正常', TEAL, { bold: true })}${halo(P.X(4.9), y0 + 14, 'スパム', ROSE, { bold: true, anchor: 'end' })}
      ${halo(P.X(4.9), y0 + 31, `誤り 各${pct(tail)}`, INK, { anchor: 'end' })}
      ${P.xAxis([-2, 0, 1, 2, 4], 1, INK).replace(/>-/g, '>−')}`;
  };
  const e1 = 1 - Phi(1), e2 = 1 - Phi(1.25);
  const svg = `${svgOpen(W, H, `得点の分布を2段で比べる。「無料」だけの得点は標準偏差1で各群の${pct(e1)}を誤り、長さを0.6引いた得点は標準偏差0.8で誤りが${pct(e2)}に減る。平均の差はどちらも2`)}
    ${row(28, 1, '「無料」だけ：x₁（標準偏差 1）', e1)}
    ${row(152, 0.8, 'x₁ − 0.6x₂（標準偏差 √(1−0.72+0.36)＝0.8）', e2)}
    ${footLines(W, H, [{ s: '縦の破線＝閾値（2つの平均の中点）' }])}
  </svg>`;
  return fig(svg, '平均の差はどちらも2です。長さを引くと各群の山が細くなり、閾値を越えて相手側に入る部分（塗り）が減ります。');
}

// 節2：新しいメール A。直線距離では正常に近いが、マハラノビス距離ではスパムに近い
function ldaMaha(): string {
  const W = 346, L = ldaPlane(), H = L.bottom + 126;
  const [ax, ay] = LDA_NEW, d0 = ldaMd(ax, ay), d1 = ldaMd(ax - 2, ay);
  const seg = (mx: number, color: string) => `<line x1="${f1(L.P.X(mx))}" y1="${f1(L.P.Y(0))}" x2="${f1(L.P.X(ax))}" y2="${f1(L.P.Y(ay))}" stroke="${color}" stroke-width="1.8" />`;
  const y = L.bottom + 68;
  const svg = `${svgOpen(W, H, `メールA（0.8, −1）と2群の平均。直線距離は正常${f2(Math.hypot(ax, ay))}、スパム${f2(Math.hypot(ax - 2, ay))}で正常に近い。マハラノビス距離は正常${f2(d0)}、スパム${f2(d1)}でスパムに近い`)}
    ${L.frame}${L.ell(0, d1, TEAL, 0.14)}${L.ell(2, d1, ROSE, 0.14)}
    ${L.border}${seg(0, TEAL)}${seg(2, ROSE)}${L.mean(0, TEAL)}${L.mean(2, ROSE)}
    <circle cx="${f1(L.P.X(ax))}" cy="${f1(L.P.Y(ay))}" r="5" fill="${INK}" />${halo(L.P.X(ax), L.P.Y(ay) + 20, 'メール A', INK, { bold: true, anchor: 'middle' })}
    ${halo(L.P.X(-1.3), L.P.Y(1.25), '正常', TEAL, { bold: true, size: 13, anchor: 'middle' })}${halo(L.P.X(3.4), L.P.Y(1.5), 'スパム', ROSE, { bold: true, size: 13, anchor: 'middle' })}
    ${L.ticks}
    <text x="${W / 2}" y="${f1(L.bottom + 32)}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝「無料」x₁／縦軸＝長さ x₂／藍＝境界</text>
    <text x="150" y="${y}" font-size="12.4" font-weight="700" fill="${TEAL}">正常まで</text><text x="244" y="${y}" font-size="12.4" font-weight="700" fill="${ROSE}">スパムまで</text>
    <text x="10" y="${y + 20}" font-size="12.4" fill="${INK}">直線距離</text><text x="150" y="${y + 20}" font-size="12.4" font-weight="700" fill="${INK}">${f2(Math.hypot(ax, ay))}（近い）</text><text x="244" y="${y + 20}" font-size="12.4" fill="${INK}">${f2(Math.hypot(ax - 2, ay))}</text>
    <text x="10" y="${y + 40}" font-size="12.4" fill="${INK}">マハラノビス距離</text><text x="150" y="${y + 40}" font-size="12.4" fill="${INK}">${f2(d0)}</text><text x="244" y="${y + 40}" font-size="12.4" font-weight="700" fill="${INK}">${f2(d1)}（近い）</text>
  </svg>`;
  return fig(svg, `2つの楕円は、平均からのマハラノビス距離が ${f2(d1)} の点の集まりです。A はスパムの楕円の上にあり、同じ大きさの正常の楕円からは外れています。`);
}

// 節2：同じマハラノビス距離の楕円どうしの交点が、境界の直線に並ぶ
function ldaEqual(): string {
  const W = 346, L = ldaPlane(), H = L.bottom + 56;
  // D(正常)=D(スパム)=d の点：境界上の (1+3t, 5t)。D² = 1.5625 + 25t²（t で検算済み：w に垂直な向きは S⁻¹ の内積で直交）
  const ds = [1.25, 1.6, 2];
  const pts = ds.flatMap((d) => { const t = Math.sqrt(Math.max(0, (d * d - 1.5625) / (ldaMd(3, 5) ** 2))); return t < 1e-6 ? [[1, 0]] : [[1 + 3 * t, 5 * t], [1 - 3 * t, -5 * t]]; });
  const svg = `${svgOpen(W, H, '正常とスパムの平均から、マハラノビス距離 1.25・1.6・2.0 の楕円を描くと、同じ距離どうしの交わる点が、第1節の境界の直線の上に並ぶ')}
    <clipPath id="lda-eq"><rect x="10" y="14" width="327" height="230" /></clipPath>
    ${L.frame}<g clip-path="url(#lda-eq)">${ds.map((d, i) => L.ell(0, d, TEAL, 0, ['', '6 3', '2 3'][i], 1.5) + L.ell(2, d, ROSE, 0, ['', '6 3', '2 3'][i], 1.5)).join('')}</g>
    ${L.border}${pts.map(([x, y]) => `<circle cx="${f1(L.P.X(x))}" cy="${f1(L.P.Y(y))}" r="4.5" fill="${INDIGO}" stroke="#fff" stroke-width="1.2" />`).join('')}
    ${L.mean(0, TEAL)}${L.mean(2, ROSE)}${L.ticks}
    ${halo(L.P.X(-1.9), L.P.Y(1.7), '正常に近い', TEAL, { bold: true })}${halo(L.P.X(4.1), L.P.Y(-1.8), 'スパムに近い', ROSE, { bold: true, anchor: 'end' })}
    ${footLines(W, H, [{ s: '横軸＝「無料」x₁／縦軸＝長さ x₂' }, { s: '楕円は内側からマハラノビス距離 1.25・1.6・2.0' }])}
  </svg>`;
  return fig(svg, '藍の点は、2つの平均からのマハラノビス距離が等しい点です。どれも第1節の境界（藍の線）の上にあります。');
}

// 節3：3つの帯（スパム200・正常800・スパムと判定264）を同じ目盛りで
function confBars(): string {
  const W = 344, H = 252, x0 = 10, k = 324 / 800;
  const seg = (x: number, y: number, n: number, color: string, op: number) => `<rect x="${f1(x0 + x * k)}" y="${y}" width="${f1(n * k)}" height="26" fill="${color}" fill-opacity="${op}" stroke="#fff" />`;
  const t = (x: number, y: number, s: string, c = '#fff', a = 'middle') => `<text x="${f1(x)}" y="${y}" text-anchor="${a}" font-size="12.4" font-weight="700" fill="${c}">${s}</text>`;
  const head = (y: number, s: string) => `<text x="${x0}" y="${y}" font-size="12.4" font-weight="700" fill="${INK}">${s}</text>`;
  const svg = `${svgOpen(W, H, '同じ目盛りの帯3本。本物のスパム200通はTP179とFN21で再現率0.90。正常800通はFP85とTN715で誤りは11%。スパムと判定した264通はTP179とFP85で適合率0.68')}
    ${head(16, '本物のスパム 200通 → 再現率 179/200 ≈ 0.90')}
    ${seg(0, 24, 179, ROSE, 0.85)}${seg(179, 24, 21, ROSE, 0.3)}${t(x0 + 89 * k, 42, 'TP 179')}${t(x0 + 204 * k, 42, 'FN 21（見逃し）', ROSE, 'start')}
    ${head(80, '正常 800通 → 誤ったのは 85/800 ≈ 11%')}
    ${seg(0, 88, 85, AMBER, 0.95)}${seg(85, 88, 715, TEAL, 0.75)}${t(x0 + 42 * k, 106, '85')}${t(x0 + 440 * k, 106, 'TN 715')}
    ${head(144, 'スパムと判定 264通 → 適合率 179/264 ≈ 0.68')}
    ${seg(0, 152, 179, ROSE, 0.85)}${seg(179, 152, 85, AMBER, 0.95)}${t(x0 + 89 * k, 170, 'TP 179')}${t(x0 + 221.5 * k, 170, '85')}
    ${t(x0 + 270 * k, 170, '約3分の1が誤り', '#b45309', 'start')}
    <rect x="${x0}" y="196" width="12" height="12" fill="${AMBER}" /><text x="${x0 + 18}" y="206" font-size="12.4" fill="${INK}">FP 85通（誤検知：正常をスパムと判定）</text>
    ${footLines(W, H, [{ s: '帯の長さ＝通数（3本とも同じ目盛り）' }])}
  </svg>`;
  return fig(svg, '橙の85通は、正常800通の中では小さく見えても、スパムと判定した264通の中では約3分の1を占めます。');
}

// 節4：得点の分布の重なり方と ROC 曲線・AUC
function aucThree(): string {
  const W = 344, H = 300;
  const cs = [{ d: 6, c: SLATE, n: '重ならない', a: '1' }, { d: 2.5, c: INDIGO, n: 'この例', a: '0.96' }, { d: 0, c: AMBER, n: '同じ分布', a: '0.5' }];
  const minis = cs.map((o, i) => {
    const P = plane({ x0: 6 + i * 113, y0: 36, w: 104, h: 46, xMin: -3, xMax: 3 + 6, yMin: 0, yMax: 0.42 });
    const sh = (6 - o.d) / 2;
    return `<text x="${58 + i * 113}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${o.c === AMBER ? '#b45309' : o.c}">${o.n}</text>
      ${P.line((x) => normPdf(x, sh), TEAL, 1.8)}${P.line((x) => normPdf(x, sh + o.d), ROSE, 1.8, -3, 9, o.d ? '' : '5 4')}
      <line x1="${6 + i * 113}" y1="82" x2="${110 + i * 113}" y2="82" stroke="${SLATE}" />
      <text x="${58 + i * 113}" y="98" text-anchor="middle" font-size="12.4" fill="${o.c === AMBER ? '#b45309' : o.c}">AUC ${o.a}</text>`;
  }).join('');
  const r = { x: 104, y: 118, s: 140 }, X = (v: number) => r.x + v * r.s, Y = (v: number) => r.y + r.s - v * r.s;
  const roc = (d: number) => range(0, 200).map((i) => { const c = 9 - (14 * i) / 200; return `${f1(X(1 - Phi(c)))},${f1(Y(1 - Phi(c - d)))}`; }).join(' ');
  const svg = `${svgOpen(W, H, '得点の分布と ROC 曲線の対応。2群が重ならなければ曲線は左上の角を通り AUC は1、この例は0.96、2群の分布が同じなら対角線で0.5')}
    ${minis}<rect x="${r.x}" y="${r.y}" width="${r.s}" height="${r.s}" fill="none" stroke="${SLATE}" stroke-opacity="0.4" />
    ${cs.map((o) => `<polyline points="${roc(o.d)}" fill="none" stroke="${o.c}" stroke-width="2.6" />`).join('')}
    ${[0, 1].map((v) => `<text x="${f1(X(v))}" y="${r.y + r.s + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}<text x="${r.x - 6}" y="${r.y + 5}" text-anchor="end" font-size="12" fill="${SLATE}">1</text>
    ${footLines(W, H, [{ s: '上：緑＝正常、赤＝スパム／下：横 偽陽性率、縦 真陽性率' }])}
  </svg>`;
  return fig(svg, '2群の得点が離れるほど曲線は左上へ張り出し、下の面積（AUC）が1に近づきます。');
}

// 節4：スパム×正常の組のマス。スパムの得点が高いマスの割合が AUC
function aucPairs(): string {
  const W = 344, H = 210, neg = [6, 3, 1, -3], pos = [4, 9, 13], x0 = 96, y0 = 44, cw = 56, ch = 36;
  let win = 0;
  const cells = pos.flatMap((p, i) => neg.map((n, j) => { const w = p > n; if (w) win++; return `<rect x="${x0 + j * cw}" y="${y0 + i * ch}" width="${cw - 2}" height="${ch - 2}" fill="${w ? ROSE : '#e2e8f0'}" fill-opacity="${w ? 0.75 : 1}" /><text x="${x0 + j * cw + cw / 2 - 1}" y="${y0 + i * ch + 22}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${w ? '#fff' : SLATE}">${w ? '○' : '×'}</text>`; })).join('');
  const all = neg.length * pos.length;
  const svg = `${svgOpen(W, H, `スパム3通（下から13, 9, 4）と正常4通（左から6, 3, 1, −3）の全${all}組のうち、スパムの得点が高いのは${win}組。${win}/${all}＝${f2(win / all)} が AUC`)}
    <text x="${x0 + 2 * cw}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">正常4通の得点</text>
    ${neg.map((n, j) => `<text x="${x0 + j * cw + cw / 2 - 1}" y="35" text-anchor="middle" font-size="12.4" fill="${TEAL}">${n < 0 ? '−' + -n : n}</text>`).join('')}
    <text x="4" y="${y0 + 40}" font-size="12.4" font-weight="700" fill="${ROSE}">スパム</text><text x="4" y="${y0 + 57}" font-size="12.4" font-weight="700" fill="${ROSE}">3通の得点</text>
    ${pos.map((p, i) => `<text x="${x0 - 8}" y="${y0 + i * ch + 22}" text-anchor="end" font-size="12.4" fill="${ROSE}">${p}</text>`).join('')}
    ${cells}
    <polyline points="${x0 - 1},${y0 + 3 * ch - 1} ${x0 - 1},${y0 + ch - 1} ${x0 + cw - 1},${y0 + ch - 1} ${x0 + cw - 1},${y0 - 1} ${x0 + 4 * cw - 1},${y0 - 1}" fill="none" stroke="${INDIGO}" stroke-width="3.4" />
    ${footLines(W, H, [{ s: '○＝スパムの得点の方が高い組／藍の線＝ROC 曲線' }, { s: `AUC ＝ ${win}/${all} ≈ ${f2(win / all)}`, color: ROSE }])}
  </svg>`;
  return fig(svg, 'スパム3通・正常4通だけの例です。閾値を下げて、スパムを1通拾うたびに上へ、正常を1通誤るたびに右へ進むと、藍の線＝ROC 曲線になります。○の割合が、その下の面積です。');
}

// ============ 1.23 節4：K分割交差検証（10点・5分割）。行＝回、列＝塊。各回の検証の塊を色で ============
function cvGrid(): string {
  const W = 340, H = 232, K = 5, n = 10;
  const x0 = 70, y0 = 34, cw = 52, ch = 26, gap = 4;
  const rows = Array.from({ length: K }, (_, r) => {
    const cells = Array.from({ length: K }, (_, c) => {
      const val = c === r;
      const x = x0 + c * cw, y = y0 + r * (ch + gap);
      const dots = [0, 1].map((j) => `<circle cx="${f1(x + 16 + j * 18)}" cy="${f1(y + ch / 2)}" r="4" fill="${val ? '#ffffff' : INDIGO}" />`).join('');
      return `<rect x="${x + 2}" y="${y}" width="${cw - 4}" height="${ch}" rx="4" fill="${val ? ROSE : INDIGO}" fill-opacity="${val ? 0.9 : 0.16}" stroke="${val ? ROSE : INDIGO}" stroke-width="1" />${dots}`;
    }).join('');
    return `<text x="${x0 - 8}" y="${f1(y0 + r * (ch + gap) + ch / 2 + 4)}" text-anchor="end" font-size="12.4" fill="${INK}">${r + 1}回目</text>${cells}`;
  }).join('');
  const heads = Array.from({ length: K }, (_, c) => `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" text-anchor="middle" font-size="12" fill="${SLATE}">塊${c + 1}</text>`).join('');
  const yb = y0 + K * (ch + gap) + 14;
  const svg = `${svgOpen(W, H, `${n}点を${K}つの塊に分け、${K}回のそれぞれで1つの塊を検証に、残りを学習に使う。どの点もちょうど1回だけ検証に使われる`)}
    ${heads}${rows}
    <rect x="70" y="${yb}" width="18" height="12" rx="3" fill="${ROSE}" fill-opacity="0.9" /><text x="94" y="${yb + 11}" font-size="12.4" fill="${INK}">検証に使う塊（2点）</text>
    <rect x="70" y="${yb + 20}" width="18" height="12" rx="3" fill="${INDIGO}" fill-opacity="0.16" stroke="${INDIGO}" /><text x="94" y="${yb + 31}" font-size="12.4" fill="${INK}">学習に使う塊（残り8点）</text>
  </svg>`;
  const cap = `${n}点を${K}つの塊（2点ずつ）に分けた例です。赤い塊は対角線に並び、どの点もちょうど1回だけ検証に使われます。${K}回の検証誤差を平均したものが予測誤差の推定値です。塊を1点ずつにすると、列が ${n} 本になり LOOCV（学習 ${n} 回）になります。`;
  return fig(svg, cap);
}



// ============ 1.23b 節1：パラメータ1個あたりの罰則。AIC は 2 のまま、BIC は log n で n とともに重くなる ============
function bicPenalty(): string {
  const W = 340, H = 236, L10 = Math.log(10);
  const P = plane({ x0: 40, y0: 30, w: 284, h: 150, xMin: Math.log10(2), xMax: 3, yMin: 0, yMax: 7.5 });
  const cross = Math.exp(2);
  const marks = [30, 100, 1000];
  const svg = `${svgOpen(W, H, `横軸はデータ数 n（対数の目盛りで 2〜1000）、縦軸はパラメータ1個あたりの罰則。AIC は高さ 2 の水平線、BIC は log n の曲線で、n＝${f1(cross)} で交わる。n＝30 で ${f1(Math.log(30))}、n＝100 で ${f1(Math.log(100))}、n＝1000 で ${f1(Math.log(1000))}`)}
    ${P.yTicks([0, 2, 4, 6])}
    ${P.line(() => 2, AMBER, 2.4)}
    ${P.line((t) => t * L10, INDIGO, 2.4)}
    <line x1="${f1(P.X(Math.log10(cross)))}" y1="${f1(P.Y(2))}" x2="${f1(P.X(Math.log10(cross)))}" y2="${f1(P.Y(0))}" stroke="${SLATE}" stroke-dasharray="3 3" />
    <circle cx="${f1(P.X(Math.log10(cross)))}" cy="${f1(P.Y(2))}" r="4" fill="${INK}" />
    ${halo(P.X(Math.log10(cross)) + 6, P.Y(2) + 16, `e²≈${f1(cross)} で交わる`, INK, { size: 12 })}
    ${marks.map((n) => `<circle cx="${f1(P.X(Math.log10(n)))}" cy="${f1(P.Y(Math.log(n)))}" r="4" fill="${INDIGO}" />${halo(P.X(Math.log10(n)) - 6, P.Y(Math.log(n)) - 8, f1(Math.log(n)), INDIGO, { anchor: 'end', bold: true, size: 12 })}`).join('')}
    ${halo(P.X(2.95), P.Y(2) - 8, 'AIC：2', AMBER, { anchor: 'end', bold: true })}
    ${halo(P.X(1.05), P.Y(1.05 * L10) - 12, 'BIC：log n', INDIGO, { anchor: 'end', bold: true })}
    <line x1="${P.X(Math.log10(2))}" y1="${P.y0 + P.h}" x2="${f1(P.X(3))}" y2="${P.y0 + P.h}" stroke="${SLATE}" />
    ${[2, 8, 30, 100, 1000].map((n) => `<text x="${f1(P.X(Math.log10(n)))}" y="${P.y0 + P.h + 15}" text-anchor="middle" font-size="12" fill="${n === 8 ? INK : SLATE}">${n}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝データ数 n（対数の目盛り）' }, { s: '縦軸＝パラメータ1個あたりの罰則' }])}
  </svg>`;
  const cap = `AIC の罰則は n によらず1個あたり2です。BIC の罰則 log n は n＝8 から2を超え、n＝100 で ${f1(Math.log(100))}、n＝1000 で ${f1(Math.log(1000))} と重くなり続けます。`;
  return fig(svg, cap);
}

// ============ 1.23b 節1：余分な1個を足したときの −2ℓ の下がりは χ²₁。境より右に出ると余分なモデルが選ばれる ============
function bicTail(): string {
  const W = 340, H = 236, f = chi2Pdf(1);
  const sf = (c: number) => simpsonInt(f, c, 60, 4000);
  const lb = Math.log(100), lk = Math.log(1000);
  const P = plane({ x0: 30, y0: 28, w: 296, h: 150, xMin: 0, xMax: 8, yMin: 0, yMax: 0.5 });
  const fill = (a: number, col: string, op: number) => { const pts = [`${f1(P.X(a))},${f1(P.Y(0))}`]; for (let i = 0; i <= 60; i++) { const x = a + ((8 - a) * i) / 60; pts.push(`${f1(P.X(x))},${f1(P.Y(f(x)))}`); } pts.push(`${f1(P.X(8))},${f1(P.Y(0))}`); return `<polygon points="${pts.join(' ')}" fill="${col}" fill-opacity="${op}" />`; };
  const mk = 'bic-tail-arrow';
  const svg = `${svgOpen(W, H, `自由度1のカイ二乗分布。AIC の境 2 より右の面積は ${pct(sf(2))}、BIC の境 log 100＝${f1(lb)} より右は ${pct(sf(lb))}。n＝1000 では BIC の境が ${f1(lk)} へ右に動き、面積は ${pct(sf(lk))}`)}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INDIGO}" /></marker></defs>
    ${fill(2, AMBER, 0.35)}${fill(lb, INDIGO, 0.45)}
    ${P.line(f, INK, 2, 0.4, 8)}
    ${P.xAxis([0, 2, 4, 6, 8])}
    ${[[2, AMBER], [lb, INDIGO]].map(([c, col]) => `<line x1="${f1(P.X(c as number))}" y1="${f1(P.Y(0.36))}" x2="${f1(P.X(c as number))}" y2="${f1(P.Y(0))}" stroke="${col}" stroke-width="1.8" />`).join('')}
    ${halo(P.X(2) + 4, P.Y(0.42), `AIC の境 2：右の全部で ${pct(sf(2))}`, AMBER, { bold: true, size: 12 })}
    ${halo(P.X(lb) + 4, P.Y(0.3), `BIC の境 ${f1(lb)}（n＝100）`, INDIGO, { bold: true, size: 12 })}
    ${halo(P.X(lb) + 4, P.Y(0.3) + 15, `右に ${pct(sf(lb))}`, INDIGO, { bold: true, size: 12 })}
    <line x1="${f1(P.X(lk))}" y1="${f1(P.Y(0.12))}" x2="${f1(P.X(lk))}" y2="${f1(P.Y(0))}" stroke="${INDIGO}" stroke-dasharray="3 3" /><line x1="${f1(P.X(lb) + 2)}" y1="${f1(P.Y(0.12))}" x2="${f1(P.X(lk))}" y2="${f1(P.Y(0.12))}" stroke="${INDIGO}" stroke-width="1.6" marker-end="url(#${mk})" />
    ${halo(P.X(lb) + 6, P.Y(0.12) - 8, `n＝1000：${f1(lk)}、${pct(sf(lk))}`, INDIGO, { size: 12 })}
    ${footLines(W, H, [{ s: '横軸＝余分な1個を足したときの −2ℓ の下がり' }, { s: '境より右に出ると、余分なモデルが選ばれる' }])}
  </svg>`;
  const cap = `AIC は境が2のままなので、n をいくら増やしても約16%の確率で余分なモデルを選びます。BIC は境 log n が右へ動くので、この確率が0に近づきます。必要な変数を落とすと −2ℓ は n にほぼ比例して増えるので、log n の罰則でも落とされません。`;
  return fig(svg, cap);
}

// ============ 1.23b 節1：Cp プロット。必要な変数を落とすと Cp＝k の線より大きく上 ============
function cpPlot(): string {
  const W = 340, H = 256, n = 50, s2 = 4;
  const cands = [
    { t: 'x₁', k: 2, rss: 236 }, { t: 'x₂', k: 2, rss: 260 },
    { t: 'x₁,x₂', k: 3, rss: 186 }, { t: 'x₁,x₃', k: 3, rss: 228 },
    { t: 'x₁,x₂,x₃', k: 4, rss: 182 },
    { t: 'x₁〜x₄', k: 5, rss: 180 },
  ].map((c) => ({ ...c, cp: c.rss / s2 - n + 2 * c.k }));
  const P = plane({ x0: 40, y0: 30, w: 284, h: 160, xMin: 1.5, xMax: 5.5, yMin: 0, yMax: 21 });
  const best = cands[2];
  const off: Record<string, [number, number, 'start' | 'end']> = { 'x₁': [8, 4, 'start'], 'x₂': [8, 4, 'start'], 'x₁,x₂': [12, 13, 'start'], 'x₁,x₃': [8, 4, 'start'], 'x₁,x₂,x₃': [10, 16, 'start'], 'x₁〜x₄': [-8, -8, 'end'] };
  const svg = `${svgOpen(W, H, `横軸は係数の数 k、縦軸は Cp。対角の破線は Cp＝k。必要な変数を落とした候補（x₁ だけ ${num(cands[0].cp)}、x₂ だけ ${num(cands[1].cp)}、x₁,x₃ ${num(cands[3].cp)}）は線より大きく上、x₁,x₂ を含む候補は線の近く。線の近くで k が最小の x₁,x₂（k＝3、Cp＝${num(best.cp)}）を選ぶ`)}
    ${P.yTicks([0, 5, 10, 15, 20])}
    ${P.xAxis([2, 3, 4, 5])}
    ${P.line((x) => x, SLATE, 1.6, 1.5, 5.5, '5 4')}
    ${halo(P.X(1.6), P.Y(1.6) - 8, 'Cp＝k', SLATE, { size: 12 })}
    <circle cx="${f1(P.X(best.k))}" cy="${f1(P.Y(best.cp))}" r="9" fill="none" stroke="${TEAL}" stroke-width="2" />
    ${cands.map((c) => { const far = c.cp > c.k + 3; const col = far ? ROSE : TEAL; const [dx, dy, a] = off[c.t]; return `<circle cx="${f1(P.X(c.k))}" cy="${f1(P.Y(c.cp))}" r="4.4" fill="${col}" />${halo(P.X(c.k) + dx, P.Y(c.cp) + dy, `${c.t}（${num(c.cp)}）`, col, { anchor: a, size: 12 })}`; }).join('')}
    ${footLines(W, H, [{ s: '横軸＝係数の数 k（定数項を含む）、縦軸＝Cp' }, { s: '赤＝必要な変数を落とした候補', color: ROSE }])}
  </svg>`;
  const cap = `n＝${n}、全部の変数を入れたモデルから s²＝${s2} とした模擬の例です。x₁ か x₂ を落とした赤の候補は残差平方和が大きく、Cp＝k の線より大きく上に出ます。線の近くか下の候補のうち k が最小の x₁,x₂（Cp＝${num(best.cp)}）を選びます。全部入りのモデルはいつも Cp＝k（ここでは5）になります。`;
  return fig(svg, cap);
}

// ============ 1.23b 節3：AIC と BIC の値と、−2ℓ の下がり 8 と罰則の増え 4・9.2 ============
function aicBicBars(): string {
  const W = 340, H = 300, ln = Math.log(100);
  const ms = [{ t: 'M1', k: 1, m2l: 300 }, { t: 'M2', k: 2, m2l: 260 }, { t: 'M3', k: 4, m2l: 252 }].map((m) => ({ ...m, aic: m.m2l + 2 * m.k, bic: m.m2l + m.k * ln }));
  const xa = (v: number) => 64 + ((v - 255) / (310 - 255)) * 262;
  const ry = (i: number) => 46 + i * 30;
  const aMin = ms.reduce((a, b) => (b.aic < a.aic ? b : a)), bMin = ms.reduce((a, b) => (b.bic < a.bic ? b : a));
  const drop = ms[1].m2l - ms[2].m2l, pa = 2 * (ms[2].k - ms[1].k), pb = (ms[2].k - ms[1].k) * ln;
  const bx = (v: number) => 120 + (v / 10) * 200;
  const bars = [{ t: '−2ℓ の下がり', v: drop, c: INK }, { t: 'AIC の罰則の増え', v: pa, c: AMBER }, { t: 'BIC の罰則の増え', v: pb, c: INDIGO }];
  const svg = `${svgOpen(W, H, `上は3つのモデルの AIC（橙）と BIC（藍）。AIC は M3 の ${num(aMin.aic)} が最小、BIC は M2 の ${num(bMin.bic)} が最小。下は M2 から M3 への変化で、−2ℓ の下がり ${drop}、AIC の罰則の増え ${pa}、BIC の罰則の増え ${num(pb)} の棒。${drop} は ${pa} より長く ${num(pb)} より短い`)}
    <text x="14" y="18" font-size="12.4" font-weight="700" fill="${INK}">① 規準の値（丸が最小）</text>
    ${[260, 280, 300].map((v) => `<line x1="${f1(xa(v))}" y1="34" x2="${f1(xa(v))}" y2="${ry(2) + 10}" stroke="#e2e8f0" /><text x="${f1(xa(v))}" y="${ry(2) + 26}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${ms.map((m, i) => `<text x="54" y="${ry(i) + 4}" text-anchor="end" font-size="12.4" fill="${INK}">${m.t}</text><line x1="${f1(xa(Math.min(m.aic, m.bic)))}" y1="${ry(i)}" x2="${f1(xa(Math.max(m.aic, m.bic)))}" y2="${ry(i)}" stroke="#cbd5e1" stroke-width="2" />
      <circle cx="${f1(xa(m.aic))}" cy="${ry(i)}" r="4.6" fill="${AMBER}" /><rect x="${f1(xa(m.bic) - 4.4)}" y="${ry(i) - 4.4}" width="8.8" height="8.8" fill="${INDIGO}" />
      ${m === aMin ? `<circle cx="${f1(xa(m.aic))}" cy="${ry(i)}" r="9" fill="none" stroke="${AMBER}" stroke-width="2" />` : ''}${m === bMin ? `<circle cx="${f1(xa(m.bic))}" cy="${ry(i)}" r="9" fill="none" stroke="${INDIGO}" stroke-width="2" />` : ''}`).join('')}
    <text x="${W / 2}" y="${ry(2) + 44}" text-anchor="middle" font-size="12"><tspan fill="${AMBER}">● AIC</tspan>　<tspan fill="${INDIGO}">■ BIC</tspan></text>
    <text x="14" y="176" font-size="12.4" font-weight="700" fill="${INK}">② M2 → M3（係数＋2個）</text>
    ${bars.map((b, i) => { const y = 192 + i * 28; return `<text x="112" y="${y + 13}" text-anchor="end" font-size="12" fill="${b.c}">${b.t}</text><rect x="120" y="${y}" width="${f1(bx(b.v) - 120)}" height="18" fill="${b.c}" fill-opacity="${b.c === INK ? 0.75 : 0.6}" />${halo(bx(b.v) + 4, y + 13, num(b.v), b.c, { bold: true, size: 12 })}`; }).join('')}
    <line x1="${f1(bx(drop))}" y1="186" x2="${f1(bx(drop))}" y2="${192 + 3 * 28 - 4}" stroke="${INK}" stroke-dasharray="3 3" />
    ${footLines(W, H, [{ s: '下がりが罰則の増えより長ければ M3 を採る' }])}
  </svg>`;
  const cap = `M2 から M3 へ2個足すと −2ℓ は ${drop} 下がります。AIC の罰則の増え ${pa} より長いので AIC は M3 を、BIC の罰則の増え 2 log 100≈${num(pb)} より短いので BIC は M2 を選びます。`;
  return fig(svg, cap);
}

// ============ 1.23b 節1：Cp の2つの項。k を増やすと RSS/s²−n は下がり、2k は上がり、和の Cp は谷になる ============
function cpParts(): string {
  const W = 340, H = 256, n = 50, s2 = 4;
  const path = [{ k: 2, rss: 236, t: 'x₁' }, { k: 3, rss: 186, t: '+x₂' }, { k: 4, rss: 182, t: '+x₃' }, { k: 5, rss: 180, t: '+x₄' }].map((c) => ({ ...c, a: c.rss / s2 - n, b: 2 * c.k, cp: c.rss / s2 - n + 2 * c.k }));
  const P = plane({ x0: 40, y0: 30, w: 270, h: 160, xMin: 1.7, xMax: 5.3, yMin: -7, yMax: 14 });
  const poly = (v: (c: typeof path[0]) => number, col: string, w: number, dash = '') => `<polyline points="${path.map((c) => `${f1(P.X(c.k))},${f1(P.Y(v(c)))}`).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} />${path.map((c) => `<circle cx="${f1(P.X(c.k))}" cy="${f1(P.Y(v(c)))}" r="3.8" fill="${col}" />`).join('')}`;
  const best = path[1];
  const svg = `${svgOpen(W, H, `横軸は係数の数 k（x₁ から1つずつ足す）。RSS/s²−n は ${path.map((c) => num(c.a).replace('-', '−')).join('・')} と下がり、罰則 2k は ${path.map((c) => c.b).join('・')} と上がる。和の Cp は ${path.map((c) => num(c.cp)).join('・')} で、k＝3 が最小`)}
    ${P.yTicks([-5, 0, 5, 10])}
    <line x1="40" y1="${f1(P.Y(0))}" x2="310" y2="${f1(P.Y(0))}" stroke="${SLATE}" />
    ${[2, 3, 4, 5].map((k) => `<text x="${f1(P.X(k))}" y="${P.y0 + P.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${k}</text>`).join('')}
    ${poly((c) => c.a, ROSE, 2)}${poly((c) => c.b, AMBER, 2, '5 4')}${poly((c) => c.cp, TEAL, 2.6)}
    <circle cx="${f1(P.X(best.k))}" cy="${f1(P.Y(best.cp))}" r="9" fill="none" stroke="${TEAL}" stroke-width="2" />
    ${halo(P.X(2) + 8, P.Y(path[0].a) - 4, `RSS/s²−n`, ROSE, { bold: true, size: 12 })}
    ${halo(P.X(5) - 4, P.Y(10) - 8, '罰則 2k', AMBER, { anchor: 'end', bold: true, size: 12 })}
    ${halo(P.X(2) + 8, P.Y(path[0].cp) - 6, `Cp（和）`, TEAL, { bold: true, size: 12 })}
    ${halo(P.X(best.k) + 10, P.Y(best.cp) + 22, `最小 ${num(best.cp)}`, TEAL, { bold: true, size: 12 })}
    ${path.map((c) => `<text x="${f1(P.X(c.k))}" y="${P.y0 + P.h + 30}" text-anchor="middle" font-size="12" fill="${INK}">${c.t}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝係数の数 k（下は足した変数）' }])}
  </svg>`;
  const cap = `後の Cp プロットと同じ n＝${n}・s²＝${s2} で、x₁ から1つずつ足した例です。x₂ を足すと RSS/s²−n は ${num(path[0].a)} から −${-best.a} へ大きく下がり、その後はほとんど下がりません。罰則 2k は1個ごとに2ずつ上がるので、和の Cp は k＝3 で最小になります。`;
  return fig(svg, cap);
}

// ============ 1.23b 節2：AIC と LOOCV は同じ量を、式と実測の2通りで推定する ============
function cvAicSame(): string {
  const W = 340, H = 196;
  const box = (x: number, y: number, w: number, h: number, col: string, lines: string[], bold = false) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${col}" fill-opacity="0.12" stroke="${col}" stroke-width="1.4" />${lines.map((s, i) => `<text x="${x + w / 2}" y="${y + 18 + i * 16}" text-anchor="middle" font-size="12" fill="${INK}"${bold && i === 0 ? ' font-weight="700"' : ''}>${s}</text>`).join('')}`;
  const mk = 'cv-aic-arrow';
  const svg = `${svgOpen(W, H, '上の箱は推定したい量「新しいデータでの対数尤度」。左下の AIC は手元の最大対数尤度から k を引く式で、右下の LOOCV は1点ずつ除いて学習し除いた点での対数尤度を足して実際に測る。どちらも上の箱へ矢印が向き、n が大きいと2つの推定はほぼ一致する')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    ${box(70, 10, 200, 42, TEAL, ['推定したい量', '新しいデータでの対数尤度'], true)}
    ${box(10, 104, 150, 58, AMBER, ['AIC（式）', '手元の ℓ − k', '1回の学習で済む'], true)}
    ${box(180, 104, 150, 58, INDIGO, ['LOOCV（実測）', '除いた1点での ℓ の和', 'n 回の学習'], true)}
    <line x1="85" y1="102" x2="140" y2="56" stroke="${SLATE}" stroke-width="1.6" marker-end="url(#${mk})" />
    <line x1="255" y1="102" x2="200" y2="56" stroke="${SLATE}" stroke-width="1.6" marker-end="url(#${mk})" />
    ${halo(170, 88, 'n が大きいとほぼ一致', INK, { anchor: 'middle', bold: true, size: 12 })}
    ${footLines(W, H, [{ s: 'CV は2乗誤差など、ほかの物差しでも測れる' }])}
  </svg>`;
  const cap = `AIC と LOOCV は、同じ「新しいデータでの対数尤度」を推定します。AIC は式で甘さ k を引き、LOOCV は除いた点で実際に測るので、大標本では同じモデルを選ぶ傾向があります（Stone, 1977）。`;
  return fig(svg, cap);
}
// ============ 1.23 節2：手元の対数尤度の甘さは平均で k。k を引くと新しいデータでの値に重なる ============
function aicOptimism(): string {
  const W = 340, H = 316, n = 30, R = 1000, K = 8;
  const rnd = gaussFrom(mulberry32(1123));
  const xs = Array.from({ length: n }, (_, i) => -1 + (2 * i) / (n - 1));
  const mu = xs.map((x) => 1 + x + 1.5 * x * x);
  const ll = (y: number[], f: number[]) => -(n / 2) * Math.log(2 * Math.PI) - y.reduce((s, v, i) => s + (v - f[i]) ** 2, 0) / 2;
  const fitK = (k: number, y: number[]) => {
    const A = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => xs.reduce((s, x) => s + x ** (i + j), 0)));
    const M = A.map((r, i) => [...r, xs.reduce((s, x, t) => s + y[t] * x ** i, 0)]);
    for (let c = 0; c < k; c++) {
      let p = c;
      for (let r = c + 1; r < k; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = c + 1; r < k; r++) { const q = M[r][c] / M[c][c]; for (let j = c; j <= k; j++) M[r][j] -= q * M[c][j]; }
    }
    const w = Array(k).fill(0);
    for (let r = k - 1; r >= 0; r--) { let s = M[r][k]; for (let j = r + 1; j < k; j++) s -= M[r][j] * w[j]; w[r] = s / M[r][r]; }
    return xs.map((x) => w.reduce((s, c, i) => s + c * x ** i, 0));
  };
  // 同じ式から手元のデータと新しいデータを R 回ずつ取り、係数 k 個の多項式を手元だけで当てはめる（誤差の標準偏差1は既知）
  const tr = Array(K + 1).fill(0), nw = Array(K + 1).fill(0);
  for (let r = 0; r < R; r++) {
    const y = mu.map((m) => m + rnd()), y2 = mu.map((m) => m + rnd());
    for (let k = 1; k <= K; k++) { const f = fitK(k, y); tr[k] += ll(y, f) / R; nw[k] += ll(y2, f) / R; }
  }
  const ks = range(1, K);
  const pl = plane({ x0: 46, y0: 22, w: 276, h: 170, xMin: 0.6, xMax: 8.4, yMin: -54, yMax: -37 });
  const poly = (v: number[], color: string, w: number, dash = '') => `<polyline points="${ks.map((k) => `${f1(pl.X(k))},${f1(pl.Y(v[k]))}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const adj = ks.map((k) => tr[k] - k);
  const best = ks.reduce((a, b) => (nw[b] > nw[a] ? b : a));
  const k6 = 6;
  const svg = `${svgOpen(W, H, `手元のデータの対数尤度は係数を増やすほど上がるが、新しいデータでの対数尤度は ${best} 個で最大。2本の差はほぼ k で、手元の値から k を引くと新しいデータでの値に重なる`)}
    ${pl.yTicks([-50, -45, -40])}${pl.xAxis(ks, best)}<text x="8" y="14" font-size="12.4" fill="${SLATE}">対数尤度</text>
    ${poly(tr, SLATE, 1.8, '5 4')}${poly(nw, ROSE, 2.4)}
    ${ks.map((k) => `<circle cx="${f1(pl.X(k))}" cy="${f1(pl.Y(nw[k]))}" r="3" fill="${ROSE}" />`).join('')}
    ${ks.map((k) => `<circle cx="${f1(pl.X(k))}" cy="${f1(pl.Y(adj[k - 1]))}" r="5.5" fill="none" stroke="${INDIGO}" stroke-width="1.8" />`).join('')}
    <line x1="${f1(pl.X(k6))}" y1="${f1(pl.Y(tr[k6]))}" x2="${f1(pl.X(k6))}" y2="${f1(pl.Y(nw[k6]))}" stroke="${INK}" stroke-width="1.4" />
    ${halo(pl.X(k6) + 6, (pl.Y(tr[k6]) + pl.Y(nw[k6])) / 2 + 4, `差 ${(tr[k6] - nw[k6]).toFixed(1)}（k＝${k6}）`, INK, { bold: true })}
    ${halo(pl.X(best), pl.Y(nw[best]) - 12, `最大：k＝${best}`, ROSE, { anchor: 'middle', bold: true })}
    <line x1="14" y1="236" x2="40" y2="236" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="5 4" /><text x="46" y="240" font-size="12.4" fill="${INK}">手元のデータでの最大対数尤度</text>
    <line x1="14" y1="256" x2="40" y2="256" stroke="${ROSE}" stroke-width="2.4" /><text x="46" y="260" font-size="12.4" fill="${INK}">同じ推定値で新しいデータを測った値</text>
    <circle cx="27" cy="275" r="5.5" fill="none" stroke="${INDIGO}" stroke-width="1.8" /><text x="46" y="280" font-size="12.4" fill="${INK}">手元の値 − k（AIC を −2 で割った値）</text>
    ${footLines(W, H, [{ s: '横軸＝多項式の係数の数 k（次数＋1）' }])}
  </svg>`;
  const cap = `候補に真のモデルを含むよう、真の式 y＝1＋x＋1.5x²（係数3個）に誤差を足した ${n} 点を ${R} 回取り直し、係数 k 個の多項式を当てはめた平均です。手元のデータでの値（灰）は k とともに上がり続けますが、新しいデータでの値（赤）は k＝${best} で最大になります。2本の差はどの k でもほぼ k なので、k を引いた青い丸は赤に重なり、同じ k＝${best} を選びます。`;
  return fig(svg, cap);
}
// ============ 2.1b 節1：てこ比とクックの距離。端の点は直線を引っ張り、中央の外れ値は引っ張らない ============
function cookLeverage(): string {
  const W = 340, H = 300;
  const base: number[][] = [[1, 2.4], [2, 3.1], [3, 3.3], [4, 4.1], [5, 4.4], [6, 5.2], [7, 5.4], [8, 6.1]];
  const A = [14, 4.0], B = [4.5, 7.6];
  const pts = [...base, A, B];
  const fit = (ps: number[][]) => {
    const n = ps.length, mx = ps.reduce((s, p) => s + p[0], 0) / n, my = ps.reduce((s, p) => s + p[1], 0) / n;
    const sxx = ps.reduce((s, p) => s + (p[0] - mx) ** 2, 0), sxy = ps.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0);
    const b1 = sxy / sxx; return { b0: my - b1 * mx, b1, mx, sxx, n };
  };
  const all = fit(pts), p = 2;
  const res = pts.map((q) => q[1] - (all.b0 + all.b1 * q[0]));
  const s2 = res.reduce((s, e) => s + e * e, 0) / (all.n - p);
  const lev = (x: number) => 1 / all.n + (x - all.mx) ** 2 / all.sxx;
  const cook = (i: number) => { const h = lev(pts[i][0]); return (res[i] ** 2 / (p * s2)) * (h / (1 - h) ** 2); };
  const iA = pts.length - 2, iB = pts.length - 1;
  const hA = lev(A[0]), hB = lev(B[0]), dA = cook(iA), dB = cook(iB);
  const noA = fit(pts.filter((_, i) => i !== iA)), noB = fit(pts.filter((_, i) => i !== iB));
  const pl = plane({ x0: 36, y0: 20, w: 290, h: 190, xMin: 0, xMax: 15, yMin: 0, yMax: 9 });
  const ln = (m: { b0: number; b1: number }, color: string, dash = '', w = 2.2) => pl.line((x) => m.b0 + m.b1 * x, color, w, 0, 15, dash);
  const dot = (q: number[], color: string, r = 3.4) => `<circle cx="${f1(pl.X(q[0]))}" cy="${f1(pl.Y(q[1]))}" r="${r}" fill="${color}" />`;
  const svg = `${svgOpen(W, H, `右端の点Aはてこ比 ${f2(hA)} で直線を引っ張り、クックの距離は ${f2(dA)}。中央の点Bは残差が大きいがてこ比 ${f2(hB)} で、クックの距離は ${f2(dB)}`)}
    ${pl.yTicks([0, 3, 6, 9])}${pl.xAxis([0, 5, 10, 15])}
    ${pl.line((x) => noA.b0 + noA.b1 * x, SLATE, 1.8, 0, Math.min(15, (8.8 - noA.b0) / noA.b1), '5 4')}${ln(all, ROSE)}
    ${base.map((q) => dot(q, INDIGO)).join('')}
    ${dot(A, AMBER, 5.5)}${dot(B, TEAL, 5.5)}
    ${halo(pl.X(A[0]) - 4, pl.Y(A[1]) + 22, `A：てこ比 ${f2(hA)}`, '#b45309', { anchor: 'end', bold: true })}
    ${halo(pl.X(A[0]) - 4, pl.Y(A[1]) + 38, `クック ${f2(dA)}`, '#b45309', { anchor: 'end' })}
    ${halo(pl.X(B[0]) + 10, pl.Y(B[1]) - 2, `B：てこ比 ${f2(hB)}`, TEAL, { bold: true })}
    ${halo(pl.X(B[0]) + 10, pl.Y(B[1]) + 14, `クック ${f2(dB)}`, TEAL)}
    <line x1="14" y1="252" x2="40" y2="252" stroke="${ROSE}" stroke-width="2.2" /><text x="46" y="256" font-size="12.4" fill="${INK}">全10点の回帰直線</text>
    <line x1="14" y1="272" x2="40" y2="272" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="5 4" /><text x="46" y="276" font-size="12.4" fill="${INK}">A を除いた回帰直線</text>
    <text x="14" y="294" font-size="12.3" fill="${SLATE}">横軸＝説明変数 x、縦軸＝目的変数 y</text>
  </svg>`;
  const cap = `A は説明変数の端にあり（てこ比 ${f2(hA)}、平均 ${f2(p / all.n)} の約${(hA / (p / all.n)).toFixed(1)}倍）、A を除くと傾きが ${f2(all.b1)} から ${f2(noA.b1)} に変わります。B は残差が大きくても中央にあり（てこ比 ${f2(hB)}）、除いても傾きは ${f2(noB.b1)} とほぼ変わらず、クックの距離は ${f2(dB)} です。`;
  return fig(svg, cap);
}

// ============ 2.1b 節1：残差プロットの3つの形。模様なし／曲がる／右へ広がる ============
function residPatterns(): string {
  const W = 340, H = 330, g = gaussFrom(mulberry32(20261122));
  const xs = Array.from({ length: 36 }, (_, i) => 1 + (9 * i) / 35);
  const rows = [
    { t: '① 模様なし：前提どおり', c: TEAL, e: (x: number) => 1.1 * g() + 0 * x },
    { t: '② 曲がる：式の形が合っていない', c: AMBER, e: (x: number) => 0.27 * (x - 5.5) ** 2 - 1.8 + 0.5 * g() },
    { t: '③ 右へ広がる：分散がそろっていない', c: ROSE, e: (x: number) => 0.24 * x * g() },
  ];
  const panel = (r: typeof rows[number], i: number) => {
    const bx = { x0: 36, y0: 30 + i * 96, w: 290, h: 62 }, pl = { ...bx, ...plane({ ...bx, xMin: 0, xMax: 10.5, yMin: -5, yMax: 5 }) };
    return `<text x="14" y="${22 + i * 96}" font-size="12.6" font-weight="700" fill="${r.c === AMBER ? '#b45309' : r.c}">${r.t}</text>
      <rect x="${pl.x0}" y="${pl.y0}" width="${pl.w}" height="${pl.h}" fill="none" stroke="#e2e8f0" />
      <line x1="${pl.x0}" y1="${f1(pl.Y(0))}" x2="${pl.x0 + pl.w}" y2="${f1(pl.Y(0))}" stroke="${SLATE}" stroke-dasharray="4 3" />
      <text x="${pl.x0 - 6}" y="${f1(pl.Y(0) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">0</text>
      ${xs.map((x) => { const y = r.e(x); if (y < -5 || y > 5) throw new Error(`f-resid：点が枠の外（${y}）＝種か係数を変える`); return `<circle cx="${f1(pl.X(x))}" cy="${f1(pl.Y(y))}" r="3" fill="${r.c}" fill-opacity="0.8" />`; }).join('')}`;
  };
  const svg = `${svgOpen(W, H, '残差プロットの3つの形。1つ目は0の上下に模様なく散らばる。2つ目は両端で上、中央で下に曲がって並ぶ。3つ目は右へ行くほど上下に広がる')}
    ${rows.map(panel).join('')}
    ${footLines(W, H, [{ s: '横軸＝予測値（右ほど大きい）、縦軸＝残差' }])}
  </svg>`;
  const cap = '②は直線では表せない曲がりが残差に残った形で、2乗の項を足すなど式の形を見直します。③は予測値が大きいほどズレも大きい形で、y の尺度を変える Box-Cox 変換か、y はそのままで点に重みを付ける重み付き最小二乗法（次の「回帰の改善」の第2節）で扱います。';
  return fig(svg, cap);
}

// ============ 2.1b 節1：多重共線性で係数が揺れる理由（気温と最高気温。相関0と約0.95で、取り直した係数200組） ============
// 説明のための模擬：30日、気温の標準偏差 4.82 度・誤差の標準偏差 1.69（2.1e と同じ s）。真の式は 気温 0.30・最高気温 0。
// 2つの説明変数の標本相関がちょうど r になるように作るので、気温の係数の標準誤差は 0.064 と 0.064×√10。
function collinearCoefs(): string {
  const W = 344, H = 288, n = 30, sd = 4.82, sig = 1.69, g = gaussFrom(mulberry32(20261219));
  const center = (v: number[]) => { const m = v.reduce((a, b) => a + b, 0) / n; return v.map((x) => x - m); };
  const scale = (v: number[]) => { const s = Math.sqrt(v.reduce((a, b) => a + b * b, 0) / n); return v.map((x) => x / s); };
  const u = scale(center(Array.from({ length: n }, () => g())));
  let z = center(Array.from({ length: n }, () => g()));
  const uz = z.reduce((a, b, i) => a + b * u[i], 0) / n; z = scale(z.map((v, i) => v - uz * u[i]));
  const panel = (r: number) => {
    const x1 = u.map((v) => sd * v), x2 = u.map((v, i) => sd * (r * v + Math.sqrt(1 - r * r) * z[i]));
    const s11 = x1.reduce((a, b) => a + b * b, 0), s22 = x2.reduce((a, b) => a + b * b, 0), s12 = x1.reduce((a, b, i) => a + b * x2[i], 0), det = s11 * s22 - s12 * s12;
    const draws = Array.from({ length: 200 }, () => {
      const e = Array.from({ length: n }, () => sig * g());
      const y = x1.map((v, i) => 0.30 * v + e[i]), m = y.reduce((a, b) => a + b, 0) / n, yc = y.map((v) => v - m);
      const c1 = x1.reduce((a, b, i) => a + b * yc[i], 0), c2 = x2.reduce((a, b, i) => a + b * yc[i], 0);
      return [(s22 * c1 - s12 * c2) / det, (s11 * c2 - s12 * c1) / det];
    });
    return { draws, se: sig * Math.sqrt(s22 / det) };
  };
  const p0 = panel(0), p1 = panel(Math.sqrt(0.9));
  const box = (x0: number, title: string, col: string, p: typeof p0) => {
    const P = plane({ x0, y0: 40, w: 132, h: 168, xMin: -0.4, xMax: 1.0, yMin: -0.7, yMax: 0.7 });
    for (const d of p.draws) if (d[0] < -0.4 || d[0] > 1.0 || d[1] < -0.7 || d[1] > 0.7) throw new Error(`f-collinear：点が枠の外（${d}）＝種を変える`);
    return `<text x="${x0 + 66}" y="18" text-anchor="middle" font-size="12.6" font-weight="700" fill="${col}">${title}</text>
      <rect x="${x0}" y="40" width="132" height="168" fill="none" stroke="#e2e8f0" />
      <line x1="${f1(P.X(0))}" y1="40" x2="${f1(P.X(0))}" y2="208" stroke="${SLATE}" stroke-dasharray="3 3" />
      <line x1="${x0}" y1="${f1(P.Y(0))}" x2="${x0 + 132}" y2="${f1(P.Y(0))}" stroke="${SLATE}" stroke-dasharray="3 3" />
      ${p.draws.map((d) => `<circle cx="${f1(P.X(d[0]))}" cy="${f1(P.Y(d[1]))}" r="2.2" fill="${col}" fill-opacity="0.55" />`).join('')}
      <circle cx="${f1(P.X(0.30))}" cy="${f1(P.Y(0))}" r="4" fill="none" stroke="${INK}" stroke-width="1.6" />
      ${[0, 0.5].map((v) => `<text x="${f1(P.X(v))}" y="224" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
      <text x="${x0 + 66}" y="34" text-anchor="middle" font-size="12.2" fill="${INK}">SE ${p.se.toFixed(3)}・t ${(0.30 / p.se).toFixed(2)}</text>`;
  };
  const svg = `${svgOpen(W, H, `気温と最高気温の2つを説明変数にして、データを200回取り直したときの2つの係数の点。相関0では点は丸く集まり、気温の係数の標準誤差は ${p0.se.toFixed(3)}。相関約0.95では点が右下がりの細長い帯になり、標準誤差は ${p1.se.toFixed(3)}`)}
    ${box(36, '相関 0', TEAL, p0)}${box(196, '相関 約0.95', ROSE, p1)}
    ${[0.5, 0, -0.5].map((v) => `<text x="30" y="${f1(40 + 168 * (0.7 - v) / 1.4 + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v < 0 ? '−0.5' : v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝気温の係数、縦軸＝最高気温の係数' }, { s: '○＝真の値（気温 0.30・最高気温 0）' }, { s: '30日・200回取り直した模擬データ' }])}
  </svg>`;
  const cap = `2つの変数がほぼ同じ動きをすると、「気温で上がった分」と「最高気温で上がった分」を分けられません。足した効果は約0.30に決まりますが、その分け方が取り直すたびに大きく変わり、点は右下がりの帯に伸びます。気温の係数の標準誤差は ${p0.se.toFixed(3)} から ${p1.se.toFixed(3)} へ約${(p1.se / p0.se).toFixed(1)}倍になり、t は 0.30÷${p1.se.toFixed(3)}≒${(0.30 / p1.se).toFixed(1)} で、5%の境（約2.05）を下回ります。`;
  return fig(svg, cap);
}

// ============ 2.1b 節1：VIF＝1/(1−R_j²)。R_j² が1に近づくと急に跳ね上がる ============
function vifCurve(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 40, y0: 20, w: 286, h: 170, xMin: 0, xMax: 1, yMin: 0, yMax: 22 });
  const marks = [{ r: 0.5, c: TEAL }, { r: 0.8, c: AMBER }, { r: 0.9, c: ROSE }];
  const svg = `${svgOpen(W, H, 'VIF を R_j² の関数として描いた曲線。R_j² が 0 のとき 1、0.5 で 2、0.8 で 5、0.9 で 10 になり、1 に近づくと急に跳ね上がる。VIF＝10 に目安の線')}
    ${P.yTicks([0, 5, 10, 15, 20])}
    <line x1="${P.X(0)}" y1="${f1(P.Y(10))}" x2="${P.X(1)}" y2="${f1(P.Y(10))}" stroke="${ROSE}" stroke-dasharray="5 4" />
    ${halo(P.X(0.03), P.Y(10) - 6, '目安 VIF＝10', ROSE)}
    ${P.line((r) => 1 / (1 - r), INDIGO, 2.4, 0, 0.955)}
    ${marks.map((m) => `<circle cx="${f1(P.X(m.r))}" cy="${f1(P.Y(1 / (1 - m.r)))}" r="4.2" fill="${m.c}" />`).join('')}
    ${halo(P.X(0.5), P.Y(2) - 10, '0.5 → 2', TEAL, { anchor: 'middle', bold: true })}
    ${halo(P.X(0.8) - 8, P.Y(5) + 4, '0.8 → 5', '#b45309', { anchor: 'end', bold: true })}
    ${halo(P.X(0.9) - 8, P.Y(10) - 24, '0.9 → 10', ROSE, { anchor: 'end', bold: true })}
    ${halo(P.X(0.9) - 8, P.Y(10) - 8, '（SE 0.064→0.202、3.2倍）', ROSE, { anchor: 'end' })}
    ${P.xAxis([0, 0.2, 0.4, 0.6, 0.8, 1])}
    ${footLines(W, H, [{ s: '横軸＝R<tspan dy="3">j</tspan><tspan dy="-3">²（ほかの説明変数で説明できる割合）</tspan>' }, { s: '縦軸＝VIF＝1/(1−R<tspan dy="3">j</tspan><tspan dy="-3">²)</tspan>' }])}
  </svg>`;
  const cap = '説明できない残り 1−R<sub>j</sub>² が半分、5分の1、10分の1と減るたびに、係数の分散は 2倍、5倍、10倍になります。';
  return fig(svg, cap);
}

// 2.1b 節2 の10点（f-cook と同じ点）。てこ比 h、残差 e、s、クックの距離 D をまとめて返す
function cookPts() {
  const base: number[][] = [[1, 2.4], [2, 3.1], [3, 3.3], [4, 4.1], [5, 4.4], [6, 5.2], [7, 5.4], [8, 6.1]];
  const pts = [...base, [14, 4.0], [4.5, 7.6]], n = pts.length, p = 2;
  const mx = pts.reduce((s, q) => s + q[0], 0) / n, my = pts.reduce((s, q) => s + q[1], 0) / n;
  const sxx = pts.reduce((s, q) => s + (q[0] - mx) ** 2, 0), b1 = pts.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0) / sxx, b0 = my - b1 * mx;
  const e = pts.map((q) => q[1] - (b0 + b1 * q[0])), s = Math.sqrt(e.reduce((a, v) => a + v * v, 0) / (n - p));
  const hOf = (x: number) => 1 / n + (x - mx) ** 2 / sxx;
  const h = pts.map((q) => hOf(q[0])), D = pts.map((_, i) => (e[i] ** 2 / (p * s * s)) * (h[i] / (1 - h[i]) ** 2));
  return { pts, n, p, mx, hOf, h, e, s, D };
}

// ============ 2.1b 節2：てこ比は x だけで決まる。平均からの距離の2乗で増える放物線 ============
function hatByX(): string {
  const W = 344, H = 250, c = cookPts();
  const P = plane({ x0: 40, y0: 20, w: 286, h: 160, xMin: 0, xMax: 15, yMin: 0, yMax: 0.8 });
  const iA = 8, iB = 9;
  const svg = `${svgOpen(W, H, `10点のてこ比を説明変数 x の位置に描いた図。てこ比は x の平均 ${f2(c.mx)} で最小になり、離れるほど大きくなる。右端の点Aは ${f2(c.h[iA])} で、平均 0.20 の2倍 0.40 を超える。点Bは ${f2(c.h[iB])}`)}
    ${P.yTicks([0, 0.2, 0.4, 0.6, 0.8])}
    <line x1="${P.X(0)}" y1="${f1(P.Y(0.4))}" x2="${P.X(15)}" y2="${f1(P.Y(0.4))}" stroke="${ROSE}" stroke-dasharray="5 4" />
    <line x1="${P.X(0)}" y1="${f1(P.Y(0.6))}" x2="${P.X(15)}" y2="${f1(P.Y(0.6))}" stroke="${ROSE}" stroke-opacity="0.5" stroke-dasharray="2 3" />
    ${halo(P.X(0.3), P.Y(0.4) - 6, '平均 0.20 の2倍 0.40', ROSE)}${halo(P.X(0.3), P.Y(0.6) - 6, '3倍 0.60', ROSE)}
    ${P.line(c.hOf, SLATE, 1.6, 0, 15, '4 3')}
    ${c.pts.map((q, i) => `<circle cx="${f1(P.X(q[0]))}" cy="${f1(P.Y(c.h[i]))}" r="${i >= 8 ? 5.5 : 3.6}" fill="${i === iA ? AMBER : i === iB ? TEAL : INDIGO}" />`).join('')}
    ${halo(P.X(14) - 8, P.Y(c.h[iA]) + 4, `A ${f2(c.h[iA])}`, '#b45309', { anchor: 'end', bold: true })}
    ${halo(P.X(4.5), P.Y(c.h[iB]) - 10, `B ${f2(c.h[iB])}`, TEAL, { anchor: 'middle', bold: true })}
    ${P.xAxis([0, 5, 10, 15])}
    ${footLines(W, H, [{ s: '横軸＝説明変数 x、縦軸＝てこ比 h（y は使わない）' }])}
  </svg>`;
  const cap = `てこ比は x だけで決まり、x の平均 ${f2(c.mx)} から離れるほど2乗で大きくなります。10個のてこ比の和（ハット行列の対角の和）は係数の数 2 に等しいので、平均は 2/10＝0.20 です。`;
  return fig(svg, cap);
}

// ============ 2.1b 節2：てこ比＝自分の y にかかる重み。A の y を3上げると予測値は 3×0.69、B なら 3×0.11 ============
function hatWeight(): string {
  const W = 344, H = 330, c = cookPts(), up = 3;
  const fitLine = (ps: number[][]) => {
    const n = ps.length, mx = ps.reduce((s, q) => s + q[0], 0) / n, my = ps.reduce((s, q) => s + q[1], 0) / n;
    const b1 = ps.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0) / ps.reduce((s, q) => s + (q[0] - mx) ** 2, 0);
    return (x: number) => my + b1 * (x - mx);
  };
  const f0 = fitLine(c.pts);
  const panel = (i: number, y0: number, col: string, txt: string, name: string) => {
    const P = plane({ x0: 36, y0, w: 290, h: 104, xMin: 0, xMax: 15, yMin: 0, yMax: 11 });
    const moved = c.pts.map((q, k) => (k === i ? [q[0], q[1] + up] : q)), f1n = fitLine(moved), x = c.pts[i][0];
    const d = f1n(x) - f0(x);
    if (Math.abs(d - up * c.h[i]) > 1e-9) throw new Error('f-hat-weight：予測値の動きがてこ比×3と合わない');
    return `<text x="14" y="${y0 - 8}" font-size="12.6" font-weight="700" fill="${col}">${name}</text>
      <rect x="36" y="${y0}" width="290" height="104" fill="none" stroke="#e2e8f0" />
      ${P.line(f0, SLATE, 1.6, 0, 15, '5 4')}${P.line(f1n, col, 2.2)}
      ${c.pts.map((q, k) => k === i ? '' : `<circle cx="${f1(P.X(q[0]))}" cy="${f1(P.Y(q[1]))}" r="3" fill="${INDIGO}" fill-opacity="0.6" />`).join('')}
      <circle cx="${f1(P.X(x))}" cy="${f1(P.Y(c.pts[i][1]))}" r="4.5" fill="#fff" stroke="${col}" stroke-width="1.8" />
      <circle cx="${f1(P.X(x))}" cy="${f1(P.Y(c.pts[i][1] + up))}" r="5" fill="${col}" />
      <line x1="${f1(P.X(x) + 9)}" y1="${f1(P.Y(f0(x)))}" x2="${f1(P.X(x) + 9)}" y2="${f1(P.Y(f1n(x)))}" stroke="${INK}" stroke-width="2.4" />
      ${halo(P.X(x) + (i === 8 ? -10 : 16), P.Y(1.2), txt.replace('D', f2(d)), INK, { anchor: i === 8 ? 'end' : 'start', bold: true })}`;
  };
  const svg = `${svgOpen(W, H, `点Aの y を3上げると、回帰直線が回って A の位置の予測値が ${f2(up * c.h[8])} 上がる。点Bの y を3上げても、B の位置の予測値は ${f2(up * c.h[9])} しか上がらない`)}
    ${panel(8, 26, '#b45309', '予測値 +D（3×0.693）', 'A の y を3上げる（x が端）')}
    ${panel(9, 168, TEAL, '予測値 +D（3×0.107）', 'B の y を3上げる（x が中央）')}
    ${footLines(W, H, [{ s: '点線＝元の直線、実線＝y を上げた後の直線' }, { s: '白丸＝元の位置、黒い縦線＝その x での予測値の動き' }])}
  </svg>`;
  const cap = `予測値は y の重み付きの和で、その点自身の y にかかる重みがてこ比です。A の y を3上げると A の予測値は 3×${c.h[8].toFixed(3)}＝${f2(up * c.h[8])} 上がり、B では 3×${c.h[9].toFixed(3)}＝${f2(up * c.h[9])} です。`;
  return fig(svg, cap);
}

// ============ 2.1b 節2：クックの距離はてこ比と残差の掛け算。D＝1 の線の外に出るのは両方が大きい点 ============
function cookMap(): string {
  const W = 344, H = 276, c = cookPts();
  const P = plane({ x0: 40, y0: 20, w: 286, h: 180, xMin: 0, xMax: 0.8, yMin: 0, yMax: 2.5 });
  const rOn = (D: number) => (hh: number) => Math.sqrt((D * c.p * (1 - hh) ** 2) / hh);
  const svg = `${svgOpen(W, H, `横軸にてこ比、縦軸に残差の大きさ（s で割った値）をとった10点。右上ほどクックの距離が大きい。D＝1 の実線と D＝4/n＝0.4 の点線の両方の外にあるのは点Aだけで ${f2(c.D[8])}。点Bは残差が最も大きいが、てこ比が小さく ${f2(c.D[9])}。白抜きの A′ は A と同じ x で直線の上に乗る仮の点で、てこ比は同じでも D は0`)}
    ${P.yTicks([0, 0.5, 1, 1.5, 2, 2.5])}
    ${P.line(rOn(1), ROSE, 2.2, 0.205, 0.8)}
    ${P.line(rOn(4 / c.n), ROSE, 1.4, 0.13, 0.8, '4 3')}
    ${halo(P.X(0.3), P.Y(2.3), '点線 D＝4/n＝0.4', ROSE)}
    <circle cx="${f1(P.X(c.h[8]))}" cy="${f1(P.Y(0))}" r="5.5" fill="#fff" stroke="#b45309" stroke-width="2" />
    ${halo(P.X(c.h[8]) - 10, P.Y(0) - 8, 'A′：直線の上、D＝0', '#b45309', { anchor: 'end' })}
    ${halo(P.X(0.36) + 6, P.Y(rOn(1)(0.36)) + 4, 'D＝1', ROSE, { bold: true })}
    ${c.pts.map((_, i) => `<circle cx="${f1(P.X(c.h[i]))}" cy="${f1(P.Y(Math.abs(c.e[i]) / c.s))}" r="${i >= 8 ? 5.5 : 3.6}" fill="${i === 8 ? AMBER : i === 9 ? TEAL : INDIGO}" />`).join('')}
    ${halo(P.X(c.h[8]) - 8, P.Y(Math.abs(c.e[8]) / c.s) - 10, `A：D＝${f2(c.D[8])}`, '#b45309', { anchor: 'middle', bold: true })}
    ${halo(P.X(c.h[9]) + 10, P.Y(Math.abs(c.e[9]) / c.s) + 4, `B：D＝${f2(c.D[9])}`, TEAL, { bold: true })}
    ${P.xAxis([0, 0.2, 0.4, 0.6, 0.8])}
    ${footLines(W, H, [{ s: '横軸＝てこ比 h、縦軸＝|残差|÷s' }, { s: '赤い線より右上＝クックの距離が1を超える' }])}
  </svg>`;
  const cap = `B は残差が10点で最も大きい（s の ${f2(Math.abs(c.e[9]) / c.s)} 倍）のに、てこ比が小さいので D は ${f2(c.D[9])} です。式の前半は B が ${(c.e[9] ** 2 / (c.p * c.s * c.s)).toFixed(3)}、A が ${(c.e[8] ** 2 / (c.p * c.s * c.s)).toFixed(3)} です。A の残差が小さいのは、直線を自分の方へ引き寄せた後の残差だからです。後半 h/(1−h)² は A が ${f2(c.h[8] / (1 - c.h[8]) ** 2)}、B が ${(c.h[9] / (1 - c.h[9]) ** 2).toFixed(3)} なので（h を3桁で計算）、積の D は A が ${f2(c.D[8])}、B が ${f2(c.D[9])} です。A′ のように直線の上に乗れば、てこ比が高くても D は0です。`;
  return fig(svg, cap);
}

// ============ 2.1b 節2：残差の幅 ±2s√(1−h) は x の端ほど細い。A は細い所、B は太い所 ============
function stdResid(): string {
  const W = 344, H = 262, c = cookPts();
  const P = plane({ x0: 40, y0: 20, w: 286, h: 170, xMin: 0, xMax: 15, yMin: -4, yMax: 4 });
  const band = (sg: number) => P.line((x) => sg * 2 * c.s * Math.sqrt(1 - c.hOf(x)), ROSE, 1.6, 0, 15, '5 4');
  const z = (i: number) => c.e[i] / (c.s * Math.sqrt(1 - c.h[i]));
  const svg = `${svgOpen(W, H, `10点の残差を x の位置に描き、±2s√(1−h) の帯を重ねた図。帯は x の平均で太く、端で細い。点Aの残差 ${f2(c.e[8])} は細い所にあり標準化残差 ${f2(z(8))}、点Bの残差 ${f2(c.e[9])} は太い所にあり ${f2(z(9))}`)}
    ${P.yTicks([-4, -2, 0, 2, 4])}
    ${band(1)}${band(-1)}
    ${c.pts.map((q, i) => `<circle cx="${f1(P.X(q[0]))}" cy="${f1(P.Y(c.e[i]))}" r="${i >= 8 ? 5.5 : 3.4}" fill="${i === 8 ? AMBER : i === 9 ? TEAL : INDIGO}" />`).join('')}
    ${halo(P.X(14) - 8, P.Y(c.e[8]) + 22, `A：標準化 ${z(8) < 0 ? '−' + f2(-z(8)) : f2(z(8))}`, '#b45309', { anchor: 'end', bold: true })}
    ${halo(P.X(4.5) + 10, P.Y(c.e[9]) - 6, `B：標準化 ${f2(z(9))}`, TEAL, { bold: true })}
    ${halo(P.X(10.5), P.Y(2 * c.s * Math.sqrt(1 - c.hOf(10.5))) + 18, '+2s√(1−h)', ROSE, { anchor: 'middle' })}
    ${P.xAxis([0, 5, 10, 15])}
    ${footLines(W, H, [{ s: '横軸＝説明変数 x、縦軸＝残差 e' }, { s: '赤い点線＝±2s√(1−h)（標準化残差 ±2 の境）' }])}
  </svg>`;
  const cap = `残差の分散は σ²(1−h) なので、てこ比の高い A では帯が細くなります。A の残差 ${f2(Math.abs(c.e[8]))} は B の ${f2(c.e[9])} の約半分ですが、s√(1−h) で割った標準化残差は ${f2(Math.abs(z(8)))} と ${f2(z(9))} で、ほぼ同じだけ外れています。`;
  return fig(svg, cap);
}

// ============ 2.1b 節3：ダービン・ワトソン比の3つの場合（30日の残差を日付順に）。下に 0—2—4 の数直線 ============
function dwThree(): string {
  const W = 344, H = 396;
  const series = (phi: number, seed: number) => {
    const g = gaussFrom(mulberry32(seed)); let prev = 0;
    const e0 = Array.from({ length: 30 }, () => (prev = phi * prev + Math.sqrt(1 - phi * phi) * g()));
    const m = e0.reduce((a, b) => a + b, 0) / 30, e = e0.map((v) => v - m);
    const ss = e.reduce((s, v) => s + v * v, 0), dw = e.slice(1).reduce((s, v, i) => s + (v - e[i]) ** 2, 0) / ss;
    return { e, dw, r: e.slice(1).reduce((s, v, i) => s + v * e[i], 0) / ss };
  };
  const rows = [
    { t: '正の系列相関：ゆっくり波打つ', c: INDIGO, ...series(0.8, 2) },
    { t: '相関なし：でたらめに散る', c: TEAL, ...series(0, 1) },
    { t: '負の系列相関：1日おきに上下', c: ROSE, ...series(-0.8, 1) },
  ];
  const panel = (r: typeof rows[number], i: number) => {
    const y0 = 26 + i * 88, P = plane({ x0: 36, y0, w: 290, h: 56, xMin: 0.5, xMax: 30.5, yMin: -2.7, yMax: 2.7 });
    for (const v of r.e) if (Math.abs(v) > 2.7) throw new Error(`f-dw：点が枠の外（${v}）＝種を変える`);
    const pts = r.e.map((v, t) => `${f1(P.X(t + 1))},${f1(P.Y(v))}`).join(' ');
    return `<text x="14" y="${y0 - 8}" font-size="12.6" font-weight="700" fill="${r.c}">${r.t}</text>
      <text x="326" y="${y0 - 8}" text-anchor="end" font-size="12.6" font-weight="700" fill="${r.c}">r ${r.r < 0 ? '−' + f2(-r.r) : f2(r.r)}・DW ${f2(r.dw)}</text>
      <rect x="36" y="${y0}" width="290" height="56" fill="none" stroke="#e2e8f0" />
      <line x1="36" y1="${f1(P.Y(0))}" x2="326" y2="${f1(P.Y(0))}" stroke="${SLATE}" stroke-dasharray="4 3" />
      <text x="30" y="${f1(P.Y(0) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">0</text>
      <polyline points="${pts}" fill="none" stroke="${r.c}" stroke-opacity="0.45" stroke-width="1.2" />
      ${r.e.map((v, t) => `<circle cx="${f1(P.X(t + 1))}" cy="${f1(P.Y(v))}" r="2.6" fill="${r.c}" />`).join('')}`;
  };
  const L = { x0: 36, w: 290 }, LX = (v: number) => L.x0 + (v / 4) * L.w, ly = 300;
  const svg = `${svgOpen(W, H, `30日分の残差を日付順に並べた3段の図。ゆっくり波打つ残差は DW ${f2(rows[0].dw)}、でたらめに散る残差は ${f2(rows[1].dw)}、1日おきに上下する残差は ${f2(rows[2].dw)}。下の0から4の数直線に3つの値を置き、その下に逆向きの r の目盛り（DW 0 が r＝1、2 が r＝0、4 が r＝−1）`)}
    ${rows.map(panel).join('')}
    <line x1="${LX(0)}" y1="${ly}" x2="${LX(4)}" y2="${ly}" stroke="${SLATE}" stroke-width="1.6" />
    ${[0, 1, 2, 3, 4].map((v) => `<line x1="${f1(LX(v))}" y1="${ly - 5}" x2="${f1(LX(v))}" y2="${ly + 5}" stroke="${SLATE}" /><text x="${f1(LX(v))}" y="${ly + 20}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${[[0, 'r＝1'], [2, 'r＝0'], [4, 'r＝−1']].map(([v, t]) => `<text x="${f1(LX(v as number))}" y="${ly + 36}" text-anchor="${v === 0 ? 'start' : v === 4 ? 'end' : 'middle'}" font-size="12" fill="${INK}">${t}</text>`).join('')}
    ${rows.map((r) => `<circle cx="${f1(LX(r.dw))}" cy="${ly}" r="5.5" fill="${r.c}" />`).join('')}
    ${halo(LX(0), ly - 12, '正の相関', INDIGO, { bold: true })}
    ${halo(LX(2), ly - 12, '相関なし', TEAL, { anchor: 'middle', bold: true })}
    ${halo(LX(4), ly - 12, '負の相関', ROSE, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '上3段：横軸＝日付（1〜30日目）、縦軸＝残差' }, { s: '下：ダービン・ワトソン比（0〜4）と隣の残差の相関 r' }])}
  </svg>`;
  const cap = `DW の分子は隣どうしの残差の差の2乗の和です。ゆっくり波打つ残差は隣と近いので差が小さく、DW は ${f2(rows[0].dw)} と0に近くなります。1日おきに上下する残差は隣と反対側にあるので差が大きく、${f2(rows[2].dw)} と4に近くなります。`;
  return fig(svg, cap);
}

// ============ 2.2 節2・3：4科目の相関行列（数理 0.7・国英 0.6・文理の組 0.3）の固有値と負荷量 ============
// 対称な形なので固有値は閉じた形で出る：和の向き (1,1,0,0)・(0,0,1,1) の2次元では [[1+a, 2c],[2c, 1+b]]、
// 差の向き (1,−1,0,0)・(0,0,1,−1) では 1−a・1−b
function pca4(): { lam: number[]; load: { mr: number[]; ke: number[] } } {
  const a = 0.7, b = 0.6, c = 0.3;
  const p = 1 + a, q = 1 + b, s = 2 * c, mid = (p + q) / 2, rad = Math.sqrt(((p - q) / 2) ** 2 + s * s);
  const l1 = mid + rad, l2 = mid - rad;
  // 和の2次元での固有ベクトル (u, v)：(p − λ)u + s v = 0
  const vec = (l: number) => { const u = s, v = l - p, n = Math.hypot(u, v); return [u / n, v / n]; };
  const [u1, v1] = vec(l1), [u2, v2] = vec(l2);
  const sg = u2 > 0 ? -1 : 1; // 第2主成分は理系が負になる向きにそろえる
  return {
    lam: [l1, l2, 1 - b, 1 - a].sort((x, y) => y - x),
    load: { mr: [Math.sqrt(l1) * u1 / Math.SQRT2, sg * Math.sqrt(l2) * u2 / Math.SQRT2], ke: [Math.sqrt(l1) * v1 / Math.SQRT2, sg * Math.sqrt(l2) * v2 / Math.SQRT2] },
  };
}

function pcaScree(): string {
  const W = 340, H = 268, { lam } = pca4(), tot = lam.reduce((x, y) => x + y, 0);
  const bx = { x0: 40, y0: 44, w: 286, h: 150, xMin: 0.5, xMax: 4.5, yMin: 0, yMax: 2.5 }, pl = { ...bx, ...plane(bx) };
  let cum = 0;
  const bw = 40;
  const barsSvg = lam.map((l, i) => {
    cum += l / tot;
    const x = pl.X(i + 1), keep = l >= 1, col = keep ? INDIGO : '#94a3b8';
    return `<rect x="${f1(x - bw / 2)}" y="${f1(pl.Y(l))}" width="${bw}" height="${f1(pl.Y(0) - pl.Y(l))}" fill="${col}" fill-opacity="0.8" />
      <text x="${f1(x)}" y="${f1(pl.Y(l) - 6)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${keep ? INDIGO : SLATE}">${f2(l)}</text>
      <text x="${f1(x)}" y="${pl.y0 + pl.h + 16}" text-anchor="middle" font-size="12.4" fill="${INK}">第${i + 1}</text>
      <text x="${f1(x)}" y="${pl.y0 + pl.h + 33}" text-anchor="middle" font-size="12" fill="${SLATE}">${pct(l / tot, 1)}</text>
      <text x="${f1(x)}" y="${pl.y0 + pl.h + 49}" text-anchor="middle" font-size="12" fill="${keep ? TEAL : SLATE}"${keep ? ' font-weight="700"' : ''}>${pct(cum, 1)}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, `4科目の主成分の固有値は大きい順に ${lam.map(f2).join('、')}。固有値1の線を超えるのは第1と第2で、そこまでの累積寄与率は ${pct((lam[0] + lam[1]) / tot, 0)}`)}
    <text x="14" y="18" font-size="12.4" fill="${SLATE}">固有値</text>
    ${pl.yTicks([0, 1, 2], false)}
    <line x1="${pl.x0}" y1="${pl.y0 + pl.h}" x2="${pl.x0 + pl.w}" y2="${pl.y0 + pl.h}" stroke="${SLATE}" />
    ${barsSvg}
    <line x1="${pl.x0}" y1="${f1(pl.Y(1))}" x2="${pl.x0 + pl.w}" y2="${f1(pl.Y(1))}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5 4" />
    ${halo(pl.x0 + pl.w, pl.Y(1) - 6, 'カイザー基準（固有値 1）', ROSE, { anchor: 'end' })}
    <text x="8" y="${pl.y0 + pl.h + 33}" font-size="12" fill="${SLATE}">寄与</text>
    <text x="8" y="${pl.y0 + pl.h + 49}" font-size="12" fill="${SLATE}">累積</text>
  </svg>`;
  const cap = `固有値の和は ${num(tot)} です。固有値が1を超える第1と第2（濃い棒）を残し、灰色の棒は捨てます。2つの累積寄与率は ${pct((lam[0] + lam[1]) / tot, 1)} です。`;
  return fig(svg, cap);
}

function pcaLoading(): string {
  const W = 340, H = 300, { load } = pca4();
  const bx = { x0: 44, y0: 24, w: 270, h: 220, xMin: -0.2, xMax: 1, yMin: -0.8, yMax: 0.8 }, pl = { ...bx, ...plane(bx) };
  const arrow = (pt: number[], col: string) => `<line x1="${f1(pl.X(0))}" y1="${f1(pl.Y(0))}" x2="${f1(pl.X(pt[0]))}" y2="${f1(pl.Y(pt[1]))}" stroke="${col}" stroke-width="2.4" />
    <circle cx="${f1(pl.X(pt[0]))}" cy="${f1(pl.Y(pt[1]))}" r="5" fill="${col}" />`;
  const { mr, ke } = load, sg2 = (x: number) => (x < 0 ? '−' + f2(-x) : f2(x));
  const svg = `${svgOpen(W, H, `主成分負荷量。数学と理科は第1主成分 ${f2(mr[0])}・第2主成分 ${f2(mr[1])}、国語と英語は第1主成分 ${f2(ke[0])}・第2主成分 ${f2(ke[1])}`)}
    ${pl.yTicks([-0.8, -0.4, 0, 0.4, 0.8])}
    ${pl.xAxis([0, 0.5, 1])}
    <line x1="${f1(pl.X(0))}" y1="${pl.y0}" x2="${f1(pl.X(0))}" y2="${pl.y0 + pl.h}" stroke="${SLATE}" stroke-opacity="0.5" />
    ${arrow(mr, INDIGO)}${arrow(ke, AMBER)}
    ${halo(Math.min(W - 4, pl.X(mr[0]) + 34), pl.Y(mr[1]) + 24, `数学・理科（${f2(mr[0])}, ${sg2(mr[1])}）`, INDIGO, { anchor: 'end', bold: true })}
    ${halo(Math.min(W - 4, pl.X(ke[0]) + 34), pl.Y(ke[1]) - 14, `国語・英語（${f2(ke[0])}, ${sg2(ke[1])}）`, '#b45309', { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '横軸＝第1主成分との相関、縦軸＝第2主成分との相関' }])}
  </svg>`;
  const cap = `例の相関が対称なので、2科目ずつ同じ点に重なります。横軸がすべて正なので、第1主成分は「総合的な学力」です。縦軸は理系2科目が負、文系2科目が正なので、第2主成分は「文系寄りか理系寄りか」を表します。`;
  return fig(svg, cap);
}

// ============ 2.3 節5：QDA。群ごとに楕円の向きと大きさが違うと、境界が曲がる ============
function qdaBoundary(): string {
  const W = 350, H = 300;
  const m1 = [-1.1, 0.6], m2 = [1.2, -0.5];
  const S1 = [[0.5, 0.4], [0.4, 0.5]], S2 = [[2.5, -0.75], [-0.75, 2.5]];
  const inv = (S: number[][]) => { const d = S[0][0] * S[1][1] - S[0][1] * S[1][0]; return { I: [[S[1][1] / d, -S[0][1] / d], [-S[1][0] / d, S[0][0] / d]], d }; };
  const q = (S: number[][], m: number[], x: number, y: number) => { const { I } = inv(S); const a = x - m[0], b = y - m[1]; return I[0][0] * a * a + 2 * I[0][1] * a * b + I[1][1] * b * b; };
  const g = (x: number, y: number) => q(S1, m1, x, y) + Math.log(inv(S1).d) - q(S2, m2, x, y) - Math.log(inv(S2).d);
  const Sp = [[(S1[0][0] + S2[0][0]) / 2, (S1[0][1] + S2[0][1]) / 2], [(S1[1][0] + S2[1][0]) / 2, (S1[1][1] + S2[1][1]) / 2]];
  const gl = (x: number, y: number) => q(Sp, m1, x, y) - q(Sp, m2, x, y);
  const k = 34, cx = 175, cy = 124, xr = [-4.9, 4.9], yr = [-3.2, 3.2];
  const sx = (x: number) => cx + x * k, sy = (y: number) => cy - y * k;
  // 0 になる所を細かい格子で拾って線分にする（マーチングスクエアの簡易版）
  const contour = (fn: (x: number, y: number) => number, color: string, dash: string) => {
    const N = 90, segs: string[] = [];
    const dx = (xr[1] - xr[0]) / N, dy = (yr[1] - yr[0]) / N;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const x = xr[0] + i * dx, y = yr[0] + j * dy;
      const c = [[x, y], [x + dx, y], [x + dx, y + dy], [x, y + dy]], v = c.map((p) => fn(p[0], p[1]));
      const cut: number[][] = [];
      for (let e = 0; e < 4; e++) { const a = e, b = (e + 1) % 4; if ((v[a] > 0) !== (v[b] > 0)) { const t = v[a] / (v[a] - v[b]); cut.push([c[a][0] + t * (c[b][0] - c[a][0]), c[a][1] + t * (c[b][1] - c[a][1])]); } }
      if (cut.length === 2) segs.push(`M${f1(sx(cut[0][0]))},${f1(sy(cut[0][1]))}L${f1(sx(cut[1][0]))},${f1(sy(cut[1][1]))}`);
    }
    return `<path d="${segs.join('')}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  };
  const ell = (S: number[][], m: number[], color: string) => {
    const tr = S[0][0] + S[1][1], det = S[0][0] * S[1][1] - S[0][1] ** 2, l1 = tr / 2 + Math.sqrt(tr * tr / 4 - det), l2 = tr / 2 - Math.sqrt(tr * tr / 4 - det);
    const ang = Math.abs(S[0][1]) < 1e-9 ? 0 : (Math.atan2(l1 - S[0][0], S[0][1]) * 180) / Math.PI, r = 1.8;
    return `<ellipse cx="${f1(sx(m[0]))}" cy="${f1(sy(m[1]))}" rx="${f1(r * Math.sqrt(l1) * k)}" ry="${f1(r * Math.sqrt(l2) * k)}" transform="rotate(${f1(-ang)} ${f1(sx(m[0]))} ${f1(sy(m[1]))})" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-width="1.6" />`;
  };
  const svg = `${svgOpen(W, H, '2次判別分析の境界：群1は右上がりの細い楕円、群2は大きく丸い楕円。群ごとの分散共分散行列で距離を測ると、境界は群1の楕円を包むように曲がる。共通の行列を使う LDA の境界は直線')}
    <rect x="8" y="14" width="334" height="220" fill="none" stroke="${SLATE}" stroke-width="1" />
    <clipPath id="qda-clip"><rect x="8" y="14" width="334" height="220" /></clipPath>
    <g clip-path="url(#qda-clip)">${ell(S1, m1, INDIGO)}${ell(S2, m2, AMBER)}${(() => { const c0 = gl(0, 0), ax = gl(1, 0) - c0, ay = gl(0, 1) - c0, yy = (x: number) => -(c0 + ax * x) / ay; return `<line x1="${f1(sx(-5))}" y1="${f1(sy(yy(-5)))}" x2="${f1(sx(5))}" y2="${f1(sy(yy(5)))}" stroke="${SLATE}" stroke-width="2.2" stroke-dasharray="5 4" />`; })()}${contour(g, ROSE, '')}</g>
    <circle cx="${f1(sx(m1[0]))}" cy="${f1(sy(m1[1]))}" r="4.5" fill="#ffffff" stroke="${INDIGO}" stroke-width="2" />
    <circle cx="${f1(sx(m2[0]))}" cy="${f1(sy(m2[1]))}" r="4.5" fill="#ffffff" stroke="${AMBER}" stroke-width="2" />
    <text x="14" y="30" font-size="13" font-weight="700" fill="${INDIGO}">群 1（相関 0.8・分散 0.5）</text>
    <text x="336" y="226" text-anchor="end" font-size="13" font-weight="700" fill="#b45309" stroke="#fff" stroke-width="3" paint-order="stroke">群 2（相関 −0.3・分散 2.5）</text>
    <line x1="14" y1="252" x2="40" y2="252" stroke="${ROSE}" stroke-width="2.2" /><text x="46" y="256" font-size="12.4" fill="${INK}">QDA の境界（群ごとの Σ で距離を測る）</text>
    <line x1="14" y1="272" x2="40" y2="272" stroke="${SLATE}" stroke-width="2.2" stroke-dasharray="5 4" /><text x="46" y="276" font-size="12.4" fill="${INK}">LDA の境界（2群に共通の Σ）</text>
    <text x="14" y="293" font-size="12.3" fill="${SLATE}">輪＝各群の平均／楕円＝各群の点の大半が入る範囲</text>
  </svg>`;
  const cap = '群1は小さく細く右上がり、群2は大きく丸く広がっています。QDA は群ごとの分散共分散行列でマハラノビス距離を測り、log|Σₖ| を足して比べます。群2は広がりが大きいので、群1の楕円から少し離れた所はもう群2のほうが近くなり、境界（赤）は群1を囲む楕円になります。2群に共通の行列を使う LDA の境界（灰の破線）は直線のままで、群1の左上の外側まで群1に入れてしまいます。';
  return fig(svg, cap);
}

// ============ 2.3：閾値1つが混同行列の1組になり、閾値を動かすと ROC 曲線を描く ============
function rocCurve(): string {
  const W = 340, H = 372, dp = 2.5, th = 1.25, nP = 200, nN = 800;
  const fpr = 1 - Phi(th), tpr = 1 - Phi(th - dp), auc = Phi(dp / Math.SQRT2);
  // 第3節の混同行列は、この閾値で数えた通数（約85通・約179通）
  const fp = Math.round(nN * fpr), tp = Math.round(nP * tpr);
  // 上：得点の分布（正常 N(0,1)、スパム N(dp,1)）と閾値
  const t = { x: 20, y: 40, w: 310, h: 92, lo: -3, hi: 5.5 };
  const X = (v: number) => t.x + ((v - t.lo) / (t.hi - t.lo)) * t.w, Yd = (v: number) => t.y + t.h - (v / 0.42) * t.h;
  const curve = (m: number, from: number, to: number, close: boolean) => {
    const xs = Array.from({ length: 81 }, (_, i) => from + ((to - from) * i) / 80);
    const d = xs.map((x, i) => `${i ? 'L' : 'M'}${f1(X(x))},${f1(Yd(normPdf(x, m)))}`).join('');
    return close ? `${d}L${f1(X(to))},${t.y + t.h}L${f1(X(from))},${t.y + t.h}Z` : d;
  };
  // 下：ROC 曲線
  const r = { x: 96, y: 186, s: 150 };
  const RX = (v: number) => r.x + v * r.s, RY = (v: number) => r.y + r.s - v * r.s;
  const roc = Array.from({ length: 121 }, (_, i) => { const c = 6 - (10 * i) / 120; return `${i ? 'L' : 'M'}${f1(RX(1 - Phi(c)))},${f1(RY(1 - Phi(c - dp)))}`; }).join('');
  const svg = `${svgOpen(W, H, `上は正常とスパムの判別得点の分布と閾値 ${th * 4}。閾値より右の正常が偽陽性 ${pct(fpr)}、右のスパムが真陽性 ${pct(tp / nP)}。下は閾値を動かしたときの ROC 曲線で、この閾値は点 (${f2(fp / nN)}, ${f2(tp / nP)})、AUC は ${f2(auc)}`)}
    <text x="4" y="14" font-size="12.4" font-weight="700" fill="${INK}">得点 z = 5x₁ − 3x₂ の分布と閾値</text>
    <text x="4" y="31" font-size="12"><tspan fill="${TEAL}">■ 正常（陰性）</tspan>　<tspan fill="${ROSE}">■ スパム（陽性）</tspan></text>
    <path d="${curve(dp, th, t.hi, true)}" fill="${ROSE}" fill-opacity="0.25" />
    <path d="${curve(0, th, t.hi, true)}" fill="${TEAL}" fill-opacity="0.45" />
    <path d="${curve(0, t.lo, t.hi, false)}" fill="none" stroke="${TEAL}" stroke-width="1.8" />
    <path d="${curve(dp, t.lo, t.hi, false)}" fill="none" stroke="${ROSE}" stroke-width="1.8" />
    <line x1="${t.x}" y1="${t.y + t.h}" x2="${t.x + t.w}" y2="${t.y + t.h}" stroke="${SLATE}" />
    ${[-5, 0, 5, 10, 15].map((v) => `<text x="${f1(X(v / 4))}" y="${t.y + t.h + 14}" text-anchor="middle" font-size="12" fill="${v === 5 ? INK : SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')}
    <line x1="${f1(X(th))}" y1="${t.y - 4}" x2="${f1(X(th))}" y2="${t.y + t.h}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3" />
    ${[3, 7].map((z) => `<line x1="${f1(X(z / 4))}" y1="${t.y + 34}" x2="${f1(X(z / 4))}" y2="${t.y + t.h}" stroke="${INK}" stroke-width="1" stroke-dasharray="2 3" />${halo(X(z / 4), t.y + 30, String(z), INK, { anchor: 'middle' })}`).join('')}
    <text x="${f1(X(th) + 4)}" y="${t.y + 6}" font-size="12" fill="${INK}">閾値 5</text>
    <text x="${f1(X(th) + 6)}" y="${f1(Yd(0.05))}" font-size="12" fill="${TEAL}" stroke="#fff" stroke-width="3" paint-order="stroke">偽陽性 ${pct(fpr)}</text>
    <text x="${f1(X(dp) + 12)}" y="${f1(Yd(0.3))}" font-size="12" fill="${ROSE}" stroke="#fff" stroke-width="3" paint-order="stroke">真陽性 ${pct(tp / nP)}</text>
    <text x="4" y="${r.y - 14}" font-size="12.4" font-weight="700" fill="${INK}">閾値を動かすと → ROC 曲線（AUC ${f2(auc)}）</text>
    <path d="${roc}L${RX(1)},${RY(0)}Z" fill="${INDIGO}" fill-opacity="0.12" />
    <rect x="${r.x}" y="${r.y}" width="${r.s}" height="${r.s}" fill="none" stroke="${SLATE}" />
    <line x1="${RX(0)}" y1="${RY(0)}" x2="${RX(1)}" y2="${RY(1)}" stroke="${SLATE}" stroke-dasharray="4 3" />
    <path d="${roc}" fill="none" stroke="${INDIGO}" stroke-width="2.2" />
    ${[3, 5, 7].map((z) => { const x = RX(1 - Phi(z / 4)), y = RY(1 - Phi(z / 4 - dp)); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${z === 5 ? 5 : 4}" fill="${INK}" />${halo(x + 9, y + (z === 3 ? 11 : z === 5 ? 21 : 19), z === 5 ? '閾値5' : String(z), INK, { bold: z === 5 })}`; }).join('')}
    <text x="${f1(RX(0.97))}" y="${f1(RY(0.08))}" text-anchor="end" font-size="12" fill="${SLATE}">破線＝対角線（AUC 0.5）</text>
    ${[0, 0.5, 1].map((v) => `<text x="${f1(RX(v))}" y="${r.y + r.s + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text><text x="${r.x - 4}" y="${f1(RY(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    <text x="${r.x + r.s / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸 偽陽性率</text>
    <text x="${r.x - 30}" y="${r.y + r.s / 2}" text-anchor="middle" font-size="12" fill="${SLATE}" transform="rotate(-90 ${r.x - 30} ${r.y + r.s / 2})">縦軸 真陽性率</text>
  </svg>`;
  const cap = `上の閾値 5 が、下の点 (${f2(fp / nN)}, ${f2(tp / nP)}) になります。閾値を7に上げると点は左下へ、3に下げると右上へ動きます（得点は正規分布とした）。`;
  return fig(svg, cap);
}

// ============ 1.23：バイアス・バリアンスのトレードオフ（多項式の次数と誤差） ============
function biasVariance(): string {
  const W = 350, H = 300;
  const n = 15, sig = 0.3, R = 300, D = 9;
  const f = (x: number) => Math.sin(Math.PI * (x + 0.3));
  const rnd = gaussFrom(mulberry32(5));
  const xs = Array.from({ length: n }, (_, i) => -1 + (2 * i) / (n - 1));
  const gx = Array.from({ length: 41 }, (_, i) => -1 + i / 20);
  const solve = (A: number[][], b: number[]) => {
    const m = b.length;
    const M = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < m; c++) {
      let p = c;
      for (let r = c + 1; r < m; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = c + 1; r < m; r++) { const q = M[r][c] / M[c][c]; for (let k = c; k <= m; k++) M[r][k] -= q * M[c][k]; }
    }
    const x = Array(m).fill(0);
    for (let r = m - 1; r >= 0; r--) { let s = M[r][m]; for (let k = r + 1; k < m; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; }
    return x as number[];
  };
  // 同じ真の曲線から R 回データを取り直し、次数 d の多項式を当てはめて誤差を分解する
  const rows = Array.from({ length: D }, (_, di) => {
    const d = di + 1, m = d + 1;
    const preds: number[][] = [];
    let tr = 0;
    for (let r = 0; r < R; r++) {
      const y = xs.map((x) => f(x) + sig * rnd());
      const A = Array.from({ length: m }, (_, i) => Array.from({ length: m }, (_, j) => xs.reduce((s, x) => s + x ** (i + j), 0)));
      const b = Array.from({ length: m }, (_, i) => xs.reduce((s, x, k) => s + y[k] * x ** i, 0));
      const w = solve(A, b);
      const pr = (x: number) => w.reduce((s, c, i) => s + c * x ** i, 0);
      tr += xs.reduce((s, x, k) => s + (pr(x) - y[k]) ** 2, 0) / n;
      preds.push(gx.map(pr));
    }
    const mean = gx.map((_, j) => preds.reduce((s, p) => s + p[j], 0) / R);
    const bias2 = gx.reduce((s, x, j) => s + (mean[j] - f(x)) ** 2, 0) / gx.length;
    const vr = gx.reduce((s, _, j) => s + preds.reduce((q, p) => q + (p[j] - mean[j]) ** 2, 0) / R, 0) / gx.length;
    return { d, train: tr / R, bias2, vr, test: bias2 + vr + sig * sig };
  });
  const L = 42, T = 24, PW = 292, PH = 170, yMax = 0.55;
  const px = (d: number) => L + ((d - 1) / (D - 1)) * PW;
  const py = (v: number) => T + PH - (Math.min(v, yMax) / yMax) * PH;
  const path = (key: 'train' | 'bias2' | 'vr' | 'test', color: string, w: number, dash = '') =>
    `<polyline points="${rows.map((r) => `${f1(px(r.d))},${f1(py(r[key]))}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} />`;
  const best = rows.reduce((a, b) => (b.test < a.test ? b : a));
  const yt = [0, 0.2, 0.4];
  const svg = `${svgOpen(W, H, 'バイアスとバリアンスのトレードオフ：多項式の次数を上げるとバイアスは減りバリアンスは増え、将来データの誤差は中くらいの次数で最小になる')}
    <rect x="${L}" y="${T}" width="${PW}" height="${PH}" fill="none" stroke="${SLATE}" stroke-width="1" />
    ${yt.map((v) => `<line x1="${L}" y1="${f1(py(v))}" x2="${L + PW}" y2="${f1(py(v))}" stroke="${SLATE}" stroke-opacity="0.2" /><text x="${L - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12.3" fill="${SLATE}">${v}</text>`).join('')}
    ${rows.map((r) => `<text x="${f1(px(r.d))}" y="${T + PH + 16}" text-anchor="middle" font-size="12.3" fill="${SLATE}">${r.d}</text>`).join('')}
    <text x="${L}" y="${T - 8}" font-size="12.3" fill="${SLATE}">2乗誤差</text>
    <line x1="${L}" y1="${f1(py(sig * sig))}" x2="${L + PW}" y2="${f1(py(sig * sig))}" stroke="${SLATE}" stroke-width="1.2" stroke-dasharray="2 3" />
    ${path('train', SLATE, 1.8, '5 4')}${path('bias2', AMBER, 2.2)}${path('vr', INDIGO, 2.2)}${path('test', ROSE, 3)}
    <circle cx="${f1(px(best.d))}" cy="${f1(py(best.test))}" r="5" fill="#ffffff" stroke="${ROSE}" stroke-width="2" />
    <text x="${f1(px(best.d))}" y="${f1(py(best.test) - 10)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">最小：${best.d} 次</text>
    <text x="${L + PW / 2}" y="${T + PH + 34}" text-anchor="middle" font-size="12.4" fill="${SLATE}">横軸＝当てはめる多項式の次数（右ほど複雑）</text>
    <line x1="14" y1="${H - 50}" x2="38" y2="${H - 50}" stroke="${ROSE}" stroke-width="3" /><text x="44" y="${H - 46}" font-size="12.4" fill="${INK}">将来データの誤差（バイアス²＋バリアンス＋ノイズ）</text>
    <line x1="14" y1="${H - 34}" x2="38" y2="${H - 34}" stroke="${AMBER}" stroke-width="2.2" /><text x="44" y="${H - 30}" font-size="12.4" fill="${INK}">バイアス²</text>
    <line x1="112" y1="${H - 34}" x2="136" y2="${H - 34}" stroke="${INDIGO}" stroke-width="2.2" /><text x="142" y="${H - 30}" font-size="12.4" fill="${INK}">バリアンス</text>
    <line x1="210" y1="${H - 34}" x2="234" y2="${H - 34}" stroke="${SLATE}" stroke-width="1.8" stroke-dasharray="5 4" /><text x="240" y="${H - 30}" font-size="12.4" fill="${INK}">手元データの誤差</text>
    <text x="14" y="${H - 3}" font-size="12.3" fill="${SLATE}">点線＝ノイズの分散 ${f2(sig * sig)}。データ ${n} 点・${R} 回の平均</text>
  </svg>`;
  const cap = `真の曲線（波形）から ${n} 点のデータを ${R} 回取り直し、次数を変えて多項式を当てはめた結果です。次数が低いと、曲線が真の形を捉えられず（<strong>バイアス</strong>が大きい）、どのデータを使っても同じようにずれます。次数を上げるとバイアス²は ${f2(rows[0].bias2)} から ${f2(rows[D - 1].bias2)} へ下がりますが、データごとに曲線が揺れる量（<strong>バリアンス</strong>）が ${f2(rows[0].vr)} から ${f2(rows[D - 1].vr)} へ増えます。将来データの誤差はこの2つとノイズの合計なので、${best.d} 次で最小（${f2(best.test)}）になります。灰の破線の手元データの誤差は次数とともに減り続けるため、これだけで次数を選ぶと複雑すぎるモデルを選んでしまいます。AIC などの情報量規準は、この差を補正して選ぶ道具です。`;
  return fig(svg, cap);
}

// ── 統計的因果推論（3.7）：DAG の基本3形とフロントドア ──
type DagNode = { id: string; x: number; y: number; label: string; hidden?: boolean };
type DagEdge = [string, string, string?];
function dagPanel(nodes: DagNode[], edges: DagEdge[], mark: string): string {
  const R = 17;
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  const lines = edges.map(([a, b, color]) => {
    const A = by[a], B = by[b];
    const dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy);
    const ux = dx / d, uy = dy / d;
    const c = color ?? INK;
    return `<line x1="${f1(A.x + ux * (R + 1))}" y1="${f1(A.y + uy * (R + 1))}" x2="${f1(B.x - ux * (R + 3))}" y2="${f1(B.y - uy * (R + 3))}" stroke="${c}" stroke-width="2" marker-end="url(#${mark})" />`;
  }).join('');
  const circles = nodes.map(n => `
    <circle cx="${n.x}" cy="${n.y}" r="${R}" fill="${n.hidden ? '#f8fafc' : '#ffffff'}" stroke="${n.hidden ? SLATE : INDIGO}" stroke-width="1.8"${n.hidden ? ' stroke-dasharray="4 3"' : ''} />
    <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${n.hidden ? SLATE : INDIGO}">${n.label}</text>`).join('');
  return lines + circles;
}
function dagBasic(): string {
  const W = 350, H = 372;
  const mk = 'dag-arrow';
  const t = (y: number, title: string, sub: string) =>
    `<text x="10" y="${y}" font-size="13" font-weight="700" fill="${INK}">${title}</text><text x="10" y="${y + 16}" font-size="12.3" fill="${SLATE}">${sub}</text>`;
  const p1 = dagPanel([{ id: 'Z', x: 255, y: 28, label: 'Z' }, { id: 'X', x: 200, y: 96, label: 'X' }, { id: 'Y', x: 310, y: 96, label: 'Y' }],
    [['Z', 'X', AMBER], ['Z', 'Y', AMBER], ['X', 'Y']], mk);
  const p2 = dagPanel([{ id: 'X', x: 190, y: 220, label: 'X' }, { id: 'M', x: 250, y: 220, label: 'M' }, { id: 'Y', x: 310, y: 220, label: 'Y' }],
    [['X', 'M', TEAL], ['M', 'Y', TEAL]], mk);
  const p3 = dagPanel([{ id: 'X', x: 200, y: 296, label: 'X' }, { id: 'Y', x: 310, y: 296, label: 'Y' }, { id: 'C', x: 255, y: 340, label: 'C' }],
    [['X', 'C', ROSE], ['Y', 'C', ROSE]], mk);
  const svg = `${svgOpen(W, H, '因果グラフ（DAG）の基本3形：交絡（Zが共通原因）、媒介（XからMを通ってY）、合流点（XとYがCに向かう）')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${t(24, '① 交絡（分岐）', 'Z が X と Y の共通原因')}
    ${p1}
    <line x1="10" y1="132" x2="340" y2="132" stroke="#e2e8f0" />
    ${t(176, '② 媒介（連鎖）', 'X が M を介して Y へ')}
    ${p2}
    <line x1="10" y1="252" x2="340" y2="252" stroke="#e2e8f0" />
    ${t(270, '③ 合流点', 'X と Y の結果が C')}
    ${p3}
  </svg>`;
  return fig(svg, '矢印は原因から結果の向き。条件づけたときの開き方・閉じ方は下の表のとおりです。');
}
function dagFront(): string {
  const W = 350, H = 150;
  const mk = 'dagf-arrow';
  const nodes: DagNode[] = [{ id: 'U', x: 175, y: 28, label: 'U', hidden: true }, { id: 'X', x: 60, y: 108, label: 'X' }, { id: 'M', x: 175, y: 108, label: 'M' }, { id: 'Y', x: 290, y: 108, label: 'Y' }];
  const g = dagPanel(nodes, [['U', 'X', SLATE], ['U', 'Y', SLATE], ['X', 'M', TEAL], ['M', 'Y', TEAL]], mk);
  const svg = `${svgOpen(W, H, 'フロントドア基準のDAG：観測できない U が X と Y の両方に影響し、X から M を通って Y に届く経路がある')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${g}
    <text x="218" y="40" font-size="12.3" fill="${SLATE}">観測できない交絡</text>
    <text x="175" y="146" text-anchor="middle" font-size="12.3" fill="${TEAL}">X→M と M→Y を別々にたどる</text>
  </svg>`;
  return fig(svg, '点線の U は測れない共通原因。X と Y を直接比べても U の影響が混ざります。途中の M を観測できれば、X→M と M→Y の2段に分けて効果を求められます。');
}

function dagIV(): string {
  const W = 350, H = 170;
  const mk = 'dagiv-arrow';
  const nodes: DagNode[] = [{ id: 'U', x: 230, y: 30, label: 'U', hidden: true }, { id: 'Z', x: 40, y: 108, label: 'Z' }, { id: 'X', x: 160, y: 108, label: 'X' }, { id: 'Y', x: 300, y: 108, label: 'Y' }];
  const g = dagPanel(nodes, [['Z', 'X', TEAL], ['X', 'Y', INDIGO], ['U', 'X', SLATE], ['U', 'Y', SLATE]], mk);
  const svg = `${svgOpen(W, H, '操作変数のDAG：くじで配ったクーポン Z が利用時間 X を動かし、X が点数 Y に届く。測れないやる気 U は X と Y の両方に影響するが、Z とはつながっていない')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${g}
    <text x="252" y="26" font-size="12.3" fill="${SLATE}">やる気</text>
    <text x="252" y="42" font-size="12.3" fill="${SLATE}">（測れない）</text>
    <text x="40" y="142" text-anchor="middle" font-size="12.3" fill="${TEAL}">クーポン</text>
    <text x="40" y="158" text-anchor="middle" font-size="12.3" fill="${TEAL}">（くじ）</text>
    <text x="160" y="142" text-anchor="middle" font-size="12.3" fill="${INK}">利用時間</text>
    <text x="300" y="142" text-anchor="middle" font-size="12.3" fill="${INK}">点数</text>
  </svg>`;
  return fig(svg, 'Z から Y へは X を通る道しか無く、Z は U とつながっていません。Z が動かした分の X の変化だけを使えば、U の混ざらない効果が求まります。');
}


// ── フロントドア基準の2段階（3.7b）：横幅＝P(m|x)、高さ＝g(m)、塗った面積＝P(y|do(x)) ──
function frontdoorCalc(): string {
  // 説明のための数字：1段目 P(M=1|X=1)=0.8, P(M=1|X=0)=0.2／2段目 g(1)=0.7, g(0)=0.3
  const pm1 = { 1: 0.8, 0: 0.2 } as Record<number, number>;
  const g = { 1: 0.7, 0: 0.3 } as Record<number, number>;
  const W = 350, H = 280, PW = 130, PH = 120, top = 46;
  const panels = [{ x: 1, x0: 44 }, { x: 0, x0: 208 }];
  const fmt = (v: number) => v.toFixed(2).replace(/0$/, '');
  const body = panels.map(({ x, x0 }) => {
    const bot = top + PH;
    const segs = [{ m: 1, w: pm1[x], col: TEAL }, { m: 0, w: 1 - pm1[x], col: AMBER }];
    let cx = x0;
    const rects = segs.map(s => {
      const w = s.w * PW, h = g[s.m] * PH;
      const r = `<rect x="${f1(cx)}" y="${f1(bot - h)}" width="${f1(w)}" height="${f1(h)}" fill="${s.col}" fill-opacity="0.35" stroke="${s.col}" stroke-width="1.5" />
        <text x="${f1(cx + w / 2)}" y="${f1(bot - h - 5)}" text-anchor="middle" font-size="12.3" fill="${s.col}">${fmt(g[s.m])}</text>
        <text x="${f1(cx + w / 2)}" y="${bot + 16}" text-anchor="middle" font-size="12.3" fill="${s.col}">${fmt(s.w)}</text>`;
      cx += w;
      return r;
    }).join('');
    const area = pm1[x] * g[1] + (1 - pm1[x]) * g[0];
    return `<text x="${x0 + PW / 2}" y="${top - 26}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">X = ${x} に固定</text>
      <rect x="${x0}" y="${top}" width="${PW}" height="${PH}" fill="none" stroke="#cbd5e1" stroke-dasharray="4 3" />
      ${rects}
      <text x="${x0 + PW / 2}" y="${bot + 38}" text-anchor="middle" font-size="13" font-weight="700" fill="${INDIGO}">面積 ${fmt(area)}</text>`;
  }).join('');
  const ticks = [0, 0.5, 1].map(v => `<line x1="40" y1="${f1(top + PH - v * PH)}" x2="44" y2="${f1(top + PH - v * PH)}" stroke="${SLATE}" />
    <text x="36" y="${f1(top + PH - v * PH + 4)}" text-anchor="end" font-size="12.3" fill="${SLATE}">${v === 0.5 ? '0.5' : v.toFixed(0)}</text>`).join('');
  const e1 = pm1[1] * g[1] + (1 - pm1[1]) * g[0], e0 = pm1[0] * g[1] + (1 - pm1[0]) * g[0];
  const ly = top + PH + 66;
  const svg = `${svgOpen(W, H, 'フロントドア基準の計算：Xを1に固定するとM=1の割合0.8、0に固定すると0.2。M=1なら高さ0.7、M=0なら0.3。塗った面積がP(y|do(x))で、0.62と0.38、差は0.24')}
    ${ticks}
    <text x="10" y="${top - 14}" font-size="12.3" fill="${SLATE}">g(m)</text>
    ${body}
    <rect x="10" y="${ly - 10}" width="12" height="12" fill="${TEAL}" fill-opacity="0.35" stroke="${TEAL}" />
    <text x="28" y="${ly}" font-size="12.3" fill="${INK}">M = 1</text>
    <rect x="80" y="${ly - 10}" width="12" height="12" fill="${AMBER}" fill-opacity="0.35" stroke="${AMBER}" />
    <text x="98" y="${ly}" font-size="12.3" fill="${INK}">M = 0</text>
    <text x="10" y="${ly + 22}" font-size="12.3" fill="${INK}">横幅 = 1段目 P(m｜x)、高さ = 2段目 g(m)</text>
    <text x="10" y="${ly + 44}" font-size="13" font-weight="700" fill="${INDIGO}">効果 = ${fmt(e1)} − ${fmt(e0)} = ${fmt(e1 - e0)}</text>
  </svg>`;
  return fig(svg, 'X を変えると横幅（M のなりやすさ）だけが変わり、高さ g(m) は共通です（説明のための数字）。');
}

// ── 直接効果と間接効果（3.7b）：係数を矢印に書き、M を調整しない／するで比べる ──
function mediationFig(): string {
  const W = 350, H = 300;
  const mk = 'med-arrow';
  const row = (y0: number, adj: boolean) => {
    const X = { x: 40, y: y0 + 100 }, M = { x: 130, y: y0 + 38 }, Y = { x: 220, y: y0 + 100 };
    const ind = adj ? '#cbd5e1' : TEAL;
    const nodes: DagNode[] = [{ id: 'X', ...X, label: 'X' }, { id: 'M', ...M, label: 'M' }, { id: 'Y', ...Y, label: 'Y' }];
    const g = dagPanel(nodes, [['X', 'M', ind], ['M', 'Y', ind], ['X', 'Y', INDIGO]], mk);
    const fill = adj ? `<circle cx="${M.x}" cy="${M.y}" r="17" fill="#c7d2fe" stroke="${INDIGO}" stroke-width="1.8" /><text x="${M.x}" y="${M.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${INDIGO}">M</text>
      <text x="${M.x + 24}" y="${M.y + 6}" font-size="15" font-weight="700" fill="${ROSE}">×</text>` : '';
    const lab = `<text x="${(X.x + M.x) / 2 - 14}" y="${(X.y + M.y) / 2 - 4}" text-anchor="end" font-size="12.3" fill="${ind === TEAL ? TEAL : SLATE}">a=0.5</text>
      <text x="${(M.x + Y.x) / 2 + 14}" y="${(M.y + Y.y) / 2 - 4}" font-size="12.3" fill="${ind === TEAL ? TEAL : SLATE}">b=0.8</text>
      <text x="${(X.x + Y.x) / 2}" y="${X.y + 22}" text-anchor="middle" font-size="12.3" fill="${INDIGO}">c=0.3</text>`;
    const title = `<text x="10" y="${y0 + 14}" font-size="13" font-weight="700" fill="${INK}">${adj ? 'M を調整する（回帰に M を入れる）' : 'M を調整しない'}</text>`;
    const res = adj
      ? `<text x="258" y="${y0 + 66}" font-size="12.3" fill="${SLATE}">間接：塞がる</text>
         <text x="258" y="${y0 + 88}" font-size="12.3" fill="${INDIGO}">直接 0.3</text>
         <text x="258" y="${y0 + 114}" font-size="13" font-weight="700" fill="${INK}">求まる 0.3</text>`
      : `<text x="258" y="${y0 + 66}" font-size="12.3" fill="${TEAL}">間接 0.5×0.8</text>
         <text x="258" y="${y0 + 82}" font-size="12.3" fill="${TEAL}">　　= 0.4</text>
         <text x="258" y="${y0 + 102}" font-size="12.3" fill="${INDIGO}">直接 0.3</text>
         <text x="258" y="${y0 + 126}" font-size="13" font-weight="700" fill="${INK}">総合 0.7</text>`;
    return title + g + fill + lab + res;
  };
  const svg = `${svgOpen(W, H, '直接効果と間接効果：X→M が0.5、M→Y が0.8、X→Y が0.3。Mを調整しなければ間接0.4と直接0.3で総合0.7、Mを調整すると間接の道が塞がり直接0.3だけが求まる')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${row(0, false)}
    <line x1="10" y1="148" x2="340" y2="148" stroke="#e2e8f0" />
    ${row(152, true)}
  </svg>`;
  return fig(svg, '間接効果は道に沿った係数の積、総合効果は直接と間接の和です。');
}
// ── 有向分離の練習（3.7）：A→B→C←D で条件 S を4通りに変え、経路が閉じる所に × を置く ──
function dsepPractice(): string {
  const W = 350, RH = 72, H = 4 * RH + 30;
  const mk = 'dsep-arrow';
  const xs = { A: 30, B: 90, C: 150, D: 210 } as Record<string, number>;
  const R = 16;
  const rows: { s: string; cond: string[]; cut: string[]; res: [string, string]; open: boolean }[] = [
    { s: 'S = ∅（何も条件づけない）', cond: [], cut: ['C'], res: ['閉じる', '独立'], open: false },
    { s: 'S = {B}', cond: ['B'], cut: ['B', 'C'], res: ['閉じる', '独立'], open: false },
    { s: 'S = {C}', cond: ['C'], cut: [], res: ['開く', '独立でない'], open: true },
    { s: 'S = {B, C}', cond: ['B', 'C'], cut: ['B'], res: ['閉じる', '条件付き独立'], open: false },
  ];
  const body = rows.map((r, i) => {
    const y0 = 8 + i * RH, cy = y0 + 48;
    const col = r.open ? ROSE : SLATE;
    const edge = (a: string, b: string) => {
      const dir = Math.sign(xs[b] - xs[a]);
      return `<line x1="${xs[a] + dir * (R + 1)}" y1="${cy}" x2="${xs[b] - dir * (R + 3)}" y2="${cy}" stroke="${col}" stroke-width="2" marker-end="url(#${mk}-${r.open ? 'o' : 'c'})" />`;
    };
    const nodes = ['A', 'B', 'C', 'D'].map(n => {
      const on = r.cond.includes(n);
      return `<circle cx="${xs[n]}" cy="${cy}" r="${R}" fill="${on ? '#c7d2fe' : '#ffffff'}" stroke="${INDIGO}" stroke-width="1.8" />
        <text x="${xs[n]}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${INDIGO}">${n}</text>`;
    }).join('');
    const cuts = r.cut.map(n => `<text x="${xs[n]}" y="${cy - R - 3}" text-anchor="middle" font-size="15" font-weight="700" fill="${ROSE}">×</text>`).join('');
    const sep = i > 0 ? `<line x1="10" y1="${y0 - 4}" x2="340" y2="${y0 - 4}" stroke="#e2e8f0" />` : '';
    return `${sep}<text x="10" y="${y0 + 12}" font-size="12.3" fill="${INK}">${r.s}</text>
      ${edge('A', 'B')}${edge('B', 'C')}${edge('D', 'C')}${nodes}${cuts}
      <text x="262" y="${cy - 3}" font-size="13" font-weight="700" fill="${r.open ? ROSE : INK}">${r.res[0]}</text>
      <text x="262" y="${cy + 14}" font-size="12.3" fill="${SLATE}">${r.res[1]}</text>`;
  }).join('');
  const ly = 4 * RH + 22;
  const svg = `${svgOpen(W, H, 'A→B→C←D で条件づける変数を4通りに変えたときの経路の開閉：何もしない・Bだけは閉じる、Cだけは開く、BとCは閉じる')}
    <defs>
      <marker id="${mk}-c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker>
      <marker id="${mk}-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${ROSE}" /></marker>
    </defs>
    ${body}
    <circle cx="16" cy="${ly - 4}" r="7" fill="#c7d2fe" stroke="${INDIGO}" stroke-width="1.5" />
    <text x="28" y="${ly}" font-size="12.3" fill="${INK}">条件に入れた変数</text>
    <text x="150" y="${ly + 1}" font-size="15" font-weight="700" fill="${ROSE}">×</text>
    <text x="164" y="${ly}" font-size="12.3" fill="${INK}">経路が閉じる所</text>
  </svg>`;
  return fig(svg, '経路は × が1つでもあれば閉じます。S = {B, C} では合流点 C が開いても、B で閉じたままです。');
}

// ── シンプソンのパラドックス（3.7）：重症度 Z で層別した回復率と、そのまま合わせた回復率、調整公式の値 ──
function simpsonFig(): string {
  // 本文の表と同じ1000人（回復／人数）
  const t = { mild: [90, 100], severe: [240, 400] }, u = { mild: [340, 400], severe: [50, 100] };
  const r = (a: number[]) => a[0] / a[1];
  const pz = 0.5;
  const rows: [string, number, number][] = [
    ['軽症', r(t.mild), r(u.mild)],
    ['重症', r(t.severe), r(u.severe)],
    ['全体（そのまま）', (t.mild[0] + t.severe[0]) / (t.mild[1] + t.severe[1]), (u.mild[0] + u.severe[0]) / (u.mild[1] + u.severe[1])],
    ['調整公式', pz * r(t.mild) + pz * r(t.severe), pz * r(u.mild) + pz * r(u.severe)],
  ];
  const W = 350, H = 414;
  const mk = 'simp-arrow';
  const dag = dagPanel([{ id: 'Z', x: 175, y: 30, label: 'Z' }, { id: 'X', x: 70, y: 100, label: 'X' }, { id: 'Y', x: 280, y: 100, label: 'Y' }],
    [['Z', 'X', AMBER], ['Z', 'Y', AMBER], ['X', 'Y', INDIGO]], mk);
  const b: Box = { x: 140, y: 168, w: 190, h: 0, xMin: 0.4, xMax: 1.0, yMax: 1 };
  const rowY = (i: number) => 180 + i * 46 + (i >= 2 ? 10 : 0);
  const fmt = (v: number) => (Math.round(v * 1000) % 10 === 0 ? f2(v) : v.toFixed(3));
  const dots = rows.map(([lab, a, c], i) => {
    const y = rowY(i);
    return `<text x="10" y="${y + 4}" font-size="12.8" fill="${INK}">${lab}</text>
      <line x1="${b.x}" y1="${y}" x2="${b.x + b.w}" y2="${y}" stroke="#e2e8f0" />
      <line x1="${f1(PX(b, a))}" y1="${y}" x2="${f1(PX(b, c))}" y2="${y}" stroke="${SLATE}" stroke-width="1.5" />
      <circle cx="${f1(PX(b, a))}" cy="${y}" r="6" fill="${INDIGO}" />
      <circle cx="${f1(PX(b, c))}" cy="${y}" r="6" fill="#ffffff" stroke="${AMBER}" stroke-width="2.2" />
      <text x="${f1(PX(b, a))}" y="${y - 10}" text-anchor="middle" font-size="12.8" fill="${INDIGO}">${fmt(a)}</text>
      <text x="${f1(PX(b, c))}" y="${y + 20}" text-anchor="middle" font-size="12.8" fill="${AMBER}">${fmt(c)}</text>`;
  }).join('');
  const axisY = rowY(3) + 34;
  const ticks = [0.4, 0.6, 0.8, 1.0].map(v => `<line x1="${f1(PX(b, v))}" y1="${axisY}" x2="${f1(PX(b, v))}" y2="${axisY + 4}" stroke="${SLATE}" />
    <text x="${f1(PX(b, v))}" y="${axisY + 17}" text-anchor="middle" font-size="12.8" fill="${SLATE}">${v.toFixed(1)}</text>`).join('');
  const svg = `${svgOpen(W, H, '薬X・重症度Z・回復YのDAGと回復率の比較：軽症と重症のどちらの層でも、また調整公式でも治療群が上回るが、そのまま合わせた全体だけ逆になる')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${dag}
    <text x="200" y="26" font-size="12.8" fill="${SLATE}">重症度</text>
    <text x="70" y="136" text-anchor="middle" font-size="12.8" fill="${INK}">薬</text>
    <text x="280" y="136" text-anchor="middle" font-size="12.8" fill="${INK}">回復</text>
    <text x="40" y="58" font-size="12.8" fill="${AMBER}">バックドア経路</text>
    <text x="175" y="94" text-anchor="middle" font-size="12.8" fill="${INDIGO}">薬の効果</text>
    <line x1="10" y1="150" x2="340" y2="150" stroke="#e2e8f0" />
    <text x="${b.x}" y="164" font-size="12.8" fill="${SLATE}">回復率</text>
    ${dots}
    <line x1="10" y1="${rowY(2) - 28}" x2="340" y2="${rowY(2) - 28}" stroke="#cbd5e1" stroke-dasharray="4 3" />
    <line x1="${b.x}" y1="${axisY}" x2="${b.x + b.w}" y2="${axisY}" stroke="${SLATE}" />
    ${ticks}
    <circle cx="16" cy="${axisY + 36}" r="6" fill="${INDIGO}" />
    <text x="28" y="${axisY + 40}" font-size="12.8" fill="${INK}">治療群</text>
    <circle cx="96" cy="${axisY + 36}" r="6" fill="#ffffff" stroke="${AMBER}" stroke-width="2.2" />
    <text x="108" y="${axisY + 40}" font-size="12.8" fill="${INK}">非治療群</text>
  </svg>`;
  return fig(svg, '右ほど回復率が高いことを表します。層ごとでも調整公式でも治療群が上回り、そのまま合わせた全体だけ逆になります。全体では治療群の8割が重症なので、軽症と重症を 0.2 と 0.8 の重みで平均した値になり、調整公式は両群とも 0.5 ずつで平均します。');
}

// ── 対応分析（2.7）：年代×好きな飲み物の分割表を特異値分解して2次元に置く ──
function jacobiEigen(a0: number[][]): { vals: number[]; vecs: number[][] } {
  const n = a0.length;
  const a = a0.map(r => r.slice());
  const v: number[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let p = 0, q = 1, big = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.abs(a[i][j]) > big) { big = Math.abs(a[i][j]); p = i; q = j; }
    if (big < 1e-14) break;
    const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
    const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
    const c = 1 / Math.sqrt(t * t + 1), s = t * c;
    for (let k = 0; k < n; k++) {
      if (k === p || k === q) continue;
      const akp = a[k][p], akq = a[k][q];
      a[k][p] = a[p][k] = c * akp - s * akq;
      a[k][q] = a[q][k] = s * akp + c * akq;
    }
    const app = a[p][p], aqq = a[q][q], apq = a[p][q];
    a[p][p] = app - t * apq; a[q][q] = aqq + t * apq; a[p][q] = a[q][p] = 0;
    for (let k = 0; k < n; k++) {
      const vkp = v[k][p], vkq = v[k][q];
      v[k][p] = c * vkp - s * vkq;
      v[k][q] = s * vkp + c * vkq;
    }
  }
  return { vals: a.map((r, i) => r[i]), vecs: v };
}
export const CA_TABLE = {
  rows: ['20代', '40代', '60代'],
  cols: ['コーヒー', '紅茶', '緑茶', 'ジュース'],
  counts: [[30, 10, 5, 35], [25, 25, 20, 10], [10, 20, 45, 5]],
};
function caSolve() {
  const N = CA_TABLE.counts, I = N.length, J = N[0].length;
  const n = N.flat().reduce((s, x) => s + x, 0);
  const r = N.map(row => row.reduce((s, x) => s + x, 0) / n);
  const c = Array.from({ length: J }, (_, j) => N.reduce((s, row) => s + row[j], 0) / n);
  const S = N.map((row, i) => row.map((x, j) => (x / n - r[i] * c[j]) / Math.sqrt(r[i] * c[j])));
  const M = Array.from({ length: I }, (_, i) => Array.from({ length: I }, (_, k) => S[i].reduce((s, x, j) => s + x * S[k][j], 0)));
  const { vals, vecs } = jacobiEigen(M);
  const order = vals.map((v, i) => i).sort((x, y) => vals[y] - vals[x]);
  const inertia = S.flat().reduce((s, x) => s + x * x, 0);
  const axes = order.slice(0, 2).map(k => {
    const d = Math.sqrt(Math.max(vals[k], 0));
    const u = vecs.map(row => row[k]);
    const vv = Array.from({ length: J }, (_, j) => S.reduce((s, row, i) => s + row[j] * u[i], 0) / d);
    return { d, share: vals[k] / inertia, rows: u.map((x, i) => (x * d) / Math.sqrt(r[i])), cols: vv.map((x, j) => (x * d) / Math.sqrt(c[j])) };
  });
  // 向きは任意なので、20代が左に来るように揃える
  if (axes[0].rows[0] > 0) { axes[0].rows = axes[0].rows.map(x => -x); axes[0].cols = axes[0].cols.map(x => -x); }
  return { n, inertia, chi2: n * inertia, axes };
}
// ── 2.7 対応分析の前：年代ごとの割合（行プロフィール）の帯と、全体の区切りの破線 ──
function caProfile(): string {
  const W = 350, H = 232;
  const N = CA_TABLE.counts;
  const colors = ['#92400e', ROSE, TEAL, AMBER];
  const txt = ['#fff', '#fff', '#fff', INK];
  const tot = CA_TABLE.cols.map((_, j) => N.reduce((s, r) => s + r[j], 0));
  const rows = N.map((r, i) => ({ lab: CA_TABLE.rows[i], v: r.map(x => x / r.reduce((s, y) => s + y, 0)) }));
  rows.push({ lab: '全体', v: tot.map(x => x / tot.reduce((s, y) => s + y, 0)) });
  const x0 = 52, x1 = 336, bh = 30, gap = 10, top = 46;
  const by = (i: number) => top + i * (bh + gap) + (i === 3 ? 8 : 0);
  const legend = CA_TABLE.cols.map((c, j) => {
    const lx = 8 + j * 84;
    return `<rect x="${lx}" y="10" width="12" height="12" fill="${colors[j]}" /><text x="${lx + 16}" y="21" font-size="12.4" fill="${INK}">${c}</text>`;
  }).join('');
  const bars = rows.map((r, i) => {
    let acc = 0;
    const segs = r.v.map((p, j) => {
      const a = x0 + acc * (x1 - x0), w = p * (x1 - x0);
      acc += p;
      return `<rect x="${f1(a)}" y="${by(i)}" width="${f1(w)}" height="${bh}" fill="${colors[j]}" stroke="#fff" stroke-width="1" />`;
    }).join('');
    return `<text x="8" y="${by(i) + 20}" font-size="12.4" font-weight="700" fill="${INK}">${r.lab}</text>${segs}`;
  }).join('');
  const cutX: number[] = [];
  rows[3].v.slice(0, 3).reduce((s, p) => { cutX.push(x0 + (s + p) * (x1 - x0)); return s + p; }, 0);
  const nums = rows.map((r, i) => {
    let acc = 0;
    return r.v.map((p, j) => {
      const a = x0 + acc * (x1 - x0), w = p * (x1 - x0);
      acc += p;
      let tx = a + w / 2;
      cutX.forEach((c) => { if (Math.abs(tx - c) < 13 && w > 40) tx = c + (tx >= c ? 14 : -14); });
      return `<text x="${f1(tx)}" y="${by(i) + 20}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${txt[j]}" stroke="${colors[j]}" stroke-width="4" paint-order="stroke">${Math.round(p * 100)}</text>`;
    }).join('');
  }).join('');
  let acc = 0;
  const cuts = rows[3].v.slice(0, 3).map(p => {
    acc += p;
    const x = x0 + acc * (x1 - x0);
    return `<line x1="${f1(x)}" y1="${top - 6}" x2="${f1(x)}" y2="${by(3) + bh + 4}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3" />`;
  }).join('');
  const svg = `${svgOpen(W, H, '年代ごとの好きな飲み物の割合の帯。破線は全体の区切りで、20代はジュース、60代は緑茶の所で破線から大きくずれる')}
    ${legend}${bars}${cuts}${nums}
    <text x="8" y="${H - 6}" font-size="12.4" fill="${SLATE}">数字は各年代80人の中の割合（%）。破線＝全体の区切り</text>
  </svg>`;
  return fig(svg, '年代と飲み物が独立なら、どの年代の帯も破線の所で区切られるはずです。20代はジュースが、60代は緑茶が破線を大きくはみ出します。');
}

// ── 2.7 多次元尺度法：距離の表から座標を作る3段（古典的MDS）。数は本文の4都市 ──
function mdsSteps(): string {
  const W = 340, H = 313;
  const box = (y: number, h: number, head: string, lines: string[], color: string) => `
    <rect x="8" y="${y}" width="324" height="${h}" rx="8" fill="${color}" fill-opacity="0.08" stroke="${color}" stroke-width="1.4" />
    <text x="20" y="${y + 21}" font-size="13" font-weight="700" fill="${color}">${head}</text>
    ${lines.map((t, k) => `<text x="20" y="${y + 41 + k * 17}" font-size="12.4" fill="${INK}">${t}</text>`).join('')}`;
  const arrow = (y: number) => `<path d="M170,${y} v12 m-5,-5 l5,5 l5,-5" fill="none" stroke="${SLATE}" stroke-width="1.6" />`;
  const svg = `${svgOpen(W, H, '古典的多次元尺度法の3段：距離を2乗し、二重中心化で内積の表にし、固有値分解して座標を得る')}
    ${box(4, 62, '① 距離を2乗する', ['東京と名古屋なら 258² = 66564（6組すべて）'], INDIGO)}
    ${arrow(68)}
    ${box(84, 97, '② 内積の表 B にする（二重中心化）', ['d²ᵢⱼ＝|xᵢ|²＋|xⱼ|²−2xᵢ·xⱼ を内積 xᵢ·xⱼ について解く', '（各行・各列の平均を引き、−1/2 を掛ける）', 'B の (i, j) 成分＝重心から見た i と j の内積'], TEAL)}
    ${arrow(183)}
    ${box(199, 110, '③ B を固有値分解する', ['B＝(座標)(座標)ᵀ なので', '座標＝固有ベクトル × √固有値', '表の距離での固有値は 410487・271・0・−135', '負は0とみなすと、第1軸で 99.9%'], '#b45309')}
  </svg>`;
  return fig(svg, '③は主成分分析と同じ固有値分解です。固有値の大きい順に軸をとり、固有値の合計に占める割合で何次元あれば足りるかを決めます。');
}

function correspondenceMap(): string {
  const W = 350, H = 175;
  const { axes } = caSolve();
  const x0 = 20, x1 = 330, y0 = 24, y1 = 135; // 縦横を同じ縮尺に（310px で 1.9、111px で 0.68）
  const xr = 0.95, yr = 0.34; // 表示範囲 x:[-0.95,0.95] y:[-0.34,0.34]
  const px = (x: number) => x0 + ((x + xr) / (2 * xr)) * (x1 - x0);
  const py = (y: number) => y1 - ((y + yr) / (2 * yr)) * (y1 - y0);
  const rowLab: Array<[number, string]> = [[0, 'u'], [1, 'u'], [2, 'u']];
  const colLab: Array<[number, string]> = [[0, 'u'], [1, 'r'], [2, 'd'], [3, 'd']];
  const place = (x: number, y: number, label: string, pos: string, color: string) => {
    const dx = pos === 'r' ? 9 : 0, dy = pos === 'u' ? -9 : pos === 'd' ? 19 : 4;
    return `<text x="${f1(px(x) + dx)}" y="${f1(py(y) + dy)}" text-anchor="${pos === 'r' ? 'start' : 'middle'}" font-size="12.5" font-weight="700" fill="${color}">${label}</text>`;
  };
  const rowPts = rowLab.map(([i, pos]) => {
    const x = axes[0].rows[i], y = axes[1].rows[i];
    return `<rect x="${f1(px(x) - 5)}" y="${f1(py(y) - 5)}" width="10" height="10" fill="${INDIGO}" />${place(x, y, CA_TABLE.rows[i], pos, INDIGO)}`;
  }).join('');
  const colPts = colLab.map(([j, pos]) => {
    const x = axes[0].cols[j], y = axes[1].cols[j];
    return `<circle cx="${f1(px(x))}" cy="${f1(py(y))}" r="5.5" fill="${AMBER}" />${place(x, y, CA_TABLE.cols[j], pos, '#b45309')}`;
  }).join('');
  const s1 = (axes[0].share * 100).toFixed(1), s2 = (axes[1].share * 100).toFixed(1);
  const svg = `${svgOpen(W, H, '対応分析の散布図：年代（四角）と好きな飲み物（丸）を同じ平面に置く。20代はジュースとコーヒー、40代は紅茶、60代は緑茶の近く')}
    <line x1="${x0}" y1="${f1(py(0))}" x2="${x1}" y2="${f1(py(0))}" stroke="#cbd5e1" stroke-width="1" />
    <line x1="${f1(px(0))}" y1="${y0 - 6}" x2="${f1(px(0))}" y2="${y1 + 6}" stroke="#cbd5e1" stroke-width="1" />
    ${colPts}${rowPts}
    <text x="${x1}" y="${y1 + 32}" text-anchor="end" font-size="12.5" fill="${SLATE}">第1軸（寄与率 ${s1}%）</text>
    <text x="${f1(px(0) - 6)}" y="${y0 - 8}" text-anchor="end" font-size="12.5" fill="${SLATE}">第2軸（寄与率 ${s2}%）</text>
  </svg>`;
  return fig(svg, '四角が年代、丸が飲み物。同じ平面に置くので、四角と丸が同じ方向にあれば、おおまかに「その年代にその飲み物が多い」傾向を表します。原点は全体の平均的な好みです。数値は、上の表の各マスの (O−E)/√(nE) を並べた表を特異値分解して計算しました（特異値の2乗が各軸の慣性）。');
}

// ── 負の二項分布（1.7b）：表が3回出るまでの1つの並び。最後は必ず表、前の4回に表が2回、待ち回数は幾何分布3つの和 ──
function negbinStrip(): string {
  const W = 340, H = 186, seq = [0, 1, 0, 1, 1], x0 = 20, step = 62, bw = 50, y0 = 44, bh = 44;
  const bx = (i: number) => x0 + i * step;
  const cx = (i: number) => bx(i) + bw / 2;
  const boxes = seq.map((h, i) => h
    ? `<rect x="${bx(i)}" y="${y0}" width="${bw}" height="${bh}" rx="6" fill="${INDIGO}" fill-opacity="0.85" /><text x="${cx(i)}" y="${y0 + 28}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">表</text>`
    : `<rect x="${bx(i)}" y="${y0}" width="${bw}" height="${bh}" rx="6" fill="none" stroke="${SLATE}" stroke-width="1.4" /><text x="${cx(i)}" y="${y0 + 28}" text-anchor="middle" font-size="16" fill="${SLATE}">裏</text>`).join('');
  const nums = seq.map((_, i) => `<text x="${cx(i)}" y="${y0 + bh + 16}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${i + 1}回目</text>`).join('');
  const groups: [number, number, string][] = [[0, 1, 'X₁ = 2'], [2, 3, 'X₂ = 2'], [4, 4, 'X₃ = 1']];
  const gy = y0 + bh + 24;
  const braces = groups.map(([a, b, t]) => `<path d="M${bx(a) + 2},${gy} v6 H${bx(b) + bw - 2} v-6" fill="none" stroke="${AMBER}" stroke-width="1.6" /><text x="${f1((bx(a) + bx(b) + bw) / 2)}" y="${gy + 22}" text-anchor="middle" font-size="12.4" fill="#b45309">${t}</text>`).join('');
  const svg = `${svgOpen(W, H, 'コインで表が3回出るまで投げ、5回目で終わった並び。最後の5回目は必ず表で、前の4回に表が2回ある。待ち回数は2回・2回・1回に分かれる')}
    <path d="M${bx(0) + 2},34 v-6 H${bx(3) + bw - 2} v6" fill="none" stroke="${INK}" stroke-width="1.2" />
    <text x="${f1((bx(0) + bx(3) + bw) / 2)}" y="20" text-anchor="middle" font-size="12.4" fill="${INK}">前の4回に表が2回（₄C₂ = 6 通り）</text>
    <text x="${cx(4)}" y="20" text-anchor="middle" font-size="12.4" fill="${INK}">必ず表</text>
    ${boxes}${nums}${braces}
    <text x="${x0}" y="${H - 22}" font-size="12.4" font-weight="700" fill="${INK}">X = X₁ + X₂ + X₃ = 5 回</text>
    <text x="${x0}" y="${H - 5}" font-size="12.4" fill="${SLATE}">X₁, X₂, X₃ は互いに独立で、どれも幾何分布</text>
  </svg>`;
  return fig(svg, 'コインで表が3回出るまで投げ、5回目で終わった並びの1つです。');
}

// ── 無記憶性（1.7b 幾何分布・1.8 指数分布）：待った後の残りを切り出して伸ばすと、元の形に重なる ──
function memorylessGeo(): string {
  const W = 340, H = 316, p = 1 / 6, m = 5, K = 12;
  const x0 = 34, x1 = 326, bw = (x1 - x0) / K;
  const top = { y0: 30, h: 96 }, bot = { y0: 190, h: 96 };
  const pm = (k: number) => Math.pow(1 - p, k - 1) * p;
  const hmax = p * 1.05;
  const bx = (i: number) => x0 + i * bw;
  const bar = (i: number, v: number, y0: number, h: number, fill: string, op: number) =>
    `<rect x="${f1(bx(i) + 2)}" y="${f1(y0 + h - (v / hmax) * h)}" width="${f1(bw - 4)}" height="${f1((v / hmax) * h)}" fill="${fill}" fill-opacity="${op}" />`;
  const topBars = Array.from({ length: K }, (_, i) => bar(i, pm(i + 1), top.y0, top.h, i + 1 > m ? AMBER : INDIGO, i + 1 > m ? 0.85 : 0.55)).join('');
  const scale = 1 / Math.pow(1 - p, m);
  const J = K - m;
  const botBars = Array.from({ length: J }, (_, j) => bar(j, pm(m + j + 1) * scale, bot.y0, bot.h, AMBER, 0.85)).join('');
  const botRef = Array.from({ length: J }, (_, j) => `<rect x="${f1(bx(j) + 2)}" y="${f1(bot.y0 + bot.h - (pm(j + 1) / hmax) * bot.h)}" width="${f1(bw - 4)}" height="${f1((pm(j + 1) / hmax) * bot.h)}" fill="none" stroke="${INDIGO}" stroke-width="1.6" />`).join('');
  const ticks = (y: number, from: number, n: number) => Array.from({ length: n }, (_, i) => `<text x="${f1(bx(i) + bw / 2)}" y="${y}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${from + i}</text>`).join('');
  const svg = `${svgOpen(W, H, 'サイコロで初めて6が出るまでの回数の分布。5回外れた後の残りの部分だけを切り出して高さを伸ばすと、最初の分布と同じ形に重なる')}
    <text x="${x0}" y="18" font-size="13.2" font-weight="700" fill="${INK}">最初から：初めて6が出るまでの回数</text>
    <line x1="${x0}" y1="${top.y0 + top.h}" x2="${x1}" y2="${top.y0 + top.h}" stroke="${SLATE}" />
    ${topBars}${ticks(top.y0 + top.h + 15, 1, K)}
    <text x="${f1(bx(m) + 4)}" y="${top.y0 + 14}" font-size="12.4" fill="#b45309">5回外れた後に残る部分</text>
    <text x="${x0}" y="178" font-size="13.2" font-weight="700" fill="${INK}">残りを切り出し、高さを ${scale.toFixed(2)} 倍に伸ばす</text>
    <line x1="${x0}" y1="${bot.y0 + bot.h}" x2="${x1}" y2="${bot.y0 + bot.h}" stroke="${SLATE}" />
    ${botBars}${botRef}${ticks(bot.y0 + bot.h + 15, 1, J)}
    <text x="${x1}" y="${bot.y0 + 14}" text-anchor="end" font-size="12.4" fill="${INDIGO}">青い枠：最初の分布</text>
    <text x="${x1}" y="${bot.y0 + 30}" text-anchor="end" font-size="12.4" fill="#b45309">橙：切り出した残り</text>
  </svg>`;
  const cap = `上は、サイコロを振って初めて6が出るまでの回数の分布です。5回目まで外れた場合に残る部分（橙）だけを取り出し、1回目から数え直して高さを ${scale.toFixed(2)} 倍に伸ばしたのが下の橙の棒で、青い枠で示した最初の分布にぴったり重なります。何回外れていても、そこから先の待ち方は変わらないことが、形として見えます。`;
  return fig(svg, cap);
}

function memorylessExp(): string {
  const W = 340, H = 316, lam = 1, s = 1.5, X = 5;
  const x0 = 34, x1 = 326, top = { y0: 30, h: 96 }, bot = { y0: 190, h: 96 };
  const px = (x: number) => x0 + (x / X) * (x1 - x0);
  const fmax = lam * 1.05;
  const py = (v: number, b: { y0: number; h: number }) => b.y0 + b.h - (v / fmax) * b.h;
  const N = 100;
  const curve = (g: (x: number) => number, b: { y0: number; h: number }, xs: number, xe: number) =>
    Array.from({ length: N + 1 }, (_, i) => { const x = xs + ((xe - xs) * i) / N; return `${f1(px(x))},${f1(py(g(x), b))}`; }).join(' ');
  const f = (x: number) => lam * Math.exp(-lam * x);
  const tailArea = `${curve(f, top, s, X)} ${f1(px(X))},${f1(top.y0 + top.h)} ${f1(px(s))},${f1(top.y0 + top.h)}`;
  const g = (t: number) => f(s + t) * Math.exp(lam * s);
  const tickXs = [0, 1, 2, 3, 4, 5];
  const axisX = (b: { y0: number; h: number }, from: number) => `<line x1="${x0}" y1="${b.y0 + b.h}" x2="${x1}" y2="${b.y0 + b.h}" stroke="${SLATE}" />` +
    tickXs.map(t => `<text x="${f1(px(t))}" y="${b.y0 + b.h + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${(t + from) * 20}</text>`).join('');
  const svg = `${svgOpen(W, H, '平均20分の指数分布の密度。30分待った後の残りの部分だけを切り出して高さを伸ばすと、最初の曲線と同じ形に重なる')}
    <text x="${x0}" y="18" font-size="13.2" font-weight="700" fill="${INK}">最初から：次の電話までの待ち時間（分）</text>
    ${axisX(top, 0)}
    <polygon points="${tailArea}" fill="${AMBER}" fill-opacity="0.35" />
    <polyline points="${curve(f, top, 0, X)}" fill="none" stroke="${INDIGO}" stroke-width="2" />
    <line x1="${f1(px(s))}" y1="${top.y0}" x2="${f1(px(s))}" y2="${top.y0 + top.h}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="4 3" />
    <text x="${f1(px(s) + 6)}" y="${top.y0 + 14}" font-size="12.4" fill="#b45309">${s * 20} 分待った後に残る部分</text>
    <text x="${x0}" y="178" font-size="13.2" font-weight="700" fill="${INK}">残りを切り出し、高さを ${Math.exp(lam * s).toFixed(2)} 倍に伸ばす</text>
    ${axisX(bot, 0)}
    <polyline points="${curve(f, bot, 0, X)}" fill="none" stroke="${INDIGO}" stroke-width="4.5" stroke-opacity="0.35" />
    <polyline points="${curve(g, bot, 0, X)}" fill="none" stroke="${AMBER}" stroke-width="1.8" />
    <text x="${x1}" y="${bot.y0 + 14}" text-anchor="end" font-size="12.4" fill="${INDIGO}">太い青：最初の曲線</text>
    <text x="${x1}" y="${bot.y0 + 30}" text-anchor="end" font-size="12.4" fill="#b45309">橙：切り出した残り</text>
  </svg>`;
  const cap = `上は窓口の待ち時間（平均20分）の密度で、橙は ${s * 20} 分待った後に残る部分（面積 ${Math.exp(-lam * s).toFixed(2)}）です。これを左端に寄せ、面積が1になるよう高さを ${Math.exp(lam * s).toFixed(2)} 倍に伸ばすと、下のように最初の曲線とぴったり重なります。`;
  return fig(svg, cap);
}

// ── EMアルゴリズム（3.6）：155cmの人が、2つの山のどちらに属するか（負担率）──
function emResponsibility(): string {
  const W = 340, H = 236, mu1 = 150, mu2 = 170, sd = 10, xo = 155;
  const x0 = 24, x1 = 326, y0 = 30, h = 134, xmin = 124, xmax = 196;
  const px = (x: number) => x0 + ((x - xmin) / (xmax - xmin)) * (x1 - x0);
  const dens = (x: number, mu: number) => Math.exp(-((x - mu) ** 2) / (2 * sd * sd));
  const py = (v: number) => y0 + h - v * (h - 10);
  const line = (mu: number) => Array.from({ length: 73 }, (_, i) => { const x = xmin + i; return `${f1(px(x))},${f1(py(dens(x, mu)))}`; }).join(' ');
  const a = dens(xo, mu1), b = dens(xo, mu2), r = a / (a + b);
  const svg = `${svgOpen(W, H, '女性の山（平均150）と男性の山（平均170）を同じ軸に描き、身長155cmでの2つの高さの比から、女性である確率0.73を求める')}
    <line x1="${x0}" y1="${y0 + h}" x2="${x1}" y2="${y0 + h}" stroke="${SLATE}" />
    ${[130, 150, 170, 190].map(t => `<text x="${f1(px(t))}" y="${y0 + h + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${x1}" y="${y0 + h + 31}" text-anchor="end" font-size="12.4" fill="${SLATE}">身長（cm）</text>
    <polyline points="${line(mu1)}" fill="none" stroke="${ROSE}" stroke-width="2" />
    <polyline points="${line(mu2)}" fill="none" stroke="${INDIGO}" stroke-width="2" />
    <text x="${f1(px(mu1) - 6)}" y="${y0 + 12}" text-anchor="end" font-size="13.2" font-weight="700" fill="${ROSE}">女性（平均150）</text>
    <text x="${f1(px(mu2) + 6)}" y="${y0 + 12}" text-anchor="start" font-size="13.2" font-weight="700" fill="${INDIGO}">男性（平均170）</text>
    <line x1="${f1(px(xo))}" y1="${y0}" x2="${f1(px(xo))}" y2="${y0 + h}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="4 3" />
    <circle cx="${f1(px(xo))}" cy="${f1(py(a))}" r="4.5" fill="${ROSE}" />
    <circle cx="${f1(px(xo))}" cy="${f1(py(b))}" r="4.5" fill="${INDIGO}" />
    <text x="${f1(px(xo) - 7)}" y="${f1(py(a) + 17)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">${a.toFixed(2)}</text>
    <text x="${f1(px(xo) + 7)}" y="${f1(py(b) + 17)}" font-size="12.4" font-weight="700" fill="${INDIGO}">${b.toFixed(2)}</text>
    <text x="${f1(px(xo))}" y="${y0 + h + 31}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">155</text>
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="13.2" font-weight="700" fill="${INK}">女性の確率 ＝ ${a.toFixed(2)} ÷ (${a.toFixed(2)}＋${b.toFixed(2)}) ＝ ${r.toFixed(2)}</text>
  </svg>`;
  const cap = `女性（平均150cm）と男性（平均170cm）の身長が、標準偏差10cmの正規分布に従うと仮に置いた図です。高さは山の頂上を1とした相対的な値ですが、比を取れば同じ確率になります。`;
  return fig(svg, cap);
}

// ============ 3.6：逆関数法（一様乱数を累積分布関数の逆で写す） ============
function inverseCdf(): string {
  const W = 340, H = 250, lam = 2;
  const b: Box = { x: 40, y: 22, w: 280, h: 170, xMin: 0, xMax: 2.5, yMax: 1 };
  const F = (x: number) => 1 - Math.exp(-lam * x), Fi = (u: number) => -Math.log(1 - u) / lam;
  const us = Array.from({ length: 10 }, (_, k) => 0.05 + 0.1 * k);
  const base = b.y + b.h;
  const path = (u: number, c: string, w: number) => `
    <line x1="${b.x}" y1="${f1(PY(b, u))}" x2="${f1(PX(b, Fi(u)))}" y2="${f1(PY(b, u))}" stroke="${c}" stroke-width="${w}" stroke-dasharray="4 3" />
    <line x1="${f1(PX(b, Fi(u)))}" y1="${f1(PY(b, u))}" x2="${f1(PX(b, Fi(u)))}" y2="${base}" stroke="${c}" stroke-width="${w}" stroke-dasharray="4 3" />`;
  const svg = `${svgOpen(W, H, '縦軸の一様乱数uを、指数分布の累積分布関数F(x)=1−e^(−2x)で横軸に写す。u=0.5はx=0.35、u=0.9はx=1.15になり、等間隔のuが横軸では0の近くに詰まる')}
    <line x1="${b.x}" y1="${b.y}" x2="${b.x}" y2="${base}" stroke="${SLATE}" />
    ${[0, 0.5, 0.9, 1].map((t) => `<text x="${b.x - 6}" y="${f1(PY(b, t) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    ${us.map((u) => `<circle cx="${b.x}" cy="${f1(PY(b, u))}" r="3" fill="${INDIGO}" /><circle cx="${f1(PX(b, Fi(u)))}" cy="${base}" r="3" fill="${INDIGO}" />`).join('')}
    ${path(0.5, AMBER, 1.6)}${path(0.9, ROSE, 1.6)}
    ${curve(b, F, INK, 0, 2.5, 2)}
    <text x="${f1(PX(b, 1.6))}" y="${f1(PY(b, F(1.6)) + 18)}" font-size="12.4" fill="${INK}">F(x) ＝ 1 − e<tspan baseline-shift="super" font-size="10">−2x</tspan></text>
    <text x="${f1(PX(b, Fi(0.5)) + 5)}" y="${base - 6}" font-size="12.4" font-weight="700" fill="#b45309">0.35</text>
    <text x="${f1(PX(b, Fi(0.9)) + 5)}" y="${base - 6}" font-size="12.4" font-weight="700" fill="${ROSE}">1.15</text>
    ${axes(b, [0, 0.5, 1, 1.5, 2, 2.5])}
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">縦軸 ＝ 一様乱数 u／横軸 ＝ 写した値 x</text>
  </svg>`;
  const cap = `縦軸に等間隔に置いた10個の u（0.05, 0.15, …, 0.95）を、曲線で横軸へ写しました。横軸では0の近くに詰まり、右へ行くほどまばらになります。これが指数分布の形です。`;
  return fig(svg, cap);
}

// ============ 3.6：棄却法（箱の中に点を打ち、密度の下に入った点だけ残す） ============
function rejectionSampling(): string {
  const r = mulberry32(3608);
  const N = 300, M = 1.5;
  const f = (x: number) => 6 * x * (1 - x);
  const pts = Array.from({ length: N }, () => [r(), r() * M]);
  const acc = pts.filter(([x, y]) => y <= f(x)).length;
  const W = 340, H = 236;
  const b: Box = { x: 34, y: 26, w: 290, h: 160, xMin: 0, xMax: 1, yMax: M };
  const svg = `${svgOpen(W, H, '高さ1.5の箱に300点を打ち、密度6x(1−x)の山の下に入った点だけを残す。残ったのは約3分の2')}
    <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="none" stroke="${SLATE}" />
    ${pts.map(([x, y]) => `<circle cx="${f1(PX(b, x))}" cy="${f1(PY(b, y))}" r="2" fill="${y <= f(x) ? INDIGO : AMBER}" />`).join('')}
    ${curve(b, f, INK, 0, 1, 2)}
    <line x1="${b.x}" y1="${b.y}" x2="${b.x + b.w}" y2="${b.y}" stroke="${ROSE}" stroke-width="2.4" />
    <text x="${b.x + 4}" y="${b.y - 6}" font-size="12.4" font-weight="700" fill="${ROSE}">箱の高さ M ＝ 1.5（山の頂上）</text>
    ${[0, 1.5].map((t) => `<text x="${b.x - 6}" y="${f1(PY(b, t) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    ${axes(b, [0, 0.25, 0.5, 0.75, 1])}
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">青 ＝ 山の下で採択 ${acc}／橙 ＝ 棄却 ${N - acc}</text>
  </svg>`;
  const cap = `横の位置 x は0〜1の一様乱数、高さは0〜1.5の一様乱数です。山 f(x) = 6x(1−x) の下に入った点の x だけを残すと、その x は山の形の分布に従います。残る割合は面積の比 1/1.5 ≈ 0.67（今回は ${acc}/${N}）です。`;
  return fig(svg, cap);
}

// ============ 3.6：ブートストラップ法（復元抽出で作り直した標本の平均を1000回） ============
function bootstrap(): string {
  const xs = [3, 5, 6, 8, 13], r = mulberry32(3607), B = 1000;
  const ms: number[] = [], rows: number[][] = [];
  for (let k = 0; k < B; k++) {
    const s = Array.from({ length: 5 }, () => xs[Math.floor(r() * 5)]);
    if (k < 3) rows.push(s);
    ms.push(s.reduce((a, v) => a + v, 0) / 5);
  }
  const so = [...ms].sort((a, c) => a - c), lo = so[24], hi = so[974];
  const m = ms.reduce((a, v) => a + v, 0) / B, sd = Math.sqrt(ms.reduce((a, v) => a + (v - m) ** 2, 0) / (B - 1));
  const cnt = new Map<number, number>();
  ms.forEach((v) => { const k = Math.round(v * 5); cnt.set(k, (cnt.get(k) || 0) + 1); });
  const cmax = Math.max(...cnt.values());
  const W = 340, H = 300;
  const b: Box = { x: 20, y: 132, w: 304, h: 120, xMin: 3, xMax: 13, yMax: cmax };
  const bw = (PX(b, 0.2) - PX(b, 0)) * 0.85;
  const line = (y: number, s: number[], label: string, c: string) => `
    <text x="20" y="${y}" font-size="12.4" fill="${SLATE}">${label}</text>
    <text x="104" y="${y}" font-size="13.2" fill="${c}">${s.join('　')}</text>
    <text x="324" y="${y}" text-anchor="end" font-size="13.2" font-weight="700" fill="${c}">平均 ${num(s.reduce((a, v) => a + v, 0) / 5)}</text>`;
  const svg = `${svgOpen(W, H, `データ3,5,6,8,13から復元抽出で5個ずつ選び直し、平均を1000回計算した。平均の分布の標準偏差は${f2(sd)}、小さい順に25番目と975番目は${lo}と${hi}`)}
    ${line(18, xs, '元のデータ', INK)}
    ${rows.map((s, i) => line(42 + i * 20, s, `作り直し ${i + 1}`, INDIGO)).join('')}
    <text x="20" y="${42 + 3 * 20}" font-size="12.4" fill="${SLATE}">…これを ${B} 回</text>
    ${[...cnt.entries()].map(([k, c]) => { const v = k / 5, out = v < lo || v > hi; return `<rect x="${f1(PX(b, v) - bw / 2)}" y="${f1(PY(b, c))}" width="${f1(bw)}" height="${f1(b.y + b.h - PY(b, c))}" fill="${out ? AMBER : INDIGO}" fill-opacity="0.8" />`; }).join('')}
    ${[lo, hi].map((v) => `<line x1="${f1(PX(b, v))}" y1="${b.y - 4}" x2="${f1(PX(b, v))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="4 3" /><text x="${f1(PX(b, v))}" y="${b.y - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">${v}</text>`).join('')}
    ${axes(b, [3, 5, 7, 9, 11, 13])}
    <text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-size="12.4" fill="${SLATE}">作り直した標本の平均 ${B} 個／橙 ＝ 両端の2.5%ずつ</text>
  </svg>`;
  const cap = `同じ値が2回選ばれたり、選ばれない値があったりするので、平均は毎回変わります。`;
  return fig(svg, cap);
}

// ============ 2.7b：共分散構造分析のパス図（測定モデルと構造モデル、モデルが表す相関） ============
function semPath(): string {
  const W = 360, H = 352;
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string, w = 1.8) =>
    `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${color}" stroke-width="${w}" marker-end="url(#sem-arrow-${color === ROSE ? 'r' : 'i'})" />`;
  const box = (cx: number, cy: number, w: number, label: string) => `
    <rect x="${cx - w / 2}" y="${cy - 14}" width="${w}" height="28" rx="3" fill="#ffffff" stroke="${INDIGO}" stroke-width="1.6" />
    <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="12.3" fill="${INK}">${label}</text>`;
  const ell = (cx: number, cy: number, label: string) => `
    <ellipse cx="${cx}" cy="${cy}" rx="44" ry="25" fill="#eef2ff" stroke="${INDIGO}" stroke-width="1.8" />
    <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="12.3" font-weight="700" fill="${INDIGO}">${label}</text>`;
  const lab = (x: number, y: number, t: string, color = INDIGO, anchor = 'middle') =>
    `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anchor}" font-size="12.3" font-weight="700" fill="${color}">${t}</text>`;
  // 学習意欲（左上）と、その観測変数2つ（上）
  const mx = 90, my = 132;
  const top = [{ x: 48, t: '自習時間', l: 0.8 }, { x: 132, t: '宿題提出', l: 0.6 }];
  // 学力（右）と、その観測変数3つ（下）
  const sx = 258, sy = 132;
  const bot = [{ x: 190, t: '語彙', l: 0.8 }, { x: 258, t: '読解', l: 0.7 }, { x: 326, t: '計算', l: 0.6 }];
  const topY = 58, botY = 220;
  const topRows = top.map((b) => {
    const x0 = mx + (b.x - mx) * 0.45, y0 = my - 24;
    return `${box(b.x, topY, 76, b.t)}${arrow(x0, y0, b.x, topY + 15, INDIGO)}${lab((x0 + b.x) / 2 + (b.x < mx ? -20 : 20), (y0 + topY + 15) / 2 + 6, f1(b.l))}`;
  }).join('');
  const botRows = bot.map((b) => {
    const x0 = sx + (b.x - sx) * 0.45, y0 = sy + 24;
    return `${box(b.x, botY, 56, b.t)}${arrow(x0, y0, b.x, botY - 15, INDIGO)}${lab((x0 + b.x) / 2 + (b.x < sx ? -20 : b.x > sx ? 20 : 16), (y0 + botY - 15) / 2 + 4, f1(b.l))}`;
  }).join('');
  const svg = `${svgOpen(W, H, '共分散構造分析のパス図：学習意欲（潜在変数）が自習時間と宿題提出に表れ、学力（潜在変数）が語彙・読解・計算に表れる。学習意欲から学力へ係数0.5の矢印。自習時間と語彙の相関はモデルでは0.8×0.5×0.8＝0.32')}
    <defs>
      <marker id="sem-arrow-i" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INDIGO}" /></marker>
      <marker id="sem-arrow-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${ROSE}" /></marker>
    </defs>
    <text x="8" y="18" font-size="12.3" fill="${INK}">楕円＝潜在変数（直接測れない）</text>
    <text x="8" y="34" font-size="12.3" fill="${INK}">四角＝観測変数（実際に測った値）</text>
    ${lab(352, 54, '測定モデル', INDIGO, 'end')}${lab(352, 70, '（青の矢印）', INDIGO, 'end')}
    ${topRows}
    ${ell(mx, my, '学習意欲')}
    ${ell(sx, sy, '学力')}
    ${arrow(mx + 45, my, sx - 46, sy, ROSE, 2.6)}
    ${lab((mx + sx) / 2, my - 8, '0.5', ROSE)}
    ${lab((mx + sx) / 2, my + 22, '構造モデル', ROSE)}
    ${botRows}
    <line x1="8" y1="252" x2="352" y2="252" stroke="#cbd5e1" stroke-width="1" />
    <text x="8" y="274" font-size="12.3" font-weight="700" fill="${INK}">モデルが表す相関（矢印に沿って掛ける）</text>
    <text x="8" y="296" font-size="12.3" fill="${INK}">自習時間と語彙：0.8 × 0.5 × 0.8 ＝ 0.32</text>
    <text x="8" y="316" font-size="12.3" fill="${INK}">語彙と読解：0.8 × 0.7 ＝ 0.56</text>
    <text x="8" y="340" font-size="12.3" fill="${SLATE}">各四角の誤差（独自因子）は省略</text>
  </svg>`;
  const cap = `青の矢印が測定モデル（因子分析と同じ形）、赤の矢印が構造モデル（回帰）です。`;
  return fig(svg, cap);
}

// ============ 2.7b 節1：重みを動かすと相関が変わる。合計点で最大 0.45 ============
const CCA_RXX = 0.6, CCA_RYY = 0.5, CCA_R_SAME = 0.4, CCA_R_CROSS = 0.3;
// U＝a1·数学＋a2·理科、V＝b1·国語＋b2·英語 の相関（標準化した得点）
function ccaCorr(a1: number, a2: number, b1: number, b2: number): number {
  const cov = a1 * b1 * CCA_R_SAME + a1 * b2 * CCA_R_CROSS + a2 * b1 * CCA_R_CROSS + a2 * b2 * CCA_R_SAME;
  const vu = a1 * a1 + a2 * a2 + 2 * a1 * a2 * CCA_RXX, vv = b1 * b1 + b2 * b2 + 2 * b1 * b2 * CCA_RYY;
  return cov / Math.sqrt(vu * vv);
}
const ccaRho1 = () => ccaCorr(1, 1, 1, 1);
const ccaRho2 = () => ccaCorr(1, -1, 1, -1);
function ccaWeight(): string {
  const W = 344, H = 280;
  const r = (deg: number) => { const t = (deg * Math.PI) / 180; return ccaCorr(Math.cos(t), Math.sin(t), 1, 1); };
  const rV = (deg: number) => { const t = (deg * Math.PI) / 180; return ccaCorr(1, 1, Math.cos(t), Math.sin(t)); };
  const P = plane({ x0: 42, y0: 52, w: 286, h: 150, xMin: -45, xMax: 135, yMin: 0, yMax: 0.5 });
  const pts = (deg: number, s: string, color: string, dy: number, anchor: 'start' | 'middle' | 'end' = 'middle') =>
    `<circle cx="${f1(P.X(deg))}" cy="${f1(P.Y(r(deg)))}" r="4.5" fill="${color}" />${halo(P.X(deg), P.Y(r(deg)) + dy, s, color, { anchor, bold: true, size: 12 })}`;
  const ticks = [{ d: -45, s: '差' }, { d: 0, s: '数学だけ' }, { d: 45, s: '合計' }, { d: 90, s: '理科だけ' }, { d: 135, s: '差' }];
  const svg = `${svgOpen(W, H, `国語と英語の合計点 V に対し、数学と理科の重みを変えた U との相関。差の得点で0、数学だけで${f2(r(0))}、合計点で最大の${f2(ccaRho1())}。科目の対の相関の最大0.4を破線で示す`)}
    <line x1="8" y1="12" x2="30" y2="12" stroke="${INDIGO}" stroke-width="2.4" /><text x="36" y="16" font-size="12" fill="${INK}">V＝合計点、U の重み（数学・理科）を動かす</text>
    <line x1="8" y1="32" x2="30" y2="32" stroke="${TEAL}" stroke-width="2" stroke-dasharray="5 3" /><text x="36" y="36" font-size="12" fill="${INK}">U＝合計点、V の重み（国語・英語）を動かす</text>
    ${[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((v) => `<line x1="${P.X(-45)}" y1="${f1(P.Y(v))}" x2="${P.X(135)}" y2="${f1(P.Y(v))}" stroke="#e2e8f0" /><text x="${P.X(-45) - 6}" y="${f1(P.Y(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v.toFixed(1)}</text>`).join('')}
    <line x1="${P.X(-45)}" y1="${f1(P.Y(CCA_R_SAME))}" x2="${P.X(135)}" y2="${f1(P.Y(CCA_R_SAME))}" stroke="${AMBER}" stroke-width="1.6" stroke-dasharray="5 4" />
    ${halo(P.X(135), P.Y(CCA_R_SAME) - 6, '対の最大 0.4', AMBER, { anchor: 'end', size: 12 })}
    ${P.line(rV, TEAL, 2, -45, 135, '5 3')}
    ${P.line(r, INDIGO, 2.4)}
    ${pts(45, `合計点 ${f2(ccaRho1())}`, TEAL, -10)}
    ${pts(0, r(0).toFixed(3), INDIGO, -10, 'end')}
    ${pts(-45, '0', ROSE, -9, 'start')}
    ${ticks.map((t) => `<text x="${f1(P.X(t.d))}" y="${P.y0 + P.h + 16}" text-anchor="middle" font-size="12" fill="${INK}">${t.s}</text>`).join('')}
    <text x="${P.X(-45)}" y="${P.y0 + P.h + 32}" text-anchor="start" font-size="12" fill="${SLATE}">数学−理科</text>
    <text x="${P.X(135)}" y="${P.y0 + P.h + 32}" text-anchor="end" font-size="12" fill="${SLATE}">理科−数学</text>
    ${footLines(W, H, [{ s: '横軸＝動かす側の重みの割合（破線は国語・英語）' }, { s: '両端の 0 は、差の得点ともう一方の合計点の相関' }])}
  </svg>`;
  const cap = `縦軸は U と V の相関です。どちらの側の重みを動かしても、合計点（真ん中）で山になります。`;
  return fig(svg, cap);
}
// ============ 2.7b 節1：合計点と差の得点の分散・共分散を、相関の表のマスの和で見せる ============
function ccaMatrix(): string {
  const W = 344, H = 286, cs = 31;
  const names = ['数', '理', '国', '英'];
  const R = [[1, CCA_RXX, CCA_R_SAME, CCA_R_CROSS], [CCA_RXX, 1, CCA_R_CROSS, CCA_R_SAME], [CCA_R_SAME, CCA_R_CROSS, 1, CCA_RYY], [CCA_R_CROSS, CCA_R_SAME, CCA_RYY, 1]];
  const blockSum = (w: number[], r0: number, c0: number) => [0, 1].reduce((a, i) => a + [0, 1].reduce((b, j) => b + w[r0 + i] * w[c0 + j] * R[r0 + i][c0 + j], 0), 0);
  const panel = (x0: number, w: number[], title: string, rho: number, label: string) => {
    const gx = x0 + 18, gy = 46;
    const cells = R.map((row, i) => row.map((v, j) => {
      const sv = w[i] * w[j] * v, x = gx + j * cs, y = gy + i * cs;
      const s = (sv < 0 ? '−' : w[0] * w[1] < 0 ? '+' : '') + (Math.abs(sv) === 1 ? '1' : Math.abs(sv).toFixed(1));
      return `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#fff" stroke="#cbd5e1" /><text x="${x + cs / 2}" y="${y + 20}" text-anchor="middle" font-size="12" fill="${sv < 0 ? ROSE : INK}">${s}</text>`;
    }).join('')).join('');
    const hd = names.map((n, k) => `<text x="${gx + k * cs + cs / 2}" y="${gy - 6}" text-anchor="middle" font-size="12" fill="${SLATE}">${n}</text><text x="${gx - 9}" y="${gy + k * cs + 20}" text-anchor="middle" font-size="12" fill="${SLATE}">${n}</text>`).join('');
    const blk = (r: number, c: number, col: string) => `<rect x="${gx + c * cs}" y="${gy + r * cs}" width="${2 * cs}" height="${2 * cs}" fill="none" stroke="${col}" stroke-width="2.4" />`;
    const vu = blockSum(w, 0, 0), vv = blockSum(w, 2, 2), cv = blockSum(w, 0, 2), ty = gy + 4 * cs;
    return `<text x="${x0 + 80}" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${title}</text>
      ${hd}${cells}${blk(0, 0, INDIGO)}${blk(2, 2, AMBER)}${blk(0, 2, TEAL)}
      <text x="${x0 + 4}" y="${ty + 20}" font-size="12" fill="${INDIGO}">U の分散 ${f1(vu)}</text>
      <text x="${x0 + 4}" y="${ty + 36}" font-size="12" fill="${AMBER}">V の分散 ${f1(vv)}</text>
      <text x="${x0 + 4}" y="${ty + 52}" font-size="12" fill="${TEAL}">共分散 ${f1(cv)}</text>
      <text x="${x0 + 4}" y="${ty + 72}" font-size="12" font-weight="700" fill="${INK}">${label} ${f2(rho)}</text>`;
  };
  const svg = `${svgOpen(W, H, `相関の表を4×4のマスに並べ、枠の中の和を見る。合計点では U の分散3.2、V の分散3.0、共分散1.4で相関${f2(ccaRho1())}。差の得点では数学と理科、国語と英語、数学と英語、理科と国語のマスの符号が負になり、分散0.8と1.0、共分散0.2で相関${f2(ccaRho2())}`)}
    ${panel(4, [1, 1, 1, 1], '合計点（1組目）', ccaRho1(), '相関 1.4/√(3.2×3.0)≈')}
    ${panel(176, [1, -1, 1, -1], '差の得点（2組目）', ccaRho2(), '相関 0.2/√(0.8×1.0)≈')}
    ${footLines(W, H, [{ s: '枠の中の数を足す（赤＝差をとると符号が変わるマス）' }])}
  </svg>`;
  const cap = `U の分散は青の枠、V の分散は橙の枠、U と V の共分散は緑の枠の和です。差の得点では、片方だけを引く対のマスの符号が反転します。`;
  return fig(svg, cap);
}
// ============ 2.7b 節2：矢印を逆にしたモデルも、モデルの相関は同じ ============
function semReverse(): string {
  const W = 344, H = 196;
  const mk = 'semrev-arrow';
  const ell = (cx: number, cy: number, s: string) => `<ellipse cx="${cx}" cy="${cy}" rx="32" ry="18" fill="#eef2ff" stroke="${INDIGO}" stroke-width="1.6" /><text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-size="12" font-weight="700" fill="${INDIGO}">${s}</text>`;
  const ar = (x1: number, x2: number, y: number) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${ROSE}" stroke-width="2.4" marker-end="url(#${mk})" />`;
  const svg = `${svgOpen(W, H, '左は学習意欲から学力へ0.5の矢印、右は学力から学習意欲へ0.5の矢印。測定の部分は同じで、どちらも自習時間と語彙の相関は0.32など、モデルの相関10組がすべて同じなので、適合度も同じになる')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${ROSE}" /></marker></defs>
    <text x="84" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">仮説A</text>
    <text x="258" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">仮説B（逆向き）</text>
    <line x1="172" y1="6" x2="172" y2="112" stroke="#cbd5e1" />
    ${ell(40, 52, '意欲')}${ell(132, 52, '学力')}${ar(74, 98, 52)}
    ${ell(212, 52, '意欲')}${ell(304, 52, '学力')}${ar(270, 246, 52)}
    ${halo(86, 40, '0.5', ROSE, { anchor: 'middle', bold: true, size: 12 })}${halo(258, 40, '0.5', ROSE, { anchor: 'middle', bold: true, size: 12 })}
    <text x="84" y="96" text-anchor="middle" font-size="12" fill="${INK}">自習時間と語彙 0.32</text>
    <text x="258" y="96" text-anchor="middle" font-size="12" fill="${INK}">自習時間と語彙 0.32</text>
    <rect x="16" y="124" width="312" height="30" rx="6" fill="${TEAL}" fill-opacity="0.12" stroke="${TEAL}" stroke-width="1.4" />
    <text x="172" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">モデルの相関10組がすべて同じ → 適合度も同じ</text>
    ${footLines(W, H, [{ s: '測定の部分（観測変数への矢印）は両方とも同じ' }])}
  </svg>`;
  const cap = `掛け算は矢印の向きによらないので、データからはどちらの向きが正しいかを決められません。`;
  return fig(svg, cap);
}

// ============ 2.7b 節1：正準変数の2組（合計点どうし 0.45、差どうし 0.22、組どうしは無相関） ============
function ccaPairs(): string {
  const W = 344, H = 280;
  const mk = 'cca-arrow';
  const box = (x: number, y: number, w: number, s: string, col = INDIGO) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="#fff" stroke="${col}" stroke-width="1.4" /><text x="${x + w / 2}" y="${y + 17.5}" text-anchor="middle" font-size="12" fill="${INK}">${s}</text>`;
  const ell = (cx: number, cy: number, l1: string, l2: string, col: string) => `<ellipse cx="${cx}" cy="${cy}" rx="58" ry="24" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.6" /><text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="12" font-weight="700" fill="${col}">${l1}</text><text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="12" fill="${INK}">${l2}</text>`;
  const ar = (x1: number, y1: number, x2: number, y2: number, col = SLATE) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.5" marker-end="url(#${mk})" />`;
  const both = (x1: number, x2: number, y: number, col: string) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="2.4" marker-start="url(#${mk}-${col === TEAL ? 't' : 'r'})" marker-end="url(#${mk}-${col === TEAL ? 't' : 'r'})" />`;
  const mdef = (id: string, col: string) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}" /></marker>`;
  const lx = 78, rx = 266, y1 = 104, y2 = 212;
  const svg = `${svgOpen(W, H, `数学と理科から U、国語と英語から V を重みで作る。1組目は合計点どうしで相関${f2(ccaRho1())}、2組目は差の得点どうしで相関${f2(ccaRho2())}。1組目と2組目は無相関`)}
    <defs>${mdef(mk, SLATE)}${mdef(mk + '-t', TEAL)}${mdef(mk + '-r', ROSE)}</defs>
    <text x="${lx}" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">X（理系）</text>
    <text x="${rx}" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">Y（文系）</text>
    ${box(22, 26, 52, '数学')}${box(82, 26, 52, '理科')}${box(210, 26, 52, '国語')}${box(270, 26, 52, '英語')}
    ${ar(48, 53, lx - 14, y1 - 25)}${ar(108, 53, lx + 14, y1 - 25)}${ar(236, 53, rx - 14, y1 - 25)}${ar(296, 53, rx + 14, y1 - 25)}
    ${ell(lx, y1, 'U₁', '数学＋理科', TEAL)}${ell(rx, y1, 'V₁', '国語＋英語', TEAL)}
    ${both(lx + 60, rx - 60, y1, TEAL)}
    ${halo((lx + rx) / 2, y1 - 8, `相関 ${f2(ccaRho1())}`, TEAL, { anchor: 'middle', bold: true, size: 12 })}
    <line x1="${lx}" y1="${y1 + 26}" x2="${lx}" y2="${y2 - 26}" stroke="${SLATE}" stroke-width="1.4" stroke-dasharray="4 4" />
    <line x1="${rx}" y1="${y1 + 26}" x2="${rx}" y2="${y2 - 26}" stroke="${SLATE}" stroke-width="1.4" stroke-dasharray="4 4" />
    ${halo(lx + 8, (y1 + y2) / 2 + 4, '無相関', SLATE, { size: 12 })}${halo(rx - 8, (y1 + y2) / 2 + 4, '無相関', SLATE, { anchor: 'end', size: 12 })}
    ${ell(lx, y2, 'U₂', '数学−理科', ROSE)}${ell(rx, y2, 'V₂', '国語−英語', ROSE)}
    ${both(lx + 60, rx - 60, y2, ROSE)}
    ${halo((lx + rx) / 2, y2 - 8, `相関 ${f2(ccaRho2())}`, ROSE, { anchor: 'middle', bold: true, size: 12 })}
    ${footLines(W, H, [{ s: '組は min(2, 2)＝2 組まで' }, { s: '比べる相手：科目の対の相関は 0.3〜0.4' }])}
  </svg>`;
  const cap = `1組目（緑）は「理系の総合力」と「文系の総合力」、2組目（赤）は「数学寄りか理科寄りか」と「国語寄りか英語寄りか」の対応です。`;
  return fig(svg, cap);
}
// ============ 2.7b 節1：重回帰は片向き、正準相関は対称 ============
function ccaVsReg(): string {
  const W = 344, H = 196;
  const mk = 'ccareg-arrow';
  const box = (x: number, y: number, w: number, s: string) => `<rect x="${x}" y="${y}" width="${w}" height="26" rx="3" fill="#fff" stroke="${INDIGO}" stroke-width="1.4" /><text x="${x + w / 2}" y="${y + 17.5}" text-anchor="middle" font-size="12" fill="${INK}">${s}</text>`;
  const svg = `${svgOpen(W, H, '左は重回帰：数学と理科から国語へ片向きの矢印で、目的変数を入れ替えると係数が変わる。右は正準相関：U と V の両向きの矢印で、X と Y を入れ替えても正準相関係数は同じ')}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INDIGO}" /></marker></defs>
    <text x="84" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">重回帰</text>
    <text x="258" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">正準相関分析</text>
    <line x1="172" y1="6" x2="172" y2="150" stroke="#cbd5e1" />
    ${box(12, 34, 56, '数学')}${box(12, 84, 56, '理科')}${box(112, 59, 56, '国語')}
    <line x1="70" y1="47" x2="109" y2="68" stroke="${INDIGO}" stroke-width="1.6" marker-end="url(#${mk})" />
    <line x1="70" y1="97" x2="109" y2="77" stroke="${INDIGO}" stroke-width="1.6" marker-end="url(#${mk})" />
    <text x="84" y="134" text-anchor="middle" font-size="12" fill="${INK}">説明 → 目的の片向き</text>
    ${box(188, 59, 44, 'U')}${box(284, 59, 44, 'V')}
    <line x1="235" y1="72" x2="281" y2="72" stroke="${INDIGO}" stroke-width="2" marker-start="url(#${mk})" marker-end="url(#${mk})" />
    <text x="258" y="134" text-anchor="middle" font-size="12" fill="${INK}">両向き（対称）</text>
    ${footLines(W, H, [{ s: '入れ替えると：重回帰は係数が変わる', color: ROSE }, { s: '正準相関は同じ ρ* が出る', color: TEAL }])}
  </svg>`;
  const cap = `Y が1変数（q＝1）のときは、第1正準相関が重回帰の重相関係数に一致します。`;
  return fig(svg, cap);
}
// ============ 2.7b 節2：モデルの相関とデータの相関（データは架空）を組ごとに比べる ============
function semGap(): string {
  const W = 344, H = 262;
  const L = { 自習時間: 0.8, 宿題提出: 0.6, 語彙: 0.8, 読解: 0.7, 計算: 0.6 } as const;
  const B = 0.5;
  const rows = [
    { s: '自習時間と宿題提出', m: L.自習時間 * L.宿題提出, d: 0.5 },
    { s: '語彙と読解', m: L.語彙 * L.読解, d: 0.55 },
    { s: '自習時間と語彙', m: L.自習時間 * B * L.語彙, d: 0.3 },
    { s: '宿題提出と計算', m: L.宿題提出 * B * L.計算, d: 0.27 },
  ];
  const P = plane({ x0: 20, y0: 40, w: 300, h: 150, xMin: 0, xMax: 0.6, yMin: 0, yMax: 1 });
  const rowY = (i: number) => 58 + i * 40;
  const big = rows.reduce((a, r, i) => (Math.abs(r.d - r.m) > Math.abs(rows[a].d - rows[a].m) ? i : a), 0);
  const svg = `${svgOpen(W, H, `4組の観測変数について、パス図から求めたモデルの相関と、データの相関（架空）を並べる。${rows.map((r) => `${r.s} ${f2(r.m)}と${f2(r.d)}`).join('、')}。宿題提出と計算のずれが最も大きい`)}
    <circle cx="14" cy="14" r="5" fill="${INDIGO}" /><text x="24" y="18" font-size="12" fill="${INK}">モデル（矢印に沿って掛ける）</text>
    <rect x="9" y="25" width="10" height="10" fill="${AMBER}" /><text x="24" y="34" font-size="12" fill="${INK}">データ（架空の値）</text>
    ${[0, 0.2, 0.4, 0.6].map((v) => `<line x1="${f1(P.X(v))}" y1="44" x2="${f1(P.X(v))}" y2="${rowY(3) + 14}" stroke="#e2e8f0" /><text x="${f1(P.X(v))}" y="${rowY(3) + 30}" text-anchor="middle" font-size="12" fill="${SLATE}">${v.toFixed(1)}</text>`).join('')}
    ${rows.map((r, i) => {
      const y = rowY(i) + 10, a = Math.min(r.m, r.d), z = Math.max(r.m, r.d);
      const hot = i === big;
      return `<text x="${P.X(0)}" y="${rowY(i) - 2}" font-size="12" fill="${INK}">${r.s}</text>
      <line x1="${f1(P.X(a))}" y1="${y}" x2="${f1(P.X(z))}" y2="${y}" stroke="${hot ? ROSE : SLATE}" stroke-width="${hot ? 3 : 1.6}" />
      <circle cx="${f1(P.X(r.m))}" cy="${y}" r="5" fill="${INDIGO}" />
      <rect x="${f1(P.X(r.d) - 5)}" y="${y - 5}" width="10" height="10" fill="${AMBER}" />
      <text x="${W - 8}" y="${rowY(i) - 2}" text-anchor="end" font-size="12" fill="${hot ? ROSE : SLATE}"${hot ? ' font-weight="700"' : ''}>${f2(r.m)}・${f2(r.d)}${hot ? `（ずれ ${f2(r.d - r.m)}）` : ''}</text>`;
    }).join('')}
    ${footLines(W, H, [{ s: '数字はモデル・データの順' }, { s: '全10対のずれをまとめた1つの数で、合い方を判定する' }])}
  </svg>`;
  const cap = `どの対でもモデルとデータが近ければ、モデルはデータに合っています。宿題提出と計算のように大きくずれる対があると、合い方の判定が悪くなります。`;
  return fig(svg, cap);
}
// ============ 2.7b 節2：適合度指標の「良い向き」 ============
function semFitLines(): string {
  const W = 344, H = 236;
  const rowsDef = [
    { name: 'χ² 検定の P 値', min: 0, max: 1, cut: 0.05, good: 'right' as const, ticks: [0.05, 0.5, 1], note: '帰無仮説＝モデルが正しい' },
    { name: 'CFI', min: 0.8, max: 1, cut: 0.95, good: 'right' as const, ticks: [0.8, 0.9, 0.95, 1], note: '1に近いほど良い' },
    { name: 'RMSEA', min: 0, max: 0.15, cut: 0.05, good: 'left' as const, ticks: [0, 0.05, 0.1, 0.15], note: '0に近いほど良い' },
  ];
  const x0 = 30, w = 284;
  const X = (r: typeof rowsDef[number], v: number) => x0 + ((v - r.min) / (r.max - r.min)) * w;
  const svg = `${svgOpen(W, H, 'χ² 検定の P 値は0.05より大きい側、CFI は0.95以上、RMSEA は0.05以下が、モデルがデータに合っている目安')}
    ${rowsDef.map((r, i) => {
      const y = 34 + i * 66, c = X(r, r.cut);
      const gx = r.good === 'right' ? c : x0, gw = r.good === 'right' ? x0 + w - c : c - x0;
      return `<text x="${x0}" y="${y - 10}" font-size="12" font-weight="700" fill="${INK}">${r.name}</text>
      <text x="${x0 + w}" y="${y - 10}" text-anchor="end" font-size="12" fill="${SLATE}">${r.note}</text>
      <rect x="${f1(gx)}" y="${y}" width="${f1(gw)}" height="12" fill="${TEAL}" fill-opacity="0.25" />
      <line x1="${x0}" y1="${y + 12}" x2="${x0 + w}" y2="${y + 12}" stroke="${SLATE}" stroke-width="1.2" />
      <line x1="${f1(c)}" y1="${y - 2}" x2="${f1(c)}" y2="${y + 14}" stroke="${TEAL}" stroke-width="2" />
      ${r.ticks.map((t) => `<text x="${f1(X(r, t))}" y="${y + 28}" text-anchor="middle" font-size="12" fill="${t === r.cut ? TEAL : SLATE}"${t === r.cut ? ' font-weight="700"' : ''}>${t}</text>`).join('')}`;
    }).join('')}
    ${footLines(W, H, [{ s: '緑の帯＝モデルがデータに合っている目安' }])}
  </svg>`;
  const cap = `CFI と RMSEA は良い向きが逆です。χ² 検定は帰無仮説が「モデルが正しい」なので、棄却されない（P 値が大きい）ほうが良い結果です。`;
  return fig(svg, cap);
}

// ============ 2.5：第9章の多変量解析の選び方（目的変数の有無→何を見たいか） ============
function mvChoose(): string {
  const W = 360;
  const rows: { g: string; q: string; a: string[] }[] = [
    { g: 'ある', q: '量的（金額など）', a: ['重回帰分析', '数量化 I 類'] },
    { g: 'ある', q: '質的（グループ）', a: ['判別分析・数量化 II 類', 'ロジスティック回帰'] },
    { g: 'ない', q: '変数を少数にまとめる', a: ['主成分分析・因子分析'] },
    { g: 'ない', q: '個体をグループに分ける', a: ['クラスター分析'] },
    { g: 'ない', q: '距離や分割表を図にする', a: ['多次元尺度法', '対応分析（III 類）'] },
    { g: 'ない', q: '2組の変数の関連を測る', a: ['正準相関分析'] },
    { g: 'ない', q: '仮説のモデルを確かめる', a: ['共分散構造分析'] },
  ];
  const rh = 40, gap = 8;
  let y = 64;
  let out = '';
  let lastG = '';
  rows.forEach((r) => {
    if (r.g !== lastG) {
      if (lastG) y += 14;
      out += `<text x="8" y="${y + 4}" font-size="12.3" font-weight="700" fill="${r.g === 'ある' ? TEAL : INDIGO}">${r.g === 'ある' ? '目的変数がある：その型は？' : '目的変数がない：何を見たい？'}</text>`;
      y += 16;
      lastG = r.g;
    }
    const c = r.g === 'ある' ? TEAL : INDIGO;
    out += `
      <rect x="8" y="${y}" width="162" height="${rh}" rx="4" fill="#f8fafc" stroke="${c}" stroke-width="1.4" />
      <text x="16" y="${y + rh / 2 + 4.5}" font-size="12.3" fill="${INK}">${r.q}</text>
      <line x1="172" y1="${y + rh / 2}" x2="186" y2="${y + rh / 2}" stroke="${c}" stroke-width="1.6" marker-end="url(#mvc-arrow)" />
      <rect x="190" y="${y}" width="162" height="${rh}" rx="4" fill="#ffffff" stroke="${c}" stroke-width="1.4" />
      ${r.a.map((t, i) => `<text x="198" y="${y + rh / 2 + 4.5 + (i - (r.a.length - 1) / 2) * 15}" font-size="12.3" font-weight="700" fill="${c}">${t}</text>`).join('')}`;
    y += rh + gap;
  });
  const H = y + 4;
  const svg = `${svgOpen(W, H, '多変量解析の手法の選び方：目的変数があれば、その型（量的か質的か）で重回帰・数量化I類、または判別分析・ロジスティック回帰・数量化II類。目的変数がなければ、何を見たいかで主成分分析・因子分析、クラスター分析、多次元尺度法・対応分析、正準相関分析、共分散構造分析')}
    <defs><marker id="mvc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <rect x="8" y="8" width="344" height="32" rx="4" fill="#fdf4ff" stroke="#c026d3" stroke-width="1.6" />
    <text x="180" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">当てたい値（目的変数）があるか</text>
    ${out}
  </svg>`;
  const cap = `数量化 I・II 類は説明変数がカテゴリのときの手法、III 類はカテゴリの回答を図にする手法です。`;
  return fig(svg, cap);
}

// ============ 3.1 節1：迷惑メールの事前分布 → 尤度を掛ける → 合計で割る ============
function bayesSpam(): string {
  const W = 360, H = 296;
  const prior = 0.3, lS = 0.8, lN = 0.05;
  const a = prior * lS, b = (1 - prior) * lN, z = a + b;
  const x0 = 12, w = 336;
  const seg = (y: number, x: number, ww: number, c: string, op: number, dash = false) =>
    `<rect x="${f1(x)}" y="${y}" width="${f1(Math.max(ww, 1.5))}" height="30" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-width="1.2"${dash ? ' stroke-dasharray="4 3"' : ''} />`;
  const t = (x: number, y: number, s: string, c = INK, anchor = 'start', bold = false) =>
    `<text x="${f1(x)}" y="${y}" text-anchor="${anchor}" font-size="12.4"${bold ? ' font-weight="700"' : ''} fill="${c}">${s}</text>`;
  // 1段目：事前分布（幅＝確率）
  const y1 = 36, y2 = 116, y3 = 236;
  const svg = `${svgOpen(W, H, `迷惑メールのベイズ更新：事前分布はスパム0.3・正常0.7。尤度0.8と0.05を掛けると0.24と0.035が残る。合計0.275で割るとスパム${f2(a / z)}・正常${f2(b / z)}`)}
    ${t(x0, y1 - 10, '① 事前分布：メール全体', INK, 'start', true)}
    ${seg(y1, x0, w * prior, ROSE, 0.8)}${seg(y1, x0 + w * prior, w * (1 - prior), SLATE, 0.25)}
    ${t(x0 + 6, y1 + 20, 'スパム 0.3', '#ffffff', 'start', true)}${t(x0 + w * prior + 6, y1 + 20, '正常 0.7')}
    ${t(x0, y2 - 10, '② × 尤度：2語を含むメールだけ残す', INK, 'start', true)}
    ${seg(y2, x0, w * prior, ROSE, 0.08, true)}${seg(y2, x0 + w * prior, w * (1 - prior), SLATE, 0.06, true)}
    ${seg(y2, x0, w * a, ROSE, 0.55)}${seg(y2, x0 + w * prior, w * b, SLATE, 0.6)}
    ${t(x0 + 4, y2 + 48, `0.3×0.8＝${f2(a)}`, ROSE, 'start', true)}${t(x0 + w * prior + 4, y2 + 48, '0.7×0.05＝0.035', INK, 'start', true)}
    ${t(x0, y2 + 66, `残った合計 ${f2(a)}＋0.035＝${(z).toFixed(3)}（ベイズの定理の分母）`, SLATE)}
    ${t(x0, y3 - 10, `③ 合計 ${z.toFixed(3)} で割る：事後分布`, INK, 'start', true)}
    ${seg(y3, x0, w * (a / z), ROSE, 0.8)}${seg(y3, x0 + w * (a / z), w * (b / z), SLATE, 0.6)}
    ${t(x0 + 6, y3 + 20, `スパム ${f2(a / z)}`, '#ffffff', 'start', true)}${t(x0 + w * (a / z) - 4, y3 + 48, `正常 ${f2(b / z)}`, INK, 'end')}
  </svg>`;
  const cap = `帯の幅が確率です。②で点線の部分（2語を含まないメール）は、見たデータと合わないので消えます。残った2本の比 ${f2(a)} : 0.035 を保ったまま、全体が1になるように合計で割ったのが③です。`;
  return fig(svg, cap);
}

// ============ 3.1 節2：ベータ事前分布の更新（10回中7回表）、事前分布の強さで事後分布が引き寄せられる ============
function betaUpdate(): string {
  const W = 360, H = 330;
  const k = 7, n = 10, mle = k / n;
  const panels = [
    { a: 1, b: 1, y: 40, name: '一様な事前分布 Beta(1, 1)' },
    { a: 5, b: 5, y: 196, name: '0.5 に山のある事前分布 Beta(5, 5)' },
  ];
  let out = '';
  panels.forEach((P) => {
    const A = P.a + k, B = P.b + n - k, mean = A / (A + B);
    const bx: Box = { x: 14, y: P.y + 16, w: 330, h: 90, xMin: 0, xMax: 1, yMax: 3.8 };
    const map = (A - 1) / (A + B - 2);
    out += `<text x="14" y="${P.y}" font-size="12.4" font-weight="700" fill="${INK}">${P.name}</text>
      ${area(bx, betaPdf(A, B), 0.001, 0.999, INDIGO, 0.25)}
      ${curve(bx, betaPdf(A, B), INDIGO, 0.001, 0.999, 2)}
      ${curve(bx, betaPdf(P.a, P.b), SLATE, 0.001, 0.999, 1.6, '5 4')}
      <line x1="${f1(PX(bx, mle))}" y1="${bx.y}" x2="${f1(PX(bx, mle))}" y2="${bx.y + bx.h}" stroke="${ROSE}" stroke-width="1.4" stroke-dasharray="3 3" />
      <line x1="${f1(PX(bx, mean))}" y1="${f1(PY(bx, betaPdf(A, B)(mean)))}" x2="${f1(PX(bx, mean))}" y2="${bx.y + bx.h}" stroke="${INDIGO}" stroke-width="1.8" />
      <circle cx="${f1(PX(bx, map))}" cy="${f1(PY(bx, betaPdf(A, B)(map)))}" r="4.5" fill="${AMBER}" />
      ${halo(16, bx.y + 18, `事後 Beta(${A}, ${B})`, INDIGO, { bold: true })}
      ${halo(16, bx.y + 35, `平均 ${A}/${A + B}＝${f2(mean)}`, INDIGO)}
      ${halo(16, bx.y + 52, `MAP ${A - 1}/${A + B - 2}＝${f2(map)}`, '#b45309')}
      ${axes(bx, [0, 0.5, 1])}
      <text x="${f1(PX(bx, mle))}" y="${bx.y + bx.h + 14}" text-anchor="middle" font-size="12.4" fill="${ROSE}">0.7</text>`;
  });
  const svg = `${svgOpen(W, H, 'コインを10回投げて7回表。一様な事前分布Beta(1,1)では事後分布Beta(8,4)で平均0.67・頂上0.70。0.5のまわりの事前分布Beta(5,5)では事後分布Beta(12,8)で平均0.60・頂上0.61と、0.5の側へ引き寄せられる')}
    <text x="14" y="16" font-size="12.4" fill="${SLATE}">灰の破線＝事前分布、赤の点線＝最尤推定 0.7</text>
    ${out}
  </svg>`;
  const cap = `横軸は表の確率 p です。「0.5 に近いはず」という知識を入れると、事後平均は 0.60 になります。紫の線が平均、橙の丸が頂上（MAP）です。`;
  return fig(svg, cap);
}

// ============ 3.1 節5：階層ベイズの縮小（データの少ない学校ほど全体の平均へ寄る） ============
function shrinkage(): string {
  const W = 360;
  const mu = 60, sigma = 10, tau = 5;
  const schools = [
    { name: 'A', n: 50, m: 70 }, { name: 'B', n: 5, m: 75 }, { name: 'C', n: 40, m: 52 }, { name: 'D', n: 4, m: 45 },
  ].map((s) => { const wgt = (s.n / sigma ** 2) / (s.n / sigma ** 2 + 1 / tau ** 2); return { ...s, wgt, est: mu + wgt * (s.m - mu) }; });
  const bx: Box = { x: 92, y: 0, w: 256, h: 0, xMin: 40, xMax: 80, yMax: 1 };
  const top = 44, rh = 40;
  const colors: Record<string, string> = { A: INDIGO, B: ROSE, C: TEAL, D: AMBER };
  const rows = schools.map((s, i) => {
    const c = colors[s.name], y = top + i * rh;
    const xa = PX(bx, s.m), xb = PX(bx, s.est);
    const dir = xb > xa ? 1 : -1;
    return `<text x="8" y="${y + 4.5}" font-size="12.4" font-weight="700" fill="${c}">${s.name}校 ${s.n}人</text>
      <line x1="${f1(xa + dir * 7)}" y1="${y}" x2="${f1(xb - dir * 8)}" y2="${y}" stroke="${c}" stroke-width="2" marker-end="url(#shr-arrow-${s.name})" />
      <circle cx="${f1(xa)}" cy="${y}" r="5.5" fill="#ffffff" stroke="${c}" stroke-width="2" />
      <circle cx="${f1(xb)}" cy="${y}" r="5.5" fill="${c}" />
      ${Math.abs(xb - xa) < 26
        ? `<text x="${f1((xa + xb) / 2)}" y="${y - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${s.m}→${num(s.est)}</text>`
        : `<text x="${f1(xa)}" y="${y - 10}" text-anchor="middle" font-size="12" fill="${c}">${s.m}</text>
      <text x="${f1(xb)}" y="${y - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${num(s.est)}</text>`}`;
  }).join('');
  const base = top + schools.length * rh - 10;
  const H = base + 44;
  const svg = `${svgOpen(W, H, '4校の平均点を別々に推定した値（白丸）と、階層ベイズで推定した値（塗り）。50人のA校は70から69.3、40人のC校は52から52.7とほとんど動かず、5人のB校は75から68.3、4人のD校は45から52.5へ、全体の平均60点の側へ大きく寄る')}
    <defs>${Object.entries(colors).map(([k, c]) => `<marker id="shr-arrow-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${c}" /></marker>`).join('')}</defs>
    <text x="8" y="16" font-size="12.4" fill="${SLATE}">白丸＝学校ごとの平均　塗り＝階層ベイズ</text>
    <line x1="${f1(PX(bx, mu))}" y1="${top - 22}" x2="${f1(PX(bx, mu))}" y2="${base}" stroke="${SLATE}" stroke-dasharray="4 3" />
    ${rows}
    ${axes({ ...bx, y: base - 0, h: 0 }, [40, 50, 60, 70, 80])}
    <text x="${f1(PX(bx, mu))}" y="${base + 32}" text-anchor="middle" font-size="12.4" fill="${SLATE}">全体の平均 ${mu}</text>
  </svg>`;
  const cap = `推定値では、75点だった5人のB校が、70点だった50人のA校を下回ります。`;
  return fig(svg, cap);
}

// ============ 3.2：ランダムウォークと差分 ============
function tsDiff(): string {
  let s = 20261103;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  const n = 60;
  const e = Array.from({ length: n }, gauss);
  const y: number[] = [];
  e.forEach((v, i) => y.push((i ? y[i - 1] : 0) + v));
  const W = 350;
  const panel = (vals: number[], top: number, h: number, lo: number, hi: number, color: string, title: string, ticks: number[]) => {
    const px = (t: number) => 40 + (t / (n - 1)) * 296;
    const py = (v: number) => top + h - ((v - lo) / (hi - lo)) * h;
    const pts = vals.map((v, t) => `${f1(px(t))},${f1(py(v))}`).join(' ');
    return `<text x="8" y="${top - 8}" font-size="12.4" font-weight="700" fill="${color}">${title}</text>
      ${ticks.map((v) => `<line x1="40" y1="${f1(py(v))}" x2="336" y2="${f1(py(v))}" stroke="${v === 0 ? '#cbd5e1' : '#f1f5f9'}" /><text x="34" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
      <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" />`;
  };
  const yLo = Math.floor(Math.min(...y) / 2) * 2, yHi = Math.ceil(Math.max(...y) / 2) * 2;
  const yt = [yLo, Math.round(yLo / 2), 0];
  const svg = `${svgOpen(W, 300, '上：ランダムウォーク。平均の位置が時間とともにさまよい、定常ではない。下：その隣どうしの差。0のまわりを同じ幅で上下する定常な系列になる')}
    ${panel(y, 24, 110, yLo, yHi, INDIGO, '元の系列（ランダムウォーク）', yt)}
    ${panel(e, 172, 90, -3, 3, TEAL, '差分（隣どうしの差）＝ 誤差 ε だけ', [-3, 0, 3])}
    ${[0, 20, 40, 59].map((t) => `<text x="${f1(40 + (t / (n - 1)) * 296)}" y="280" text-anchor="middle" font-size="12" fill="${SLATE}">${t + 1}</text>`).join('')}
    <text x="188" y="296" text-anchor="middle" font-size="12" fill="${SLATE}">時点 t（乱数で作った60期）</text>
  </svg>`;
  const cap = `上は乱数で作ったランダムウォークで、時間がたつほど出発点から離れやすくなり、ばらつきが一定になりません。下は同じ系列の差分で、0のまわりを同じ幅で上下します。`;
  return fig(svg, cap);
}

// ============ 3.2：コレログラムで AR と MA を見分ける ============
function tsAcfPacf(): string {
  const phi = 0.8, th = 0.8, K = 6;
  const ks = range(1, K);
  const arAcf = ks.map((k) => phi ** k);
  const arPacf = ks.map((k) => (k === 1 ? phi : 0));
  const maAcf = ks.map((k) => (k === 1 ? th / (1 + th * th) : 0));
  const maPacf = ks.map((k) => (-((-th) ** k) * (1 - th * th)) / (1 - th ** (2 * (k + 1))));
  const W = 360, cw = 160, ch = 84;
  const cell = (vals: number[], x0: number, y0: number, color: string) => {
    const mid = y0 + ch / 2;
    const py = (v: number) => mid - v * (ch / 2);
    const bw = 14;
    const bx = (k: number) => x0 + 20 + (k - 1) * 23;
    return `<rect x="${x0}" y="${f1(py(0.2))}" width="${cw}" height="${f1(py(-0.2) - py(0.2))}" fill="#e2e8f0" fill-opacity="0.7" />
      <line x1="${x0}" y1="${mid}" x2="${x0 + cw}" y2="${mid}" stroke="${SLATE}" />
      ${vals.map((v, i) => { const k = i + 1, yTop = Math.min(py(v), mid), hgt = Math.abs(py(v) - mid);
        return `<rect x="${f1(bx(k) - bw / 2)}" y="${f1(yTop)}" width="${bw}" height="${f1(Math.max(hgt, 0.8))}" fill="${color}" fill-opacity="0.8" />
        <text x="${f1(bx(k))}" y="${y0 + ch + 13}" text-anchor="middle" font-size="11.5" fill="${SLATE}">${k}</text>`; }).join('')}
      <text x="${f1(bx(1))}" y="${f1(v0label(vals[0], py, mid))}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${color}">${f2(vals[0])}</text>`;
  };
  const v0label = (v: number, py: (v: number) => number, mid: number) => (v >= 0 ? py(v) - 3 : mid + 12);
  const xL = 40, xR = 192, yA = 44, yP = 166;
  const svg = `${svgOpen(W, 296, 'AR(1)（係数0.8）とMA(1)（係数0.8）のコレログラム。AR(1)は自己相関がゆっくり減り偏自己相関が1期で途切れる。MA(1)は自己相関が1期で途切れ偏自己相関がゆっくり減る')}
    <text x="${xL + cw / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">AR(1)　係数 0.8</text>
    <text x="${xR + cw / 2}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">MA(1)　係数 0.8</text>
    <text x="4" y="${yA - 8}" font-size="12" fill="${INK}">自己相関</text>
    <text x="4" y="${yP - 8}" font-size="12" fill="${INK}">偏自己相関</text>
    ${cell(arAcf, xL, yA, INDIGO)}${cell(maAcf, xR, yA, ROSE)}
    ${cell(arPacf, xL, yP, INDIGO)}${cell(maPacf, xR, yP, ROSE)}
    <text x="${W / 2}" y="${yP + ch + 30}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸：ラグ k　灰色の帯：±0.2（n＝100 のとき）</text>
  </svg>`;
  const cap = `理論上の値です。AR(1) の自己相関は 0.8、0.64、0.51 と0.8倍ずつ減り、偏自己相関は1期で途切れます。MA(1) は逆で、自己相関が1期（${f2(maAcf[0])}）で途切れ、偏自己相関が符号を変えながら減ります。`;
  return fig(svg, cap);
}

// ============ 3.2：状態空間モデル（ローカルレベルモデル） ============
function stateSpace(): string {
  const W = 350, H = 176;
  const xs = [70, 175, 280];
  const lab = ['t−1', 't', 't＋1'];
  const node = (x: number, y: number, txt: string, fill: string, stroke: string) =>
    `<circle cx="${x}" cy="${y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="2" /><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${txt}</text>`;
  const svg = `${svgOpen(W, H, '状態空間モデルの構造。上の段の見えない真の水準 μ が1期ずつ前の値から少し動き、各時点で下の段の観測値 y に誤差が乗って現れる')}
    <defs><marker id="ss-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <text x="6" y="22" font-size="12" fill="${INDIGO}">見えない状態</text>
    <text x="6" y="146" font-size="12" fill="${TEAL}">観測値</text>
    ${xs.map((x) => node(x, 50, 'μ', '#eef2ff', INDIGO)).join('')}
    ${xs.map((x) => node(x, 120, 'y', '#f0fdfa', TEAL)).join('')}
    ${xs.map((x, i) => `<text x="${x}" y="${H - 6}" text-anchor="middle" font-size="12" fill="${SLATE}">${lab[i]}</text>`).join('')}
    ${[0, 1].map((i) => `<line x1="${xs[i] + 23}" y1="50" x2="${xs[i + 1] - 24}" y2="50" stroke="${SLATE}" stroke-width="1.6" marker-end="url(#ss-arr)" /><text x="${(xs[i] + xs[i + 1]) / 2}" y="42" text-anchor="middle" font-size="12" fill="${INDIGO}">＋w</text>`).join('')}
    ${xs.map((x) => `<line x1="${x}" y1="73" x2="${x}" y2="96" stroke="${SLATE}" stroke-width="1.6" marker-end="url(#ss-arr)" /><text x="${x + 8}" y="89" font-size="12" fill="${TEAL}">＋v</text>`).join('')}
  </svg>`;
  const cap = `上の段の水準 μ は前の期の値に揺らぎ w を足して動き（状態方程式）、各時点の観測値 y は μ に誤差 v が乗ったものです（観測方程式）。見えるのは下の段だけです。`;
  return fig(svg, cap);
}

// ============ 3.3 節2：雨の確率が定常分布へ近づく ============
function markovConverge(): string {
  const { dr, rr } = RAIN_P, days = 6, pi = dr / (dr + 1 - rr);
  const go = (s: number) => { const v = [s]; for (let t = 1; t <= days; t++) v.push(v[t - 1] * rr + (1 - v[t - 1]) * dr); return v; };
  const rain = go(1), dry = go(0), W = 344, H = 250;
  const P = plane({ x0: 34, y0: 22, w: 296, h: 170, xMin: 0, xMax: days, yMin: 0, yMax: 1 });
  const ser = (v: number[], c: string) => `<polyline points="${v.map((p, t) => `${f1(P.X(t))},${f1(P.Y(p))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" />${v.map((p, t) => `<circle cx="${f1(P.X(t))}" cy="${f1(P.Y(p))}" r="3.4" fill="${c}" />`).join('')}`;
  const svg = `${svgOpen(W, H, `今日が雨でも降らない日でも、何日か先に雨である確率は${f3(pi)}に近づく`)}
    ${P.yTicks([0, 0.5, 1])}<line x1="34" y1="${f1(P.Y(pi))}" x2="330" y2="${f1(P.Y(pi))}" stroke="${INK}" stroke-dasharray="4 3" />
    ${halo(330, P.Y(pi) - 10, `定常分布 ${f3(pi)}`, INK, { anchor: 'end', bold: true })}
    ${ser(rain, INDIGO)}${ser(dry, '#b45309')}
    ${halo(P.X(0) + 10, P.Y(0.96), '今日が雨', INDIGO, { bold: true })}${halo(P.X(0) + 14, P.Y(0.02), '今日は降らない', '#b45309', { bold: true })}
    ${halo(P.X(1) + 8, P.Y(rain[1]) - 4, f3(rain[1]), INDIGO)}${halo(P.X(2) + 2, P.Y(rain[2]) - 10, f3(rain[2]), INDIGO)}
    ${P.xAxis(range(0, days))}${footLines(W, H, [{ s: '横軸＝何日先か、縦軸＝その日が雨である確率' }])}</svg>`;
  return fig(svg, `今日が雨なら 1 → ${[1, 2, 3].map((i) => f3(rain[i])).join(' → ')}、降らないなら 0 → ${[1, 2, 3].map((i) => f3(dry[i])).join(' → ')} と進みます。2本の差は1日ごとに ${f2(rr - dr)} 倍に縮みます。`);
}

// ============ 3.3：定常分布に近づかない2つの連鎖 ============
function markovFail(): string {
  const W = 350, H = 236;
  const node = (x: number, y: number, txt: string, c: string, fill: string) =>
    `<circle cx="${x}" cy="${y}" r="20" fill="${fill}" stroke="${c}" stroke-width="2" /><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}">${txt}</text>`;
  const loop = (x: number, y: number, side: 1 | -1) =>
    `<path d="M${x + side * 18},${y - 9} C${x + side * 46},${y - 26} ${x + side * 46},${y + 26} ${x + side * 19},${y + 9}" fill="none" stroke="${SLATE}" stroke-width="1.5" marker-end="url(#mf-arr)" /><text x="${x + side * 50}" y="${y + 4}" text-anchor="${side > 0 ? 'start' : 'end'}" font-size="12" fill="${SLATE}">1</text>`;
  const svg = `${svgOpen(W, H, '左：行き来できない2つの状態。どちらから出発したかで長期の割合が変わる。右：必ず交互に移る2つの状態。A にいる確率が1と0をくり返し、近づかない')}
    <defs><marker id="mf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    <text x="88" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">既約でない</text>
    <text x="262" y="18" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">周期 2</text>
    <line x1="175" y1="8" x2="175" y2="${H - 6}" stroke="#e2e8f0" />
    ${node(88, 60, 'A', INDIGO, '#eef2ff')}${loop(88, 60, 1)}
    ${node(88, 130, 'B', TEAL, '#f0fdfa')}${loop(88, 130, 1)}
    <text x="40" y="99" text-anchor="middle" font-size="12" fill="${SLATE}">行き来</text>
    <text x="40" y="114" text-anchor="middle" font-size="12" fill="${SLATE}">なし</text>
    ${node(222, 92, 'A', INDIGO, '#eef2ff')}${node(302, 92, 'B', TEAL, '#f0fdfa')}
    <path d="M238,80 Q262,60 286,80" fill="none" stroke="${SLATE}" stroke-width="1.5" marker-end="url(#mf-arr)" />
    <path d="M286,104 Q262,124 238,104" fill="none" stroke="${SLATE}" stroke-width="1.5" marker-end="url(#mf-arr)" />
    <text x="262" y="60" text-anchor="middle" font-size="12" fill="${SLATE}">1</text>
    <text x="262" y="134" text-anchor="middle" font-size="12" fill="${SLATE}">1</text>
    <text x="88" y="180" text-anchor="middle" font-size="12" fill="${INK}">A から出発 → ずっと A</text>
    <text x="88" y="198" text-anchor="middle" font-size="12" fill="${INK}">B から出発 → ずっと B</text>
    <text x="88" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="${ROSE}">出発点で行き先が変わる</text>
    <text x="262" y="180" text-anchor="middle" font-size="12" fill="${INK}">A にいる確率</text>
    <text x="262" y="198" text-anchor="middle" font-size="12" fill="${INK}">1, 0, 1, 0, 1, …</text>
    <text x="262" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="${ROSE}">どの値にも近づかない</text>
  </svg>`;
  const cap = `左は (1, 0) も (0, 1) も定常分布で、1つに決まりません。右の定常分布は (1/2, 1/2) ですが、A にいる確率はそこへ近づかず揺れ続けます。`;
  return fig(svg, cap);
}

// ============ 3.3：対称ランダムウォークは √t の幅で広がる ============
function randomWalkPaths(): string {
  let s = 20261104;
  const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const T = 100, K = 6;
  const paths = Array.from({ length: K }, () => { const v = [0]; for (let t = 1; t <= T; t++) v.push(v[t - 1] + (rnd() < 0.5 ? 1 : -1)); return v; });
  const W = 350, H = 250;
  const x0 = 40, x1 = 336, yT = 10, yB = 206, lim = 25;
  const px = (t: number) => x0 + (t / T) * (x1 - x0);
  const py = (v: number) => (yT + yB) / 2 - (v / lim) * ((yB - yT) / 2);
  const band = (k: number) => {
    const up = range(0, T).map((t) => `${f1(px(t))},${f1(py(k * Math.sqrt(t)))}`).join(' ');
    const dn = range(0, T).map((t) => `${f1(px(t))},${f1(py(-k * Math.sqrt(t)))}`).join(' ');
    return `<polyline points="${up}" fill="none" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="${k === 1 ? '' : '4 3'}" /><polyline points="${dn}" fill="none" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="${k === 1 ? '' : '4 3'}" />`;
  };
  const cols = [INDIGO, TEAL, AMBER, '#7c3aed', SLATE, '#0369a1'];
  const svg = `${svgOpen(W, H, '±1 ずつ動くランダムウォークを6本。散らばりは歩数 t の平方根に比例して広がり、100歩で標準偏差10')}
    ${[-20, -10, 0, 10, 20].map((v) => `<line x1="${x0}" y1="${f1(py(v))}" x2="${x1}" y2="${f1(py(v))}" stroke="${v === 0 ? '#cbd5e1' : '#f1f5f9'}" /><text x="${x0 - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${paths.map((v, i) => `<polyline points="${v.map((y, t) => `${f1(px(t))},${f1(py(y))}`).join(' ')}" fill="none" stroke="${cols[i]}" stroke-width="1.3" stroke-opacity="0.85" />`).join('')}
    ${band(1)}${band(2)}
    <line x1="${x0 + 6}" y1="${f1(py(22))}" x2="${x0 + 26}" y2="${f1(py(22))}" stroke="${ROSE}" stroke-width="1.6" /><text x="${x0 + 30}" y="${f1(py(22) + 4)}" font-size="12" font-weight="700" fill="${ROSE}">±√t（100歩で ±10）</text>
    <line x1="${x0 + 6}" y1="${f1(py(17.5))}" x2="${x0 + 26}" y2="${f1(py(17.5))}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" /><text x="${x0 + 30}" y="${f1(py(17.5) + 4)}" font-size="12" font-weight="700" fill="${ROSE}">±2√t</text>
    ${[0, 25, 50, 75, 100].map((t) => `<text x="${f1(px(t))}" y="${yB + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${(x0 + x1) / 2}" y="${H - 8}" text-anchor="middle" font-size="12" fill="${SLATE}">歩数 t（乱数で作った6本・縦軸は位置）</text>
  </svg>`;
  const cap = `100歩後の位置は、およそ3本に2本が ±10 の内側、ほとんどが ±20 の内側に入ります。100歩で100進むことはまずありません。`;
  return fig(svg, cap);
}

// ============ 3.4：フィッシャーの正確検定（行計・列計を固定した a の超幾何分布） ============
function fisherExact(): string {
  const r1 = 10, c1 = 11, n = 20, obs = 8;
  const lo = Math.max(0, r1 + c1 - n), hi = Math.min(r1, c1);
  const P = (a: number) => choose(c1, a) * choose(n - c1, r1 - a) / choose(n, r1);
  const pObs = P(obs);
  const extreme = (a: number) => P(a) <= pObs + 1e-12;
  const up = range(obs, hi).reduce((s, a) => s + P(a), 0);
  const pTwo = range(lo, hi).filter(extreme).reduce((s, a) => s + P(a), 0);
  const W = 350, H = 236;
  const x0 = 44, x1 = 336, yT = 30, yB = 180, yMax = 0.35;
  const bw = (x1 - x0) / (hi - lo + 1);
  const px = (a: number) => x0 + (a - lo + 0.5) * bw;
  const py = (v: number) => yB - (v / yMax) * (yB - yT);
  const svg = `${svgOpen(W, H, `行計と列計を固定したときの、喫煙者10人中の肺がん有の人数 a の確率。観測の8以上と、反対側の3以下を合わせて両側 p 値 ${pTwo.toFixed(3)}`)}
    ${[0, 0.1, 0.2, 0.3].map((v) => `<line x1="${x0}" y1="${f1(py(v))}" x2="${x1}" y2="${f1(py(v))}" stroke="${v === 0 ? '#cbd5e1' : '#f1f5f9'}" /><text x="${x0 - 6}" y="${f1(py(v) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${v.toFixed(1)}</text>`).join('')}
    ${range(lo, hi).map((a) => `<rect x="${f1(px(a) - bw * 0.36)}" y="${f1(py(P(a)))}" width="${f1(bw * 0.72)}" height="${f1(yB - py(P(a)))}" fill="${extreme(a) ? ROSE : INDIGO}" fill-opacity="${extreme(a) ? 0.9 : 0.35}" /><text x="${f1(px(a))}" y="${yB + 16}" text-anchor="middle" font-size="12" fill="${a === obs ? ROSE : SLATE}" font-weight="${a === obs ? 700 : 400}">${a}</text>`).join('')}
    <text x="${f1(px(obs))}" y="${f1(py(P(obs)) - 6)}" text-anchor="middle" font-size="12" fill="${ROSE}">${P(obs).toFixed(3)}</text>
    <text x="${f1(px(3))}" y="${f1(py(P(3)) - 6)}" text-anchor="middle" font-size="12" fill="${ROSE}">${P(3).toFixed(3)}</text>
    <text x="${x1}" y="18" text-anchor="end" font-size="12" font-weight="700" fill="${ROSE}">8 以上：${up.toFixed(3)}</text>
    <text x="${x0 + 4}" y="18" text-anchor="start" font-size="12" font-weight="700" fill="${ROSE}">3 以下：${(pTwo - up).toFixed(3)}</text>
    <text x="${(x0 + x1) / 2}" y="${H - 14}" text-anchor="middle" font-size="12" fill="${SLATE}">喫煙者10人中の肺がん有の人数 a（観測は 8）</text>
  </svg>`;
  const cap = `赤い棒（観測の 8 と同じかそれより起きにくい表）の確率を足した ${pTwo.toFixed(3)} が両側 p 値です。`;
  return fig(svg, cap);
}

// ============ 3.4：条件付き独立（気温で分けると関連が消える） ============
function condIndep(): string {
  // [事故あり, 事故なし]（アイスが売れた日／売れなかった日）。説明のための数字
  const strata = [
    { name: '暑い日 40日', sold: [15, 15], not: [5, 5] },
    { name: '涼しい日 40日', sold: [1, 9], not: [3, 27] },
  ];
  const all = { name: '合わせた 80日', sold: [16, 24], not: [8, 32] };
  const panels = [...strata, all];
  const rate = (c: number[]) => c[0] / (c[0] + c[1]);
  const or = (p: { sold: number[]; not: number[] }) => (p.sold[0] * p.not[1]) / (p.sold[1] * p.not[0]);
  const W = 350, H = 330, yT = 52, yB = 160, vMax = 0.6;
  const py = (v: number) => yB - (v / vMax) * (yB - yT);
  const panel = (p: typeof all, i: number) => {
    const ox = 6 + i * 116, cx = [ox + 34, ox + 80];
    const bars = [p.sold, p.not].map((c, j) => `<rect x="${cx[j] - 15}" y="${f1(py(rate(c)))}" width="30" height="${f1(yB - py(rate(c)))}" fill="${j === 0 ? AMBER : TEAL}" fill-opacity="0.85" /><text x="${cx[j]}" y="${f1(py(rate(c)) - 5)}" text-anchor="middle" font-size="12" fill="${INK}">${Math.round(rate(c) * 100)}%</text><text x="${cx[j]}" y="${yB + 16}" text-anchor="middle" font-size="12" fill="${SLATE}">${j === 0 ? '売れた' : '売れず'}</text>`).join('');
    const o = or(p);
    return `<text x="${ox + 57}" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="${i === 2 ? ROSE : INK}">${p.name}</text>
      <line x1="${ox + 10}" y1="${yB}" x2="${ox + 104}" y2="${yB}" stroke="#cbd5e1" />${bars}
      <text x="${ox + 57}" y="${yB + 36}" text-anchor="middle" font-size="12" font-weight="700" fill="${i === 2 ? ROSE : INK}">オッズ比 ${Math.abs(o - 1) < 1e-9 ? '1' : f2(o)}</text>`;
  };
  const node = (x: number, y: number, t: string) => `<rect x="${x - 34}" y="${y - 15}" width="68" height="30" rx="15" fill="#f8fafc" stroke="${INDIGO}" stroke-width="1.6" /><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${t}</text>`;
  const svg = `${svgOpen(W, H, '事故があった日の割合。暑い日も涼しい日も、アイスが売れた日と売れなかった日で同じ。合わせると売れた日のほうが高く見える。下は気温だけが両方につながるグラフ')}
    <text x="${W / 2}" y="16" text-anchor="middle" font-size="12" fill="${SLATE}">棒＝事故があった日の割合</text>
    ${panels.map(panel).join('')}
    <line x1="10" y1="214" x2="${W - 10}" y2="214" stroke="#e2e8f0" />
    <line x1="175" y1="244" x2="72" y2="282" stroke="${INDIGO}" stroke-width="1.6" /><line x1="175" y1="244" x2="278" y2="282" stroke="${INDIGO}" stroke-width="1.6" />
    <line x1="108" y1="290" x2="242" y2="290" stroke="${SLATE}" stroke-dasharray="4 4" /><text x="175" y="306" text-anchor="middle" font-size="12" fill="${SLATE}">辺なし</text>
    ${node(175, 238, '気温')}${node(72, 290, 'アイス')}${node(278, 290, '事故')}
  </svg>`;
  const cap = `どちらの気温でも事故の割合はアイスと無関係です。暑い日に「売れた日」が多いため、合わせると関連が現れます（説明のための数字）。下のグラフでは、アイスと事故の間に辺がありません。`;
  return fig(svg, cap);
}

// ============ 1.5 節1：歪度の向きと 最頻値・中央値・平均 の並び ============
function skewMeanMedian(): string {
  const W = 340, H = 316;
  const k = 3, th = 1.2, xMax = 11;
  const g = gammaPdf(k);
  const right = (x: number) => g(x / th) / th;
  const left = (x: number) => right(xMax - x);
  // 中央値は CDF を二分法で解く（形状3のガンマ）
  const cdf3 = (t: number) => 1 - Math.exp(-t) * (1 + t + (t * t) / 2);
  let lo = 0, hi = 10;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (cdf3(m) < 0.5) lo = m; else hi = m; }
  const mode = (k - 1) * th, med = lo * th, mean = k * th;
  const skew = 2 / Math.sqrt(k);
  const panel = (y0: number, fn: (x: number) => number, title: string, color: string, xs: { v: number; name: string; c: string; row: 1 | 2; anchor: string }[]) => {
    const b: Box = { x: 22, y: y0 + 22, w: 304, h: 70, xMin: 0, xMax, yMax: 0.25 };
    const base = b.y + b.h;
    const marks = xs.map((m) => {
      const px = PX(b, m.v);
      const ry = base + 18 + m.row * 16;
      const dx = m.anchor === 'end' ? -3 : m.anchor === 'start' ? 3 : 0;
      return `<line x1="${f1(px)}" y1="${f1(PY(b, fn(m.v)))}" x2="${f1(px)}" y2="${f1(ry - 11)}" stroke="${m.c}" stroke-width="1.6" stroke-dasharray="${m.row === 2 ? '' : '4 2'}" />
        <text x="${f1(px + dx)}" y="${f1(ry)}" text-anchor="${m.anchor}" font-size="12.4" font-weight="700" fill="${m.c}">${m.name} ${num(m.v)}</text>`;
    }).join('');
    return `<text x="${b.x}" y="${y0 + 12}" font-size="13.2" font-weight="700" fill="${color}">${title}</text>
      ${area(b, fn, 0, xMax, color, 0.16)}
      ${curve(b, fn, color)}
      <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" stroke-width="1" />
      ${[0, 2, 4, 6, 8, 10].map((t) => `<text x="${f1(PX(b, t))}" y="${base + 13}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
      ${marks}`;
  };
  const MODE = SLATE, MED = TEAL, MEAN = '#b45309';
  const svg = `${svgOpen(W, H, '右に裾が長い分布では最頻値・中央値・平均の順に右へ並び、左に裾が長い分布では逆に並ぶ')}
    ${panel(0, right, `右に裾が長い（歪度 +${f2(skew)}）`, INDIGO, [
      { v: mode, name: '最頻値', c: MODE, row: 1, anchor: 'end' },
      { v: med, name: '中央値', c: MED, row: 2, anchor: 'middle' },
      { v: mean, name: '平均', c: MEAN, row: 1, anchor: 'start' },
    ])}
    ${panel(158, left, `左に裾が長い（歪度 −${f2(skew)}）`, ROSE, [
      { v: xMax - mean, name: '平均', c: MEAN, row: 1, anchor: 'end' },
      { v: xMax - med, name: '中央値', c: MED, row: 2, anchor: 'middle' },
      { v: xMax - mode, name: '最頻値', c: MODE, row: 1, anchor: 'start' },
    ])}
  </svg>`;
  const cap = `くじBも、最頻値と中央値は0円、平均は100円で、平均が右の裾に引かれています。平均は長い裾の側の大きく外れた値に引っ張られ、右に裾が長いと<strong>最頻値 ＜ 中央値 ＜ 平均</strong>、左に裾が長いと逆の順になります。ただしこの並びは多くの分布で見られる目安で、歪度の符号から必ず言えるわけではありません。`;
  return fig(svg, cap);
}

// ---- 1.5b：無相関でも関係がある（Y = X²）----
function zeroCorr(): string {
  // X は 0 を中心に左右対称に並べる（-2〜2 を等間隔に21点）→ Y = X² との共分散はちょうど 0
  const xs = Array.from({ length: 21 }, (_, i) => -2 + i * 0.2);
  const ys = xs.map((x) => x * x);
  const mx = xs.reduce((s, x) => s + x, 0) / xs.length;
  const my = ys.reduce((s, y) => s + y, 0) / ys.length;
  const cxy = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
  const r = Math.abs(cxy) < 1e-12 ? 0 : cxy / Math.sqrt(xs.reduce((s, x) => s + (x - mx) ** 2, 0) * ys.reduce((s, y) => s + (y - my) ** 2, 0));
  const W = 340, H = 196;
  const L = 34, R = 326, T = 26, B = 160;
  const px = (x: number) => L + ((x + 2.2) / 4.4) * (R - L);
  const py = (y: number) => B - ((y + 0.2) / 4.4) * (B - T);
  const dots = xs.map((x, i) => `<circle cx="${f1(px(x))}" cy="${f1(py(ys[i]))}" r="3.4" fill="${INDIGO}" fill-opacity="0.85" />`).join('');
  const svg = `${svgOpen(W, H, 'Y = X² の点は放物線にのり、Y は X で決まるのに、相関係数は 0 になる')}
    <text x="${L}" y="14" font-size="13" font-weight="700" fill="${INDIGO}">Y = X²（X は 0 を中心に左右対称）　r = ${f2(r)}</text>
    <line x1="${f1(px(0))}" y1="${T}" x2="${f1(px(0))}" y2="${B}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${f1(px(0) + 4)}" y="${T + 10}" font-size="12" fill="${SLATE}">x̄</text>
    <line x1="${L}" y1="${f1(py(my))}" x2="${R}" y2="${f1(py(my))}" stroke="${SLATE}" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${R}" y="${f1(py(my) - 5)}" text-anchor="end" font-size="12" fill="${SLATE}">ȳ</text>
    <line x1="${L}" y1="${B}" x2="${R}" y2="${B}" stroke="${SLATE}" stroke-width="1" />
    <line x1="${L}" y1="${T}" x2="${L}" y2="${B}" stroke="${SLATE}" stroke-width="1" />
    ${[-2, -1, 0, 1, 2].map((t) => `<text x="${f1(px(t))}" y="${B + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    ${[0, 1, 2, 3, 4].map((t) => `<text x="${L - 6}" y="${f1(py(t) + 4)}" text-anchor="end" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    <text x="${(L + R) / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="${SLATE}">横軸 X／縦軸 Y</text>
    ${dots}
  </svg>`;
  const cap = `Y は X で完全に決まるのに、右上・左下（積が正）の点と左上・右下（積が負）の点が打ち消し合い、共分散も r も 0 になります。r が測るのは直線の関係だけです。`;
  return fig(svg, cap);
}

// ============ 1.5b 節1：相関係数の値と散布図の形（12-08 段落点検 中） ============
function corrFive(): string {
  // 同じ30点の型から、標本の相関がちょうど r になるように作る（x と z を標本で直交させて y = r x + √(1−r²) z）
  const n = 30;
  const a = normals(n, 7), b = normals(n, 29);
  const ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n;
  const ac = a.map((v) => v - ma), bc0 = b.map((v) => v - mb);
  const dot = (u: number[], v: number[]) => u.reduce((s, x, i) => s + x * v[i], 0);
  const k = dot(ac, bc0) / dot(ac, ac);
  const bc = bc0.map((v, i) => v - k * ac[i]);
  const sa = Math.sqrt(dot(ac, ac) / n), sb = Math.sqrt(dot(bc, bc) / n);
  const xs = ac.map((v) => v / sa), zs = bc.map((v) => v / sb);
  const rs = [-1, -0.5, 0, 0.5, 1];
  const W = 340, H = 132, PW = 62, GAP = (W - 5 * PW) / 4, T = 24;
  const panels = rs.map((r, j) => {
    const ys = xs.map((x, i) => r * x + Math.sqrt(1 - r * r) * zs[i]);
    const rr = dot(xs, ys) / n / Math.sqrt((dot(xs, xs) / n) * (dot(ys, ys) / n));
    const ox = j * (PW + GAP);
    const px = (v: number) => ox + 4 + ((v + 2.6) / 5.2) * (PW - 8);
    const py = (v: number) => T + PW - 4 - ((v + 2.6) / 5.2) * (PW - 8);
    const lab = (Math.abs(rr) < 1e-9 ? 0 : rr).toFixed(1).replace('-', '−').replace('.0', '');
    const col = r < 0 ? ROSE : r > 0 ? INDIGO : SLATE;
    return `<rect x="${f1(ox)}" y="${T}" width="${PW}" height="${PW}" fill="none" stroke="#cbd5e1" />
      <text x="${f1(ox + PW / 2)}" y="16" text-anchor="middle" font-size="12.4" font-weight="700" fill="${col}">r = ${lab}</text>
      ${xs.map((x, i) => `<circle cx="${f1(px(x))}" cy="${f1(py(ys[i]))}" r="2.2" fill="${col}" fill-opacity="0.8" />`).join('')}`;
  }).join('');
  const svg = `${svgOpen(W, H, '同じ30点の型で相関係数だけを変えた5枚の散布図。r＝−1 と 1 は点が1本の直線にのり、−0.5 と 0.5 は直線のまわりに散らばり、0 は右上がりも右下がりもない')}
    ${panels}
    ${footLines(W, H, [{ s: '符号＝向き（＋右上がり・−右下がり）' }, { s: '絶対値＝直線への集まり具合' }])}
  </svg>`;
  const cap = `同じ30点の型から、相関係数だけを −1、−0.5、0、0.5、1 に変えて描きました。±1 では全点が1本の直線にのり、±0.5 では直線のまわりに散らばり、0 では右上がりも右下がりも見えません。`;
  return fig(svg, cap);
}

// ============ 1.5b 節1：2X の分散は独立な2枚の2倍（くじB。12-08 段落点検 中） ============
function varTwoX(): string {
  const v = 90000, c = v; // Cov(X, X) = Var(X)
  const W = 340, H = 168, L = 10, R = 330, max = 4 * v;
  const X = (u: number) => L + (u / max) * (R - L);
  const seg = (y: number, a: number, z: number, col: string, op: number, lab: string) =>
    `<rect x="${f1(X(a))}" y="${y}" width="${f1(X(z) - X(a))}" height="26" fill="${col}" fill-opacity="${op}" stroke="#fff" stroke-width="1.5" />
     <text x="${f1((X(a) + X(z)) / 2)}" y="${y + 17.5}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${lab}</text>`;
  const svg = `${svgOpen(W, H, `独立な2枚の和は分散 ${v}＋${v}＝${2 * v}。2X は X を2回足すので、さらに 2Cov(X,X)＝${2 * c} が上乗せされ ${4 * v}`)}
    <text x="${L}" y="16" font-size="12.4" font-weight="700" fill="${INK}">独立な2枚 X₁＋X₂：分散 ${2 * v}</text>
    ${seg(22, 0, v, INDIGO, 0.3, `${v}`)}${seg(22, v, 2 * v, INDIGO, 0.3, `${v}`)}
    <text x="${L}" y="76" font-size="12.4" font-weight="700" fill="${INK}">2X＝X＋X：分散 ${4 * v}</text>
    ${seg(82, 0, v, INDIGO, 0.3, `${v}`)}${seg(82, v, 2 * v, INDIGO, 0.3, `${v}`)}${seg(82, 2 * v, 2 * v + 2 * c, AMBER, 0.55, `2Cov(X,X)＝${2 * c}`)}
    <line x1="${L}" y1="116" x2="${R}" y2="116" stroke="${SLATE}" />
    ${[0, 2 * v, 4 * v].map((t) => `<text x="${f1(X(t))}" y="130" text-anchor="${t === 0 ? 'start' : t === max ? 'end' : 'middle'}" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    ${footLines(W, H, [{ s: '橙＝共分散の上乗せ（独立なら 0）', color: '#b45309' }])}
  </svg>`;
  const cap = `上：独立な2枚は分散を足すだけで ${2 * v}（標準偏差 約${Math.round(Math.sqrt(2 * v))}円）。下：2X は同じ X を2回足すので、Cov(X, X) ＝ Var(X) ＝ ${v} の2倍が上乗せされ ${4 * v}（標準偏差 ${Math.sqrt(4 * v)}円）になります。`;
  return fig(svg, cap);
}

// ============ 1.5b 節1：独立と無相関の関係（包含。12-08 段落点検 低） ============
function indepUncorr(): string {
  const W = 340, H = 176;
  const svg = `${svgOpen(W, H, '大きな円が無相関（共分散0、E[XY]＝E[X]E[Y]）、その中の小さな円が独立（同時分布が周辺分布の積）。Y＝X² は大きな円の中で小さな円の外にある。同時分布が多変量正規なら2つが一致する')}
    <ellipse cx="170" cy="78" rx="160" ry="66" fill="${INDIGO}" fill-opacity="0.08" stroke="${INDIGO}" stroke-width="1.6" />
    <text x="170" y="30" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">無相関（Cov＝0、r＝0）</text>
    <text x="170" y="46" text-anchor="middle" font-size="12" fill="${INDIGO}">E[XY]＝E[X]E[Y]</text>
    <ellipse cx="112" cy="88" rx="74" ry="38" fill="${TEAL}" fill-opacity="0.14" stroke="${TEAL}" stroke-width="1.6" />
    <text x="112" y="86" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">独立</text>
    <text x="112" y="103" text-anchor="middle" font-size="12" fill="${TEAL}">同時分布＝周辺の積</text>
    <circle cx="246" cy="92" r="4" fill="${ROSE}" />
    <text x="246" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="${ROSE}">Y＝X²</text>
    <text x="246" y="110" text-anchor="middle" font-size="12" fill="${ROSE}">無相関だが</text>
    <text x="246" y="125" text-anchor="middle" font-size="12" fill="${ROSE}">独立でない</text>
    ${footLines(W, H, [{ s: '同時分布が多変量正規なら2つが一致する' }])}
  </svg>`;
  const cap = `独立は無相関の一部です。上の Y ＝ X² は大きな円の中、小さな円の外にあります。`;
  return fig(svg, cap);
}

// ============ 1.5b 節2：擬似相関の因果の向き（気温→アイス、気温→溺死。12-08 段落点検 高） ============
function confounder(): string {
  const s = partialCorrStats();
  const W = 340, H = 196;
  const box = (cx: number, cy: number, w: number, t1: string, t2: string, col: string) =>
    `<rect x="${cx - w / 2}" y="${cy - 20}" width="${w}" height="40" rx="6" fill="${col}" fill-opacity="0.1" stroke="${col}" stroke-width="1.6" />
     <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${col}">${t1}</text>
     <text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="12" fill="${INK}">${t2}</text>`;
  const zx = 170, zy = 32, xx = 66, yx = 274, by = 132;
  const svg = `${svgOpen(W, H, `気温Zからアイスの売上Xと溺死者数Yへ矢印が出る。XとYの間は矢印のない点線で、見かけの相関${f2(s.rXY)}。Zの影響を除くと${f2(s.pr)}`)}
    <defs><marker id="cf-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${INK}" /></marker></defs>
    ${box(zx, zy, 128, 'Z 気温', '共通の原因', AMBER)}
    ${box(xx, by, 118, 'X アイスの売上', '', INDIGO)}
    ${box(yx, by, 118, 'Y 溺死者数', '', INDIGO)}
    <line x1="${zx - 40}" y1="${zy + 20}" x2="${xx + 18}" y2="${by - 22}" stroke="${INK}" stroke-width="1.8" marker-end="url(#cf-ar)" />
    <line x1="${zx + 40}" y1="${zy + 20}" x2="${yx - 18}" y2="${by - 22}" stroke="${INK}" stroke-width="1.8" marker-end="url(#cf-ar)" />
    ${halo(100, 80, `r ＝ ${f2(s.rXZ)}`, INK, { size: 12, anchor: 'end' })}
    ${halo(240, 80, `r ＝ ${f2(s.rYZ)}`, INK, { size: 12 })}
    <line x1="${xx + 60}" y1="${by}" x2="${yx - 60}" y2="${by}" stroke="${ROSE}" stroke-width="1.8" stroke-dasharray="5 4" />
    <text x="170" y="${by - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${ROSE}">矢印なし</text>
    <text x="170" y="${by + 16}" text-anchor="middle" font-size="12" fill="${ROSE}">r＝${f2(s.rXY)}</text>
    ${footLines(W, H, [{ s: `X と Y の相関 ${f2(s.rXY)} は Z を通って生まれる` }, { s: `Z の影響を除くと ${f2(s.pr)}（下の図の④）`, color: ROSE }])}
  </svg>`;
  const cap = `気温（Z）が上がると、アイスが売れ、水辺に行く人も増えます。矢印は Z から出るだけで、X と Y の間にはありません（点線は相関があるというだけ）。`;
  return fig(svg, cap);
}

// ============ 1.5b 節3：全期待値の法則＝グループ平均の重み付き平均（12-08 段落点検 中） ============
function totalMean(): string {
  const g = [{ name: '女性', y: 'y＝女性', p: 0.4, m: 157, c: ROSE }, { name: '男性', y: 'y＝男性', p: 0.6, m: 170, c: INDIGO }];
  const all = g.reduce((s, k) => s + k.p * k.m, 0);
  const W = 340, H = 178, L = 24, R = 316, a = 150, z = 176, base = 112;
  const X = (v: number) => L + ((v - a) / (z - a)) * (R - L);
  const svg = `${svgOpen(W, H, `E[X|Y＝女性]＝157、E[X|Y＝男性]＝170。重さ0.4と0.6のおもりを数直線にのせると、つり合う点が全体の平均${all.toFixed(1)}`)}
    ${g.map((k, i) => `<text x="${f1(X(k.m))}" y="16" text-anchor="middle" font-size="12" fill="${k.c}">${k.y}</text>
      <text x="${f1(X(k.m))}" y="31" text-anchor="middle" font-size="12" font-weight="700" fill="${k.c}">E[X|Y]＝${k.m}</text>
      <line x1="${f1(X(k.m))}" y1="36" x2="${f1(X(k.m))}" y2="${base - k.p * 90 - 4}" stroke="${k.c}" stroke-width="1.2" stroke-dasharray="3 3" />
      <rect x="${f1(X(k.m) - 13)}" y="${f1(base - k.p * 90)}" width="26" height="${f1(k.p * 90)}" fill="${k.c}" fill-opacity="0.35" stroke="${k.c}" />
      <text x="${f1(X(k.m) + (i ? 17 : -17))}" y="${f1(base - k.p * 45 + 4)}" text-anchor="${i ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${k.c}">比率 ${k.p}</text>`).join('')}
    <line x1="${L}" y1="${base}" x2="${R}" y2="${base}" stroke="${INK}" stroke-width="2" />
    <path d="M${f1(X(all))},${base + 2} l-9,15 h18 z" fill="${AMBER}" />
    ${[150, 155, 160, 165, 170, 175].map((t) => `<text x="${f1(X(t))}" y="${base + 30}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    ${footLines(W, H, [{ s: `支点＝全体の平均 170×0.6＋157×0.4＝${all.toFixed(1)}`, color: '#b45309' }])}
  </svg>`;
  const cap = `y ごとの平均 170 と 157 に、比率 0.6 と 0.4 のおもりをのせました。つり合う支点 ${all.toFixed(1)} が全体の平均で、比率の大きい男性の 170 寄りになります。`;
  return fig(svg, cap);
}

// ---- 1.5b：全分散の法則（身長の例：男性 60%・平均170・分散36、女性 40%・平均157・分散25）----
function totalVariance(): string {
  const g = [
    { name: '男性', p: 0.6, m: 170, v: 36, c: INDIGO },
    { name: '女性', p: 0.4, m: 157, v: 25, c: ROSE },
  ];
  const mAll = g.reduce((s, k) => s + k.p * k.m, 0);
  const within = g.reduce((s, k) => s + k.p * k.v, 0);
  const between = g.reduce((s, k) => s + k.p * (k.m - mAll) ** 2, 0);
  const W = 340, H = 262;
  const b: Box = { x: 18, y: 40, w: 304, h: 130, xMin: 135, xMax: 190, yMax: 0.042 };
  const base = b.y + b.h;
  const mix = (x: number) => g.reduce((s, k) => s + k.p * normPdf(x, k.m, Math.sqrt(k.v)), 0);
  const parts = g.map((k) => {
    const fn = (x: number) => k.p * normPdf(x, k.m, Math.sqrt(k.v));
    return `${area(b, fn, b.xMin, b.xMax, k.c, 0.16)}${curve(b, fn, k.c)}`;
  }).join('');
  // 群内：各群の平均 ±σ の横棒（山の上）／群間：各群の平均から全体平均への矢印（軸の下）
  const sd = g.map((k, i) => {
    const s = Math.sqrt(k.v);
    const y = PY(b, k.p * normPdf(k.m + s, k.m, s)) - 2;
    const x0 = PX(b, k.m - s), x1 = PX(b, k.m + s);
    const lx = i === 0 ? x1 + 4 : x0 - 4;
    return `<line x1="${f1(x0)}" y1="${f1(y)}" x2="${f1(x1)}" y2="${f1(y)}" stroke="${k.c}" stroke-width="2.4" />
      <text x="${f1(lx)}" y="${f1(y + 4)}" text-anchor="${i === 0 ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${k.c}">${k.name} σ²=${k.v}</text>`;
  }).join('');
  const arrows = g.map((k, i) => {
    const y = base + 30 + i * 18;
    const xa = PX(b, k.m), xb = PX(b, mAll);
    const d = k.m - mAll;
    const tip = xb + (xa < xb ? -1 : 1) * 0;
    return `<line x1="${f1(xa)}" y1="${f1(y)}" x2="${f1(tip)}" y2="${f1(y)}" stroke="${k.c}" stroke-width="2" />
      <circle cx="${f1(xa)}" cy="${f1(y)}" r="3" fill="${k.c}" />
      <text x="${f1(i === 0 ? xa + 6 : xa - 6)}" y="${f1(y + 4)}" text-anchor="${i === 0 ? 'start' : 'end'}" font-size="12" font-weight="700" fill="${k.c}">差 ${d > 0 ? '+' : '−'}${num(Math.abs(d))}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '男性と女性の身長の分布を比率で重ねた図。グループ内のばらつきは各山の幅、グループ間のばらつきは各グループの平均と全体平均の差')}
    <text x="${b.x}" y="14" font-size="13" font-weight="700" fill="${INK}">身長（cm）：山の面積＝比率</text>
    ${parts}
    ${curve(b, mix, INK, b.xMin, b.xMax, 1.4, '4 3')}
    ${sd}
    <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" stroke-width="1" />
    ${[140, 150, 160, 170, 180, 190].map((t) => `<text x="${f1(PX(b, t))}" y="${base + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${t}</text>`).join('')}
    ${g.map((k) => `<line x1="${f1(PX(b, k.m))}" y1="${f1(PY(b, k.p * normPdf(k.m, k.m, Math.sqrt(k.v))))}" x2="${f1(PX(b, k.m))}" y2="${f1(base + 30 + (k === g[0] ? 0 : 18))}" stroke="${k.c}" stroke-width="1" stroke-dasharray="3 2" />`).join('')}
    <line x1="${f1(PX(b, mAll))}" y1="${b.y}" x2="${f1(PX(b, mAll))}" y2="${base + 54}" stroke="${INK}" stroke-width="1.6" />
    <text x="${b.x + b.w}" y="14" text-anchor="end" font-size="12" font-weight="700" fill="${INK}">黒線＝全体平均 ${num(mAll)}</text>
    ${arrows}
    <text x="${b.x}" y="${H - 6}" font-size="12" fill="${SLATE}">点線＝全員を合わせた分布</text>
  </svg>`;
  const cap = `山の幅（横棒は平均±σ）がグループ内のばらつき、各グループの平均と全体平均の差がグループ間のばらつきです。数は下の表で計算します。`;
  return fig(svg, cap);
}

// ============ 1.4b：2つのくじ（12-04 書き直し。設計書 specs/1.4b-mean-variance.spec.md） ============
// くじA：0円と200円が半々。くじB：0円が9割、1000円が1割。どちらも期待値100円
const LOT_A = { xs: [0, 200], ps: [0.5, 0.5] };
const LOT_B = { xs: [0, 1000], ps: [0.9, 0.1] };
const lotMean = (l: { xs: number[]; ps: number[] }) => l.xs.reduce((a, x, i) => a + x * l.ps[i], 0);
const lotVar = (l: { xs: number[]; ps: number[] }) => { const m = lotMean(l); return l.xs.reduce((a, x, i) => a + (x - m) ** 2 * l.ps[i], 0); };
const yen = (x: number) => Math.round(x).toLocaleString('en-US');

// 1枚の棒グラフ（金額の棒を確率の高さで立て、支点の三角を期待値に置く）
function lotPanel(b: Box, l: { xs: number[]; ps: number[] }, color: string, name: string, ticks: number[], barW = 0.04) {
  const m = lotMean(l);
  const w = (PX(b, b.xMin + (b.xMax - b.xMin) * barW) - PX(b, b.xMin));
  const base = b.y + b.h;
  const rects = l.xs.map((x, i) => {
    const y = PY(b, l.ps[i]);
    return `<rect x="${f1(PX(b, x) - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(base - y)}" fill="${color}" fill-opacity="0.8" />
      <text x="${f1(PX(b, x) + (PX(b, x) > b.x + b.w - 40 ? -w / 2 - 4 : w / 2 + 4))}" y="${f1(Math.min(y + 12, base - 4))}" text-anchor="${PX(b, x) > b.x + b.w - 40 ? 'end' : 'start'}" font-size="12.4" fill="${color}">${l.ps[i] === 0.5 ? '1/2' : l.ps[i] === 0.9 ? '9/10' : l.ps[i] === 0.1 ? '1/10' : l.ps[i]}</text>`;
  }).join('');
  const tx = PX(b, m);
  return `${axes(b, ticks)}
    <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${INK}" stroke-width="3" />
    ${rects}
    <polygon points="${f1(tx)},${base + 2} ${f1(tx - 9)},${base + 16} ${f1(tx + 9)},${base + 16}" fill="${ROSE}" />
    <text x="${b.x}" y="${b.y - 6}" font-size="13.2" font-weight="700" fill="${color}">${name}</text>`;
}

function evBalance(): string {
  const W = 340, H = 300;
  const ticks = [0, 200, 400, 600, 800, 1000];
  const bA: Box = { x: 24, y: 28, w: 300, h: 70, xMin: 0, xMax: 1000, yMax: 1 };
  const bB: Box = { x: 24, y: 160, w: 300, h: 70, xMin: 0, xMax: 1000, yMax: 1 };
  const svg = `${svgOpen(W, H, 'くじAとくじBの賞金の分布。どちらも100円の位置で釣り合う')}
    ${lotPanel(bA, LOT_A, INDIGO, 'くじA', ticks)}
    ${lotPanel(bB, LOT_B, AMBER, 'くじB', ticks)}
    ${halo(PX(bA, 100) + 12, bA.y + bA.h + 34, `支点 ＝ 期待値 ${yen(lotMean(LOT_A))}円`, ROSE, { bold: true })}
    ${halo(PX(bB, 100) + 12, bB.y + bB.h + 34, `支点 ＝ 期待値 ${yen(lotMean(LOT_B))}円`, ROSE, { bold: true })}
    ${footLines(W, H, [{ s: '横軸 ＝ 賞金（円）　棒の高さ ＝ 確率' }])}
  </svg>`;
  const cap = `棒の高さ（確率）をおもりの重さとみて、横軸の板に載せました。期待値は、この板が釣り合う支点の位置です。くじBは1000円のおもりが軽くても支点から遠いので、0円の重いおもりと100円の所で釣り合います。2つのくじは同じ所で釣り合いますが、おもりの広がり方がまったく違います。`;
  return fig(svg, cap);
}

function varSquares(): string {
  const W = 340, H = 220;
  const m = lotMean(LOT_B);
  const parts = LOT_B.xs.map((x, i) => (x - m) ** 2 * LOT_B.ps[i]);
  const total = parts.reduce((a, b) => a + b, 0);
  // 上：数直線上のずれ
  const b: Box = { x: 24, y: 40, w: 300, h: 10, xMin: 0, xMax: 1000, yMax: 1 };
  const base = b.y + b.h;
  const arrow = (x: number, color: string, label: string, up: number) => `
    <line x1="${f1(PX(b, m))}" y1="${base - up}" x2="${f1(PX(b, x))}" y2="${base - up}" stroke="${color}" stroke-width="2.5" />
    <polygon points="${f1(PX(b, x))},${base - up} ${f1(PX(b, x) + (x > m ? -7 : 7))},${base - up - 4} ${f1(PX(b, x) + (x > m ? -7 : 7))},${base - up + 4}" fill="${color}" />
    ${halo((PX(b, m) + PX(b, x)) / 2, base - up - 7, label, color, { anchor: 'middle', bold: true })}`;
  // 下：寄与の帯（合計が分散）
  const y0 = 126, bh = 34, x0 = 24, bw = 300;
  const w0 = (parts[0] / total) * bw, w1 = (parts[1] / total) * bw;
  const svg = `${svgOpen(W, H, 'くじBのずれの二乗の平均。1000円が出たときのずれが分散の9割を占める')}
    ${axes(b, [0, 200, 400, 600, 800, 1000])}
    <circle cx="${f1(PX(b, m))}" cy="${base}" r="4" fill="${ROSE}" />
    ${arrow(0, INDIGO, '−100', 8)}
    ${arrow(1000, AMBER, `+${yen(1000 - m)}`, 8)}
    ${halo(b.x, base + 32, '赤い点 ＝ 期待値 100円。矢印 ＝ そこからのずれ', ROSE)}
    <text x="${x0}" y="${y0 - 10}" font-size="12.4" fill="${INK}">ずれの二乗 × 確率（足すと分散）</text>
    <rect x="${x0}" y="${y0}" width="${f1(w0)}" height="${bh}" fill="${INDIGO}" fill-opacity="0.8" />
    <rect x="${f1(x0 + w0)}" y="${y0}" width="${f1(w1)}" height="${bh}" fill="${AMBER}" fill-opacity="0.8" />
    ${halo(x0 + w0 + w1 / 2, y0 + 22, `900² × 1/10 ＝ ${yen(parts[1])}`, INK, { anchor: 'middle', bold: true })}
    ${halo(x0, y0 + bh + 18, `(−100)² × 9/10 ＝ ${yen(parts[0])}`, INDIGO)}
    ${footLines(W, H, [{ s: `分散 ＝ ${yen(parts[0])} ＋ ${yen(parts[1])} ＝ ${yen(total)}`, color: INK }])}
  </svg>`;
  const cap = `くじBで、期待値100円からのずれを矢印で示しました。ずれは9割の確率で −100、1割の確率で +900 です。二乗すると大きなずれほど強く効くので、1割しか出ない1000円が、分散 ${yen(total)} のうち ${yen(parts[1])}（${Math.round((parts[1] / total) * 100)}%）を作ります。`;
  return fig(svg, cap);
}

function sumVsDouble(): string {
  const W = 340, H = 310;
  const ticks = [0, 500, 1000, 1500, 2000];
  const two = { xs: [0, 1000, 2000], ps: [0.81, 0.18, 0.01] };
  const dbl = { xs: [0, 2000], ps: [0.9, 0.1] };
  const bT: Box = { x: 24, y: 30, w: 300, h: 70, xMin: 0, xMax: 2000, yMax: 1 };
  const bD: Box = { x: 24, y: 168, w: 300, h: 70, xMin: 0, xMax: 2000, yMax: 1 };
  const panel = (bx: Box, l: { xs: number[]; ps: number[] }, color: string, name: string) => {
    const w = PX(bx, 70) - PX(bx, 0), base = bx.y + bx.h;
    return `${axes(bx, ticks)}
      ${l.xs.map((x, i) => { const y = PY(bx, Math.max(l.ps[i], 0.03)); return `<rect x="${f1(PX(bx, x) - w / 2)}" y="${f1(y)}" width="${f1(w)}" height="${f1(base - y)}" fill="${color}" fill-opacity="0.8" />
        <text x="${f1(PX(bx, x) + (x === 2000 ? -w / 2 - 4 : w / 2 + 4))}" y="${f1(Math.min(y + 12, base - 4))}" text-anchor="${x === 2000 ? 'end' : 'start'}" font-size="12.4" fill="${color}">${Math.round(l.ps[i] * 100)}%</text>`; }).join('')}
      <text x="${bx.x}" y="${bx.y - 8}" font-size="13.2" font-weight="700" fill="${color}">${name}</text>`;
  };
  const sdT = Math.sqrt(2 * lotVar(LOT_B)), sdD = Math.sqrt(4 * lotVar(LOT_B));
  const svg = `${svgOpen(W, H, 'くじBを2枚買う場合と、1枚の賞金を2倍にする場合の分布')}
    ${panel(bT, two, TEAL, `2枚買う X₁＋X₂（標準偏差 ${yen(sdT)}円）`)}
    ${panel(bD, dbl, AMBER, `賞金を2倍 2X（標準偏差 ${yen(sdD)}円）`)}
    ${footLines(W, H, [{ s: '横軸 ＝ 受け取る賞金（円）　どちらも期待値 200円' }])}
  </svg>`;
  const cap = `上はくじBを2枚（当たりは1枚ずつ独立に決まる）、下は1枚の賞金を2倍にしたものです。どちらも期待値は200円です。2倍は結果をそのまま2倍に引き伸ばすので、0円か2000円かの両極端しかありません。2枚では、1枚だけ当たる真ん中の1000円が18%で出て、両方当たる2000円は1%に減ります。真ん中の値が出るぶん、両端に振れにくくなります。`;
  return fig(svg, cap);
}

// ============ 1.5 節2・3：くじBのずれを2乗・3乗・4乗した寄与（12-05 設計書 specs/1.5-dist-features.spec.md） ============
function momentContrib(): string {
  const W = 340, H = 330;
  const m = lotMean(LOT_B), sd = Math.sqrt(lotVar(LOT_B));
  const zs = LOT_B.xs.map((x) => (x - m) / sd);
  const x0 = 46, unit = 30; // 0 の位置と、1 あたりの幅
  const fmt = (v: number) => (Math.abs(v) < 0.05 ? (v < 0 ? '−' : '') + Math.abs(v).toFixed(3) : (v < 0 ? '−' : '') + Math.abs(v).toFixed(1));
  const rows = [
    { k: 2, title: '2乗 z² × 確率', sum: '足すと 1（分散を σ² で割った値）' },
    { k: 3, title: '3乗 z³ × 確率', sum: '' },
    { k: 4, title: '4乗 z⁴ × 確率', sum: '' },
  ];
  const parts = rows.map((r, j) => {
    const y0 = 30 + j * 92;
    const v = zs.map((z, i) => z ** r.k * LOT_B.ps[i]);
    const tot = v[0] + v[1];
    const label = r.k === 2 ? r.sum : r.k === 3 ? `足すと 歪度 ${f2(tot)}` : `足すと 尖度 ${f2(tot)}`;
    const bar = (val: number, y: number, color: string) => {
      const w = Math.max(Math.abs(val) * unit, 1.5);
      const x = val < 0 ? x0 - w : x0;
      return `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="16" fill="${color}" fill-opacity="0.85" />
        ${halo(val < 0 ? x0 + 6 : x0 + w + 5, y + 13, fmt(val), color, { bold: true })}`;
    };
    return `<text x="8" y="${y0}" font-size="13.2" font-weight="700" fill="${INK}">${r.title}</text>
      <text x="${x0}" y="${y0 + 64}" font-size="12.4" fill="${ROSE}" font-weight="700">→ ${label}</text>
      <line x1="${x0}" y1="${y0 + 6}" x2="${x0}" y2="${y0 + 50}" stroke="${SLATE}" stroke-width="1" />
      ${bar(v[0], y0 + 10, INDIGO)}
      ${bar(v[1], y0 + 30, AMBER)}`;
  }).join('');
  const svg = `${svgOpen(W, H, 'くじBのずれ z を2乗、3乗、4乗して確率を掛けた値。次数を上げるほど1000円の寄与が大きくなる')}
    ${parts}
    ${footLines(W, H, [
      { s: '青 ＝ 0円（z ＝ −1/3、確率 9/10）', color: INDIGO },
      { s: '橙 ＝ 1000円（z ＝ 3、確率 1/10）', color: '#b45309' },
    ])}
  </svg>`;
  const v3 = zs.map((z, i) => z ** 3 * LOT_B.ps[i]), v4 = zs.map((z, i) => z ** 4 * LOT_B.ps[i]);
  const cap = `2乗では1000円の寄与が9割ですが、3乗では0円の ${fmt(v3[0])} に対して1000円が ${fmt(v3[1])} で、ほぼ全部を作ります。4乗では ${fmt(v4[1])} まで膨らみます。次数を上げるほど、遠くに外れた値が結果を決めます。`;
  return fig(svg, cap);
}

// ============ 0.3 節1：1から n までの和＝階段2つで長方形（n = 6） ============
function sumStairs(): string {
  const W = 344, H = 262;
  const n = 6, c = 24, x0 = 40, y0 = 22;
  let cells = '';
  for (let k = 1; k <= n; k++) {
    for (let j = 0; j < n + 1; j++) {
      const isLow = j < k;
      const x = x0 + (k - 1) * c, y = y0 + (n - j) * c;
      cells += `<rect x="${x}" y="${y}" width="${c - 2}" height="${c - 2}" fill="${isLow ? TEAL : AMBER}" fill-opacity="${isLow ? 0.75 : 0.3}" />`;
    }
  }
  const base = y0 + (n + 1) * c;
  const ticks = range(1, n).map((k) => `<text x="${x0 + (k - 1) * c + (c - 2) / 2}" y="${base + 14}" text-anchor="middle" font-size="12" fill="${SLATE}">${k}</text>`).join('');
  const tx = x0 + n * c + 14;
  const svg = `${svgOpen(W, H, '1から6までの高さの緑の階段と、それを逆さにした橙の階段を合わせると、横6・縦7の長方形になる。42の半分で21')}
    ${cells}${ticks}
    ${halo(tx, y0 + 30, '緑：1 + 2 + … + 6', TEAL, { bold: true })}
    ${halo(tx, y0 + 50, '橙：同じ階段を逆さに', '#b45309', { bold: true })}
    ${halo(tx, y0 + 86, '合わせると', INK)}
    ${halo(tx, y0 + 106, '横 6 × 縦 7 ＝ 42', INK, { bold: true })}
    ${halo(tx, y0 + 142, '緑はその半分', TEAL)}
    ${halo(tx, y0 + 162, `6 × 7 ÷ 2 ＝ ${(n * (n + 1)) / 2}`, TEAL, { bold: true })}
    ${footLines(W, H, [{ s: '横軸＝k（列の高さが k）' }])}
  </svg>`;
  const cap = `1 + 2 + … + 6 の階段（緑）に、同じ階段を逆さにして重ねる（橙）と、横6・縦7の長方形になります。緑はその半分なので 6 × 7 ÷ 2 = 21 です。`;
  return fig(svg, cap);
}

// ============ 0.3 節2：等比級数＝残りの1/6ずつを埋めていく帯（幾何分布の確率の合計） ============
function sumGeo(): string {
  const W = 344, H = 210;
  const x0 = 22, w = 300, y = 40, h = 34;
  const p = 1 / 6;
  let seg = '', acc = 0;
  for (let k = 1; k <= 30; k++) {
    const pk = (1 - p) ** (k - 1) * p;
    seg += `<rect x="${f1(x0 + acc * w)}" y="${y}" width="${f1(pk * w)}" height="${h}" fill="${k % 2 ? TEAL : INDIGO}" fill-opacity="${k % 2 ? 0.7 : 0.45}" stroke="#fff" stroke-width="0.6" />`;
    acc += pk;
  }
  const cum = (k: number) => 1 - (1 - p) ** k;
  const marks = [1, 2, 3, 6, 12].map((k, i) => {
    const X = x0 + cum(k) * w;
    const yy = y + h + 18 + (i % 2) * 30;
    return `<line x1="${f1(X)}" y1="${y + h}" x2="${f1(X)}" y2="${yy - 12}" stroke="${INK}" stroke-width="1" />${halo(X, yy, `${k}回目まで`, INK, { anchor: 'middle', size: 11.2 })}${halo(X, yy + 14, cum(k).toFixed(3), INK, { anchor: 'middle', bold: true, size: 11.2 })}`;
  }).join('');
  const svg = `${svgOpen(W, H, '長さ1の帯を、残りの1/6ずつ順に埋めていく。1回目まで0.167、2回目まで0.306、3回目まで0.421、6回目まで0.665、12回目まで0.888で、1を超えずに1に近づく')}
    <rect x="${x0}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${SLATE}" stroke-dasharray="4 3" />
    ${seg}${marks}
    ${halo(x0, y - 10, '0', SLATE)}${halo(x0 + w, y - 10, '1（確率の合計）', SLATE, { anchor: 'end' })}
    ${footLines(W, H, [{ s: '1つの区切り＝k 回目に初めて6が出る確率' }])}
  </svg>`;
  const cap = `長さ1の帯を、1回目の確率 1/6、2回目の確率 (5/6)(1/6)、…と順に埋めました。どの回も「まだ埋まっていない残り」の 1/6 を埋めるので、1を超えることはなく、残り (5/6)<sup>k</sup> は0に近づきます。`;
  return fig(svg, cap);
}

// ============ 0.3 節3：e^2 の級数の途中までの和（×e^−2 でポアソン分布の確率の合計） ============
function sumExp(): string {
  const W = 344, H = 280;
  const P = plane({ x0: 40, y0: 30, w: 270, h: 170, xMin: -0.5, xMax: 8.5, yMin: 0, yMax: 8 });
  let s = 0, fact = 1;
  const parts: number[] = [];
  for (let k = 0; k <= 8; k++) { if (k > 0) fact *= k; s += 2 ** k / fact; parts.push(s); }
  const bw = (P.X(1) - P.X(0)) * 0.7;
  const barsS = parts.map((v, k) => `<rect x="${f1(P.X(k) - bw / 2)}" y="${f1(P.Y(v))}" width="${f1(bw)}" height="${f1(P.Y(0) - P.Y(v))}" fill="${INDIGO}" fill-opacity="0.7" />`).join('');
  const labs = parts.slice(0, 4).map((v, k) => halo(P.X(k), P.Y(v) - 5, k === 3 ? '6.33' : num(v), INDIGO, { anchor: 'middle', bold: true, size: 11.6 })).join('') + `<text x="${f1(P.X(4))}" y="${f1(P.Y(7) + 16)}" text-anchor="middle" font-size="11.6" font-weight="700" fill="#fff">7</text>`;
  const e2 = Math.exp(2);
  const svg = `${svgOpen(W, H, '2^k/k! を k=0 から順に足した和は 1、3、5、6.33、7 と増え、e^2 ≈ 7.39 に近づく。e^-2 を掛けるとポアソン分布の確率の合計で、1に近づく')}
    ${P.yTicks([0, 2, 4, 6, 8])}
    ${barsS}${labs}
    <line x1="${P.X(-0.5)}" y1="${f1(P.Y(e2))}" x2="${P.X(8.5)}" y2="${f1(P.Y(e2))}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5 3" />
    ${halo(P.X(8.4), P.Y(e2) - 8, `e² ≈ ${f2(e2)}`, ROSE, { bold: true, anchor: 'end' })}
    ${[0.25, 0.5, 0.75, 1].map((q) => `<text x="${P.X(8.5) + 4}" y="${f1(P.Y(e2 * q) + 4)}" font-size="12" fill="${ROSE}">${q}</text>`).join('')}
    ${halo(P.X(8.5) + 2, P.Y(0) + 15, '×e⁻²', ROSE, { bold: true, size: 11.6 })}
    ${P.xAxis(range(0, 8))}
    ${footLines(W, H, [{ s: '横軸＝最後の項の k／左＝ここまでの和' }, { s: '右（赤）＝e⁻² を掛けた確率の合計', color: ROSE }])}
  </svg>`;
  const cap = `ポアソン分布のページの λ = 2 に合わせ、x = 2 の級数を k = 0 の項から順に足した和です。k = 4 までで7、k = 8 までで7.387と、e<sup>2</sup> ≈ 7.389 に近づきます。右の赤い目盛りは e<sup>−2</sup> を掛けた値で、確率を0件から順に足した合計が1に近づきます。`;
  return fig(svg, cap);
}

// ============ 0.3 節4：log(1+x) と接線 y = x ============
function sumTangent(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 44, y0: 26, w: 280, h: 180, xMin: -0.6, xMax: 0.6, yMin: -0.8, yMax: 0.6 });
  const lg = (x: number) => Math.log(1 + x);
  const svg = `${svgOpen(W, H, 'log(1+x) の曲線と、x=0 での接線 y=x。x=−0.1（n=20）では −0.105 と −0.1 でほぼ重なり、x=−0.4（n=5）では −0.511 と −0.4 で離れる')}
    ${P.yTicks([-0.5, 0, 0.5])}
    <line x1="${f1(P.X(0))}" y1="26" x2="${f1(P.X(0))}" y2="206" stroke="${SLATE}" stroke-opacity="0.5" />
    ${P.line((x) => x, TEAL, 2, -0.6, 0.6, '6 4')}
    ${P.line(lg, INDIGO, 2.4, -0.55, 0.6)}
    <circle cx="${f1(P.X(0))}" cy="${f1(P.Y(0))}" r="3.8" fill="${TEAL}" />
    <circle cx="${f1(P.X(-0.1))}" cy="${f1(P.Y(lg(-0.1)))}" r="3.4" fill="${INK}" />
    <line x1="${f1(P.X(-0.4))}" y1="${f1(P.Y(lg(-0.4)))}" x2="${f1(P.X(-0.4))}" y2="${f1(P.Y(-0.4))}" stroke="${ROSE}" stroke-width="2.4" />
    ${halo(P.X(0.03), P.Y(0) + 16, '接点 x ＝ 0', TEAL, { bold: true })}
    ${halo(P.X(-0.58), P.Y(0.2), `n ＝ 20：x ＝ −0.1 で ${lg(-0.1).toFixed(3)}`, INK, { bold: true })}
    ${halo(P.X(-0.37), P.Y(lg(-0.4)) + 8, `n ＝ 5：x ＝ −0.4 で ${lg(-0.4).toFixed(3)}`, ROSE, { bold: true })}
    ${halo(P.X(0.58), P.Y(0.56), '接線 y ＝ x', TEAL, { bold: true, anchor: 'end' })}
    ${halo(P.X(0.58), P.Y(lg(0.55)) + 22, 'log(1 + x)', INDIGO, { bold: true, anchor: 'end' })}
    ${P.xAxis([-0.4, -0.2, 0, 0.2, 0.4])}
    ${footLines(W, H, [{ s: '横軸＝x（x ＝ −2/n）／縦軸＝値' }])}
  </svg>`;
  const cap = `紫の log(1 + x) と、x = 0 での接線（緑の点線 y = x）です。λ = 2 では x = −2/n で、n = 20 の x = −0.1 ではほとんど重なり、n = 5 の x = −0.4 では赤の線の分（約0.11）離れます。n が大きいほど x は0に近づき、接線で置き換えたときの差は小さくなります。`;
  return fig(svg, cap);
}

// ============ 0.3 節4：(1 − 2/n)^n が e^−2 に近づく ============
function sumLimit(): string {
  const W = 344, H = 250;
  const ns = [5, 10, 20, 50, 100, 1000];
  const B = { x0: 48, y0: 26, w: 270, h: 160 };
  const P = plane({ ...B, xMin: -0.5, xMax: ns.length - 0.5, yMin: 0.06, yMax: 0.15 });
  const v = (n: number) => (1 - 2 / n) ** n;
  const e = Math.exp(-2);
  const pts = ns.map((n, i) => `<circle cx="${f1(P.X(i))}" cy="${f1(P.Y(v(n)))}" r="4" fill="${INDIGO}" />${halo(P.X(i), P.Y(v(n)) + (i < 3 ? -9 : 18), v(n).toFixed(3), INDIGO, { anchor: 'middle', bold: true, size: 11.6 })}`).join('');
  const svg = `${svgOpen(W, H, '(1−2/n)^n の値。n=5で0.078、10で0.107、20で0.122、50で0.130、100で0.133、1000で0.135と、e^-2=0.135に下から近づく')}
    ${P.yTicks([0.08, 0.1, 0.12, 0.14])}
    <line x1="${B.x0}" y1="${f1(P.Y(e))}" x2="${B.x0 + B.w}" y2="${f1(P.Y(e))}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5 3" />
    ${halo(P.X(0), P.Y(e) - 7, `e⁻² ＝ ${e.toFixed(4)}`, ROSE, { bold: true })}
    <polyline points="${ns.map((n, i) => `${f1(P.X(i))},${f1(P.Y(v(n)))}`).join(' ')}" fill="none" stroke="${INDIGO}" stroke-opacity="0.4" />
    ${pts}
    <line x1="${B.x0}" y1="${B.y0 + B.h}" x2="${B.x0 + B.w}" y2="${B.y0 + B.h}" stroke="${SLATE}" />
    ${ns.map((n, i) => `<text x="${f1(P.X(i))}" y="${B.y0 + B.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${n}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝区間の数 n（間隔は等しくない）' }])}
  </svg>`;
  const cap = `1時間を n 個の区間に分け、各区間で電話が来る確率を 2/n としたとき、どの区間でも来ない確率 (1 − 2/n)<sup>n</sup> です。n = 1000 で0.1351になり、e<sup>−2</sup> = 0.1353 との差は0.0003まで縮みます。`;
  return fig(svg, cap);
}

// ============ 0.3 節5：デルタ法＝p̂ の揺れの幅が接線で 4.76 倍に（対数オッズ） ============
function serDelta(): string {
  const W = 344, H = 290;
  const B = { x0: 48, y0: 24, w: 276, h: 200 };
  const P = plane({ ...B, xMin: 0.6, xMax: 0.8, yMin: 0.3, yMax: 1.45 });
  const g = (p: number) => Math.log(p / (1 - p));
  const s = 1 / 0.21, se = Math.sqrt(0.21 / 100);
  const a = 0.7 - se, b = 0.7 + se;
  const ta = g(0.7) - s * se, tb = g(0.7) + s * se;
  const base = B.y0 + B.h;
  const svg = `${svgOpen(W, H, '対数オッズの曲線と p=0.7 での接線。横軸の p̂±標準誤差 0.654〜0.746（幅0.092）が、接線で縦軸の 0.629〜1.065（幅0.44）に写る')}
    ${P.yTicks([0.4, 0.6, 0.8, 1, 1.2, 1.4])}
    <rect x="${f1(P.X(a))}" y="${B.y0}" width="${f1(P.X(b) - P.X(a))}" height="${B.h}" fill="${TEAL}" fill-opacity="0.1" />
    <rect x="${B.x0}" y="${f1(P.Y(tb))}" width="${B.w}" height="${f1(P.Y(ta) - P.Y(tb))}" fill="${ROSE}" fill-opacity="0.08" />
    ${P.line(g, INDIGO, 2.2)}
    ${P.line((p) => g(0.7) + s * (p - 0.7), TEAL, 2, 0.6, 0.8, '6 4')}
    <circle cx="${f1(P.X(0.7))}" cy="${f1(P.Y(g(0.7)))}" r="3.8" fill="${INK}" />
    <line x1="${f1(P.X(a))}" y1="${base}" x2="${f1(P.X(b))}" y2="${base}" stroke="${TEAL}" stroke-width="5" />
    <line x1="${B.x0}" y1="${f1(P.Y(ta))}" x2="${B.x0}" y2="${f1(P.Y(tb))}" stroke="${ROSE}" stroke-width="5" />
    ${halo(P.X(0.7) + 6, P.Y(g(0.7)) + 16, '(0.7, 0.847)', INK, { bold: true })}
    ${halo(P.X(0.7), base - 8, 'p̂ ± 標準誤差：幅 0.092', TEAL, { bold: true, anchor: 'middle' })}
    ${halo(B.x0 + 6, P.Y(tb) - 6, '幅 0.092 × 4.76 ＝ 0.44', ROSE, { bold: true })}
    ${halo(P.X(0.605), P.Y(1.38), '紫＝対数オッズの曲線', INDIGO, { bold: true })}
    ${halo(P.X(0.605), P.Y(1.24), '緑の点線＝接線（傾き 4.76）', TEAL, { bold: true })}
    ${P.xAxis([0.6, 0.65, 0.7, 0.75, 0.8])}
    ${footLines(W, H, [{ s: '横軸＝表の確率 p／縦軸＝log{p/(1−p)}' }])}
  </svg>`;
  const cap = `100回中70回表の p̂ = 0.7 が標準誤差1つ分（0.046）ずれる幅（緑）を、p = 0.7 での接線で縦軸に写すと、幅は 4.76 倍の 0.44（赤）になります。曲線で写した 0.637〜1.076 とも、ほぼ同じ幅です。`;
  return fig(svg, cap);
}

// ============ 1.4b 節1：連続型の期待値＝密度の板が釣り合う点（f(x) = 3x²） ============
function evBalanceCont(): string {
  const W = 340, H = 270;
  const B = { x0: 40, y0: 24, w: 280, h: 160 };
  const P = plane({ ...B, xMin: 0, xMax: 1, yMin: 0, yMax: 3.2 });
  const f = (x: number) => 3 * x * x;
  const pts: string[] = [`${f1(P.X(0))},${f1(P.Y(0))}`];
  for (let i = 0; i <= 80; i++) { const x = i / 80; pts.push(`${f1(P.X(x))},${f1(P.Y(f(x)))}`); }
  pts.push(`${f1(P.X(1))},${f1(P.Y(0))}`);
  const base = B.y0 + B.h, tx = P.X(0.75);
  const svg = `${svgOpen(W, H, '密度 f(x)=3x² の下の面積をおもりとみると、x=3/4 の支点で釣り合う。区間の真ん中 1/2 より右')}
    ${P.yTicks([0, 1, 2, 3])}
    <polygon points="${pts.join(' ')}" fill="${INDIGO}" fill-opacity="0.22" stroke="none" />
    ${P.line(f, INDIGO, 2.2)}
    <line x1="${B.x0}" y1="${base}" x2="${B.x0 + B.w}" y2="${base}" stroke="${INK}" stroke-width="3" />
    <line x1="${f1(P.X(0.5))}" y1="${B.y0 + 20}" x2="${f1(P.X(0.5))}" y2="${base}" stroke="${SLATE}" stroke-width="1.4" stroke-dasharray="5 3" />
    ${halo(P.X(0.5) - 4, B.y0 + 34, '区間の真ん中 1/2', SLATE, { anchor: 'end' })}
    <polygon points="${f1(tx)},${base + 2} ${f1(tx - 9)},${base + 16} ${f1(tx + 9)},${base + 16}" fill="${ROSE}" />
    ${halo(tx, base + 32, '支点 ＝ E[X] ＝ 3/4', ROSE, { bold: true, anchor: 'middle' })}
    ${halo(P.X(0.97), P.Y(1.1), 'f(x) ＝ 3x²', INDIGO, { bold: true, anchor: 'end' })}
    ${[0, 0.25, 0.5, 0.75, 1].map((v) => `<text x="${f1(P.X(v))}" y="${base + 50}" text-anchor="middle" font-size="12" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝x／縦軸＝密度（塗った面積が重さ）' }])}
  </svg>`;
  const cap = `密度の下の面積（全部で1）を、板に載せたおもりとみました。右ほど重いので、板は区間の真ん中 1/2 ではなく、3/4 の支点で釣り合います。この支点が期待値です。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：区間と検定は同じ幅4.29を使う ============
function tTestCi(): string {
  const W = 344, H = 182, h = 2.262 * 6 / Math.sqrt(10);
  const P = plane({ x0: 16, y0: 30, w: 314, h: 96, xMin: -6, xMax: 12, yMin: 0, yMax: 1 });
  const rows = [
    { c: SLATE, a: -h, z: h, m: 0, y: 0.78, s: `検定：0 の両側 ±${f2(h)} の外なら棄却`, pt: 5, pc: ROSE, ps: 'x̄ = 5' },
    { c: TEAL, a: 5 - h, z: 5 + h, m: 5, y: 0.22, s: `区間：5 の両側 ±${f2(h)} ＝ [${f2(5 - h)}, ${f2(5 + h)}]`, pt: 0, pc: INK, ps: '0' },
  ];
  const svg = `${svgOpen(W, H, `検定は0を中心に±${f2(h)}の範囲の外にx̄=5があるので棄却。区間は5を中心に±${f2(h)}で、0を含まない。同じ幅なので同じ判断になる`)}
    ${rows.map((r) => `<line x1="${f1(P.X(r.a))}" y1="${f1(P.Y(r.y))}" x2="${f1(P.X(r.z))}" y2="${f1(P.Y(r.y))}" stroke="${r.c}" stroke-width="5" stroke-linecap="round" stroke-opacity="0.75" />
      <line x1="${f1(P.X(r.m))}" y1="${f1(P.Y(r.y) - 7)}" x2="${f1(P.X(r.m))}" y2="${f1(P.Y(r.y) + 7)}" stroke="${r.c}" stroke-width="2" />
      <circle cx="${f1(P.X(r.pt))}" cy="${f1(P.Y(r.y))}" r="4.5" fill="#fff" stroke="${r.pc}" stroke-width="2.2" />
      ${halo(P.X(r.pt) + (r.pt > 0 ? 8 : -8), P.Y(r.y) + 18, r.ps, r.pc, { anchor: r.pt > 0 ? 'start' : 'end', bold: true })}
      ${halo(P.X(3), P.Y(r.y) - 12, r.s, r.c, { anchor: 'middle', bold: true })}`).join('')}
    ${P.xAxis([-6, -3, 0, 3, 6, 9, 12])}
    ${footLines(W, H, [{ s: '横軸＝下がった量（mmHg）。幅 4.29 ＝ 2.262 × 6/√10' }])}
  </svg>`;
  const cap = `上は検定で、0 から 4.29 より遠い所に x̄ = 5 があるので棄却します。下は区間で、5 から 4.29 の範囲に 0 が入りません。同じ幅で、中心と点を入れ替えただけです。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：両側と片側の棄却域とP値（t(9)、t=2.64） ============
function tTestSides(): string {
  const W = 344, H = 318, t = 2.64, f = tPdf(9);
  const panel = (y: number, two: boolean) => {
    const b: Box = { x: 14, y, w: 316, h: 96, xMin: -4, xMax: 4, yMax: 0.42 };
    const c = two ? 2.262 : 1.833;
    return `${two ? area(b, f, -4, -c, ROSE, 0.22) : ''}${area(b, f, c, 4, ROSE, 0.22)}
      ${two ? area(b, f, -4, -t, ROSE, 0.75) : ''}${area(b, f, t, 4, ROSE, 0.75)}
      ${curve(b, f, INDIGO)}
      <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
      ${(two ? [-c, c] : [c]).map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 36}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="2 2" /><text x="${f1(PX(b, x))}" y="${b.y + b.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${x < 0 ? '−' + -x : x}</text>`).join('')}
      <line x1="${f1(PX(b, t))}" y1="${b.y + 10}" x2="${f1(PX(b, t))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.6" />
      ${halo(PX(b, t) + 4, b.y + 20, 't = 2.64', ROSE, { bold: true })}`;
  };
  const svg = `${svgOpen(W, H, '自由度9の t 分布。両側検定は棄却域が±2.262の外、P値は|t|が2.64以上の左右の面積で0.027。片側検定は棄却域が1.833より右、P値は2.64より右の面積だけで0.014')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">両側（左右に 2.5% ずつ）：P ＝ 0.027</text>
    ${panel(26, true)}
    <text x="4" y="176" font-size="12.4" font-weight="700" fill="${INK}">片側（5% をすべて右に）：P ＝ 0.014</text>
    ${panel(186, false)}
    ${footLines(W, H, [{ s: '薄い赤＝棄却域、濃い赤＝P値の面積（両側は左右の合計）' }])}
  </svg>`;
  const cap = `片側では右の裾だけに5%を置くので、境が 2.262 から 1.833 に下がり、P値も右の裾だけの 0.014 になります。向きはデータを見る前に決めておきます。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：同じ10人の前と後。別々の群として見るか、差をとるか ============
const BP_BEFORE = [155, 114, 163, 146, 154, 162, 164, 150, 139, 157];
const BP_AFTER = [160, 115, 164, 144, 148, 156, 155, 140, 128, 144];
function pairedSlope(): string {
  const W = 344, H = 452;
  const d = BP_BEFORE.map((v, i) => v - BP_AFTER[i]);
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const sd = (a: number[]) => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)); };
  const tInd = (mean(BP_BEFORE) - mean(BP_AFTER)) / Math.sqrt(sd(BP_BEFORE) ** 2 / 10 + sd(BP_AFTER) ** 2 / 10);
  const tPair = mean(d) / (sd(d) / Math.sqrt(10));
  const SY = { y0: 30, h: 150 }, GY = { y0: 220, x0: 50 }, DY = { y0: 352, h: 40 };
  const S = plane({ x0: 70, y0: 30, w: 200, h: 150, xMin: 0, xMax: 1, yMin: 110, yMax: 170 });
  const G = plane({ x0: 50, y0: 220, w: 280, h: 70, xMin: 110, xMax: 170, yMin: 0, yMax: 1 });
  const D = plane({ x0: 50, y0: 352, w: 280, h: 40, xMin: -25, xMax: 35, yMin: 0, yMax: 1 });
  const dots = (P: typeof G, vals: number[], y: number, c: string) => { const seen: Record<number, number> = {}; return vals.map((v) => { const k = (seen[v] = (seen[v] || 0) + 1) - 1; return `<circle cx="${f1(P.X(v))}" cy="${f1(y - k * 9)}" r="4" fill="${c}" fill-opacity="0.75" />`; }).join(''); };
  const svg = `${svgOpen(W, H, `10人の前と後の血圧。線の高さは114から164まで違うが、多くの線は右下がり。前と後を別々の群として並べると大きく重なり t=${f2(tInd)}。1人ごとの差は−5から13に集まり t=${f2(tPair)}`)}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">10人の前と後（1本の線が1人）</text>
    ${S.yTicks([110, 130, 150, 170])}
    ${BP_BEFORE.map((v, i) => `<line x1="${f1(S.X(0.12))}" y1="${f1(S.Y(v))}" x2="${f1(S.X(0.88))}" y2="${f1(S.Y(BP_AFTER[i]))}" stroke="${d[i] > 0 ? INDIGO : SLATE}" stroke-width="1.6" stroke-opacity="0.8" /><circle cx="${f1(S.X(0.12))}" cy="${f1(S.Y(v))}" r="3" fill="${INDIGO}" /><circle cx="${f1(S.X(0.88))}" cy="${f1(S.Y(BP_AFTER[i]))}" r="3" fill="${AMBER}" />`).join('')}
    <text x="${f1(S.X(0.12))}" y="${SY.y0 + SY.h + 16}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">前</text>
    <text x="${f1(S.X(0.88))}" y="${SY.y0 + SY.h + 16}" text-anchor="middle" font-size="12.4" fill="${AMBER}">後</text>
    <text x="4" y="${GY.y0 - 6}" font-size="12.4" font-weight="700" fill="${INK}">別々の群として並べる：t = ${f2(tInd)}</text>
    <text x="${GY.x0 - 6}" y="${GY.y0 + 30}" text-anchor="end" font-size="12.4" fill="${INDIGO}">前</text>${dots(G, BP_BEFORE, GY.y0 + 26, INDIGO)}
    <text x="${GY.x0 - 6}" y="${GY.y0 + 62}" text-anchor="end" font-size="12.4" fill="${AMBER}">後</text>${dots(G, BP_AFTER, GY.y0 + 58, AMBER)}
    ${G.xAxis([110, 120, 130, 140, 150, 160, 170])}
    <text x="4" y="${DY.y0 - 14}" font-size="12.4" font-weight="700" fill="${INK}">1人ごとの差（前 − 後）：t = ${f2(tPair)}</text>
    <line x1="${f1(D.X(0))}" y1="${DY.y0 - 4}" x2="${f1(D.X(0))}" y2="${DY.y0 + DY.h}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3" />
    ${dots(D, d, DY.y0 + 30, TEAL)}
    <line x1="${f1(D.X(mean(d)))}" y1="${DY.y0 + 16}" x2="${f1(D.X(mean(d)))}" y2="${DY.y0 + DY.h}" stroke="${TEAL}" stroke-width="2.4" />
    ${D.xAxis([-25, -15, -5, 5, 15, 25, 35])}
    ${footLines(W, H, [{ s: '単位 mmHg。中段と下段は同じ縮尺（60 mmHg 分）' }])}
  </svg>`;
  const cap = `中段では前と後の点が114〜164に広がり、平均の差5は散らばりに埋もれます。下段の差は−5〜13にまとまり、0から離れます。差をとると、人による高さの違いが消えるからです。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：差の分散は 225.6＋225.6−415.2＝36、そこから t まで ============
function pairedVarT(): string {
  const W = 344, H = 222;
  const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
  const mb = mean(BP_BEFORE), ma = mean(BP_AFTER);
  const v1 = BP_BEFORE.reduce((s, v) => s + (v - mb) ** 2, 0) / 9, v2 = BP_AFTER.reduce((s, v) => s + (v - ma) ** 2, 0) / 9;
  const cov = BP_BEFORE.reduce((s, v, i) => s + (v - mb) * (BP_AFTER[i] - ma), 0) / 9, vd = v1 + v2 - 2 * cov;
  const P = plane({ x0: 96, y0: 40, w: 236, h: 80, xMin: 0, xMax: 460, yMin: 0, yMax: 1 });
  const y1 = 44, y2 = 88;
  const seI = Math.sqrt((v1 + v2) / 10), seD = Math.sqrt(vd / 10);
  const svg = `${svgOpen(W, H, `分散の内訳。別々の群とみなすと前${f1(v1)}と後${f1(v2)}の和${f1(v1 + v2)}。差をとると共分散の2倍${f1(2 * cov)}が引かれ、${f1(vd)}だけが残る`)}
    <text x="${P.X(0) - 6}" y="${y1 + 13}" text-anchor="end" font-size="12.4" fill="${INK}">別々の群</text>
    <rect x="${P.X(0)}" y="${y1}" width="${f1(P.X(v1) - P.X(0))}" height="18" fill="${INDIGO}" fill-opacity="0.6" />
    <rect x="${f1(P.X(v1))}" y="${y1}" width="${f1(P.X(v1 + v2) - P.X(v1))}" height="18" fill="${AMBER}" fill-opacity="0.6" />
    ${halo(P.X(v1 / 2), y1 - 5, `前 ${f1(v1)}`, INDIGO, { anchor: 'middle', bold: true })}${halo(P.X(v1 + v2 / 2), y1 - 5, `後 ${f1(v2)}`, AMBER, { anchor: 'middle', bold: true })}
    <text x="${P.X(0) - 6}" y="${y2 + 13}" text-anchor="end" font-size="12.4" fill="${INK}">差をとる</text>
    <rect x="${f1(P.X(vd))}" y="${y2}" width="${f1(P.X(v1 + v2) - P.X(vd))}" height="18" fill="none" stroke="${SLATE}" stroke-dasharray="4 3" />
    <rect x="${P.X(0)}" y="${y2}" width="${f1(P.X(vd) - P.X(0))}" height="18" fill="${TEAL}" />
    ${halo(P.X(250), y2 + 13, `−2Cov ＝ −${f1(2 * cov)}`, SLATE, { anchor: 'middle', bold: true })}
    ${halo(P.X(0), y2 + 34, `残るのは ${f1(vd)}（差の標準偏差 ${f1(Math.sqrt(vd))} の2乗）`, TEAL, { anchor: 'start', bold: true })}
    ${halo(4, 164, `別々：${f1(v1 + v2)}÷10→√→SE ${f2(seI)}→t＝5÷${f2(seI)}＝${f2(5 / seI)}`, AMBER, { size: 12 })}
    ${halo(4, 184, `差：${f1(vd)}÷10→√→SE ${f2(seD)}→t＝5÷${f2(seD)}＝${f2(5 / seD)}`, TEAL, { size: 12 })}
    ${footLines(W, H, [{ s: '棒の長さ＝分散（mmHg²）' }])}
  </svg>`;
  const cap = `前の高い人は後も高いので、前と後は強く連動します（相関 ${(cov / Math.sqrt(v1 * v2)).toFixed(2)}）。共分散の2倍が分散の和の9割以上を打ち消し、標準誤差が約3.5分の1になります。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：下がった量の内訳。差をとると薬以外の分が消える ============
function placeboBlocks(): string {
  const W = 344, H = 168;
  const P = plane({ x0: 84, y0: 30, w: 220, h: 80, xMin: 0, xMax: 6, yMin: 0, yMax: 1 });
  const rows = [{ s: '新薬', y: 34, parts: [{ v: 1, c: SLATE, t: '薬以外 1' }, { v: 4, c: INDIGO, t: '薬の効果 4' }] }, { s: 'プラセボ', y: 78, parts: [{ v: 1, c: SLATE, t: '薬以外 1' }] }];
  const svg = `${svgOpen(W, H, '新薬群の下がった量5は、時間の経過や思い込みなど薬以外の分1と、薬の効果4に分かれる。プラセボ群の1は薬以外の分だけ。差の4が薬の効果')}
    <text x="4" y="16" font-size="12.4" font-weight="700" fill="${INK}">下がった量の平均（mmHg）の内訳</text>
    ${rows.map((r) => { let x0 = 0; return `<text x="${P.X(0) - 6}" y="${r.y + 18}" text-anchor="end" font-size="12.4" fill="${INK}">${r.s}</text>${r.parts.map((p) => { const s = `<rect x="${f1(P.X(x0))}" y="${r.y}" width="${f1(P.X(x0 + p.v) - P.X(x0))}" height="26" fill="${p.c}" fill-opacity="0.55" stroke="#fff" />`; const lab = p.v >= 3 ? halo(P.X(x0 + p.v / 2), r.y + 18, p.t, INK, { anchor: 'middle', bold: true }) : ''; x0 += p.v; return s + lab; }).join('')}`; }).join('')}
    <line x1="${f1(P.X(1))}" y1="28" x2="${f1(P.X(1))}" y2="112" stroke="${ROSE}" stroke-dasharray="3 3" />
    ${halo(P.X(1) + 6, 96, '← 時間の経過・思い込み', SLATE, { size: 12 })}
    ${P.xAxis([0, 1, 2, 3, 4, 5, 6])}
  </svg>`;
  const cap = `前後の比較だけでは、新薬群の5のうち、どこまでが薬の効果か分かりません。同じ時期にプラセボを飲んだ群の1を「薬以外の分」の見積もりにして引くと、差の4が薬の効果の見積もりになります。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：各10人と各30人。人数で SE が縮み、t が境を越える ============
function tTestTwoN(): string {
  const W = 344, H = 312;
  const rows = [{ k: 18, c: tUpper025(18), t: 4 / (Math.sqrt(30.5) * Math.sqrt(0.2)), s: '各10人', y: 26 }, { k: 58, c: tUpper025(58), t: 4 / (Math.sqrt(30.5) * Math.sqrt(2 / 30)), s: '各30人', y: 176 }];
  const svg = `${svgOpen(W, H, `各10人では自由度18、境は±${rows[0].c.toFixed(3)}で、t=${f2(rows[0].t)}は内側。各30人では自由度58、境は±${rows[1].c.toFixed(3)}で、t=${f2(rows[1].t)}は外側`)}
    ${rows.map((r) => { const b: Box = { x: 14, y: r.y, w: 316, h: 96, xMin: -4, xMax: 4, yMax: 0.42 }, f = tPdf(r.k), se = 4 / r.t, out = r.t > r.c;
      return `<text x="4" y="${r.y - 10}" font-size="12.4" font-weight="700" fill="${INK}">${r.s}：SE ${f2(se)}、t ＝ 4 ÷ ${f2(se)} ＝ ${f2(r.t)}</text>
      ${area(b, f, -4, -r.c, ROSE, 0.35)}${area(b, f, r.c, 4, ROSE, 0.35)}${curve(b, f, INDIGO)}
      <line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${SLATE}" />
      ${[-r.c, r.c].map((x) => `<line x1="${f1(PX(b, x))}" y1="${b.y + 40}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${SLATE}" stroke-dasharray="2 2" /><text x="${f1(PX(b, x))}" y="${b.y + b.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${x < 0 ? '−' : ''}${Math.abs(x).toFixed(3)}</text>`).join('')}
      <line x1="${f1(PX(b, r.t))}" y1="${b.y + 8}" x2="${f1(PX(b, r.t))}" y2="${b.y + b.h}" stroke="${out ? ROSE : INDIGO}" stroke-width="2" />
      ${halo(PX(b, r.t) + 4, b.y + 18, `t = ${f2(r.t)}`, out ? ROSE : INDIGO, { bold: true })}${halo(PX(b, r.t) + 4, b.y + 34, out ? '棄却' : '棄却しない', out ? ROSE : INDIGO, { bold: true })}`; }).join('')}
    ${footLines(W, H, [{ s: '赤＝両側5%の棄却域（各10人は自由度18、各30人は58）' }])}
  </svg>`;
  const cap = `差4と標準偏差は同じままです。人数が3倍になると標準誤差が 1/√3 に縮み、t が境の外へ出ます。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：10人ずつと、5人・15人。SE² の内訳 ============
function welchSe(): string {
  const W = 344, H = 344;
  const mk = (n1: number, n2: number, v1: number, v2: number, diff: number) => {
    const sp = ((n1 - 1) * v1 + (n2 - 1) * v2) / (n1 + n2 - 2);
    const nu = (v1 / n1 + v2 / n2) ** 2 / ((v1 / n1) ** 2 / (n1 - 1) + (v2 / n2) ** 2 / (n2 - 1));
    return [
      { s: 'ウェルチ', a: v1 / n1, b: v2 / n2, c: tUpper025(nu), k: `自由度${f1(nu)}` },
      { s: 'プール', a: sp / n1, b: sp / n2, c: tUpper025(n1 + n2 - 2), k: `自由度${n1 + n2 - 2}` },
    ].map((r) => ({ ...r, se: Math.sqrt(r.a + r.b) })).map((r) => ({ ...r, t: diff / r.se }));
  };
  const groups = [
    { t: '新薬5人（s＝10）・プラセボ15人（s＝4）、差7', y: 16, rows: mk(5, 15, 100, 16, 7) },
    { t: '第3節の10人ずつ（s＝6・5、差4）：同じになる', y: 166, rows: mk(10, 10, 36, 25, 4) },
  ];
  const P = plane({ x0: 70, y0: 0, w: 262, h: 296, xMin: 0, xMax: 22, yMin: 0, yMax: 1 });
  const w5 = groups[0].rows;
  const svg = `${svgOpen(W, H, `差の標準誤差の2乗の内訳。10人ずつならウェルチもプールも合計6.1で SE 2.47、t 1.62。新薬5人・プラセボ15人では、ウェルチは20と1.07で SE ${f2(w5[0].se)}、t ${f2(w5[0].t)}。プールは新薬を${f2(w5[1].a)}と小さく見積もり SE ${f2(w5[1].se)}、t ${f2(w5[1].t)}`)}
    ${groups.map((g) => `<text x="4" y="${g.y}" font-size="12.4" font-weight="700" fill="${INK}">${g.t}</text>
    ${g.rows.map((r, i) => { const y = g.y + 12 + i * 60; const rej = r.t > r.c; return `<text x="${P.X(0) - 6}" y="${y + 13}" text-anchor="end" font-size="12.4" fill="${INK}">${r.s}</text>
      <rect x="${P.X(0)}" y="${y}" width="${f1(P.X(r.a) - P.X(0))}" height="18" fill="${INDIGO}" fill-opacity="0.6" />
      <rect x="${f1(P.X(r.a))}" y="${y}" width="${f1(P.X(r.a + r.b) - P.X(r.a))}" height="18" fill="${AMBER}" fill-opacity="0.75" />
      ${halo(P.X(r.a + r.b) + 4 > 250 ? P.X(0) + 4 : P.X(r.a + r.b) + 4, y + 13, `${f2(r.a)}＋${f2(r.b)}`, INK, { bold: true })}
      ${halo(P.X(0), y + 36, `SE ${f2(r.se)}、t ${f2(r.t)} ${rej ? '>' : '<'} ${r.c.toFixed(2)}（${r.k}）→ ${rej ? '棄却' : '棄却せず'}`, rej ? ROSE : INDIGO, { bold: true, size: 12 })}`; }).join('')}`).join('')}
    ${P.xAxis([0, 5, 10, 15, 20])}
    ${footLines(W, H, [{ s: '青＝新薬の平均の分散、橙＝プラセボの平均の分散' }])}
  </svg>`;
  const cap = `人数が違うと、プールは人数の多いプラセボの小さな分散に引かれ、新薬の平均の揺れ 20 を ${f2(w5[1].a)} と小さく見積もって、t が大きく出ます。人数が同じ下段では、まとめても分けても合計は同じです。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：本当は差が無いときに棄却する割合（20万回の模擬） ============
function welchAlpha(): string {
  const W = 344, H = 286;
  // log2(σ1²/σ2²) ごとの棄却率（%）：[プール 5人・15人, ウェルチ 5人・15人, プール 10人・10人, 等分散の F 検定（5%）で選ぶ 5人・15人]。種7・20万回
  const D: [number, number, number, number, number][] = [[-4, 0.4, 5.0, 6.1, 4.1], [-3.5, 0.5, 4.8, 6.1, 3.6], [-3, 0.6, 4.8, 5.8, 3.1], [-2.5, 0.7, 4.8, 5.6, 2.8], [-2, 1.0, 4.8, 5.5, 2.6], [-1.5, 1.5, 5.0, 5.3, 2.7], [-1, 2.3, 5.2, 5.1, 3.1], [-0.5, 3.4, 5.3, 5.0, 3.9], [0, 4.9, 5.3, 5.0, 5.2], [0.5, 7.1, 5.6, 4.9, 7.0], [1, 9.8, 5.6, 5.2, 8.8], [1.5, 12.7, 5.7, 5.2, 10.3], [2, 15.9, 5.7, 5.4, 11.0], [2.5, 18.6, 5.5, 5.6, 10.3], [3, 21.5, 5.5, 5.9, 9.2], [3.5, 23.6, 5.4, 6.0, 7.9], [4, 25.7, 5.4, 6.0, 6.9]];
  const PB = { x0: 40, y0: 40, h: 170 };
  const P = plane({ x0: 40, y0: 40, w: 290, h: 170, xMin: -4, xMax: 4, yMin: 0, yMax: 28 });
  const poly = (j: number, c: string, dash = '') => `<polyline points="${D.map((r) => `${f1(P.X(r[0]))},${f1(P.Y(r[j]))}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const xm = Math.log2(6.25);
  const svg = `${svgOpen(W, H, '本当は差が無いときに棄却する割合。新薬5人・プラセボ15人のプールは、新薬の分散が大きいほど5%を超え、分散の比6.25で約19.5%、16で約26%。ウェルチは5%前後。等分散の検定で選ぶと6.25で約10.2%。人数が同じ10人ずつならプールも5〜6%')}
    ${P.yTicks([0, 5, 10, 15, 20, 25])}
    <line x1="${P.X(-4)}" y1="${f1(P.Y(5))}" x2="${P.X(4)}" y2="${f1(P.Y(5))}" stroke="${ROSE}" stroke-dasharray="4 3" />
    ${poly(1, AMBER)}${poly(3, AMBER, '5 4')}${poly(4, ROSE)}${poly(2, INDIGO)}
    <circle cx="${f1(P.X(xm))}" cy="${f1(P.Y(19.5))}" r="4" fill="${AMBER}" />
    ${halo(P.X(xm) - 6, P.Y(19.5) - 8, '10²/4² ＝ 6.25：約19.5%', AMBER, { anchor: 'end', bold: true })}
    ${halo(P.X(2), P.Y(25), 'プール（5人・15人）', AMBER, { anchor: 'end', bold: true, size: 12 })}
    ${halo(P.X(-4), P.Y(10.6), 'ウェルチ（5人・15人）', INDIGO, { bold: true, size: 12 })}
    ${halo(P.X(-4), P.Y(13.6), 'プール（10人・10人）', AMBER, { size: 12 })}
    ${halo(P.X(-4), P.Y(16.6), '検定で選ぶ（5人・15人）', ROSE, { bold: true, size: 12 })}
    <circle cx="${f1(P.X(xm))}" cy="${f1(P.Y(10.2))}" r="4" fill="${ROSE}" />${halo(P.X(xm) + 6, P.Y(10.2) - 6, '約10.2%', ROSE, { bold: true })}
    <line x1="${P.X(-4)}" y1="${PB.y0 + PB.h}" x2="${P.X(4)}" y2="${PB.y0 + PB.h}" stroke="${SLATE}" />
    ${[[-4, '1/16'], [-2, '1/4'], [0, '1'], [2, '4'], [4, '16']].map(([v, s]) => `<text x="${f1(P.X(v as number))}" y="${PB.y0 + PB.h + 15}" text-anchor="middle" font-size="12" fill="${SLATE}">${s}</text>`).join('')}
    <text x="${PB.x0}" y="${PB.y0 - 10}" font-size="12.4" fill="${SLATE}">棄却する割合（%）</text>
    ${footLines(W, H, [{ s: '横軸＝新薬の分散 ÷ プラセボの分散' }, { s: '赤の点線＝有意水準5%。差が無いデータで20万回' }])}
  </svg>`;
  const cap = `人数が違うと、プールは少ない側の分散が大きいほど5%を大きく超え、小さいときは5%を下回ります。ウェルチは分散の比によらず5%前後です。等分散の検定で先に選んでも、検定が違いを見逃した回にプールを使うので、5%に戻りません。人数が同じ10人ずつなら、プールでも5〜6%で済みます。`;
  return fig(svg, cap);
}

// ============ 1.18c（12-10）：最初の問いの答え。3つの区間と0 ============
function tTestAnswer(): string {
  const W = 344, H = 196;
  const se10 = Math.sqrt(30.5 * 0.2), se30 = Math.sqrt(30.5 * 2 / 30);
  const rows = [
    { m: 5, h: tUpper025(9) * 6 / Math.sqrt(10), s: '前後（対応あり）10人', c: TEAL },
    { m: 4, h: tUpper025(18) * se10, s: 'プラセボと比べる：各10人', c: SLATE },
    { m: 4, h: tUpper025(58) * se30, s: '同じ平均・標準偏差で各30人', c: INDIGO },
  ];
  const P = plane({ x0: 16, y0: 20, w: 314, h: 130, xMin: -4, xMax: 12, yMin: 0, yMax: 1 });
  const svg = `${svgOpen(W, H, `95%区間。前後の比較は${f2(5 - rows[0].h)}から${f2(5 + rows[0].h)}で0を含まない。プラセボと各10人は${f2(4 - rows[1].h)}から${f2(4 + rows[1].h)}で0を含む。各30人なら${f2(4 - rows[2].h)}から${f2(4 + rows[2].h)}で0を含まない`)}
    ${[[18, 32], [50, 72], [90, 112], [130, 150]].map(([a, z]) => `<line x1="${f1(P.X(0))}" y1="${a}" x2="${f1(P.X(0))}" y2="${z}" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" />`).join('')}
    ${halo(P.X(0) - 4, 14, '0＝差なし', ROSE, { anchor: 'end', bold: true })}
    ${rows.map((r, i) => { const y = 46 + i * 40, a = r.m - r.h, z = r.m + r.h; return `${halo(P.X(-4), y - 10, `${r.s}：[${(r.m - r.h).toFixed(2).replace('-', '−')}, ${(r.m + r.h).toFixed(2)}]`, r.c, { bold: true })}
      <line x1="${f1(P.X(a))}" y1="${y}" x2="${f1(P.X(z))}" y2="${y}" stroke="${r.c}" stroke-width="4" stroke-linecap="round" />
      <circle cx="${f1(P.X(r.m))}" cy="${y}" r="4" fill="#fff" stroke="${r.c}" stroke-width="2" />`; }).join('')}
    ${P.xAxis([-4, 0, 4, 8, 12])}
    ${footLines(W, H, [{ s: '横軸＝下がった量・差（mmHg）、横線＝95%区間' }])}
  </svg>`;
  const cap = `0を含まない区間は、両側5%の検定で棄却する場合と同じです。前後の比較では下がったと言えますが、プラセボと10人ずつ比べた区間は0をまたぎます。`;
  return fig(svg, cap);
}

// <f-three-counts>
// 1.1 節2：1〜100 の札で 2・3・5 の倍数。領域ごとの枚数はここで数える
function threeCounts(): string {
  const W = 344, H = 262, r = 66;
  const n = (f: (k: number) => boolean) => range(1, 100).filter(f).length;
  const cnt = (a: boolean, b: boolean, c: boolean) => n((k) => (k % 2 === 0) === a && (k % 3 === 0) === b && (k % 5 === 0) === c);
  const C = [{ x: 137, y: 98, col: INDIGO }, { x: 207, y: 98, col: AMBER }, { x: 172, y: 158, col: TEAL }];
  const t = (x: number, y: number, v: number, w = 400) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="${w}" fill="${INK}">${v}</text>`;
  const out = cnt(false, false, false);
  const svg = `${svgOpen(W, H, `1から100の札を2の倍数、3の倍数、5の倍数の円で分けた枚数。どの円にも入らない札は${out}枚`)}
    <rect x="8" y="6" width="328" height="228" rx="6" fill="none" stroke="${SLATE}" />
    ${C.map((c) => `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${c.col}" fill-opacity="0.13" stroke="${c.col}" stroke-width="1.6" />`).join('')}
    <text x="16" y="40" font-size="12.6" font-weight="700" fill="${INDIGO}">2の倍数 50</text>
    <text x="328" y="40" text-anchor="end" font-size="12.6" font-weight="700" fill="#b45309">3の倍数 33</text>
    <text x="238" y="206" font-size="12.6" font-weight="700" fill="${TEAL}">5の倍数 20</text>
    ${t(108, 92, cnt(true, false, false))}${t(236, 92, cnt(false, true, false))}${t(172, 204, cnt(false, false, true))}
    ${t(172, 78, cnt(true, true, false))}${t(132, 140, cnt(true, false, true))}${t(212, 140, cnt(false, true, true))}
    ${t(172, 124, cnt(true, true, true), 700)}
    <text x="18" y="222" font-size="12.6" fill="${INK}">どれでもない ${out}</text>
    ${footLines(W, H, [{ s: '数字＝その領域に入る札の枚数（合計100枚）' }])}
  </svg>`;
  return fig(svg, `円の中の7つの数を足すと ${100 - out} 枚です。真ん中の ${cnt(true, true, true)} 枚は 30・60・90 で、2・3・5 のどれでも割り切れます。`);
}
// </f-three-counts>
// <f-overlap-range>
// 1.1 節2：P(A)=0.7、P(B)=0.6 だけ分かるときの重なりの最小と最大
function overlapRange(): string {
  const W = 344, H = 224, x0 = 34, w = 290, a = 0.7, b = 0.6;
  const X = (v: number) => x0 + v * w;
  const row = (y: number, bx: number, s: string) => { const l = Math.max(0, bx), r = Math.min(a, bx + b);
    return `<text x="8" y="${y - 8}" font-size="12.6" font-weight="700" fill="${INK}">${s} ${f1(r - l)}</text>
    <rect x="${X(l)}" y="${y}" width="${f1((r - l) * w)}" height="46" fill="${ROSE}" fill-opacity="0.16" />
    <rect x="${X(0)}" y="${y + 3}" width="${a * w}" height="17" rx="3" fill="${INDIGO}" fill-opacity="0.75" /><text x="26" y="${y + 17}" text-anchor="end" font-size="13" font-weight="700" fill="${INDIGO}">A</text>
    <rect x="${X(bx)}" y="${y + 26}" width="${b * w}" height="17" rx="3" fill="${AMBER}" fill-opacity="0.8" /><text x="26" y="${y + 40}" text-anchor="end" font-size="13" font-weight="700" fill="#b45309">B</text>`; };
  const svg = `${svgOpen(W, H, '長さ1の帯の中に長さ0.7のAと長さ0.6のBを置く。両端に離して置くと重なりは0.3、左にそろえると重なりは0.6')}
    ${row(28, 1 - b, '両端へ離す：重なり')}${row(110, 0, '左にそろえる：重なり')}
    <line x1="${x0}" y1="164" x2="${x0 + w}" y2="164" stroke="${SLATE}" />
    ${[0, 0.3, 0.6, 1].map((v) => `<line x1="${X(v)}" y1="160" x2="${X(v)}" y2="168" stroke="${SLATE}" /><text x="${X(v)}" y="182" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '横の長さ＝確率。全体（Ω）の長さが1' }])}
  </svg>`;
  return fig(svg, '長さ 0.7 と 0.6 を長さ1の中に収めると、どう置いても 0.3 は重なります。赤い部分が A と B の両方に入る範囲です。');
}
// </f-overlap-range>
// <f-women-eng>
// 1.2 節2：学校基本調査（令和8年度）の学部学生。横の幅＝学科の割合、高さ＝女子の割合
function womenEng(): string {
  const W = 344, H = 262, x0 = 40, y0 = 40, w = 292, h = 160;
  const all = 2663995, fem = 1237036, eng = 398593, engF = 76009;
  const pe = eng / all, rows = [{ l: 0, r: pe, p: engF / eng, c: INDIGO }, { l: pe, r: 1, p: (fem - engF) / (all - eng), c: AMBER }];
  const Y = (v: number) => y0 + h - v * h, X = (v: number) => x0 + v * w;
  const svg = `${svgOpen(W, H, '学部学生を工学とその他に分けた面積図。女子の割合は工学19.1%、その他51.3%、全体46.4%')}
    <text x="${x0}" y="16" font-size="12.6" font-weight="700" fill="${INDIGO}">工学 ${pct(pe)}</text>
    <text x="${x0 + w}" y="16" text-anchor="end" font-size="12.6" font-weight="700" fill="#b45309">工学以外 ${pct(1 - pe)}</text>
    ${rows.map((q) => `<rect x="${f1(X(q.l))}" y="${y0}" width="${f1((q.r - q.l) * w)}" height="${h}" fill="${q.c}" fill-opacity="0.08" stroke="${q.c}" /><rect x="${f1(X(q.l))}" y="${f1(Y(q.p))}" width="${f1((q.r - q.l) * w)}" height="${f1(q.p * h)}" fill="${q.c}" fill-opacity="0.5" />`).join('')}
    <line x1="${x0 - 4}" y1="${f1(Y(fem / all))}" x2="${x0 + w + 4}" y2="${f1(Y(fem / all))}" stroke="${ROSE}" stroke-width="2" stroke-dasharray="6 4" />
    ${halo(X(0.98), Y(fem / all) + 20, `全体での女子 ${pct(fem / all)}`, ROSE, { anchor: 'end', bold: true })}
    ${halo(X(0.98), Y(rows[1].p) - 8, `工学以外の女子 ${pct(rows[1].p)}`, '#b45309', { anchor: 'end', bold: true })}
    <text x="${f1(X(pe / 2))}" y="${f1(Y(rows[0].p) - 6)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">${pct(rows[0].p)}</text>
    ${[0, 0.5, 1].map((v) => `<text x="${x0 - 7}" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v * 100}%</text>`).join('')}
    ${footLines(W, H, [{ s: '横の幅＝学生の割合、塗った高さ＝その中の女子の割合' }, { s: '塗った部分の面積＝両方に当てはまる学生の割合' }])}
  </svg>`;
  return fig(svg, '独立なら、左右の塗りの高さは赤い破線にそろいます。左が低く右が高いので、学科を知ると女子の確率が変わります。学校基本調査 令和8年度の学部学生から計算しました。');
}
// </f-women-eng>
// <f-excl-indep>
// 1.2 節2：排反と独立を面積で比べる（どちらも P(A)=0.5、P(B)=0.4）
function exclIndep(): string {
  const W = 344, H = 214, s = 140, y0 = 32;
  const box = (x: number, t: string) => `<text x="${x + s / 2}" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${t}</text><rect x="${x}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="${SLATE}" />`;
  const L = 14, R = 190;
  const svg = `${svgOpen(W, H, '左は独立。Aの縦の帯の中でもBの割合は0.4で、重なりは0.2。右は排反。AとBは離れていて重なりは0')}
    ${box(L, '独立')}${box(R, '排反')}
    <rect x="${L}" y="${y0}" width="${s * 0.5}" height="${s}" fill="${INDIGO}" fill-opacity="0.25" /><rect x="${L}" y="${y0 + s * 0.6}" width="${s}" height="${s * 0.4}" fill="${AMBER}" fill-opacity="0.35" />
    <text x="${L + 10}" y="${y0 + 22}" font-size="14" font-weight="700" fill="${INDIGO}">A</text><text x="${L + s - 10}" y="${y0 + s - 24}" text-anchor="end" font-size="14" font-weight="700" fill="#b45309">B</text>
    <text x="${L + s * 0.25}" y="${y0 + s - 24}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">0.2</text>
    <rect x="${R}" y="${y0}" width="${s * 0.5}" height="${s}" fill="${INDIGO}" fill-opacity="0.25" /><rect x="${R + s * 0.5}" y="${y0 + s * 0.2}" width="${s * 0.5}" height="${s * 0.8}" fill="${AMBER}" fill-opacity="0.35" />
    <text x="${R + 10}" y="${y0 + 22}" font-size="14" font-weight="700" fill="${INDIGO}">A</text><text x="${R + s - 10}" y="${y0 + s - 24}" text-anchor="end" font-size="14" font-weight="700" fill="#b45309">B</text>
    ${footLines(W, H, [{ s: '面積＝確率。どちらも A は 0.5、B は 0.4' }, { s: 'A の中の B の割合：独立は 0.4 のまま、排反は 0' }])}
  </svg>`;
  return fig(svg, '左では、A の帯の中を見ても外を見ても、B の割合は 0.4 です。右では、A が起きたと分かった時点で B の確率は 0 になります。');
}
// </f-excl-indep>
// <f-qq-rain10>
// 1.20b：東京の降水量（気象庁）。Q-Q プロットの共通の計算
function qqPairs(data: number[]) {
  const ys = [...data].sort((a, b) => a - b), n = ys.length, m = ys.reduce((s, v) => s + v, 0) / n;
  const sd = Math.sqrt(ys.reduce((s, v) => s + (v - m) ** 2, 0) / (n - 1));
  const inv = (p: number) => { let lo = -8, hi = 8; for (let k = 0; k < 70; k++) { const c = (lo + hi) / 2; if (Phi(c) < p) lo = c; else hi = c; } return (lo + hi) / 2; };
  return ys.map((v, i) => ({ v, x: inv((i + 0.5) / n), y: (v - m) / sd }));
}
function qqRain10(): string {
  const W = 344, H = 300;
  const q = qqPairs([1779, 1430, 1445.5, 1874, 1590, 2052.5, 1615.5, 1396.5, 1926, 1152.5]);
  const P = plane({ x0: 40, y0: 24, w: 290, h: 200, xMin: -2, xMax: 2, yMin: -2, yMax: 2 });
  const ex = q[2];
  const svg = `${svgOpen(W, H, '東京の年降水量10年分の Q-Q プロット。10個の点は斜め45度の直線の近くに並ぶ')}
    <text x="4" y="14" font-size="12.4" fill="${SLATE}">標準化した降水量</text>
    ${P.yTicks([-2, -1, 0, 1, 2])}${P.xAxis([-2, -1, 0, 1, 2])}
    ${P.line((x) => x, SLATE, 1.4, -2, 2, '5 4')}
    <line x1="${f1(P.X(ex.x))}" y1="${f1(P.Y(-2))}" x2="${f1(P.X(ex.x))}" y2="${f1(P.Y(ex.y))}" stroke="${ROSE}" stroke-dasharray="3 3" /><line x1="${f1(P.X(-2))}" y1="${f1(P.Y(ex.y))}" x2="${f1(P.X(ex.x))}" y2="${f1(P.Y(ex.y))}" stroke="${ROSE}" stroke-dasharray="3 3" />
    ${q.map((d, i) => `<circle cx="${f1(P.X(d.x))}" cy="${f1(P.Y(d.y))}" r="4.4" fill="${i === 2 ? ROSE : INDIGO}" />`).join('')}
    ${halo(P.X(ex.x) + 10, P.Y(ex.y) + 22, '小さい順で3番目：1430 mm', ROSE, { bold: true })}
    ${halo(P.X(q[9].x) - 8, P.Y(q[9].y) + 4, `最大 ${q[9].v} mm`, INDIGO, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '横軸＝正規分布で同じ順位に来るはずの値' }, { s: '破線＝縦と横が等しい直線' }])}
  </svg>`;
  return fig(svg, `赤い点は、横が ${f2(ex.x).replace('-', '−')}、縦が ${f2(ex.y).replace('-', '−')} です。ほかの点も直線の近くにあり、端だけがそろって離れる様子はありません。`);
}
// </f-qq-rain10>
// <f-qq-rain50>
// 1.20b：東京の1976〜2025年、年合計と8月の降水量（気象庁）
const RAIN_YEAR = [1557.5, 1454, 1030, 1453.5, 1577.5, 1463.5, 1575.5, 1340.5, 879.5, 1516.5, 1458, 1089, 1515.5, 1937.5, 1512.5, 2042, 1619.5, 1872.5, 1131.5, 1220, 1333.5, 1302, 1546.5, 1622, 1603, 1491, 1294.5, 1854, 1750, 1482, 1740, 1332, 1857.5, 1801.5, 1679.5, 1479.5, 1570, 1614, 1808, 1781.5, 1779, 1430, 1445.5, 1874, 1590, 2052.5, 1615.5, 1396.5, 1926, 1152.5];
const RAIN_AUG = [159, 290.5, 26, 104.5, 168.5, 133, 152.5, 168.5, 31.5, 146, 233.5, 45.5, 341.5, 360.5, 181.5, 238, 9, 412, 92.5, 31, 31.5, 144, 143.5, 301, 162, 136.5, 120, 370, 79.5, 189.5, 126, 9.5, 387.5, 242, 27, 244, 25, 99, 105, 103.5, 414, 141.5, 86.5, 110, 61.5, 382.5, 105, 132.5, 381, 68.5];
function qqRain50(): string {
  const W = 344, H = 366, s = 146, T = 130;
  const panel = (x0: number, data: number[], lo: number, step: number, k: number, title: string, note: string[], col: string) => {
    const c = Array.from({ length: k }, (_, i) => data.filter((v) => v >= lo + i * step && v < lo + (i + 1) * step).length), mx = Math.max(...c);
    const P = plane({ x0, y0: T + 28, w: s, h: s, xMin: -2.7, xMax: 2.7, yMin: -2.7, yMax: 2.7 });
    return `<text x="${x0 + s / 2}" y="16" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">${title}</text>
    ${c.map((v, i) => `<rect x="${f1(x0 + (i * s) / k)}" y="${f1(98 - (v / mx) * 70)}" width="${f1(s / k - 1.5)}" height="${f1((v / mx) * 70)}" fill="${col}" fill-opacity="0.5" />`).join('')}
    <line x1="${x0}" y1="98" x2="${x0 + s}" y2="98" stroke="${SLATE}" />
    <text x="${x0}" y="113" font-size="12.4" fill="${SLATE}">${lo}</text><text x="${x0 + s}" y="113" text-anchor="end" font-size="12.4" fill="${SLATE}">${lo + step * k} mm</text>
    <rect x="${x0}" y="${T + 28}" width="${s}" height="${s}" fill="none" stroke="${SLATE}" />${P.line((x) => x, SLATE, 1.2, -2.7, 2.7, '5 4')}
    ${qqPairs(data).map((d) => `<circle cx="${f1(P.X(d.x))}" cy="${f1(P.Y(d.y))}" r="2.6" fill="${col}" fill-opacity="0.8" />`).join('')}
    ${note.map((t, i) => `<text x="${x0 + s / 2}" y="${T + 28 + s + 17 + i * 16}" text-anchor="middle" font-size="12.4" fill="${col}">${t}</text>`).join('')}`;
  };
  const svg = `${svgOpen(W, H, '東京の50年分の降水量。年合計はヒストグラムが山形で Q-Q プロットの点が直線に沿う。8月は少ない側に固まり、点は左下で直線より上に浮く')}
    ${panel(12, RAIN_YEAR, 800, 200, 7, '年の合計', ['点は直線に沿う', ''], INDIGO)}${panel(186, RAIN_AUG, 0, 60, 7, '8月だけ', ['左下が直線より', '上に浮く'], '#b45309')}
    <text x="12" y="${T + 18}" font-size="12.4" fill="${SLATE}">Q-Q プロット（横軸と縦軸は前の図と同じ）</text>
    ${footLines(W, H, [{ s: '上の段＝ヒストグラム（縦は年の数）' }])}
  </svg>`;
  return fig(svg, '1976〜2025年の50年分です。8月の降水量は0より小さくならないので、少ない側が 9 mm で止まり、多い側だけが 414 mm まで伸びます。');
}
// </f-qq-rain50>
// <f-ratio-conc>
// 1.8b 節1：期待値を 0.3 にそろえ、α+β だけを変えたベータ分布
function betaConc(): string {
  const W = 344, H = 232;
  const b: Box = { x: 14, y: 22, w: 316, h: 160, xMin: 0, xMax: 1, yMax: 13 };
  const L: [number, number, string, number, number][] = [[3, 7, SLATE, 0.56, 1.9], [15, 35, AMBER, 0.42, 4.2], [60, 140, INDIGO, 0.36, 9.2]];
  const sd = (a: number, c: number) => Math.sqrt((a * c) / ((a + c) ** 2 * (a + c + 1)));
  const svg = `${svgOpen(W, H, '期待値がどれも0.3のベータ分布3本。α+βが10、50、200と大きいほど山が細く高い')}
    ${axes(b, [0, 0.25, 0.5, 0.75, 1])}
    <line x1="${f1(PX(b, 0.3))}" y1="${b.y}" x2="${f1(PX(b, 0.3))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-dasharray="4 3" />
    ${L.map(([a, c, col]) => curve(b, betaPdf(a, c), col, 0.001, 0.999, 2.2)).join('')}
    ${L.map(([a, c, col, x, y]) => halo(PX(b, x), PY(b, y), `(${a}, ${c})　SD ${f2(sd(a, c))}`, col === AMBER ? '#b45309' : col, { bold: true })).join('')}
    ${halo(PX(b, 0.3) - 6, b.y + 12, '期待値 0.3', ROSE, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: 'かっこの中＝(α, β)、SD＝標準偏差' }])}
  </svg>`;
  return fig(svg, 'α と β を同じ倍率で大きくすると、期待値は動かずに幅だけが狭くなります。α：β の比が山の位置を、α＋β の大きさが山の細さを決めます。');
}
// </f-ratio-conc>
// <f-ratio-aging>
// 1.8b 節2：都道府県の65歳以上人口の割合（人口推計 2024年10月1日）とモーメントで決めたベータ分布
function betaAging(): string {
  const W = 344, H = 262;
  const x = [0.2268, 0.2422, 0.2584, 0.2602, 0.2725, 0.2752, 0.2761, 0.2814, 0.2859, 0.2958, 0.2984, 0.3019, 0.3036, 0.3052, 0.3072, 0.3086, 0.3092, 0.3113, 0.3119, 0.3122, 0.3144, 0.3184, 0.3198, 0.3198, 0.3257, 0.3282, 0.3291, 0.3292, 0.332, 0.3326, 0.3368, 0.3371, 0.3398, 0.3416, 0.342, 0.3443, 0.3444, 0.3451, 0.3466, 0.352, 0.354, 0.3552, 0.3561, 0.3574, 0.3577, 0.3664, 0.3951];
  const st = 0.02, lo = 0.22, k = 9;
  const P = plane({ x0: 34, y0: 26, w: 296, h: 170, xMin: 0.2, xMax: 0.42, yMin: 0, yMax: 14 });
  const c = Array.from({ length: k }, (_, i) => x.filter((v) => v >= lo + i * st && v < lo + (i + 1) * st).length);
  const pdf = betaPdf(59.3, 127.3);
  const svg = `${svgOpen(W, H, '47都道府県の65歳以上の割合のヒストグラムと、Beta(59.3, 127.3)の曲線。中央は合うが、最小の東京と最大の秋田は曲線の裾にある')}
    <text x="4" y="14" font-size="12.4" fill="${SLATE}">都道府県の数</text>
    ${P.yTicks([0, 4, 8, 12])}
    ${c.map((n, i) => `<rect x="${f1(P.X(lo + i * st) + 1)}" y="${f1(P.Y(n))}" width="${f1(P.X(st + 0.2) - P.X(0.2) - 2)}" height="${f1(P.Y(0) - P.Y(n))}" fill="${AMBER}" fill-opacity="0.45" />`).join('')}
    ${P.line((v) => pdf(v) * x.length * st, INDIGO, 2.4)}
    <line x1="34" y1="196" x2="330" y2="196" stroke="${SLATE}" />
    ${[0.22, 0.26, 0.3, 0.34, 0.38].map((v) => `<text x="${f1(P.X(v))}" y="211" text-anchor="middle" font-size="12.4" fill="${SLATE}">${Math.round(v * 100)}%</text>`).join('')}
    ${halo(P.X(0.205), P.Y(3.2), '東京 22.7%', '#b45309', { bold: true })}${halo(P.X(0.418), P.Y(6), '秋田 39.5%', '#b45309', { anchor: 'end', bold: true })}
    ${halo(P.X(0.205), P.Y(12), 'Beta(59.3, 127.3)', INDIGO, { bold: true })}
    ${footLines(W, H, [{ s: '棒＝実際の数（幅2ポイント）' }, { s: '曲線＝ベータ分布なら入るはずの数' }])}
  </svg>`;
  return fig(svg, '総務省統計局の人口推計（2024年10月1日現在）から計算した47個の割合です。平均と分散の2つだけで決めた曲線が、棒の並びをおおよそなぞっています。');
}
// </f-ratio-aging>
// <f-cauchy-lamp>
// 1.8b 節3：壁から距離1の所で向きを一様に選ぶと、光の当たる位置がコーシー分布になる
function cauchyLamp(): string {
  const W = 344, H = 216, wy = 40, h = 120, cx = 172, X = (v: number) => cx + v * 40;
  const deg = [-81, -63, -45, -27, -9, 9, 27, 45, 63, 81], t = (d: number) => Math.tan((d * Math.PI) / 180);
  const svg = `${svgOpen(W, H, '壁から距離1の光源から、18度おきの10方向に出した光。中央の8本は壁の±2の中に当たるが、両端の2本は±6.3まで飛び、図の外に出る')}
    <line x1="8" y1="${wy}" x2="336" y2="${wy}" stroke="${INK}" stroke-width="2.4" />
    ${deg.map((d) => { const v = t(d), far = Math.abs(v) > 4, xe = far ? (v > 0 ? 338 : 6) : X(v), ye = far ? wy + h - Math.abs(xe - cx) / Math.abs(v) / 40 * h : wy; return `<line x1="${cx}" y1="${wy + h}" x2="${f1(xe)}" y2="${f1(ye)}" stroke="${far ? ROSE : INDIGO}" stroke-width="1.6" />${far ? '' : `<circle cx="${f1(X(v))}" cy="${wy}" r="4" fill="${INDIGO}" />`}`; }).join('')}
    <circle cx="${cx}" cy="${wy + h}" r="7" fill="${AMBER}" stroke="${INK}" />
    ${[-4, -2, 0, 2, 4].map((v) => `<text x="${X(v)}" y="${wy - 12}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')}
    ${halo(332, wy + h - 36, '6.3 へ', ROSE, { anchor: 'end', bold: true })}${halo(12, wy + h - 36, '−6.3 へ', ROSE, { bold: true })}
    ${halo(cx + 14, wy + h + 6, '光源（壁まで1）', INK, {})}
    ${footLines(W, H, [{ s: '線＝18° おきの10方向、点＝壁に当たる位置' }, { s: '上の数字＝壁の上の位置' }])}
  </svg>`;
  return fig(svg, '向きは等間隔なのに、当たる位置の間隔は外側ほど開きます。壁とほぼ平行な向きが選ばれると、位置はいくらでも遠くなります。');
}
// </f-cauchy-lamp>
// <f-design-matrix>
// 2.1 節2：8日分の計画行列と、平日の列も足したときの重なり
function designMatrix(): string {
  const W = 344, H = 286, T = [16, 18, 20, 22, 24, 26, 28, 30], y0 = 62, rh = 22;
  const cell = (x: number, i: number, v: number | string, c: string, on = true, w = 44) => `<rect x="${x}" y="${y0 + i * rh}" width="${w}" height="${rh - 2}" fill="${c}" fill-opacity="${on ? 0.28 : 0.05}" /><text x="${x + w / 2}" y="${y0 + i * rh + 15}" text-anchor="middle" font-size="12.6" fill="${INK}">${v}</text>`;
  const col = (x: number, t: string, c: string) => `<text x="${x + 22}" y="${y0 - 8}" text-anchor="middle" font-size="12.6" font-weight="700" fill="${c}">${t}</text>`;
  const svg = `${svgOpen(W, H, '左は切片、気温、週末の3列からなる計画行列。右は切片、平日、週末の3列で、平日と週末を足すとどの行も切片の1と同じになる')}
    <text x="78" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">使う行列 X</text><text x="258" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="${ROSE}">平日の列も作ると</text>
    ${col(8, '切片', INK)}${col(56, '気温', TEAL)}${col(104, '週末', '#b45309')}
    ${T.map((t, i) => cell(8, i, 1, SLATE) + cell(56, i, t, TEAL) + cell(104, i, i > 4 ? 1 : 0, AMBER, i > 4)).join('')}
    ${col(188, '平日', INDIGO)}${col(236, '週末', '#b45309')}${col(290, '合計', ROSE)}
    ${T.map((_, i) => cell(188, i, i > 4 ? 0 : 1, INDIGO, i <= 4) + cell(236, i, i > 4 ? 1 : 0, AMBER, i > 4) + cell(290, i, 1, ROSE)).join('')}
    ${footLines(W, H, [{ s: '1行＝1日。上の5行が平日、下の3行が週末' }, { s: '右の合計の列は、左の切片の列と同じになる' }])}
  </svg>`;
  return fig(svg, '平日と週末の列を両方入れると、足した列が切片の列と一致します。切片を1増やして平日と週末の係数を1ずつ減らしても予測が変わらないので、係数が1組に決まりません。');
}
// </f-design-matrix>
// <f-qda-line>
// 2.3b 節1：1変数の QDA。N(10,1²) と N(13,2²)
function qdaLine(): string {
  const W = 344, H = 262;
  const P = plane({ x0: 14, y0: 24, w: 316, h: 140, xMin: 4, xMax: 20, yMin: 0, yMax: 0.42 });
  const g = (m: number, s: number) => (x: number) => normPdf((x - m) / s) / s;
  const r = Math.sqrt(81 - (231 - 4 * Math.log(4)) / 3), lo = 9 - r, hi = 9 + r;
  const band = (a: number, z: number, c: string, s: string) => `<rect x="${f1(P.X(a))}" y="172" width="${f1(P.X(z) - P.X(a))}" height="20" fill="${c}" fill-opacity="0.35" /><text x="${f1((P.X(a) + P.X(z)) / 2)}" y="187" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${s}</text>`;
  const svg = `${svgOpen(W, H, `平均10・標準偏差1の工程1と、平均13・標準偏差2の工程2。${f2(lo)}から${f2(hi)}の間が工程1、その両側が工程2に振り分けられる`)}
    ${P.line(g(10, 1), INDIGO, 2.4)}${P.line(g(13, 2), AMBER, 2.4)}
    <line x1="14" y1="164" x2="330" y2="164" stroke="${SLATE}" />
    ${[lo, hi].map((v) => `<line x1="${f1(P.X(v))}" y1="24" x2="${f1(P.X(v))}" y2="192" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="5 4" />`).join('')}
    ${halo(P.X(lo) - 6, 44, f2(lo), ROSE, { anchor: 'end', bold: true })}${halo(P.X(hi) + 8, 44, f2(hi), ROSE, { bold: true })}
    ${halo(P.X(10), 18, '工程1', INDIGO, { anchor: 'middle', bold: true })}${halo(P.X(14.6), 92, '工程2', '#b45309', { bold: true })}
    ${band(4, lo, AMBER, '工程2')}${band(lo, hi, INDIGO, '工程1')}${band(hi, 20, AMBER, '工程2')}
    ${[4, 8, 12, 16, 20].map((v) => `<text x="${f1(P.X(v))}" y="209" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '曲線＝密度、帯＝振り分け先' }, { s: '帯の境目では、2本の曲線の高さが等しい' }])}
  </svg>`;
  return fig(svg, '左端の6付近は工程1の平均に近いのに、工程2へ振り分けられます。広がりの狭い工程1から、平均より4も低い値はまず出ないからです。');
}
// </f-qda-line>
// <f-svm-margin>
// 2.3b 節2：SVM のマージン。最大の境界 x+y=6 と、狭い境界 x=3
function svmMargin(): string {
  const W = 344, H = 316, k = 38, x0 = 40, y0 = 256, X = (v: number) => x0 + v * k, Y = (v: number) => y0 - v * k;
  const A = [[2, 2], [1, 3], [0, 2], [1, 0]], B = [[4, 4], [5, 3], [5, 5], [6, 4]], sv = [[2, 2], [1, 3], [4, 4], [5, 3]];
  const L = (a: number, b: number, c: number, d: number, col: string, w: number, dash = '') => `<line x1="${X(a)}" y1="${Y(b)}" x2="${X(c)}" y2="${Y(d)}" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const svg = `${svgOpen(W, H, '2群4点ずつを分ける直線。x+y=6 の境界は最も近い点まで1.41、x=3 の境界は1しか離れていない')}
    <polygon points="${X(0)},${Y(4)} ${X(4)},${Y(0)} ${X(6.5)},${Y(0)} ${X(6.5)},${Y(1.5)} ${X(2.5)},${Y(5.5)} ${X(0)},${Y(5.5)}" fill="${ROSE}" fill-opacity="0.09" />
    ${L(0, 4, 4, 0, ROSE, 1.3, '5 4')}${L(2.5, 5.5, 6.5, 1.5, ROSE, 1.3, '5 4')}${L(0.5, 5.5, 6, 0, ROSE, 2.6)}
    ${L(3, 0, 3, 5.5, SLATE, 1.8, '2 4')}
    <line x1="${X(0)}" y1="${Y(0)}" x2="${X(7.4)}" y2="${Y(0)}" stroke="${SLATE}" /><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(5.8)}" stroke="${SLATE}" />
    ${sv.map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="10" fill="none" stroke="${INK}" stroke-width="1.5" />`).join('')}
    ${A.map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="5.5" fill="${INDIGO}" />`).join('')}${B.map(([a, b]) => `<rect x="${X(a) - 5}" y="${Y(b) - 5}" width="10" height="10" fill="${AMBER}" />`).join('')}
    ${halo(X(0.6), 24, 'x＋y＝6（幅が最大）', ROSE, { bold: true })}${halo(X(3) + 6, Y(0.35), 'x＝3', SLATE, { bold: true })}
    ${[2, 4, 6].map((v) => `<text x="${X(v)}" y="${y0 + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text><text x="${x0 - 8}" y="${Y(v) + 4 > 20 ? Y(v) + 4 : 20}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v > 5 ? '' : v}</text>`).join('')}
    ${footLines(W, H, [{ s: '塗った帯＝マージン、黒い輪＝サポートベクター' }, { s: '丸と四角＝2つの群' }])}
  </svg>`;
  return fig(svg, '帯の縁に触れている4点だけが境界の位置を決めます。帯から離れた点を少し動かしても、境界は変わりません。');
}
// </f-svm-margin>
// <f-iris-axis>
// 2.3b 節3：アイリス150本（UCI の iris.data）。花弁の幅1つと、第1正準軸の得点
function irisAxis(): string {
  const W = 344, H = 300;
  const pw = [0.2,0.2,0.2,0.2,0.2,0.4,0.3,0.2,0.2,0.1,0.2,0.2,0.1,0.1,0.2,0.4,0.4,0.3,0.3,0.3,0.2,0.4,0.2,0.5,0.2,0.2,0.4,0.2,0.2,0.2,0.2,0.4,0.1,0.2,0.1,0.2,0.2,0.1,0.2,0.2,0.3,0.3,0.2,0.6,0.4,0.3,0.2,0.2,0.2,0.2,1.4,1.5,1.5,1.3,1.5,1.3,1.6,1.0,1.3,1.4,1.0,1.5,1.0,1.4,1.3,1.4,1.5,1.0,1.5,1.1,1.8,1.3,1.5,1.2,1.3,1.4,1.4,1.7,1.5,1.0,1.1,1.0,1.2,1.6,1.5,1.6,1.5,1.3,1.3,1.3,1.2,1.4,1.2,1.0,1.3,1.2,1.3,1.3,1.1,1.3,2.5,1.9,2.1,1.8,2.2,2.1,1.7,1.8,1.8,2.5,2.0,1.9,2.1,2.0,2.4,2.3,1.8,2.2,2.3,1.5,2.3,2.0,2.0,1.8,2.1,1.8,1.8,1.8,2.1,1.6,1.9,2.0,2.2,1.5,1.4,2.3,2.4,1.8,1.8,2.1,2.4,2.3,1.9,2.3,2.5,2.3,1.9,2.0,2.3,1.8];
  const z = [-6.0,-5.0,-5.4,-4.7,-6.1,-5.6,-5.1,-5.5,-4.5,-5.3,-6.3,-5.1,-5.2,-5.5,-7.8,-7.1,-6.5,-5.7,-6.0,-5.9,-5.4,-5.5,-6.6,-4.2,-4.5,-4.7,-4.7,-5.8,-5.9,-4.8,-4.7,-5.3,-7.1,-7.4,-5.3,-5.9,-6.5,-5.3,-4.9,-5.6,-5.8,-3.6,-5.2,-4.3,-4.8,-4.7,-6.0,-5.1,-6.2,-5.6,3.5,3.9,4.5,4.4,4.6,4.5,4.5,2.3,3.8,4.0,3.3,3.9,3.2,4.7,2.5,3.3,4.8,2.8,5.6,3.2,5.8,3.1,5.9,4.3,3.3,3.5,4.5,5.6,4.7,1.8,3.2,2.7,3.0,6.6,5.0,4.2,4.2,4.6,3.4,4.0,4.5,4.4,3.4,2.4,4.1,3.3,3.7,3.5,1.6,3.6,9.9,7.6,8.4,7.7,8.9,9.5,6.8,8.4,8.4,8.9,6.5,7.5,7.7,8.1,8.9,7.9,7.1,8.7,11.3,6.8,8.4,7.5,9.7,6.5,7.8,7.3,6.2,6.2,8.6,6.6,8.3,7.3,8.9,5.9,7.2,8.9,8.6,7.1,6.0,7.3,8.7,7.2,7.6,8.9,8.9,7.7,7.3,7.1,8.0,6.8];
  const cols = [INDIGO, AMBER, TEAL], nm = ['セトサ', 'バーシカラー', 'バージニカ'];
  const strip = (y: number, t: string, v: number[], lo: number, hi: number, ticks: number[], cut: number) => {
    const X = (a: number) => 14 + ((a - lo) / (hi - lo)) * 316, seen: Record<string, number> = {};
    return `<text x="8" y="${y}" font-size="12.8" font-weight="700" fill="${INK}">${t}</text>
    ${v.map((a, i) => { const g = Math.floor(i / 50), key = g + ':' + Math.round(X(a) / 5), n = (seen[key] = (seen[key] || 0) + 1); return `<circle cx="${f1(X(a))}" cy="${f1(y + 14 + g * 24 + (n % 5) * 3.6)}" r="2.4" fill="${cols[g]}" fill-opacity="0.75" />`; }).join('')}
    <line x1="${f1(X(cut))}" y1="${y + 34}" x2="${f1(X(cut))}" y2="${y + 88}" stroke="${ROSE}" stroke-dasharray="4 3" />
    <line x1="14" y1="${y + 90}" x2="330" y2="${y + 90}" stroke="${SLATE}" />${ticks.map((a) => `<text x="${f1(X(a))}" y="${y + 105}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${a < 0 ? '−' + -a : a}</text>`).join('')}`;
  };
  const svg = `${svgOpen(W, H, 'アイリス150本。花弁の幅だけではバーシカラーとバージニカが重なるが、第1正準軸の得点では重なりが2本だけになる')}
    ${nm.map((s, i) => `<circle cx="${16 + i * 100}" cy="12" r="5" fill="${cols[i]}" /><text x="${25 + i * 100}" y="16" font-size="12.4" fill="${cols[i] === AMBER ? '#b45309' : cols[i]}">${s}</text>`).join('')}
    ${strip(42, '花弁の幅（cm）', pw, 0, 2.6, [0, 0.5, 1, 1.5, 2, 2.5], (1.326 + 2.026) / 2)}
    ${strip(166, '第1正準軸の得点', z, -8, 12, [-8, -4, 0, 4, 8, 12], 5.89)}
    ${footLines(W, H, [{ s: '赤い破線＝右の2種の、平均の中点' }])}
  </svg>`;
  return fig(svg, 'UCI Machine Learning Repository の iris データから計算しました。破線の反対側に入る花は、花弁の幅だけでは6本、第1正準軸では2本です。');
}
// </f-iris-axis>
// <f-ability-axes>
// 2.4 節3：R の ability.cov（112人・6つのテスト）。バリマックス後の負荷量の点と、プロマックスの2軸
function abilityAxes(): string {
  const W = 344, H = 344, k = 256, x0 = 40, y0 = 284, X = (v: number) => x0 + v * k, Y = (v: number) => y0 - v * k;
  const pts: [string, number, number, number, number, string][] = [['一般知能', 0.501, 0.542, 9, -4, 'start'], ['絵の完成', 0.158, 0.621, 20, 4, 'start'], ['積み木', 0.208, 0.859, -9, 1, 'end'], ['迷路', 0.11, 0.467, 2, 20, 'middle'], ['読解', 0.957, 0.179, 0, 20, 'middle'], ['語彙', 0.785, 0.222, -4, -10, 'middle']];
  const ax = (a: number, b: number) => `<line x1="${x0}" y1="${y0}" x2="${f1(X(a))}" y2="${f1(Y(b))}" stroke="${ROSE}" stroke-width="2" stroke-dasharray="6 4" />`;
  const svg = `${svgOpen(W, H, '6つのテストの因子負荷量。読解と語彙は因子1の近く、積み木・絵の完成・迷路は因子2の近くにあり、プロマックスの軸はそれぞれの集まりを通る')}
    <line x1="${x0}" y1="${y0}" x2="${X(1.08)}" y2="${y0}" stroke="${SLATE}" stroke-width="1.6" /><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${Y(1.03)}" stroke="${SLATE}" stroke-width="1.6" />
    ${ax(1.05 * 0.965, 1.05 * 0.264)}${ax(1.05 * 0.318, 1.05 * 0.948)}
    ${pts.map(([s, a, b, dx, dy, an]) => `<circle cx="${f1(X(a))}" cy="${f1(Y(b))}" r="5" fill="${a > b ? INDIGO : TEAL}" />${halo(X(a) + dx, Y(b) + dy, s, INK, { anchor: an as 'start' })}`).join('')}
    ${[0.5, 1].map((v) => `<text x="${X(v)}" y="${y0 + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text><text x="${x0 - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${halo(X(0.36) + 4, 22, '斜交の軸2', ROSE, { bold: true })}${halo(X(0.98), Y(0.35), '斜交の軸1', ROSE, { anchor: 'middle', bold: true })}
    ${footLines(W, H, [{ s: '横＝因子1の負荷量、縦＝因子2の負荷量（バリマックス）' }, { s: '赤い破線＝プロマックスの2軸（間の角度 56°）' }])}
  </svg>`;
  return fig(svg, 'R の ability.cov から最尤法で計算しました。直角の軸では集まりから少し離れますが、角度を変えた軸は2つの集まりのそばを通ります。');
}
// </f-ability-axes>
// <f-fpc-enumerate>
// 2.8 節1：{2,4,6,8,10} から2個。復元25通りと非復元10通りの標本平均
function fpcEnumerate(): string {
  const W = 344, H = 238, v = [2, 4, 6, 8, 10], X = (m: number) => 30 + (m - 2) * 35.5;
  const all: number[] = [], non: number[] = [];
  v.forEach((a, i) => v.forEach((b, j) => { all.push((a + b) / 2); if (i < j) non.push((a + b) / 2); }));
  const row = (y: number, m: number[], c: string, t: string) => {
    const seen: Record<number, number> = {};
    return `<text x="8" y="${m.length > 10 ? y - 82 : y - 46}" font-size="12.8" font-weight="700" fill="${c}">${t}</text>${m.map((a) => { const n = (seen[a] = (seen[a] || 0) + 1); return `<circle cx="${f1(X(a))}" cy="${f1(y + 6 - n * 14)}" r="6" fill="${c}" />`; }).join('')}
    <line x1="14" y1="${y}" x2="330" y2="${y}" stroke="${SLATE}" />${[2, 4, 6, 8, 10].map((a) => `<text x="${f1(X(a))}" y="${y + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${a}</text>`).join('')}`;
  };
  const svg = `${svgOpen(W, H, '復元では25通りの平均が2から10に散らばり分散4、非復元では10通りの平均が3から9に散らばり分散3')}
    ${row(98, all, SLATE, '戻す：25通り、分散 4')}${row(194, non, INDIGO, '戻さない：10通り、分散 3')}
    ${footLines(W, H, [{ s: '丸1つ＝抜き方1通り、横＝2個の平均' }])}
  </svg>`;
  return fig(svg, '戻さなければ、2と2、10と10のような組は出ません。両端の結果が消えるので、平均のばらつきが小さくなります。');
}
// </f-fpc-enumerate>
// <f-systematic-temp>
// 2.8 節3：東京の月平均気温 120か月（気象庁、2016年1月〜2025年12月）と、系統抽出の平均
function systematicTemp(): string {
  const W = 344, H = 338, t = [6.1,7.2,10.1,15.4,20.2,22.4,25.4,27.1,24.4,18.7,11.4,8.9,5.8,6.9,8.5,14.7,20.0,22.0,27.3,26.4,22.8,16.8,11.9,6.6,4.7,5.4,11.5,17.0,19.8,22.4,28.3,28.1,22.9,19.1,14.0,8.3,5.6,7.2,10.6,13.6,20.0,21.8,24.1,28.4,25.1,19.4,13.1,8.5,7.1,8.3,10.7,12.8,19.5,23.2,24.3,29.1,24.2,17.5,14.0,7.7,5.4,8.5,12.8,15.1,19.6,22.7,25.9,27.4,22.3,18.2,13.7,7.9,4.9,5.2,10.9,15.3,18.8,23.0,27.4,27.5,24.4,17.2,14.5,7.5,5.7,7.3,12.9,16.3,19.0,23.2,28.7,29.2,26.7,18.9,14.4,9.4,7.1,8.0,9.6,17.1,20.0,23.1,28.7,29.0,26.6,20.6,13.7,8.1,6.6,6.5,10.7,15.6,19.2,24.7,28.4,29.6,26.5,18.5,12.8,8.4], mu = t.reduce((a, b) => a + b, 0) / 120;
  const X = (i: number) => 34 + i * 2.5, Y = (v: number) => 158 - v * 4.3;
  const pick = (k: number, s: number) => t.map((v, i) => ({ v, i })).filter((p) => p.i % k === s);
  const mean = (k: number, s: number) => { const p = pick(k, s); return p.reduce((a, b) => a + b.v, 0) / p.length; };
  const XM = (v: number) => 14 + (v / 30) * 316;
  const strip = (y: number, k: number, c: string, s: string) => `<text x="8" y="${y}" font-size="12.8" font-weight="700" fill="${c}">${s}</text>${Array.from({ length: k }, (_, i) => `<circle cx="${f1(XM(mean(k, i)))}" cy="${y + 16}" r="4.6" fill="${c}" fill-opacity="0.65" />`).join('')}`;
  const svg = `${svgOpen(W, H, '東京の月平均気温120か月の折れ線。12か月おきに抜くと同じ月ばかりになり、平均は5.9度から28.2度まで動く。10か月おきなら16.4度から17.1度に収まる')}
    ${[0, 10, 20, 30].map((v) => `<line x1="34" y1="${f1(Y(v))}" x2="334" y2="${f1(Y(v))}" stroke="#e2e8f0" /><text x="28" y="${f1(Y(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    <polyline points="${t.map((v, i) => `${f1(X(i))},${f1(Y(v))}`).join(' ')}" fill="none" stroke="#94a3b8" stroke-width="1.2" />
    ${pick(12, 6).map((p) => `<circle cx="${f1(X(p.i))}" cy="${f1(Y(p.v))}" r="4.2" fill="${ROSE}" />`).join('')}${pick(10, 1).map((p) => `<rect x="${f1(X(p.i) - 3.8)}" y="${f1(Y(p.v) - 3.8)}" width="7.6" height="7.6" fill="${TEAL}" />`).join('')}
    ${[0, 4, 8].map((a) => `<text x="${f1(X(a * 12))}" y="174" text-anchor="middle" font-size="12.4" fill="${SLATE}">${2016 + a}年</text>`).join('')}
    <circle cx="40" cy="190" r="4.2" fill="${ROSE}" /><text x="49" y="194" font-size="12.4" fill="${INK}">12か月おき（7月から）</text><rect x="186" y="186" width="8" height="8" fill="${TEAL}" /><text x="199" y="194" font-size="12.4" fill="${INK}">10か月おき（2月から）</text>
    ${strip(222, 12, ROSE, '12か月おきの標本平均（始め方12通り）')}${strip(262, 10, TEAL, '10か月おきの標本平均（始め方10通り）')}
    <line x1="${f1(XM(mu))}" y1="228" x2="${f1(XM(mu))}" y2="248" stroke="${INK}" stroke-dasharray="3 3" />
    <line x1="${f1(XM(mu))}" y1="268" x2="${f1(XM(mu))}" y2="290" stroke="${INK}" stroke-dasharray="3 3" />
    <line x1="14" y1="290" x2="330" y2="290" stroke="${SLATE}" />${[0, 10, 20, 30].map((v) => `<text x="${f1(XM(v))}" y="305" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v}</text>`).join('')}
    ${footLines(W, H, [{ s: '単位は℃、黒い破線＝120か月全部の平均 16.8℃' }])}
  </svg>`;
  return fig(svg, '気象庁の月平均気温から計算しました。間隔が季節の周期と重なると、始める月で標本平均が大きく変わります。');
}
// </f-systematic-temp>
// <f-missing-types>
// 3.6b 節1：10人の年収。3つの欠け方で、残った7人の平均がどこへ動くか
function missingTypes(): string {
  const W = 344, H = 330, v = [300, 350, 400, 450, 500, 550, 600, 700, 800, 1000], X = (a: number) => 18 + ((a - 280) / 740) * 308;
  const row = (y: number, t: string, miss: number[]) => {
    const o = v.filter((a) => !miss.includes(a)), m = o.reduce((a, b) => a + b, 0) / o.length;
    return `<text x="8" y="${y}" font-size="12.8" font-weight="700" fill="${INK}">${t}</text>
    <line x1="${f1(X(565))}" y1="${y + 8}" x2="${f1(X(565))}" y2="${y + 38}" stroke="${SLATE}" stroke-dasharray="3 3" />
    ${v.map((a, i) => { const c = i < 5 ? INDIGO : AMBER, g = miss.includes(a); return i < 5 ? `<circle cx="${f1(X(a))}" cy="${y + 26}" r="6" fill="${g ? '#ffffff' : c}" stroke="${c}" stroke-width="1.8"${g ? ' stroke-dasharray="2 2"' : ''} />` : `<rect x="${f1(X(a) - 5.5)}" y="${y + 20.5}" width="11" height="11" fill="${g ? '#ffffff' : c}" stroke="${c}" stroke-width="1.8"${g ? ' stroke-dasharray="2 2"' : ''} />`; }).join('')}
    <path d="M ${f1(X(m))} ${y + 38} l -6 11 h 12 z" fill="${ROSE}" />${halo(X(m) + 10, y + 52, `残り7人の平均 ${Math.round(m)}`, ROSE, { bold: true })}
    <line x1="14" y1="${y + 62}" x2="330" y2="${y + 62}" stroke="#cbd5e1" />`;
  };
  const svg = `${svgOpen(W, H, '10人の年収の点。欠けた3人を白抜きにすると、残り7人の平均はMCARで550、MARで500、MNARで450になる。全員の平均は565')}
    ${row(16, 'MCAR：どの値とも無関係に欠ける', [400, 600, 800])}${row(104, 'MAR：高齢の人が欠けやすい', [550, 600, 1000])}${row(192, 'MNAR：年収の高い人が欠ける', [700, 800, 1000])}
    ${[300, 500, 700, 1000].map((a) => `<text x="${f1(X(a))}" y="269" text-anchor="middle" font-size="12.4" fill="${SLATE}">${a}</text>`).join('')}
    ${footLines(W, H, [{ s: '丸＝若い層、四角＝高齢の層、白抜き＝答えなかった人' }, { s: '縦の破線＝全員の平均 565（万円）' }])}
  </svg>`;
  return fig(svg, '10人の年収は説明のための数値です。3つとも3人が欠けていますが、平均のずれ方は、誰が欠けたかで変わります。');
}
// </f-missing-types>
// <f-em-steps>
// 3.6b 節3：6人の負担率と平均。初期値、1回更新した後、収束後
function emSteps(): string {
  const W = 344, H = 336, h = [144, 150, 155, 168, 175, 180], X = (a: number) => 16 + ((a - 140) / 44) * 312;
  let f = 150, m = 170;
  const rows: string[] = [];
  const row = (y: number, t: string) => {
    const r = h.map((x) => 1 / (1 + Math.exp(((x - f) ** 2 - (x - m) ** 2) / 200)));
    rows.push(`<text x="8" y="${y}" font-size="12.8" font-weight="700" fill="${INK}">${t}</text>
    ${h.map((x, i) => `<rect x="${f1(X(x) - 9)}" y="${f1(y + 12 + 40 * (1 - r[i]))}" width="18" height="${f1(40 * r[i])}" fill="${ROSE}" fill-opacity="0.75" /><rect x="${f1(X(x) - 9)}" y="${y + 12}" width="18" height="${f1(40 * (1 - r[i]))}" fill="${INDIGO}" fill-opacity="0.75" />`).join('')}
    <line x1="14" y1="${y + 52}" x2="330" y2="${y + 52}" stroke="${SLATE}" />
    <path d="M ${f1(X(f))} ${y + 54} l -6 10 h 12 z" fill="${ROSE}" /><path d="M ${f1(X(m))} ${y + 54} l -6 10 h 12 z" fill="${INDIGO}" />
    ${halo(X(f) + 10, y + 66, f1(f), ROSE, { bold: true })}${halo(X(m) + 10, y + 66, f1(m), INDIGO, { bold: true })}`);
    const a = r.reduce((s, v) => s + v, 0);
    f = r.reduce((s, v, i) => s + v * h[i], 0) / a; m = h.reduce((s, x, i) => s + (1 - r[i]) * x, 0) / (6 - a);
  };
  row(16, '初期値'); row(106, '1回更新した後');
  for (let i = 0; i < 200; i++) { const r = h.map((x) => 1 / (1 + Math.exp(((x - f) ** 2 - (x - m) ** 2) / 200))), a = r.reduce((s, v) => s + v, 0); f = r.reduce((s, v, j) => s + v * h[j], 0) / a; m = h.reduce((s, x, j) => s + (1 - r[j]) * x, 0) / (6 - a); }
  row(196, '収束した後');
  const svg = `${svgOpen(W, H, '6人の棒を女性の確率と男性の確率で塗り分けた図。平均は初期値の150と170から、1回の更新で150.9と171.7、収束後は151.4と172.8になる')}
    ${rows.join('')}
    ${h.map((x) => `<text x="${f1(X(x))}" y="282" text-anchor="middle" font-size="12.4" fill="${SLATE}">${x}</text>`).join('')}
    ${footLines(W, H, [{ s: '棒1本＝1人、赤＝女性の確率、青＝男性の確率' }, { s: '下の数＝身長（cm）、三角＝その時点の平均' }])}
  </svg>`;
  return fig(svg, '更新のたびに三角が動き、棒の塗り分けもわずかに変わります。平均も確率も動かなくなったら終わりです。');
}
// </f-em-steps>
// ============ 演習の分野ごとの例題（/practice/<分野>/）の図 ============
// 正規分布の区間：平均をまたぐ範囲は、両側の裾を1から引く
function prNormalBand(): string {
  const W = 344, H = 216;
  const b: Box = { x: 14, y: 16, w: 316, h: 140, xMin: 488, xMax: 512, yMax: normPdf(0, 0, 4) * 1.08 };
  const f = (x: number) => normPdf(x, 500, 4);
  const mid = Phi(1.5) - Phi(-0.5);
  const svg = `${svgOpen(W, H, '平均500、標準偏差4の正規分布。498未満の裾が0.3085、506超の裾が0.0668、間が0.6247')}
    ${area(b, f, 488, 498, ROSE)}${area(b, f, 498, 506, INDIGO, 0.3)}${area(b, f, 506, 512, ROSE)}${curve(b, f, INDIGO)}
    ${axes(b, [490, 498, 500, 506, 510])}
    ${halo(PX(b, 501.6), PY(b, 0.045), mid.toFixed(4), INDIGO, { anchor: 'middle', bold: true, size: 14 })}
    ${halo(PX(b, 494.2), PY(b, 0.052), Phi(-0.5).toFixed(4), ROSE, { anchor: 'middle', bold: true })}
    ${halo(PX(b, 509), PY(b, 0.03), (1 - Phi(1.5)).toFixed(4), ROSE, { anchor: 'middle', bold: true })}
    ${footLines(W, H, [{ s: '横軸＝内容量（mL）。498は z＝−0.5、506は z＝1.5' }])}</svg>`;
  return fig(svg, '3つの面積を足すと1です。付表1で引けるのは赤い裾なので、青い部分は1から引いて求めます。');
}
// χ²(9) の両裾：下と上で中心からの距離が違う
function prChi2Tails(): string {
  const W = 344, H = 216, lo = 2.700, hi = 19.023;
  const b: Box = { x: 14, y: 16, w: 316, h: 140, xMin: 0, xMax: 26, yMax: 0.115 };
  const f = chi2Pdf(9);
  const mark = (x: number, s: string) => `<line x1="${f1(PX(b, x))}" y1="${f1(PY(b, 0.03))}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.6" />${halo(PX(b, x), PY(b, 0.03) - 6, s, ROSE, { anchor: 'middle', bold: true })}`;
  const svg = `${svgOpen(W, H, '自由度9のカイ二乗分布。下側2.5%の点は2.700、上側2.5%の点は19.023で、左右対称ではない')}
    ${area(b, f, 0, lo, ROSE, 0.4)}${area(b, f, lo, hi, INDIGO, 0.14)}${area(b, f, hi, 26, ROSE, 0.4)}${curve(b, f, INDIGO)}
    ${axes(b, [0, 5, 10, 15, 20, 25])}${mark(lo, '2.700')}${mark(hi, '19.023')}
    ${halo(PX(b, 9), PY(b, 0.045), '95%', INDIGO, { anchor: 'middle', bold: true, size: 14 })}
    ${footLines(W, H, [{ s: '横軸＝(n−1)s²/σ²（自由度9の χ² 分布）' }])}</svg>`;
  return fig(svg, '赤い裾はどちらも面積2.5%です。右に長い分布なので、2つの点は中心から同じ距離にはありません。');
}
// t=1.95 は片側5%の境目と両側5%の境目の間にある
function prOneTwoSided(): string {
  const W = 344, H = 216, one = 1.796, two = 2.201, t = 1.95;
  const b: Box = { x: 14, y: 16, w: 316, h: 140, xMin: 0.8, xMax: 3.4, yMax: 0.3 };
  const f = tPdf(11);
  const ln = (x: number, y: number, s: string, c: string, anchor: 'start' | 'middle' | 'end') => `<line x1="${f1(PX(b, x))}" y1="${y}" x2="${f1(PX(b, x))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="1.8" />${halo(PX(b, x) + (anchor === 'start' ? 5 : anchor === 'end' ? -5 : 0), y + 6, s, c, { anchor, bold: true })}`;
  const svg = `${svgOpen(W, H, '自由度11のt分布の右側。片側5%の境目1.796と両側5%の境目2.201の間に、観測値1.95がある')}
    ${area(b, f, one, 3.4, AMBER, 0.3)}${area(b, f, two, 3.4, ROSE, 0.4)}${curve(b, f, INDIGO)}
    ${axes(b, [1, 1.5, 2, 2.5, 3])}
    ${ln(one, 78, '片側 1.796', '#b45309', 'end')}${ln(two, 78, '両側 2.201', ROSE, 'start')}
    <circle cx="${f1(PX(b, t))}" cy="${b.y + b.h}" r="5" fill="${INK}" /><line x1="${f1(PX(b, t))}" y1="40" x2="${f1(PX(b, t))}" y2="${b.y + b.h}" stroke="${INK}" stroke-dasharray="4 3" />${halo(PX(b, t), 34, '観測した t＝1.95', INK, { anchor: 'middle', bold: true })}
    ${footLines(W, H, [{ s: '横軸＝t。色の面積は、右の裾の5%（橙）と2.5%（赤）' }])}</svg>`;
  return fig(svg, '1.95 は橙の範囲には入り、赤の範囲には届きません。両側検定では、左の裾にも同じ2.5%があります。');
}
// サイコロ120回の度数と期待度数20
function prDieBars(): string {
  const W = 344, H = 216, obs = [15, 18, 22, 25, 14, 26];
  const b: Box = { x: 30, y: 16, w: 300, h: 140, xMin: 0.4, xMax: 6.6, yMax: 32 };
  const svg = `${svgOpen(W, H, 'サイコロ120回の目の度数15、18、22、25、14、26と、期待度数20の横線')}
    ${bars(b, range(1, 6), obs, INDIGO, 0.35)}${axes(b, range(1, 6))}
    <line x1="${b.x}" y1="${f1(PY(b, 20))}" x2="${b.x + b.w}" y2="${f1(PY(b, 20))}" stroke="${ROSE}" stroke-width="2" stroke-dasharray="5 3" />
    <text x="${b.x - 5}" y="${f1(PY(b, 20) + 4)}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">20</text>
    ${obs.map((o, i) => halo(PX(b, i + 1), PY(b, Math.max(o, 20)) - 6, String(o), INDIGO, { anchor: 'middle', bold: true })).join('')}
    ${footLines(W, H, [{ s: '横軸＝目、棒＝出た回数、赤い点線＝期待度数' }])}</svg>`;
  return fig(svg, '棒の先と赤い線の差を2乗して、期待度数の20で割ったものを、6つの目で足します。');
}
// y を x に回帰した直線と、x を y に回帰した直線
function prTwoLines(): string {
  const W = 344, H = 250, d: [number, number][] = [[2, 5], [4, 8], [6, 8], [8, 12], [10, 12]];
  const P = plane({ x0: 34, y0: 14, w: 296, h: 178, xMin: 0, xMax: 12, yMin: 2, yMax: 15 });
  const svg = `${svgOpen(W, H, '5つの点と2本の直線。yをxに回帰した傾き0.9の直線と、xをyに回帰した傾き1.0の直線が、平均の点(6, 9)で交わる')}
    ${P.yTicks([4, 6, 8, 10, 12, 14])}${P.xAxis([0, 2, 4, 6, 8, 10, 12])}
    ${P.line(x => 3 + x, AMBER, 2, 0, 12, '5 3')}${P.line(x => 3.6 + 0.9 * x, INDIGO, 2.4, 0, 12)}
    ${d.map(([x, y]) => `<line x1="${f1(P.X(x))}" y1="${f1(P.Y(y))}" x2="${f1(P.X(x))}" y2="${f1(P.Y(3.6 + 0.9 * x))}" stroke="${INDIGO}" stroke-opacity="0.5" stroke-width="1.6" /><circle cx="${f1(P.X(x))}" cy="${f1(P.Y(y))}" r="4.5" fill="${INK}" />`).join('')}
    <circle cx="${f1(P.X(6))}" cy="${f1(P.Y(9))}" r="5" fill="#fff" stroke="${ROSE}" stroke-width="2" />
    ${halo(P.X(5.4), P.Y(10.6), '平均 (6, 9)', ROSE, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '実線＝x から y を予測（傾き0.9）', color: INDIGO }, { s: '点線＝y から x を予測した直線（x＝y−3）', color: '#b45309' }])}</svg>`;
  return fig(svg, 'どちらも平均の点を通ります。実線は縦のずれ（細い線）の2乗和を、点線は横のずれの2乗和を最小にします。');
}
// カプラン・マイヤーの階段（6人）
function prKmSteps(): string {
  const W = 344, H = 240;
  const P = plane({ x0: 40, y0: 14, w: 290, h: 164, xMin: 0, xMax: 16, yMin: 0, yMax: 1 });
  const s = [1, 5 / 6, 2 / 3, 4 / 9, 2 / 9], t = [0, 3, 5, 9, 12, 15];
  let path = `M${f1(P.X(0))},${f1(P.Y(1))}`;
  for (let i = 1; i < 5; i++) path += ` H${f1(P.X(t[i]))} V${f1(P.Y(s[i]))}`;
  path += ` H${f1(P.X(15))}`;
  const plus = (x: number, y: number) => `<path d="M${f1(P.X(x))},${f1(P.Y(y) - 6)} v12 M${f1(P.X(x) - 6)},${f1(P.Y(y))} h12" stroke="${ROSE}" stroke-width="2.2" />`;
  const lab = (x: number, y: number, v: string) => halo(P.X(x) + 6, P.Y(y) - 7, v, INDIGO, { bold: true });
  const svg = `${svgOpen(W, H, 'カプラン・マイヤー曲線。3週で0.833、5週で0.667、9週で0.444、12週で0.222に下がり、7週と15週の打ち切りでは下がらない')}
    ${P.yTicks([0, 0.5, 1])}${P.xAxis([0, 3, 5, 7, 9, 12, 15])}
    <path d="${path}" fill="none" stroke="${INDIGO}" stroke-width="2.4" />${plus(7, 2 / 3)}${plus(15, 2 / 9)}
    ${lab(3, 5 / 6, '0.833')}${halo(P.X(5) - 5, P.Y(2 / 3) + 14, '0.667', INDIGO, { bold: true, anchor: 'end' })}${lab(9, 4 / 9, '0.444')}${halo(P.X(12) - 5, P.Y(2 / 9) + 14, '0.222', INDIGO, { bold: true, anchor: 'end' })}
    ${footLines(W, H, [{ s: '横軸＝週、縦軸＝生存率の推定値' }, { s: '＋＝打ち切り（下がらない）', color: ROSE }])}</svg>`;
  return fig(svg, '打ち切りの7週では階段は下がりません。そのかわり残りの人数が減り、9週の段が3分の1と大きくなります。');
}

// ============ 操作図と同じ数値で描く静止図（2.2・1.16・1.5・1.11・1.12・1.12b・2.3・3.1） ============
// 操作図は静的HTMLに出ないので、本文が指す図はここで描き、画面と静的HTMLの両方に同じものを出す。

// 2.2 節1：相関 0.8 の散布図と2つの主成分の向き
function pcaAxes(): string {
  const W = 344, H = 326, rho = 0.8, k = Math.SQRT1_2;
  const P = plane({ x0: 40, y0: 12, w: 262, h: 262, xMin: -3, xMax: 3, yMin: -3, yMax: 3 });
  const pts = whitenedPairs(60, 42).map(({ z1, z2 }) => ({ x: z1, y: rho * z1 + Math.sqrt(1 - rho * rho) * z2 }));
  const seg = (a: number, sx: number, sy: number, c: string, dash = '') => `<line x1="${f1(P.X(-a * k * sx))}" y1="${f1(P.Y(-a * k * sy))}" x2="${f1(P.X(a * k * sx))}" y2="${f1(P.Y(a * k * sy))}" stroke="${c}" stroke-width="2.4"${dash ? ` stroke-dasharray="${dash}"` : ''} />`;
  const svg = `${svgOpen(W, H, '数学と理科の標準化した点の散布図。相関0.8で右上がりの帯になり、赤線が帯の長い向き、灰色の破線が直交する短い向き')}
    ${P.yTicks([-2, 0, 2])}${P.xAxis([-2, 0, 2])}
    ${pts.map((p) => `<circle cx="${f1(P.X(p.x))}" cy="${f1(P.Y(p.y))}" r="3.2" fill="${INDIGO}" fill-opacity="0.5" />`).join('')}
    ${seg(3.9, 1, 1, ROSE)}${seg(1.9, 1, -1, SLATE, '5 4')}
    ${halo(P.X(-2.9), P.Y(2.55), '赤線：第1主成分の向き', ROSE, { bold: true })}
    ${halo(P.X(2.95), P.Y(-1.75), '破線：第2主成分の向き', SLATE, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '横軸＝数学、縦軸＝理科（どちらも標準化）' }])}</svg>`;
  return fig(svg, '60人分の点で、相関は 0.8 です。赤線の向きの分散は 1.8、破線の向きの分散は 0.2 です。');
}

// 1.16 共通：区間20本を1列に描く。lo〜hi mmHg を幅 w に写す
function ciRows(x0: number, w: number, top: number, rows: { m: number; e: number }[], ticks: number[]): string {
  const lo = -5, hi = 13, X = (v: number) => x0 + ((v - lo) / (hi - lo)) * w, base = top + CI_N * 8.4 + 8;
  return `<line x1="${f1(X(CI_MU))}" y1="${top - 2}" x2="${f1(X(CI_MU))}" y2="${base}" stroke="${ROSE}" stroke-width="1.5" stroke-dasharray="4 3" />
    ${rows.map(({ m, e }, i) => {
      const y = f1(top + 6 + i * 8.4), miss = Math.abs(m - CI_MU) > e, c = miss ? ROSE : INDIGO;
      return `<line x1="${f1(X(Math.max(lo, m - e)))}" y1="${y}" x2="${f1(X(Math.min(hi, m + e)))}" y2="${y}" stroke="${c}" stroke-width="${miss ? 2.8 : 1.9}" /><circle cx="${f1(X(m))}" cy="${y}" r="2.1" fill="${c}" />`;
    }).join('')}
    <line x1="${x0}" y1="${base}" x2="${x0 + w}" y2="${base}" stroke="${SLATE}" />
    ${ticks.map((t) => `<text x="${f1(X(t))}" y="${base + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}`;
}
const ciHits = (rows: { m: number; e: number }[]) => rows.filter(({ m, e }) => Math.abs(m - CI_MU) <= e).length;

// 1.16 節2：σ が分かっているときの95%信頼区間20本
function ciSim20(): string {
  const W = 344, H = 244, se = CI_SIGMA / Math.sqrt(10);
  const rows = drawZ(mulberry32(CI_SEED_Z)).map((z) => ({ m: CI_MU + se * z, e: 1.96 * se }));
  const hit = ciHits(rows);
  const svg = `${svgOpen(W, H, `10人に試して95%信頼区間を作ることを20回くり返した図。本当の効果4を含むのは20本中${hit}本`)}
    <text x="${W / 2}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">本当の効果 μ ＝ 4（動かない）</text>
    ${ciRows(14, 316, 24, rows, [-4, 0, 4, 8, 12])}
    ${footLines(W, H, [{ s: '横軸＝平均の下がり方（mmHg）、点＝その回の平均' }])}</svg>`;
  return fig(svg, `20本のうち、青の ${hit}本は μ を含み、赤の ${CI_N - hit}本は外しました。横線の長さはどれも ±3.72 です。`);
}

// 1.16 節3：s を使うと、倍率1.96では足りない。同じ20組を2つの倍率で比べる
function ciSimS(): string {
  const W = 344, H = 262, ds = drawMeanSd(mulberry32(CI_SEED_S)), r10 = Math.sqrt(10);
  const A = ds.map((d) => ({ m: d.m, e: (1.96 * d.s) / r10 })), B = ds.map((d) => ({ m: d.m, e: (2.262 * d.s) / r10 }));
  const head = (x: number, k: string, h: number) => `<text x="${x}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">倍率 ${k}</text><text x="${x}" y="30" text-anchor="middle" font-size="12.4" fill="${SLATE}">20本中 ${h}本が μ を含む</text>`;
  const svg = `${svgOpen(W, H, `同じ20組の標本から、倍率1.96と2.262で作った区間。1.96では${ciHits(A)}本、2.262では${ciHits(B)}本が本当の効果4を含む`)}
    ${head(87, '1.96', ciHits(A))}${head(257, '2.262', ciHits(B))}
    ${ciRows(8, 158, 40, A, [-4, 0, 4, 8, 12])}${ciRows(178, 158, 40, B, [-4, 0, 4, 8, 12])}
    ${footLines(W, H, [{ s: '赤い点線＝本当の効果 μ ＝ 4、赤い横線＝μ を外した区間' }])}</svg>`;
  return fig(svg, '左右の同じ高さの線は、同じ10人から作った区間です。横線の長さが回ごとに違うのは、s が回ごとに違うからです。');
}

// 1.5 節3：正規分布とラプラス分布（平均0・標準偏差1にそろえる）。下は右の裾を対数目盛で拡大
function kurtTails(): string {
  const W = 344, H = 366;
  const lap = (x: number) => Math.exp(-Math.abs(x) * Math.SQRT2) / Math.SQRT2;
  const b: Box = { x: 14, y: 12, w: 316, h: 132, xMin: -5, xMax: 5, yMax: 0.75 };
  const P = plane({ x0: 62, y0: 196, w: 268, h: 116, xMin: 2, xMax: 5, yMin: -6, yMax: -1 });
  const lg = (f: (x: number) => number) => (x: number) => Math.log10(f(x));
  const out = (f: (x: number) => number) => 2 * simpsonInt(f, 3, 30, 4000);
  const pN = out((x) => normPdf(x)), pL = Math.exp(-3 * Math.SQRT2);
  const svg = `${svgOpen(W, H, '平均と標準偏差をそろえた正規分布とラプラス分布。上は全体、下は2から5までの右の裾を対数目盛で拡大したもの')}
    ${area(b, lap, -5, 5, INDIGO, 0.12)}${curve(b, (x) => normPdf(x), SLATE, -5, 5, 2.2, '6 3')}${curve(b, lap, INDIGO, -5, 5, 2.2)}
    ${halo(PX(b, 0.5), PY(b, 0.6), 'ラプラス分布（尖度6）', INDIGO, { bold: true })}
    ${halo(PX(b, 1.15), PY(b, 0.3), '正規分布（尖度3）', '#475569', { bold: true })}
    ${axes(b, [-4, -2, 0, 2, 4])}
    <text x="14" y="184" font-size="12.4" font-weight="700" fill="${INK}">右の裾を拡大（縦軸は1目盛りで100倍）</text>
    ${[-5, -3, -1].map((v) => `<text x="56" y="${f1(P.Y(v) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${v === -1 ? '0.1' : v === -3 ? '0.001' : '0.00001'}</text><line x1="62" y1="${f1(P.Y(v))}" x2="330" y2="${f1(P.Y(v))}" stroke="#e2e8f0" />`).join('')}
    ${P.line(lg((x) => normPdf(x)), SLATE, 2.2, 2, 5, '6 3')}${P.line(lg(lap), INDIGO, 2.2)}
    ${P.xAxis([2, 3, 4, 5])}
    ${footLines(W, H, [{ s: '横軸＝平均から標準偏差の何倍離れているか' }])}</svg>`;
  return fig(svg, `標準偏差の3倍より外に出る確率は、正規分布で ${pct(pN, 2)}、ラプラス分布で ${pct(pL, 2)} と約${(pL / pN).toFixed(1)}倍です。下の図では、正規分布の裾だけが急に落ちます。`);
}

// 1.11 節2：指数分布から n 個とった平均を標準化した分布（n = 1・5・30）
function cltThree(): string {
  const W = 344, H = 398;
  const dens = (n: number) => (z: number) => { const r = Math.sqrt(n), v = z * r + n; return v < 0 ? 0 : gammaPdf(n)(v) * r; };
  const panel = (y: number, n: number) => {
    const b: Box = { x: 14, y, w: 316, h: 92, xMin: -4, xMax: 4, yMax: n === 1 ? 1.02 : 0.5 };
    const a = -Math.sqrt(n) + 1e-6, L = Math.max(-4, a);
    return `${area(b, dens(n), L, 4, INDIGO, 0.2)}${curve(b, dens(n), INDIGO, L, 4, 2.2)}${n === 1 ? `<line x1="${f1(PX(b, -1))}" y1="${f1(PY(b, 0))}" x2="${f1(PX(b, -1))}" y2="${f1(PY(b, 1))}" stroke="${INDIGO}" stroke-width="2.2" />` : ''}
      ${curve(b, (x) => normPdf(x), SLATE, -4, 4, 1.8, '5 4')}
      <text x="330" y="${y + 12}" text-anchor="end" font-size="12.4" font-weight="700" fill="${INDIGO}">n = ${n}</text>
      <text x="330" y="${y + 28}" text-anchor="end" font-size="12.4" fill="${SLATE}">歪度 ${f2(2 / Math.sqrt(n))}</text>
      ${axes(b, [-2, 0, 2])}`;
  };
  const svg = `${svgOpen(W, H, '指数分布から1個、5個、30個とった平均を標準化した分布と、標準正規分布。nが増えるほど標準正規分布に重なる')}
    ${panel(8, 1)}${panel(130, 5)}${panel(252, 30)}
    ${footLines(W, H, [{ s: '青＝標準化した平均の分布、灰の点線＝N(0,1)' }])}</svg>`;
  return fig(svg, 'n = 1 は元の指数分布そのもので、左端で切れた形です。n = 5 で山になり、n = 30 で点線にほぼ重なります。');
}

// 1.12 節2：自由度 2・5・10 のカイ二乗分布
function chi2Three(): string {
  const W = 344, H = 244;
  const b: Box = { x: 14, y: 14, w: 316, h: 174, xMin: 0, xMax: 25, yMax: 0.5 };
  const ks: [number, string, string, number, number][] = [[2, ROSE, ROSE, 1.3, 0.36], [5, AMBER, '#b45309', 4.6, 0.165], [10, INDIGO, INDIGO, 11.5, 0.1]];
  const svg = `${svgOpen(W, H, 'カイ二乗分布の密度。自由度2は0の近くが最も高く、5では山ができ、10では右へ動いて広がる')}
    ${ks.map(([k, c]) => curve(b, chi2Pdf(k), c, k === 2 ? 1e-6 : 0.001, 25, 2.2)).join('')}
    ${ks.map(([k, c]) => `<line x1="${f1(PX(b, k))}" y1="${b.y + b.h - 7}" x2="${f1(PX(b, k))}" y2="${b.y + b.h}" stroke="${c}" stroke-width="2.6" />`).join('')}
    ${ks.map(([k, , t, x, y]) => halo(PX(b, x), PY(b, y), `自由度 ${k}`, t, { bold: true })).join('')}
    ${axes(b, [0, 5, 10, 15, 20, 25])}
    ${footLines(W, H, [{ s: '横軸＝χ² の値、軸の上の短い線＝期待値（自由度と同じ）' }])}</svg>`;
  return fig(svg, '自由度 2・5・10 の期待値は 2・5・10、標準偏差は 2・3.16・4.47 で、山は右へ動きながら広がります。');
}

// 1.12 節3：t 分布と標準正規分布（自由度 2・9）
function tThree(): string {
  const W = 344, H = 366;
  const b: Box = { x: 14, y: 14, w: 316, h: 146, xMin: -5, xMax: 5, yMax: 0.42 };
  const z: Box = { x: 14, y: 208, w: 316, h: 104, xMin: 2, xMax: 5, yMax: 0.075 };
  const three = (q: Box) => `${curve(q, (x) => normPdf(x), SLATE, q.xMin, q.xMax, 2, '5 4')}${curve(q, tPdf(9), INDIGO, q.xMin, q.xMax, 2.2)}${curve(q, tPdf(2), AMBER, q.xMin, q.xMax, 2.2)}`;
  const svg = `${svgOpen(W, H, 't分布と標準正規分布。上は全体、下は2から5までの右の裾の拡大。自由度2の裾が最も高く、9、標準正規分布の順に低くなる')}
    ${three(b)}${axes(b, [-4, -2, 0, 2, 4])}
    ${halo(PX(b, 0.75), PY(b, 0.36), 'N(0,1)（点線）', '#475569', { bold: true })}${halo(PX(b, 1.35), PY(b, 0.24), '自由度 9', INDIGO, { bold: true })}${halo(PX(b, 2.4), PY(b, 0.1), '自由度 2', '#b45309', { bold: true })}
    <text x="14" y="198" font-size="12.4" font-weight="700" fill="${INK}">右の裾を拡大（2より右）</text>
    ${three(z)}${axes(z, [2, 3, 4, 5])}
    ${footLines(W, H, [{ s: '横軸＝T の値。山が低い分布ほど、裾が高い' }])}</svg>`;
  return fig(svg, `2を超える確率（右側だけ）は、自由度2で ${pct(simpsonInt(tPdf(2), 2, 4000, 400000))}、自由度9で ${pct(simpsonInt(tPdf(9), 2, 100, 4000))}、N(0,1) で ${pct(1 - Phi(2))} です。`);
}

// 1.12b 節1：F 分布（自由度の組 3つ）
function fThree(): string {
  const W = 344, H = 250;
  const b: Box = { x: 14, y: 14, w: 316, h: 178, xMin: 0, xMax: 4, yMax: 1.45 };
  const ks: [number, number, string, string, number, number][] = [[3, 10, AMBER, '#b45309', 1.85, 0.3], [10, 15, INDIGO, INDIGO, 1.3, 0.72], [50, 50, TEAL, TEAL, 1.12, 1.28]];
  const svg = `${svgOpen(W, H, 'F分布の密度。自由度が3と10、10と15、50と50の3本。自由度が大きいほど1のまわりに集まる')}
    <line x1="${f1(PX(b, 1))}" y1="${b.y}" x2="${f1(PX(b, 1))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    ${ks.map(([p, q, c]) => curve(b, fPdf(p, q), c, 0.001, 4, 2.2)).join('')}
    ${ks.map(([p, q, , t, x, y]) => halo(PX(b, x), PY(b, y), `F(${p}, ${q})`, t, { bold: true })).join('')}
    ${axes(b, [0, 1, 2, 3, 4])}
    ${footLines(W, H, [{ s: '横軸＝標本分散の比、赤い点線＝比が1' }])}</svg>`;
  const over = (p: number, q: number) => simpsonInt(fPdf(p, q), 2, 400, 40000);
  return fig(svg, `比が2以上になる確率は、F(3, 10) で ${pct(over(3, 10), 0)}、F(10, 15) で ${pct(over(10, 15), 0)}、F(50, 50) で ${pct(over(50, 50), 1)} です。自由度が大きいほど、比は1の近くに集まります。`);
}

// 2.3 節1：相関が 0.6 のときと 0 のときの LDA の境界（同じ乱数の60点）
function ldaCorrZero(): string {
  const W = 344, H = 262, L = [standardNormalPairs(30, 7), standardNormalPairs(30, 99)];
  const panel = (x0: number, rho: number) => {
    const P = plane({ x0, y0: 40, w: 150, h: 162, xMin: -3.7, xMax: 3.7, yMin: -4, yMax: 4 });
    const g = L.map((zs, i) => zs.map(({ z1, z2 }) => ({ x: (i ? 1 : -1) + z1, y: rho * z1 + Math.sqrt(1 - rho * rho) * z2 })));
    const err = g[0].filter((p) => p.x - rho * p.y > 0).length + g[1].filter((p) => p.x - rho * p.y < 0).length;
    const mid = g[0].filter((p) => p.x > 0).length + g[1].filter((p) => p.x < 0).length;
    return `<text x="${x0 + 75}" y="14" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">相関 ${rho}</text>
      <text x="${x0 + 75}" y="31" text-anchor="middle" font-size="12.4" fill="${SLATE}">誤り：藍 ${err}点、破線 ${mid}点</text>
      <rect x="${x0}" y="40" width="150" height="162" fill="none" stroke="#cbd5e1" />
      ${g.map((ps, i) => ps.filter((p) => Math.abs(p.x) < 3.6 && Math.abs(p.y) < 3.9).map((p) => `<circle cx="${f1(P.X(p.x))}" cy="${f1(P.Y(p.y))}" r="2.8" fill="${i ? ROSE : TEAL}" fill-opacity="0.55" />`).join('')).join('')}
      <line x1="${f1(P.X(-4 * rho))}" y1="${f1(P.Y(-4))}" x2="${f1(P.X(4 * rho))}" y2="${f1(P.Y(4))}" stroke="${INDIGO}" stroke-width="${rho ? 2.6 : 4}" />
      <line x1="${f1(P.X(0))}" y1="${f1(P.Y(-4))}" x2="${f1(P.X(0))}" y2="${f1(P.Y(4))}" stroke="${rho ? SLATE : '#fff'}" stroke-width="1.8" stroke-dasharray="5 4" />`;
  };
  const svg = `${svgOpen(W, H, '同じ乱数の60点で比べたLDAの境界。相関0.6では斜めの線、相関0では「無料」だけで分ける縦の線に重なる')}
    ${panel(12, 0.6)}${panel(182, 0)}
    ${footLines(W, H, [{ s: '赤の点＝スパム、緑の点＝正常。藍の線＝LDA の境界' }, { s: '破線＝「無料」だけの境界。横軸＝「無料」、縦軸＝長さ' }])}</svg>`;
  return fig(svg, '相関が0だと、LDA の境界は「無料」だけの境界と同じ縦線になります。2本の線は重なり、誤りの数も同じです。');
}

// 3.1 節2：機械のずれの事後分布（n = 1・5・20）
function normalUpdateThree(): string {
  const W = 344, H = 262;
  const b: Box = { x: 14, y: 14, w: 316, h: 190, xMin: -2.5, xMax: 3, yMax: 3.8 };
  const post = (n: number) => { const v = 1 / (1 + n / 0.25); return { m: v * n * 1.5 / 0.25, s: Math.sqrt(v) }; };
  const ns: [number, string, string][] = [[1, AMBER, '#b45309'], [5, TEAL, TEAL], [20, INDIGO, INDIGO]];
  const svg = `${svgOpen(W, H, '機械のずれの事前分布N(0,1)と、測定1回、5回、20回の後の事後分布。回数が増えるほど1.5に近づき細くなる')}
    <line x1="${f1(PX(b, 1.5))}" y1="${b.y}" x2="${f1(PX(b, 1.5))}" y2="${b.y + b.h}" stroke="${ROSE}" stroke-width="1.3" stroke-dasharray="4 3" />
    ${curve(b, (x) => normPdf(x), SLATE, -2.5, 3, 2, '5 4')}
    ${ns.map(([n, c]) => { const q = post(n); return curve(b, (x) => normPdf(x, q.m, q.s), c, Math.max(-2.5, q.m - 5 * q.s), Math.min(3, q.m + 5 * q.s), 2.2); }).join('')}
    ${halo(PX(b, -1.2), PY(b, 0.5), '事前分布', '#475569', { anchor: 'middle', bold: true })}
    ${ns.map(([n, , t]) => { const q = post(n); return halo(PX(b, q.m - q.s) - 6, PY(b, normPdf(1) * 1.25 / q.s), `n = ${n}`, t, { anchor: 'end', bold: true }); }).join('')}
    ${axes(b, [-2, -1, 0, 1, 1.5, 2, 3])}
    ${footLines(W, H, [{ s: '横軸＝機械のずれ μ（mm）、赤い点線＝測定の平均 1.5' }])}</svg>`;
  return fig(svg, `事後平均は、1回で ${f2(post(1).m)}、5回で ${f2(post(5).m)}、20回で ${f2(post(20).m)} mm です。標準偏差は ${f2(post(1).s)}、${f2(post(5).s)}、${f2(post(20).s)} mm と小さくなります。`);
}

// 3.1 節5：サンプル50個と1500個のヒストグラム（操作図と同じ鎖の先頭から使う）
function mcmcTwo(): string {
  const W = 344, H = 330, all = runMetropolis(1500, 2);
  const panel = (y: number, n: number) => {
    const b: Box = { x: 14, y, w: 316, h: 104, xMin: -5, xMax: 5, yMax: 0.62 };
    const c = new Array(20).fill(0);
    for (const v of all.slice(0, n)) c[Math.min(19, Math.max(0, Math.floor((v + 5) / 0.5)))]++;
    const bw = 316 / 20;
    return `${c.map((k, i) => { const d = Math.min(k / (n * 0.5), 0.62), h = (d / 0.62) * 104; return `<rect x="${f1(14 + i * bw + 0.6)}" y="${f1(y + 104 - h)}" width="${f1(bw - 1.2)}" height="${f1(h)}" fill="${INDIGO}" fill-opacity="0.45" />`; }).join('')}
      ${curve(b, mcmcTarget, ROSE, -5, 5, 2.2)}
      ${halo(14, y + 10, `サンプル ${n}個`, INDIGO, { bold: true })}${axes(b, [-4, -2, 0, 2, 4])}`;
  };
  const svg = `${svgOpen(W, H, '山が2つある分布を、サンプル50個と1500個のヒストグラムで近似した図。50個では右の山に偏り、1500個では曲線に沿う')}
    ${panel(12, 50)}${panel(154, 1500)}
    ${footLines(W, H, [{ s: '赤い線＝サンプルで近づけたい分布、棒＝ヒストグラム' }, { s: '横軸＝母数の値' }])}</svg>`;
  const right = (n: number) => pct(all.slice(0, n).filter((v) => v > 0).length / n, 0);
  return fig(svg, `答えの分かっている分布で試した例で、右の山に入る割合は本来50%です。50個では ${right(50)}、1500個では ${right(1500)} でした。`);
}

const SHAPE_FIGS_RAW: Record<string, () => string> = {
  'f-pca-axes': pcaAxes, 'f-ci-twenty': ciSim20, 'f-ci-twenty-s': ciSimS, 'f-kurt-tails': kurtTails, 'f-clt-three': cltThree, 'f-chi2-three': chi2Three, 'f-t-three': tThree, 'f-f-three': fThree, 'f-lda-corr0': ldaCorrZero, 'f-normal-update': normalUpdateThree, 'f-mcmc-two': mcmcTwo,
  'f-pr-normal-band': prNormalBand,
  'f-pr-chi2-tails': prChi2Tails,
  'f-pr-one-two-sided': prOneTwoSided,
  'f-pr-die-bars': prDieBars,
  'f-pr-two-lines': prTwoLines,
  'f-pr-km-steps': prKmSteps,
  'f-em-steps': emSteps,
  'f-missing-types': missingTypes,
  'f-systematic-temp': systematicTemp,
  'f-fpc-enumerate': fpcEnumerate,
  'f-ability-axes': abilityAxes,
  'f-iris-axis': irisAxis,
  'f-svm-margin': svmMargin,
  'f-qda-line': qdaLine,
  'f-design-matrix': designMatrix,
  'f-cauchy-lamp': cauchyLamp,
  'f-ratio-aging': betaAging,
  'f-ratio-conc': betaConc,
  'f-qq-rain50': qqRain50,
  'f-qq-rain10': qqRain10,
  'f-excl-indep': exclIndep,
  'f-women-eng': womenEng,
  'f-overlap-range': overlapRange,
  'f-three-counts': threeCounts,
  'f-ttest-answer': tTestAnswer,  'f-ttest-ci': tTestCi, 'f-ttest-sides': tTestSides, 'f-paired-slope': pairedSlope, 'f-paired-var-t': pairedVarT, 'f-placebo-blocks': placeboBlocks, 'f-ttest-two-n': tTestTwoN, 'f-welch-se': welchSe, 'f-welch-false': welchAlpha,
  'f-pmf': pmfDice,
  'f-pdf': pdfHeight,
  'f-density-over-1': densityOver1,
  'f-survival': survival,
  'f-same-moments': sameMomentsDifferentShape,
  'f-skew-mean-median': skewMeanMedian,
  'f-moment-contrib': momentContrib,
  'f-zero-corr': zeroCorr, 'f-corr-five': corrFive, 'f-var-2x': varTwoX, 'f-indep-uncorr': indepUncorr, 'f-confounder': confounder, 'f-total-mean': totalMean,
  'f-total-var': totalVariance,
  'f-linear-transform': linearTransform,
  'f-ev-balance': evBalance, 'f-ev-balance-cont': evBalanceCont,
  'f-var-squares': varSquares,
  'f-two-vs-double': sumVsDouble,
  'f-binomial': binomialShapes,
  'f-uniform': uniformDice,
  'f-bernoulli': bernoulli,
  'f-hypergeo': hypergeo, 'f-binom-paths': binomPaths, 'f-draw-change': drawChange, 'f-hg-count': hgCount, 'f-binom-or-hg': binomOrHg, 'f-fpc': fpcCurve, 'f-binom-add': binomSum, 'f-hg-second': hgSecond, 'f-hg-pull': hgPull,
  'f-poisson': poissonShapes, 'f-poisson-tail': poissonTail, 'f-poisson-overdisp': poissonOverdisp, 'f-poisson-slice': poissonSlice, 'f-poisson-binom': poissonFromBinom, 'f-continuity': continuityCorrection, 'f-poisson-add': poissonSum, 'f-pgf-grid': pgfGrid, 'f-poisson-to-normal': poissonToNormal, 'f-geometric': geometricShape,
  'f-exponential': exponentialShape, 'f-wait-total': gammaShape, 'f-ratio-dist': betaShape, 'f-lognormal': lognormalShape, 'f-cauchy': cauchyShape, 'f-cauchy-integral': cauchyIntegral,
  'f-normal-areas': normalAreas,
  'f-normal-params': normalParams,
  'f-standardize': standardizeTail,
  'f-normal-affine': normalAffine,
  'f-normal-plus': normalSum,
  'f-clt-coin': cltCoin,
  'f-bayes-tree': bayesTree,
  'f-factory-tree': factoryTree,
  'f-venn3': venn3,
  'f-dice-venn': diceVenn,
  'f-pass-grid': passGrid,
  'f-overfit': overfit,
  'f-bivariate': bivariateNormal, 'f-cov-matrix': covMatrix, 'f-transform-strips': transformStrips, 'f-conditional': conditionalNormal, 'f-max-shift': maxShift, 'f-mahalanobis': mahalanobis, 'f-uncorr-dependent': uncorrelatedDependent, 'f-fold-square': foldSquare, 'f-wait-pair': expSum, 'f-shear-area': shearArea, 'f-shear-half': shearHalf, 'f-max-cdf': maxCdf, 'f-gev-types': gevTypes, 'f-marginal': marginalNormal, 'f-linear-uv': linearUV, 'f-independent-slices': independentSlices, 'f-min-parts': minParts, 'f-max-mean': maxMean, 'f-max-shifted': maxShifted, 'f-annual-max': annualMax, 'f-tail-types': tailTypes, 'f-weibull-mirror': weibullMirror,
  'f-lln': lln,
  'f-cauchy-mean': cauchyMean,
  'f-mean-narrow': meanNarrow,
  'f-dist-family': distFamily,
  'f-noncentral-t': noncentralT, 'f-chi2-tail': chi2Tail, 'f-t-tail': tTail, 'f-t-fold': tFold, 'f-df-three': dfThree, 'f-t-scale': tScale, 'f-rcbd-layout': rcbdLayout, 'f-rcbd-ss': rcbdSS, 'f-rep-repeat': repVsRepeat, 'f-rcbd-fields': rcbdDots, 'f-bibd': bibdGrid, 'f-latin': latinSquare, 'f-split-plot': splitPlot, 'f-l4-balance': l4Balance, 'f-l4-alias': l4Alias, 'f-confound': confoundFields, 'f-design-choice': designChoice, 'f-half-cube': halfCube, 'f-f-spread': fRatioSpread, 'f-runs-growth': runsGrowth, 'f-ln-df': lnDf, 'f-f-tail': fTail,
  'f-order-stats': orderStats, 'f-order-split': orderSplit, 'f-median-spread': medianSpread, 'f-poisson-test': poissonTest, 'f-gof-dice': gofDice, 'f-corr-crit': corrCrit, 'f-fisher-z': fisherZ,
  'f-quantile': quantileFn, 'f-hist-to-pdf': histToPdf, 'f-quantile-step': quantileStep, 'f-endpoints': endpoints, 'f-score-two': scoreTwo, 'f-score-cdf': scoreCdf, 'f-nminus1': nMinus1, 'f-ci-z': ciZ, 'f-ci-flip': ciFlip, 'f-ci-yardstick': () => ciRuler(false), 'f-ci-answer': () => ciRuler(true), 'f-z-levels': zLevels, 'f-ci-indiv': ciIndiv, 'f-ci-n-width': ciNWidth, 'f-t-df': tDf, 'f-ci-short-s': ciShortS, 'f-ci-t': ciT, 'f-ci-coverage': ciCoverage, 'f-ci-chi2': ciChi2, 'f-ci-chi2-flip': ciChi2Flip, 'f-ci-prop-n': ciPropN, 'f-ci-exact': ciExact, 'f-ci-diff': ciDiff, 'f-paired': pairedDiff, 'f-welch-df': welchDf, 'f-pool-pull': poolPull, 'f-pool-coverage': poolCoverage, 'f-paired-indep': pairedIndep, 'f-ci-diff-choose': ciDiffChoose, 'f-pool-cases': poolCases, 'f-paired-var': pairedVar, 'f-one-sided': oneSided, 'f-wald-coverage': waldCoverage, 'f-jackknife': jackknife, 'f-np-region': npRegion, 'f-ump-power': umpPower, 'f-three-tests': threeTests, 'f-canonical-disc': canonicalDisc, 'f-ci-ad': ciAd, 'f-power-design': powerDesign, 'f-power-curve': powerCurve, 'f-wls': wls, 'f-lasso-ridge': lassoRidge, 'f-logit-probit': logitProbit, 'f-odds-lines': oddsLines, 'f-tolerance-s': toleranceS, 'f-logis-norm': logisNorm, 'f-pois-rain': poisRain, 'f-irls-loop': irlsLoop, 'f-glm-link': glmLink, 'f-probit-tail': probitTail, 'f-pearson-resid': pearsonResid, 'f-deviance-diff': devianceDiff, 'f-or-ci': orCi, 'f-suff-poisson': suffPoisson, 'f-median-cdf': medianCdf,
  'f-likelihood': likelihood, 'f-estimator-flow': estimatorFlow, 'f-likelihood-peak': likelihoodLog, 'f-likelihood-trouble': likelihoodTrouble, 'f-mm-vs-mle': mmVsMle, 'f-uniform-mm-mle': uniformMmMle, 'f-mle-var-bias': mleVarBias, 'f-sumsq-min': sumSqMin,
  'f-darts': darts, 'f-variance-estimators': varianceEstimators, 'f-consistency': consistency, 'f-mean-vs-median': meanVsMedian, 'f-info-sharpness': infoSharpness, 'f-estimator-classes': estimatorClasses, 'f-weekend-slope': partialCoef,
  'f-reject': rejectRegion,
  'f-ci-test': ciVsTest,
  'f-ttest-one': tTestOne, 'f-mh-path': mhPath, 'f-gibbs-path': gibbsPath, 'f-signed-rank': signedRank, 'f-kw-ranks': kwRanks, 'f-rank-scatter': rankScatter, 'f-chi2-test': chi2Test, 'f-np-three': npThree, 'f-np-swap': npSwap, 'f-np-budget': npBudget, 'f-ump-lines': umpLines, 'f-wald-parabola': waldParabola, 'f-wald-two-axes': waldTwoAxes, 'f-five-tests-p': fiveTestsP, 'f-binom-exact': binomExact, 'f-z-to-chi2': zToChi2, 'f-three-converge': threeConverge, 'f-var-two-points': varTwoPoints, 'f-wald-ci': waldCi, 'f-wald-size': waldSize, 'f-var-ci-sides': varCiSides, 'f-chi2-both-tails': chi2BothTails, 'f-var-kurtosis': varKurtosis, 'f-f-recip': fRecip, 'f-f-ratio-ci': fRatioCi, 'f-var-pretest': varPretest, 'f-f-test': fTest,
  'f-pred-interval': predInterval, 'f-resid-band': residBand, 'f-se-spread': seSpread, 'f-coef-t': coefT, 'f-coef-ci': coefCI, 'f-reg-f': regF, 'f-pred-n': predByN, 'f-reg-ss': regSSSplit, 'f-t-square-f': partialFt, 'f-pred-tri': predTriangle, 'f-coef-sampling': coefSampling, 'f-df-shrink': dfShrink, 'f-answer-line': answerLine, 'f-ci-t-link': ciTLink, 'f-drop-ss': partialSS, 'f-r2-steps': r2Steps, 'f-adjr2-why': adjR2Why, 'f-aic-parts': aicParts, 'f-select-lattice': selectLattice, 'f-humid-three': humidThree, 'f-penalty': penaltyLines, 'f-rss-profile': rssProfile, 'f-selected-t': selectedT, 'f-aic-t-border': aicTBorder,
  'f-joint-mosaic': jointMosaic,
  'f-joint-mosaic-indep': jointMosaicIndep,
  'f-joint-density-grid': jointDensityGrid,
  'f-joint-range-shape': jointRangeShape,
  'f-joint-cond-slice': jointCondSlice,
  'f-pvalue': pValue,
  'f-anova': anovaDots,
  'f-dendrogram': dendrogram,
  'f-linkage': linkage,
  'f-kmeans-steps': kmeansSteps,
  'f-elbow': elbowCurve,
  'f-dist-four': distFour, 'f-scale-std': scaleStd, 'f-dist-matrix': distMatrix, 'f-ward': wardMerge, 'f-link-shapes': linkShapes, 'f-kmeans-init': kmeansInit, 'f-kmeans-shape': kmeansShape, 'f-sil-ab': silAB, 'f-sil-k': silK,
  'f-timeseries': timeSeries, 'f-ts-diff': tsDiff, 'f-ts-acf': tsAcfPacf, 'f-state-space': stateSpace,
  'f-markov-converge': markovConverge, 'f-markov-tokyo': markovTokyo, 'f-orings': oringsLogit, 'f-height17': height17, 'f-tokyo-max': tokyoMaxRain, 'f-iv-four': ivFour, 'f-markov-fail': markovFail, 'f-random-walk': randomWalkPaths,
  'f-periodogram': periodogram,
  'f-km': kaplanMeier, 'f-hazard-shapes': hazardShapes, 'f-cox-ph': coxPH, 'f-fisher-exact': fisherExact, 'f-cond-indep': condIndep,
  'f-montecarlo': monteCarloPi,
  'f-loglik': logLikCurvature, 'f-loglik-mix': logLikMix, 'f-mle-sampling': mleSampling, 'f-sqrtn': sqrtNScale, 'f-logit-interval': logitInterval, 'f-delta-slope': deltaSlope,
  'f-qq': qqPlot,
  'f-rank-ab': rankSum,
  'f-test-choice': testChoice,
  'f-rank-pairs': rankPairs, 'f-rank-u-dist': rankUDist, 'f-rank-vs-t': rankVsT, 'f-perm-dist': permDist,
  'f-rank-scopes': rankScopes, 'f-rank-shift': rankShift, 'f-rank-eff': rankEfficiency, 'f-spearman-ranks': spearmanRanks,
  'f-interaction': interactionPlot, 'f-interaction-pred': interactionPred, 'f-twoway-ss': twoWaySS, 'f-twoway-f': twoWayF, 'f-twoway-rep': twoWayRep, 'f-twoway-dev': twoWayDev, 'f-twoway-flow': twoWayFlow, 'f-twoway-df': twoWayDf,
  'f-factor-path': factorPath,
  'f-factor-vs-pca': pcaPath,
  'f-factor-rotation': factorRotation,
  'f-strata-cluster': strataVsCluster,
  'f-mds': mdsMap,
  'f-lda': ldaBoundary, 'f-lda-discount': ldaDiscount, 'f-lda-project': ldaProject, 'f-prior-thr': priorThreshold, 'f-lda-ratio': ldaRatio, 'f-lda-scores': ldaScores, 'f-lda-maha': ldaMaha, 'f-lda-equal': ldaEqual, 'f-conf-bars': confBars, 'f-auc-three': aucThree, 'f-auc-pairs': aucPairs,
  'f-qda': qdaBoundary,
  'f-cook': cookLeverage,
  'f-resid': residPatterns,
  'f-collinear': collinearCoefs, 'f-vif-curve': vifCurve, 'f-hat-x': hatByX, 'f-cook-map': cookMap, 'f-hat-weight': hatWeight, 'f-std-resid': stdResid, 'f-dw-three': dwThree, 'f-boxcox-resid': boxcoxResid, 'f-boxcox-curves': boxcoxCurves, 'f-wls-scaled': wlsScaled, 'f-ridge-biasvar': ridgeBiasVar, 'f-reg-path': regPath, 'f-rent-fit': rentFit, 'f-collinear-valley': collinearValley, 'f-gls-matrices': glsMatrices, 'f-ar-resid': arResid, 'f-ridge-scale-stab': ridgeScaleStab, 'f-ridge-cv': ridgeCv,
  'f-pca-scree': pcaScree,
  'f-pca-loading': pcaLoading,
  'f-cv-grid': cvGrid, 'f-bic-penalty': bicPenalty, 'f-bic-tail': bicTail, 'f-cp-plot': cpPlot, 'f-aic-bic-bars': aicBicBars, 'f-cp-parts': cpParts, 'f-cv-aic-same': cvAicSame,
  'f-aic-optimism': aicOptimism,
  'f-roc': rocCurve,
  'f-biasvar': biasVariance,
  'f-dag-basic': dagBasic, 'f-dsep-practice': dsepPractice, 'f-simpson': simpsonFig,
  'f-dag-front': dagFront,
  'f-dag-iv': dagIV, 'f-frontdoor-calc': frontdoorCalc, 'f-mediation': mediationFig,
  'f-ca': correspondenceMap,
  'f-ca-profile': caProfile,
  'f-mds-steps': mdsSteps,
  'f-sem-path': semPath,
  'f-cca-weight': ccaWeight, 'f-cca-pairs': ccaPairs, 'f-cca-vs-reg': ccaVsReg, 'f-sem-gap': semGap, 'f-sem-fit': semFitLines, 'f-cca-matrix': ccaMatrix, 'f-sem-reverse': semReverse,
  'f-mv-choose': mvChoose,
  'f-bayes-spam': bayesSpam, 'f-conjugate-coin': betaUpdate, 'f-shrinkage': shrinkage,
  'f-bayes-product': bayesProduct, 'f-normal-weight': normalWeight, 'f-prior-washout': priorWashout, 'f-credible': credibleInterval, 'f-prior-scale': priorScale, 'f-jeffreys': jeffreysU, 'f-marginal-samples': marginalSamples, 'f-hier-tree': hierTree, 'f-flat-posterior': flatPosterior, 'f-jeffreys-invariant': jeffreysInvariant, 'f-cred-vs-conf': credVsConf, 'f-school-noise': schoolNoise, 'f-shrink-weight': shrinkWeight,
  'f-memoryless-geo': memorylessGeo, 'f-negbin-strip': negbinStrip,
  'f-memoryless-cont': memorylessExp,
  'f-em': emResponsibility,
  'f-inverse-cdf': inverseCdf, 'f-rejection': rejectionSampling, 'f-bootstrap': bootstrap,
  'f-calc-slope': calcSlope, 'f-calc-slice': calcPartial, 'f-calc-area': calcArea, 'f-calc-subst': calcSubst, 'f-mat-rowcol': matRowCol, 'f-mat-det': matDet, 'f-mat-eigen': matEigen, 'f-mat-mahal': matMahal, 'f-mat-dirvar': matDirVar, 'f-mat-collapse': matCollapse,
  'f-ser-stairs': sumStairs, 'f-ser-geo': sumGeo, 'f-ser-efact': sumExp, 'f-ser-tangent': sumTangent, 'f-ser-limit': sumLimit, 'f-ser-delta': serDelta,
};

// 390px の画面（図の描画幅 約316px）で、どの文字も実効 11px 以上にする（O-3-47・11-17 監督）。
// 図ごとに viewBox の幅から必要な font-size を出し、それより小さい指定だけを引き上げる。重なりは svg-overlap-guard が見張る
const MIN_EFFECTIVE_PX = 11.05, DRAW_WIDTH = 316;
function enforceMinFont(svg: string): string {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return svg;
  const need = (MIN_EFFECTIVE_PX * +vb[1]) / DRAW_WIDTH;
  return svg.replace(/font-size="([\d.]+)"/g, (m, v) => (+v < need ? `font-size="${need.toFixed(1)}"` : m));
}
// ============ 1.21b 節1：反復と繰り返し測定（別々の3区画を1回ずつ／1区画を3回） ============
function repVsRepeat(): string {
  const W = 344, H = 240;
  const b: Box = { x: 40, y: 34, w: 290, h: 140, xMin: 0, xMax: 2, yMax: 30 };
  const yMin = 18;
  const py = (v: number) => b.y + b.h - ((v - yMin) / (b.yMax - yMin)) * b.h;
  const left = [20, 26, 27], right = [26.8, 27.0, 27.3];
  const ticks = [18, 20, 22, 24, 26, 28, 30];
  const xL = PX(b, 0.5), xR = PX(b, 1.5);
  const dots = (xs: number[], x: number, c: string) => xs.map((v, i) => `<circle cx="${f1(x - 14 + i * 14)}" cy="${f1(py(v))}" r="5" fill="${c}" />`).join('');
  const span = (xs: number[], x: number, c: string) => `<line x1="${f1(x + 30)}" y1="${f1(py(Math.max(...xs)))}" x2="${f1(x + 30)}" y2="${f1(py(Math.min(...xs)))}" stroke="${c}" stroke-width="2" />
    <line x1="${f1(x + 25)}" y1="${f1(py(Math.max(...xs)))}" x2="${f1(x + 35)}" y2="${f1(py(Math.max(...xs)))}" stroke="${c}" stroke-width="2" />
    <line x1="${f1(x + 25)}" y1="${f1(py(Math.min(...xs)))}" x2="${f1(x + 35)}" y2="${f1(py(Math.min(...xs)))}" stroke="${c}" stroke-width="2" />`;
  const svg = `${svgOpen(W, H, '肥料Aの収量。左は別々の3区画を1回ずつ測り20・26・27kgと7kgの幅で散らばる。右は1区画を3回測り26.8・27.0・27.3kgと0.5kgの幅にしか散らばらない')}
    <text x="${b.x}" y="${b.y - 12}" font-size="12.4" fill="${SLATE}">肥料 A の収量（kg）</text>
    ${ticks.map((t) => `<line x1="${b.x}" y1="${f1(py(t))}" x2="${b.x + b.w}" y2="${f1(py(t))}" stroke="#e2e8f0" stroke-width="1" /><text x="${b.x - 6}" y="${f1(py(t) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    ${dots(left, xL, INDIGO)}${span(left, xL, INDIGO)}
    <text x="${f1(xL + 40)}" y="${f1(py(23.5) + 4)}" font-size="12.4" font-weight="700" fill="${INDIGO}">幅 7</text>
    ${dots(right, xR, AMBER)}
    <text x="${f1(xR + 30)}" y="${f1(py(27) + 4)}" font-size="12.4" font-weight="700" fill="#b45309">幅 0.5</text>
    <text x="${f1(xL)}" y="${b.y + b.h + 18}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">反復：別々の3区画</text>
    <text x="${f1(xL)}" y="${b.y + b.h + 34}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">を1回ずつ</text>
    <text x="${f1(xR)}" y="${b.y + b.h + 18}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#b45309">繰り返し測定：</text>
    <text x="${f1(xR)}" y="${b.y + b.h + 34}" text-anchor="middle" font-size="12.4" fill="#b45309">1区画を3回</text>
  </svg>`;
  const cap = '左の3点は次の節の畑1〜3の肥料 A です。この散らばりには、区画どうしの土の違いが入ります。右は同じ区画を測り直しただけで、測るときの揺れしか入りません。';
  return fig(svg, cap);
}

// ============ 1.21b 節2：畑ごとの3つの肥料の収量（畑の段差と肥料の差） ============
function rcbdDots(): string {
  const W = 344, H = 270;
  const data = [[20, 23, 23], [26, 27, 29], [27, 30, 33], [31, 34, 35]];
  const yMin = 18, yMax = 36;
  const b = { x: 40, y: 30, w: 290, h: 170 };
  const py = (v: number) => b.y + b.h - ((v - yMin) / (yMax - yMin)) * b.h;
  const col = [INDIGO, AMBER, ROSE];
  const cx = (i: number) => b.x + (i + 0.5) * (b.w / 4);
  const tm = [0, 1, 2].map((j) => data.reduce((a, r) => a + r[j], 0) / 4);
  const g = (tm[0] + tm[1] + tm[2]) / 3;
  const ticks = [18, 21, 24, 27, 30, 33, 36];
  const body = data.map((r, i) => {
    const m = (r[0] + r[1] + r[2]) / 3;
    return `<line x1="${f1(cx(i) - 26)}" y1="${f1(py(m))}" x2="${f1(cx(i) + 26)}" y2="${f1(py(m))}" stroke="${TEAL}" stroke-width="3" />
      <text x="${f1(cx(i))}" y="${f1(py(Math.max(...r)) - 10)}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">${num(m)}</text>
      <polyline points="${r.map((v, j) => `${f1(cx(i) - 16 + j * 16)},${f1(py(v))}`).join(' ')}" fill="none" stroke="#94a3b8" stroke-width="1.4" />
      <polyline points="${tm.map((t, j) => `${f1(cx(i) - 16 + j * 16)},${f1(py(m + t - g))}`).join(' ')}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3" />
      ${r.map((v, j) => `<circle cx="${f1(cx(i) - 16 + j * 16)}" cy="${f1(py(v))}" r="5" fill="${col[j]}" />`).join('')}
      <text x="${f1(cx(i))}" y="${b.y + b.h + 16}" text-anchor="middle" font-size="12.4" fill="${INK}">畑${i + 1}</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '横に畑1から4、縦に収量。畑の平均（緑の横棒）は22.0・27.3・30.0・33.3と11kg以上違う。どの畑でもAが最も低く、肥料の平均の差は最大4kg')}
    <text x="${b.x}" y="${b.y - 14}" font-size="12.4" fill="${SLATE}">収量（kg）</text>
    ${ticks.map((t) => `<line x1="${b.x}" y1="${f1(py(t))}" x2="${b.x + b.w}" y2="${f1(py(t))}" stroke="#e2e8f0" stroke-width="1" /><text x="${b.x - 6}" y="${f1(py(t) + 4)}" text-anchor="end" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    ${body}
    <circle cx="70" cy="${H - 34}" r="5" fill="${INDIGO}" /><text x="80" y="${H - 30}" font-size="12.4" fill="${INDIGO}">A</text>
    <circle cx="110" cy="${H - 34}" r="5" fill="${AMBER}" /><text x="120" y="${H - 30}" font-size="12.4" fill="#b45309">B</text>
    <circle cx="150" cy="${H - 34}" r="5" fill="${ROSE}" /><text x="160" y="${H - 30}" font-size="12.4" fill="${ROSE}">C</text>
    <line x1="190" y1="${H - 34}" x2="214" y2="${H - 34}" stroke="${TEAL}" stroke-width="3" /><text x="220" y="${H - 30}" font-size="12.4" fill="${TEAL}">畑の平均</text>
    <line x1="70" y1="${H - 12}" x2="94" y2="${H - 12}" stroke="${INK}" stroke-width="1.4" stroke-dasharray="3 3" /><text x="100" y="${H - 8}" font-size="12.4" fill="${INK}">平行な予測（畑の平均＋肥料の差）</text>
  </svg>`;
  const cap = '畑の平均（緑）は 22.0 から 33.3 まで 11kg 以上違い、肥料の平均（A 26.0・B 28.5・C 30.0）の差の最大 4kg よりずっと大きい段差です。点線は「畑の平均＋肥料の差」で作った平行な予測で、実際の点とのずれ（2乗和が誤差 4.7）はどの畑でも小さく済んでいます。';
  return fig(svg, cap);
}

// ============ 1.21b 節3：釣合い型不完備ブロック計画（3日×2種類） ============
function bibdGrid(): string {
  const W = 340, H = 214, x0 = 56, y0 = 34, cw = 44, ch = 38;
  const days = [['A', 'B'], ['A', 'C'], ['B', 'C']];
  const col: Record<string, string> = { A: INDIGO, B: '#b45309', C: ROSE };
  const trts = ['A', 'B', 'C'];
  const cells = days.map((d, i) => trts.map((t, j) => {
    const x = x0 + j * cw, y = y0 + i * ch, on = d.includes(t);
    return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${on ? col[t] : '#fff'}" fill-opacity="${on ? 0.85 : 1}" stroke="${SLATE}" stroke-width="1" />` +
      (on ? `<text x="${x + cw / 2}" y="${y + ch / 2 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${t}</text>` : `<text x="${x + cw / 2}" y="${y + ch / 2 + 5}" text-anchor="middle" font-size="12.4" fill="${SLATE}">−</text>`);
  }).join('') + `<text x="${x0 - 8}" y="${y0 + i * ch + ch / 2 + 4}" text-anchor="end" font-size="12.4" fill="${INK}">${i + 1}日目</text>`).join('');
  const pairs = [['A-B', '1日目'], ['A-C', '2日目'], ['B-C', '3日目']];
  const tx = x0 + 3 * cw + 14;
  const svg = `${svgOpen(W, H, '縦に1日目から3日目、横にA・B・C。1日目はAとB、2日目はAとC、3日目はBとCを試す。どの2種類も同じ日に1回ずつ並ぶ')}
    ${trts.map((t, j) => `<text x="${x0 + j * cw + cw / 2}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${col[t]}">${t}</text>`).join('')}
    ${cells}
    <text x="${tx}" y="${y0 - 8}" font-size="12.4" font-weight="700" fill="${INK}">同じ日に並ぶ回数</text>
    ${pairs.map(([p, d], i) => `<text x="${tx}" y="${y0 + i * ch + ch / 2 + 4}" font-size="12.4" fill="${INK}">${p}：1回（${d}）</text>`).join('')}
    ${footLines(W, H, [{ s: '各日に2種類だけ。どの組も同じ日に1回ずつ', color: INK }])}
  </svg>`;
  const cap = '色の付いたマスがその日に試食する種類です。1日に全部は入りませんが、どの2種類も同じ日に並ぶ回数が1回ずつそろっているので、どの組の比較も同じ精度になります。';
  return fig(svg, cap);
}

// ============ 1.21b 節3：ラテン方格（3×3）と自由度の分け方 ============
function latinSquare(): string {
  const W = 340, H = 250, x0 = 74, y0 = 30, cw = 56, ch = 36;
  const sq = [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']];
  const col: Record<string, string> = { A: INDIGO, B: AMBER, C: ROSE };
  const grid = sq.map((r, i) => r.map((t, j) => {
    const x = x0 + j * cw, y = y0 + i * ch;
    return `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${col[t]}" fill-opacity="0.18" stroke="${col[t]}" stroke-width="1.6" />
      <text x="${x + cw / 2}" y="${y + ch / 2 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${col[t]}">${t}</text>`;
  }).join('') + `<text x="${x0 - 8}" y="${y0 + i * ch + ch / 2 + 4}" text-anchor="end" font-size="12.4" fill="${INK}">行${i + 1}</text>`).join('');
  const heads = [0, 1, 2].map((j) => `<text x="${x0 + j * cw + cw / 2}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" fill="${INK}">列${j + 1}</text>`).join('');
  const parts = [{ t: '行', v: 2, c: TEAL }, { t: '列', v: 2, c: SLATE }, { t: '肥料', v: 2, c: AMBER }, { t: '誤差', v: 2, c: ROSE }];
  const bx = 14, by = 176, bw = 312;
  let x = bx;
  const bar = parts.map((p) => { const w = (p.v / 8) * bw; const s = `<rect x="${f1(x)}" y="${by}" width="${f1(w)}" height="30" fill="${p.c === AMBER ? '#b45309' : p.c}" fill-opacity="0.9" /><text x="${f1(x + w / 2)}" y="${by + 20}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">${p.t} ${p.v}</text>`; x += w; return s; }).join('');
  const svg = `${svgOpen(W, H, '3×3のラテン方格。どの行にもどの列にもA・B・Cが1回ずつ入る。9区画の自由度8を、行2・列2・肥料2・誤差2に分ける')}
    ${heads}${grid}
    <text x="${x0 + 3 * cw + 8}" y="${y0 + ch / 2 + 4}" font-size="12.4" fill="${SLATE}">行＝南北</text><text x="${x0 + 3 * cw + 8}" y="${y0 + ch / 2 + 22}" font-size="12.4" fill="${SLATE}">列＝東西</text>
    <text x="${bx}" y="${by - 8}" font-size="12.4" font-weight="700" fill="${INK}">9区画の自由度 8 の分け方</text>
    ${bar}
    ${footLines(W, H, [{ s: '誤差の自由度は (3−1)(3−2)＝2 と小さい', color: ROSE }])}
  </svg>`;
  const cap = 'どの行にもどの列にも A・B・C が1回ずつ入るので、南北の違いも東西の違いも、どの肥料にも同じだけ乗ります。誤差は、行・列・肥料で説明できない残りです。';
  return fig(svg, cap);
}

// ============ 1.21b 節3：分割法の配置（大区画4枚に水やり、小区画に肥料） ============
function splitPlot(): string {
  const W = 344, H = 440;
  const big = [
    { w: 'W1', order: ['B', 'A', 'C'] },
    { w: 'W2', order: ['C', 'B', 'A'] },
    { w: 'W2', order: ['A', 'C', 'B'] },
    { w: 'W1', order: ['C', 'A', 'B'] },
  ];
  const col: Record<string, string> = { A: INDIGO, B: AMBER, C: ROSE };
  const wcol: Record<string, string> = { W1: TEAL, W2: '#7c3aed' };
  const bw = 156, bh = 84, gx = 12, gy = 30, x0 = 10, y0 = 26;
  const body = big.map((p, k) => {
    const x = x0 + (k % 2) * (bw + gx), y = y0 + Math.floor(k / 2) * (bh + gy);
    const sw = (bw - 16) / 3;
    return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${wcol[p.w]}" fill-opacity="0.16" stroke="${wcol[p.w]}" stroke-width="2.4" />
      <text x="${x + 8}" y="${y + 17}" font-size="12.4" font-weight="700" fill="${wcol[p.w]}">大区画${k + 1}：水やり ${p.w}</text>
      ${p.order.map((t, j) => `<rect x="${f1(x + 8 + j * sw)}" y="${y + 26}" width="${f1(sw - 4)}" height="${bh - 34}" rx="3" fill="#fff" stroke="${col[t]}" stroke-width="1.8" /><text x="${f1(x + 8 + j * sw + (sw - 4) / 2)}" y="${y + 26 + (bh - 34) / 2 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${col[t]}">${t}</text>`).join('')}`;
  }).join('');
  const ty = y0 + 2 * (bh + gy) - 8;
  const dfRow = (y: number, title: string, parts: { t: string; v: number; c: string }[]) => {
    const tot = parts.reduce((a, p) => a + p.v, 0), bw2 = 324;
    let x = x0;
    return `<text x="${x0}" y="${y + 12}" font-size="12.4" fill="${SLATE}">${title}</text>` + parts.map((p) => { const w = (p.v / tot) * bw2; const r = `<rect x="${f1(x)}" y="${y + 18}" width="${f1(w)}" height="28" fill="${p.c === AMBER ? '#b45309' : p.c}" fill-opacity="0.9" /><text x="${f1(x + w / 2)}" y="${y + 37}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">${p.t}</text>`; x += w; return r; }).join('');
  };
  const svg = `${svgOpen(W, H, '大区画4枚のうち2枚に水やりW1、2枚にW2をくじで割り当て、各大区画を3つの小区画に分けて肥料A・B・Cをくじで割り当てた配置。下の帯で全体の自由度11を、大区画どうし3（水やり1・1次誤差2）と大区画の中8（肥料2・交互作用2・2次誤差4）に分ける')}
    <text x="${x0}" y="16" font-size="12.4" fill="${SLATE}">太枠＝大区画（1次単位）、中の3マス＝小区画（2次単位）</text>
    ${body}
    <text x="${x0}" y="${ty}" font-size="12.4" font-weight="700" fill="${TEAL}">水やりと比べるばらつき＝1次誤差</text>
    <text x="${x0}" y="${ty + 16}" font-size="12.4" fill="${INK}">離れた大区画どうし：土の違いが大きい（4枚）</text>
    <text x="${x0}" y="${ty + 40}" font-size="12.4" font-weight="700" fill="${ROSE}">肥料・交互作用と比べるばらつき＝2次誤差</text>
    <text x="${x0}" y="${ty + 56}" font-size="12.4" fill="${INK}">隣り合う小区画どうし：土が似ている（12区画）</text>
    <text x="${x0}" y="${ty + 86}" font-size="12.4" font-weight="700" fill="${INK}">全体の自由度 11 の分け方</text>
    ${dfRow(ty + 94, '大区画どうし 3', [{ t: '水やり 1', v: 1, c: TEAL }, { t: '1次誤差 2', v: 2, c: '#115e59' }])}
    ${dfRow(ty + 150, '大区画の中 8', [{ t: '肥料 2', v: 2, c: AMBER }, { t: '交互作用 2', v: 2, c: SLATE }, { t: '2次誤差 4', v: 4, c: ROSE }])}
  </svg>`;
  const cap = '水やりは大区画ごとにしか変えられず、比べられるのは4枚の大区画どうしです。離れた大区画どうしには土の違いも入るので、1次誤差は隣り合う小区画どうしの2次誤差より大きくなりやすくなります。下の帯は自由度 11 の分け方で、1次誤差は2、2次誤差は4です。';
  return fig(svg, cap);
}

// ============ 1.21b 節4：直交配列 L4（因子1の水準で分けた2つの箱） ============
const L4 = [[1, 1, 1], [1, 2, 2], [2, 1, 2], [2, 2, 1]];
function l4Table(x0: number, y0: number, cw: number, ch: number, extra?: number[]) {
  const lc = (v: number) => (v === 1 ? TEAL : AMBER);
  const heads = ['因子1', '因子2', '因子3'];
  const h = heads.map((t, j) => `<text x="${x0 + 50 + j * cw + cw / 2}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">${t}</text>`).join('');
  const rows = L4.map((r, i) => {
    const y = y0 + i * ch + (i >= 2 ? 10 : 0);
    return `<text x="${x0 + 44}" y="${y + ch / 2 + 5}" text-anchor="end" font-size="12.4" fill="${INK}">${i + 1}回目</text>` +
      r.map((v, j) => `<rect x="${x0 + 50 + j * cw}" y="${y}" width="${cw}" height="${ch}" fill="${lc(v)}" fill-opacity="${j === 0 ? 0.1 : 0.3}" stroke="#cbd5e1" stroke-width="1" /><text x="${x0 + 50 + j * cw + cw / 2}" y="${y + ch / 2 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${lc(v)}">${v}</text>`).join('') +
      (extra ? `<rect x="${x0 + 50 + 3 * cw + 10}" y="${y}" width="${cw + 14}" height="${ch}" fill="${lc(extra[i])}" fill-opacity="0.3" stroke="${ROSE}" stroke-width="1.6" stroke-dasharray="4 3" /><text x="${x0 + 50 + 3 * cw + 10 + (cw + 14) / 2}" y="${y + ch / 2 + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${lc(extra[i])}">${extra[i]}</text>` : '');
  }).join('');
  return h + rows;
}
function l4Balance(): string {
  const W = 340, H = 240, x0 = 10, y0 = 34, cw = 56, ch = 32;
  const boxY1 = y0 - 2, boxY2 = y0 + 2 * ch + 8;
  const svg = `${svgOpen(W, H, '直交配列L4。因子1が1の1・2回目と、2の3・4回目の2つの箱に分けると、どちらの箱にも因子2と因子3の1と2が1回ずつ入る')}
    <rect x="${x0 + 48}" y="${boxY1}" width="${3 * cw + 4}" height="${2 * ch + 4}" rx="4" fill="none" stroke="${TEAL}" stroke-width="2.4" />
    <rect x="${x0 + 48}" y="${boxY2}" width="${3 * cw + 4}" height="${2 * ch + 4}" rx="4" fill="none" stroke="${AMBER}" stroke-width="2.4" />
    ${l4Table(x0, y0, cw, ch)}
    <text x="${x0 + 50 + 3 * cw + 10}" y="${y0 + ch + 4}" font-size="12.4" fill="${TEAL}">因子1＝1 の箱</text>
    <text x="${x0 + 50 + 3 * cw + 10}" y="${y0 + 3 * ch + 14}" font-size="12.4" fill="#b45309">因子1＝2 の箱</text>
    ${footLines(W, H, [{ s: 'どちらの箱にも因子2・因子3の 1 と 2 が1回ずつ', color: INK }, { s: '→ 箱の平均の差に因子2・3の効果は残らない', color: INK }])}
  </svg>`;
  const cap = '因子1の効果は、上の箱（1・2回目）と下の箱（3・4回目）の平均の差で読みます。どちらの箱にも因子2と因子3の水準1・2が1回ずつ入るので、その効果は両方の箱に同じだけ乗り、差をとると消えます。';
  return fig(svg, cap);
}
function l4Alias(): string {
  const W = 340, H = 232, x0 = 10, y0 = 50, cw = 52, ch = 32;
  const inter = L4.map((r) => (r[0] === r[1] ? 1 : 2));
  const svg = `${svgOpen(W, H, '直交配列L4の右に、因子1と因子2が同じ水準なら1、違えば2の列を足すと、1・2・2・1となり因子3の列と同じ並びになる')}
    ${l4Table(x0, y0, cw, ch, inter)}
    <text x="${x0 + 50 + 3 * cw + 10 + (cw + 14) / 2}" y="${y0 - 26}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">1×2 の</text>
    <text x="${x0 + 50 + 3 * cw + 10 + (cw + 14) / 2}" y="${y0 - 8}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${ROSE}">交互作用</text>
    <rect x="${x0 + 50 + 2 * cw}" y="${y0 - 1}" width="${cw}" height="${4 * ch + 12}" fill="none" stroke="${ROSE}" stroke-width="2.4" />
    ${footLines(W, H, [{ s: '同じ水準→1、違う→2 の並び 1,2,2,1 ＝ 因子3の列', color: ROSE }])}
  </svg>`;
  const cap = '右の点線の列は「因子1と因子2が同じ水準なら1、違えば2」で、交互作用の効き方を表します。並びが因子3の列（赤枠）と同じなので、因子3の効果と見分けがつきません。L8 でも、2列の交互作用は決まった別の列に出ます。';
  return fig(svg, cap);
}

// ============ 1.21b 節1：畑と肥料が重なる比べ方（交絡）と用語 ============
function confoundFields(): string {
  const W = 344, H = 250;
  const svg = `${svgOpen(W, H, '土の良い畑に新しい肥料、やせた畑に今の肥料を1枚ずつ使うと、収量の差に肥料の違いと畑の違いの両方の矢印が向かい、どちらのせいか分からない様子。下に、因子＝肥料の種類、水準＝新しい・今の、実験単位＝1枚の畑、処理＝そこに置く肥料と注記')}
    <rect x="16" y="20" width="140" height="78" rx="6" fill="${TEAL}" fill-opacity="0.35" stroke="${TEAL}" stroke-width="2" />
    <text x="86" y="44" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">土の良い畑</text>
    <text x="86" y="66" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INDIGO}">新しい肥料</text>
    <text x="86" y="86" text-anchor="middle" font-size="12.4" fill="${INK}">収量 30 kg</text>
    <rect x="188" y="20" width="140" height="78" rx="6" fill="${TEAL}" fill-opacity="0.08" stroke="${TEAL}" stroke-width="2" />
    <text x="258" y="44" text-anchor="middle" font-size="12.4" font-weight="700" fill="${INK}">やせた畑</text>
    <text x="258" y="66" text-anchor="middle" font-size="12.4" font-weight="700" fill="${AMBER}">今の肥料</text>
    <text x="258" y="86" text-anchor="middle" font-size="12.4" fill="${INK}">収量 24 kg</text>
    <rect x="112" y="150" width="120" height="34" rx="6" fill="#fff1f2" stroke="${ROSE}" stroke-width="2" />
    <text x="172" y="172" text-anchor="middle" font-size="13.2" font-weight="700" fill="${ROSE}">差 6 kg</text>
    <text x="30" y="128" font-size="12.4" font-weight="700" fill="${INDIGO}">肥料のせい？</text>
    <text x="314" y="128" text-anchor="end" font-size="12.4" font-weight="700" fill="${TEAL}">畑のせい？</text>
    <line x1="80" y1="134" x2="126" y2="152" stroke="${INDIGO}" stroke-width="2" /><polygon points="126,152 116,153 121,145" fill="${INDIGO}" />
    <line x1="264" y1="134" x2="218" y2="152" stroke="${TEAL}" stroke-width="2" /><polygon points="218,152 223,145 228,153" fill="${TEAL}" />
    ${footLines(W, H, [{ s: '因子＝肥料の種類、水準＝新しい・今の', color: INK }, { s: '実験単位＝1枚の畑、処理＝そこに置く肥料', color: INK }])}
  </svg>`;
  const cap = '2つの原因が同じ差に重なり、どちらの効果か分けられません。図の下に、この例の因子・水準・実験単位・処理を書きました。各肥料が1枚だけなので、同じ肥料どうしの散らばり（誤差）も測れません。';
  return fig(svg, cap);
}

// ============ 1.21b 節3：乱塊法が合わないときの選び方 ============
function designChoice(): string {
  const W = 344, H = 300;
  const q = (y: number, t: string) => `<rect x="4" y="${y}" width="204" height="40" rx="6" fill="#fff" stroke="${SLATE}" stroke-width="1.4" /><text x="106" y="${y + 25}" text-anchor="middle" font-size="11.6" fill="${INK}">${t}</text>`;
  const a = (y: number, t: string, s: string, c: string) => `<rect x="242" y="${y - 4}" width="98" height="48" rx="6" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="1.8" /><text x="291" y="${y + 15}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${c}">${t}</text><text x="291" y="${y + 33}" text-anchor="middle" font-size="12.4" fill="${INK}">${s}</text>
    <line x1="208" y1="${y + 20}" x2="242" y2="${y + 20}" stroke="${SLATE}" stroke-width="1.4" /><text x="225" y="${y + 14}" text-anchor="middle" font-size="11" fill="${SLATE}">はい</text>`;
  const down = (y: number) => `<line x1="106" y1="${y}" x2="106" y2="${y + 22}" stroke="${SLATE}" stroke-width="1.4" /><text x="112" y="${y + 15}" font-size="11" fill="${SLATE}">いいえ</text>`;
  const svg = `${svgOpen(W, H, '乱塊法が合わないときの選び方。1ブロックに全部の処理が入らなければ釣合い型不完備ブロック計画、ばらつきの元が2つならラテン方格法、変えにくい因子があれば分割法、どれでもなければ乱塊法')}
    ${q(10, '1ブロックに全部の処理が入らない？')}${a(10, '不完備型', '例：1日2種類', ROSE)}${down(50)}
    ${q(72, 'ばらつきの元が2つある？')}${a(72, 'ラテン方格法', '例：南北と東西', AMBER)}${down(112)}
    ${q(134, '変えにくい因子がある？')}${a(134, '分割法', '例：水やり', '#7c3aed')}${down(174)}
    <rect x="4" y="196" width="204" height="40" rx="6" fill="${TEAL}" fill-opacity="0.14" stroke="${TEAL}" stroke-width="1.8" /><text x="106" y="221" text-anchor="middle" font-size="12.4" font-weight="700" fill="${TEAL}">乱塊法（完備型）</text>
    ${footLines(W, H, [{ s: '上から順に当てはまるかを見る（この節の3つの小見出し）', color: SLATE }])}
  </svg>`;
  const cap = '乱塊法は、1つのブロックに全部の処理が入り、ばらつきの元が1つのときの計画です。条件が崩れる所ごとに、下の3つの型があります。';
  return fig(svg, cap);
}

// ============ 1.21b 節4：2^3 の8通りから L4 の4通りを選ぶ ============
function halfCube(): string {
  const W = 344, H = 250;
  const P = (a: number, b: number, c: number) => ({ x: 70 + a * 120 + c * 50, y: 190 - b * 120 - c * 50 + 20 });
  const pts: [number, number, number][] = [];
  for (const a of [0, 1]) for (const b of [0, 1]) for (const c of [0, 1]) pts.push([a, b, c]);
  const chosen = (p: [number, number, number]) => (p[0] === p[1] ? 0 : 1) === p[2];
  const edges: string[] = [];
  for (const p of pts) for (let k = 0; k < 3; k++) if (p[k] === 0) {
    const q = [...p] as [number, number, number]; q[k] = 1;
    const A = P(...p), B = P(...q);
    edges.push(`<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#cbd5e1" stroke-width="1.4" />`);
  }
  const lab = (p: [number, number, number]) => `${p[0] + 1}${p[1] + 1}${p[2] + 1}`;
  const nodes = pts.map((p) => { const A = P(...p), on = chosen(p);
    return `<circle cx="${A.x}" cy="${A.y}" r="${on ? 9 : 6}" fill="${on ? ROSE : '#fff'}" stroke="${on ? ROSE : SLATE}" stroke-width="1.6" /><text x="${A.x + 12}" y="${A.y - 8}" font-size="12.4" fill="${on ? ROSE : SLATE}" font-weight="${on ? 700 : 400}">${lab(p)}</text>`; }).join('');
  const svg = `${svgOpen(W, H, '因子1・2・3の水準の組み合わせ8通りを立方体の頂点に置き、L4の4通り（111・122・212・221）を赤で塗る。赤い頂点はどれも辺で隣り合わない')}
    ${edges.join('')}${nodes}
    <text x="10" y="16" font-size="12.4" fill="${SLATE}">頂点の3桁＝因子1・2・3の水準</text>
    ${footLines(W, H, [{ s: '全8通り → 赤の4通り（L4）＝半分（p＝1）', color: ROSE }])}
  </svg>`;
  const cap = '赤い4つの頂点が L4 の4回の実験です。どの因子の水準1の面にも水準2の面にも赤が2つずつあり、残りの4通りは実験しません。';
  return fig(svg, cap);
}

// ============ 1.21b 冒頭：平均の差が同じでも、誤差が小さいと F が大きい ============
function fRatioSpread(): string {
  const W = 344, H = 236;
  const data = [[20, 23], [26, 29], [27, 33], [31, 35]];
  const fm = data.map((r, i) => [[20, 23, 23], [26, 27, 29], [27, 30, 33], [31, 34, 35]][i].reduce((a, v) => a + v, 0) / 3);
  const g = 338 / 12;
  const adj = data.map((r, i) => r.map((v) => v - fm[i] + g));
  const xMin = 18, xMax = 36, x0 = 44, w = 286;
  const px = (v: number) => x0 + ((v - xMin) / (xMax - xMin)) * w;
  const panel = (top: number, title: string, rows: number[][], fval: string) => {
    const A = rows.map((r) => r[0]), C = rows.map((r) => r[1]);
    const mA = A.reduce((a, v) => a + v, 0) / 4, mC = C.reduce((a, v) => a + v, 0) / 4;
    return `<text x="4" y="${top}" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      <text x="${W - 4}" y="${top}" text-anchor="end" font-size="12.4" font-weight="700" fill="${ROSE}">F＝${fval}</text>
      <text x="4" y="${top + 24}" font-size="12.4" font-weight="700" fill="${INDIGO}">A</text>
      <text x="4" y="${top + 50}" font-size="12.4" font-weight="700" fill="${ROSE}">C</text>
      ${A.map((v) => `<circle cx="${f1(px(v))}" cy="${top + 20}" r="5" fill="${INDIGO}" fill-opacity="0.8" />`).join('')}
      ${C.map((v) => `<circle cx="${f1(px(v))}" cy="${top + 46}" r="5" fill="${ROSE}" fill-opacity="0.8" />`).join('')}
      <line x1="${f1(px(mA))}" y1="${top + 10}" x2="${f1(px(mA))}" y2="${top + 30}" stroke="${INDIGO}" stroke-width="2.4" />
      <line x1="${f1(px(mC))}" y1="${top + 36}" x2="${f1(px(mC))}" y2="${top + 56}" stroke="${ROSE}" stroke-width="2.4" />`;
  };
  const ticks = [18, 21, 24, 27, 30, 33, 36];
  const svg = `${svgOpen(W, H, '肥料AとCの収量。上は畑の違いが入ったままで点が大きく重なりFは0.70。下は畑の違いを除いた値で、平均の差は同じ4kgのまま点が重ならずFは21.0')}
    ${panel(16, '畑の違いが入ったまま', data, '0.70')}
    ${panel(108, '畑の違いを除くと', adj, '21.0')}
    ${ticks.map((t) => `<text x="${f1(px(t))}" y="${H - 22}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
    <line x1="${x0}" y1="${H - 36}" x2="${x0 + w}" y2="${H - 36}" stroke="${SLATE}" stroke-width="1" />
    ${footLines(W, H, [{ s: '横軸＝収量（kg）、縦の線＝平均（差はどちらも4）', color: SLATE }])}
  </svg>`;
  const cap = '第2節の畑の例の肥料 A と C です。平均の差はどちらも 4kg ですが、下は散らばりが小さく、差がはっきり見えます。F は B も入れた3種類で分析した値です。';
  return fig(svg, cap);
}

// ============ 1.21b 節4：全部の組み合わせと直交配列の実験回数（対数の目盛り） ============
function runsGrowth(): string {
  const W = 344, H = 232;
  const rows = [{ k: 3, full: 8, oa: 4, n: 'L4' }, { k: 7, full: 128, oa: 8, n: 'L8' }, { k: 10, full: 1024, oa: 16, n: 'L16' }];
  const x0 = 64, w = 266, lx = (v: number) => x0 + (Math.log2(v) / 10) * w;
  const body = rows.map((r, i) => {
    const y = 34 + i * 56;
    return `<text x="4" y="${y + 22}" font-size="12.4" font-weight="700" fill="${INK}">因子${r.k}個</text>
      <rect x="${x0}" y="${y}" width="${f1(lx(r.full) - x0)}" height="18" fill="${SLATE}" fill-opacity="0.9" />
      <text x="${f1(Math.min(lx(r.full) + 4, W - 70))}" y="${y + 14}" font-size="12.4" fill="${lx(r.full) + 4 > W - 70 ? '#fff' : INK}" ${lx(r.full) + 4 > W - 70 ? '' : ''}>${r.full}回</text>
      <rect x="${x0}" y="${y + 22}" width="${f1(lx(r.oa) - x0)}" height="18" fill="${ROSE}" fill-opacity="0.85" />
      <text x="${f1(lx(r.oa) + 4)}" y="${y + 36}" font-size="12.4" fill="${ROSE}">${r.n}：${r.oa}回</text>`;
  }).join('');
  const ticks = [1, 4, 16, 64, 256, 1024];
  const svg = `${svgOpen(W, H, '2水準の因子が3個・7個・10個のとき、全部の組み合わせは8回・128回・1024回、直交配列ならL4の4回・L8の8回・L16の16回。横軸は対数の目盛り')}
    <text x="${x0}" y="16" font-size="12.4" fill="${SLATE}">灰＝全部の組み合わせ 2ᵏ、赤＝直交配列</text>
    ${body}
    <line x1="${x0}" y1="${H - 30}" x2="${x0 + w}" y2="${H - 30}" stroke="${SLATE}" stroke-width="1" />
    ${ticks.map((t) => `<text x="${f1(lx(t))}" y="${H - 14}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${t}</text>`).join('')}
  </svg>`;
  const cap = '横軸は目盛りが4倍ずつの対数です。全部の組み合わせは因子が1つ増えるたびに2倍になりますが、直交配列なら因子10個でも16回で済みます。';
  return fig(svg, cap);
}

// ============ 1.21b 節4：L4・L8 の自由度のマス（平均1＋因子1つにつき1） ============
function lnDf(): string {
  const W = 344, H = 200, x0 = 40, cw = 36, chh = 34;
  const row = (y: number, n: number, name: string) => {
    const cells = Array.from({ length: n }, (_, i) => {
      const x = x0 + i * cw, avg = i === 0;
      return `<rect x="${x}" y="${y}" width="${cw - 3}" height="${chh}" rx="3" fill="${avg ? SLATE : ROSE}" fill-opacity="0.8" /><text x="${x + (cw - 3) / 2}" y="${y + 22}" text-anchor="middle" font-size="12.4" font-weight="700" fill="#fff">${avg ? '平均' : i}</text>`;
    }).join('');
    return `<text x="4" y="${y + 22}" font-size="12.4" font-weight="700" fill="${INK}">${name}</text>${cells}<text x="${x0 + cw}" y="${y + chh + 16}" font-size="12.4" fill="${ROSE}">残り${n - 1}マス＝因子${n - 1}個まで</text>`;
  };
  const svg = `${svgOpen(W, H, 'L4は4マスのうち1マスを全体の平均に使い、残り3マスに2水準の因子を1つずつ入れる。L8は8マスのうち平均に1、残り7マスに因子7個')}
    ${row(14, 4, 'L4')}${row(88, 8, 'L8')}
    ${footLines(W, H, [{ s: '1マス＝自由度1。2水準の因子1つで1マス使う', color: INK }])}
  </svg>`;
  const cap = '実験の回数だけマスがあり、1マスは全体の平均に使います。残りの n−1 マスに、2水準の因子を1つずつ入れられます。';
  return fig(svg, cap);
}

// ============ 3.1 ベイズ推定（2026-12-25 段落点検の回） ============
// ベータ分布の分位点（台形で積み上げて線形補間）
function betaQuantile(a: number, b: number, q: number): number {
  const N = 20000, f = betaPdf(a, b);
  let acc = 0;
  for (let i = 0; i < N; i++) {
    const s = (f(i / N) + f((i + 1) / N)) / 2 / N;
    if (acc + s >= q) return (i + (q - acc) / s) / N;
    acc += s;
  }
  return 1;
}

// 3.1 節2：事前分布 × 尤度 ∝ 事後分布（3段、横軸をそろえる）
function bayesProduct(): string {
  const W = 344, H = 384, x0 = 14, w = 316, h = 66;
  const like = (p: number) => p ** 7 * (1 - p) ** 3, top = like(0.7);
  const rows = [
    { y: 34, fn: betaPdf(5, 5), max: betaPdf(5, 5)(0.5), c: SLATE, name: '事前分布 Beta(5, 5)', ex: 'p⁴(1−p)⁴', peak: 0.5 },
    { y: 150, fn: (p: number) => like(p) / top, max: 1, c: ROSE, name: '× 尤度（10回中7回表）', ex: 'p⁷(1−p)³', peak: 0.7 },
    { y: 266, fn: betaPdf(12, 8), max: betaPdf(12, 8)(11 / 18), c: INDIGO, name: '∝ 事後分布 Beta(12, 8)', ex: 'p¹¹(1−p)⁷', peak: 11 / 18 },
  ];
  const body = rows.map((r) => {
    const b: Box = { x: x0, y: r.y, w, h, xMin: 0, xMax: 1, yMax: r.max * 1.08 };
    return `${area(b, r.fn, 0.001, 0.999, r.c, 0.22)}${curve(b, r.fn, r.c, 0.001, 0.999, 2)}
      <line x1="${f1(PX(b, r.peak))}" y1="${r.y + 5}" x2="${f1(PX(b, r.peak))}" y2="${r.y + h}" stroke="${r.c}" stroke-width="1.6" stroke-dasharray="4 3" />
      <line x1="${x0}" y1="${r.y + h}" x2="${x0 + w}" y2="${r.y + h}" stroke="${SLATE}" />
      <text x="${x0}" y="${r.y - 8}" font-size="12.4" font-weight="700" fill="${r.c}">${r.name}</text>
      ${halo(x0 + 2, r.y + 18, r.ex, INK)}
      <text x="${f1(PX(b, r.peak))}" y="${r.y + h + 14}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${r.c}">${f2(r.peak)}</text>
      <text x="${x0}" y="${r.y + h + 14}" font-size="12.4" fill="${SLATE}">0</text><text x="${x0 + w}" y="${r.y + h + 14}" text-anchor="end" font-size="12.4" fill="${SLATE}">1</text>`;
  }).join('');
  const svg = `${svgOpen(W, H, '3段の曲線。事前分布Beta(5,5)は頂上0.5、尤度は頂上0.7、掛けた事後分布Beta(12,8)は頂上0.61で、2つの間にある')}
    ${body}${footLines(W, H, [{ s: '横軸＝p、破線＝頂上（縦の目盛りは段ごとに違う）' }])}</svg>`;
  return fig(svg, '同じ p の高さどうしを掛けると、指数が足されます。事後分布の頂上は、事前分布と尤度の頂上の間に来ます。');
}

// 3.1 節2：正規分布の事後平均は、分散の逆数の比で混ぜた値
function normalWeight(): string {
  const W = 344, H = 262, x0 = 14, w = 316;
  const block = (y: number, n: number) => {
    const a = 1, d = 4 * n, t = a + d, m = (1.5 * d) / t, u = w / 21;
    const px = (v: number) => x0 + (v / 1.5) * w;
    return `<text x="${x0}" y="${y}" font-size="12.4" font-weight="700" fill="${INK}">${n}回測る：分散の逆数 1＋${d}＝${t}</text>
      <rect x="${x0}" y="${y + 8}" width="${f1(u * a)}" height="20" fill="${SLATE}" fill-opacity="0.7" />
      <rect x="${f1(x0 + u * a)}" y="${y + 8}" width="${f1(u * d)}" height="20" fill="${ROSE}" fill-opacity="0.65" />
      <line x1="${x0}" y1="${y + 58}" x2="${x0 + w}" y2="${y + 58}" stroke="${SLATE}" />
      <circle cx="${px(0)}" cy="${y + 58}" r="5" fill="${SLATE}" /><circle cx="${px(1.5)}" cy="${y + 58}" r="5" fill="${ROSE}" />
      <circle cx="${f1(px(m))}" cy="${y + 58}" r="6" fill="${INDIGO}" />
      <text x="${x0 - 4}" y="${y + 78}" font-size="12.4" fill="${SLATE}">0</text><text x="${x0 + w + 4}" y="${y + 78}" text-anchor="end" font-size="12.4" fill="${ROSE}">1.5</text>
      ${halo(px(m) - 4, y + 48, `事後平均 (0×1＋1.5×${d})/${t}＝${f2(m)}`, INDIGO, { anchor: 'end', bold: true })}`;
  };
  const svg = `${svgOpen(W, H, '事後平均の重み。n=1では分散の逆数が事前1・データ4で事後平均1.20。n=5では事前1・データ20で事後平均1.43')}
    ${block(18, 1)}${block(122, 5)}
    ${footLines(W, H, [{ s: '帯＝分散の逆数（灰＝事前 1/1²、赤＝データ n/0.5²）' }, { s: '丸＝灰 事前の平均、赤 データの平均、紫 事後平均' }])}</svg>`;
  return fig(svg, 'データが増えると赤の帯だけが伸びるので、事後平均はデータの平均 1.5 へ寄ります。');
}

// 3.1 節3：データが増えると、事前分布の違いが消える
function priorWashout(): string {
  const W = 344, H = 308, x0 = 14, w = 316, h = 88;
  const panel = (y: number, n: number, k: number, yMax: number) => {
    const b: Box = { x: x0, y, w, h, xMin: 0, xMax: 1, yMax };
    const P = [{ a: 1 + k, bb: 1 + n - k, c: TEAL }, { a: 5 + k, bb: 5 + n - k, c: INDIGO }];
    return `<text x="${x0}" y="${y - 8}" font-size="12.4" font-weight="700" fill="${INK}">${n}回中${k}回が表</text>
      ${P.map((q) => `${area(b, betaPdf(q.a, q.bb), 0.001, 0.999, q.c, 0.14)}${curve(b, betaPdf(q.a, q.bb), q.c, 0.001, 0.999, 2)}`).join('')}
      ${P.map((q, i) => halo(x0 + 2, y + 16 + i * 17, `事後平均 ${f2(q.a / (q.a + q.bb))}`, q.c, { bold: true })).join('')}
      ${axes(b, [0, 0.5, 0.7, 1])}`;
  };
  const svg = `${svgOpen(W, H, '10回中7回では、一様な事前分布からの事後平均0.67とBeta(5,5)からの0.60で山がずれる。100回中70回では0.70と0.68で山がほぼ重なり、細くなる')}
    ${panel(28, 10, 7, 3.9)}${panel(164, 100, 70, 9.6)}
    ${footLines(W, H, [{ s: '緑＝Beta(1, 1) から、紫＝Beta(5, 5) から' }, { s: '横軸＝p（縦の目盛りは上下で違う）' }])}</svg>`;
  return fig(svg, 'データが増えると、2つの事後分布はほぼ重なり、事前分布の影響は小さくなります。');
}

// 3.1 節3：95%ベイズ信用区間（両端2.5%）
function credibleInterval(): string {
  const W = 344, H = 196;
  const b: Box = { x: 14, y: 26, w: 316, h: 116, xMin: 0, xMax: 1, yMax: 3.9 };
  const fn = betaPdf(12, 8), lo = betaQuantile(12, 8, 0.025), hi = betaQuantile(12, 8, 0.975), base = b.y + b.h;
  const svg = `${svgOpen(W, H, `事後分布Beta(12,8)の両端2.5%ずつを除いた中央95%が、${f2(lo)}から${f2(hi)}のベイズ信用区間`)}
    ${area(b, fn, lo, hi, INDIGO, 0.3)}${area(b, fn, 0.001, lo, ROSE, 0.6)}${area(b, fn, hi, 0.999, ROSE, 0.6)}${curve(b, fn, INDIGO, 0.001, 0.999, 2)}
    <line x1="${b.x}" y1="${base}" x2="${b.x + b.w}" y2="${base}" stroke="${SLATE}" />
    <line x1="${f1(PX(b, lo))}" y1="${base}" x2="${f1(PX(b, hi))}" y2="${base}" stroke="${INDIGO}" stroke-width="5" />
    ${halo(PX(b, 0.6), base - 36, '95%', INDIGO, { anchor: 'middle', bold: true, size: 15 })}
    ${halo(PX(b, lo) - 12, base - 16, '2.5%', ROSE, { anchor: 'end', bold: true })}${halo(PX(b, hi) + 14, base - 16, '2.5%', ROSE, { bold: true })}
    ${[[0, '0'], [lo, f2(lo)], [hi, f2(hi)], [1, '1']].map(([v, s]) => `<text x="${f1(PX(b, v as number))}" y="${base + 16}" text-anchor="middle" font-size="12.4" fill="${s === '0' || s === '1' ? SLATE : INDIGO}"${s === '0' || s === '1' ? '' : ' font-weight="700"'}>${s}</text>`).join('')}
    ${footLines(W, H, [{ s: '横軸＝表の確率 p、曲線＝事後分布 Beta(12, 8)' }])}</svg>`;
  return fig(svg, `事後分布で p が ${f2(lo)} から ${f2(hi)} に入る確率が95%です。`);
}

// 3.1 節4：p の一様分布を対数オッズに写すと山になる
function priorScale(): string {
  const W = 344, H = 330, x0 = 14, w = 316;
  const top: Box = { x: x0, y: 30, w, h: 50, xMin: 0, xMax: 1, yMax: 1.2 };
  const bot: Box = { x: x0, y: 174, w, h: 100, xMin: -4, xMax: 4, yMax: 0.27 };
  const lg = (p: number) => Math.log(p / (1 - p));
  const dens = (l: number) => Math.exp(-l) / (1 + Math.exp(-l)) ** 2;
  const tb = top.y + top.h;
  const cuts = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
  const strip = (a: number, z: number, c: string) => {
    const xa = PX(top, a), xz = PX(top, z), la = PX(bot, lg(a)), lz = PX(bot, lg(z));
    return `<rect x="${f1(xa)}" y="${f1(PY(top, 1))}" width="${f1(xz - xa)}" height="${f1(tb - PY(top, 1))}" fill="${c}" fill-opacity="0.5" />${area(bot, dens, lg(a), lg(z), c, 0.5)}
      <polygon points="${f1(xa)},${tb + 20} ${f1(xz)},${tb + 20} ${f1(lz)},${bot.y - 6} ${f1(la)},${bot.y - 6}" fill="${c}" fill-opacity="0.12" />`;
  };
  const svg = `${svgOpen(W, H, 'pの一様分布を対数オッズに写すと、0を中心とする山になる。p=0.5から0.6の帯は対数オッズで0から0.41と狭く高く、0.8から0.9の帯は1.39から2.20と広く低い')}
    <text x="${x0}" y="18" font-size="12.4" font-weight="700" fill="${INK}">p で見ると、平ら</text>
    <rect x="${x0}" y="${f1(PY(top, 1))}" width="${w}" height="${f1(tb - PY(top, 1))}" fill="${SLATE}" fill-opacity="0.16" />
    ${strip(0.5, 0.6, ROSE)}${strip(0.8, 0.9, AMBER)}
    ${cuts.map((p) => `<line x1="${f1(PX(top, p))}" y1="${f1(PY(top, 1))}" x2="${f1(PX(top, p))}" y2="${tb}" stroke="${SLATE}" stroke-opacity="0.5" />`).join('')}
    ${axes(top, [0, 0.5, 0.6, 0.8, 0.9])}
    <text x="${x0}" y="${bot.y + 10}" font-size="12.4" font-weight="700" fill="${INK}">対数オッズで</text><text x="${x0}" y="${bot.y + 26}" font-size="12.4" font-weight="700" fill="${INK}">見ると、山</text>
    ${area(bot, dens, -4, 4, SLATE, 0.16)}${curve(bot, dens, INK, -4, 4, 2)}
    ${cuts.map((p) => `<line x1="${f1(PX(bot, lg(p)))}" y1="${f1(PY(bot, dens(lg(p))))}" x2="${f1(PX(bot, lg(p)))}" y2="${bot.y + bot.h}" stroke="${SLATE}" stroke-opacity="0.5" />`).join('')}
    ${axes(bot, [-4, -2, 0, 2, 4])}
    ${footLines(W, H, [{ s: '縦線で区切った帯は、どれも確率 0.1（端は図の外へ）' }, { s: '赤＝p が 0.5〜0.6、橙＝p が 0.8〜0.9' }])}</svg>`;
  return fig(svg, '同じ確率 0.1 でも、対数オッズでは赤の帯が狭く、橙の帯が広くなります。狭い所ほど高くなるので、中央が高い山になります。');
}

// 3.1 節4：ジェフリーズ事前分布 Beta(1/2,1/2) と、p を見分けられる幅
function jeffreysU(): string {
  const W = 344, H = 262;
  const b: Box = { x: 14, y: 24, w: 316, h: 106, xMin: 0, xMax: 1, yMax: 2.4 };
  const fn = betaPdf(0.5, 0.5), y = b.y + b.h + 50;
  const pts = [0.02, 0.1, 0.3, 0.5, 0.7, 0.9, 0.98];
  const clip = 0.0185;
  const svg = `${svgOpen(W, H, 'ジェフリーズ事前分布Beta(1/2,1/2)は両端が高いU字。n=100の標本比率の標準偏差は、p=0.5で0.05、p=0.1で0.03、p=0.02で0.014と、端ほど小さい')}
    <line x1="${b.x}" y1="${f1(PY(b, 1))}" x2="${b.x + b.w}" y2="${f1(PY(b, 1))}" stroke="${SLATE}" stroke-width="1.6" stroke-dasharray="5 4" />
    ${area(b, fn, clip, 1 - clip, INDIGO, 0.22)}${curve(b, fn, INDIGO, clip, 1 - clip, 2)}
    ${halo(PX(b, 0.5), b.y + 18, 'ジェフリーズ Beta(1/2, 1/2)', INDIGO, { anchor: 'middle', bold: true })}
    ${halo(PX(b, 0.5), PY(b, 1) - 6, '一様分布', SLATE, { anchor: 'middle' })}
    ${axes(b, [0, 0.5, 1])}
    <text x="${b.x}" y="${y - 14}" font-size="12.4" font-weight="700" fill="${ROSE}">100回投げたときの、標本比率のばらつき</text>
    ${pts.map((p) => { const s = Math.sqrt((p * (1 - p)) / 100); return `<line x1="${f1(PX(b, p - s))}" y1="${y + 6}" x2="${f1(PX(b, p + s))}" y2="${y + 6}" stroke="${ROSE}" stroke-width="7" /><line x1="${f1(PX(b, p))}" y1="${y - 2}" x2="${f1(PX(b, p))}" y2="${y + 14}" stroke="${INK}" stroke-width="1.2" />`; }).join('')}
    <text x="${f1(PX(b, 0.1))}" y="${y + 30}" text-anchor="middle" font-size="12.4" fill="${ROSE}">±0.03</text><text x="${f1(PX(b, 0.5))}" y="${y + 30}" text-anchor="middle" font-size="12.4" fill="${ROSE}">±0.05</text><text x="${f1(PX(b, 0.9))}" y="${y + 30}" text-anchor="middle" font-size="12.4" fill="${ROSE}">±0.03</text>
    ${footLines(W, H, [{ s: '横軸＝p、赤い帯＝p ± 標準偏差 √(p(1−p)/100)' }])}</svg>`;
  return fig(svg, '端に近いほど標本比率のばらつきが小さく、p の細かい違いを見分けられます（情報量が大きい）。ジェフリーズ事前分布は、その分だけ端を高くします。');
}

// 3.1 節5：2つの母数のサンプルから θ₁ だけの分布を取り出す
function marginalSamples(): string {
  const W = 344, H = 330, x0 = 34, w = 280;
  const g = normals(800, 31), n = 400;
  const S = range(0, n - 1).map((i) => { const a = g[2 * i], c = 0.7 * a + Math.sqrt(1 - 0.49) * g[2 * i + 1]; return [a, c]; }).filter(([a, c]) => Math.abs(a) < 3 && Math.abs(c) < 3);
  const X = (v: number) => x0 + ((v + 3) / 6) * w, sy = 14, sh = 150, Y = (v: number) => sy + sh - ((v + 3) / 6) * sh;
  const bw = 0.5, hy = 284, hh = 78;
  const bins = range(0, 11).map((i) => S.filter(([a]) => a >= -3 + i * bw && a < -3 + (i + 1) * bw).length), mx = Math.max(...bins);
  const j = 8, lo = -3 + j * bw;
  const inB = (a: number) => a >= lo && a < lo + bw;
  const svg = `${svgOpen(W, H, '上はθ₁とθ₂のサンプルの散布図。下は同じサンプルのθ₁だけのヒストグラム。θ₁が1から1.5の帯に入る点の数が、下の棒の高さになる')}
    <rect x="${x0}" y="${sy}" width="${w}" height="${sh}" fill="none" stroke="#cbd5e1" />
    <rect x="${f1(X(lo))}" y="${sy}" width="${f1((bw / 6) * w)}" height="${hy - sy}" fill="${ROSE}" fill-opacity="0.1" />
    ${S.map(([a, c]) => `<circle cx="${f1(X(a))}" cy="${f1(Y(c))}" r="2" fill="${inB(a) ? ROSE : INDIGO}" fill-opacity="${inB(a) ? 0.9 : 0.45}" />`).join('')}
    <text x="${x0 - 8}" y="${sy + sh / 2}" text-anchor="end" font-size="12.4" fill="${SLATE}">θ₂</text>
    <path d="M${f1(X(lo + bw / 2))},${sy + sh + 6} v22 m-4,-6 l4,6 l4,-6" fill="none" stroke="${ROSE}" stroke-width="2" />
    ${halo(X(lo) - 6, sy + sh + 20, `帯の中の${bins[j]}個を数える`, ROSE, { anchor: 'end', bold: true })}
    ${bins.map((c, i) => `<rect x="${f1(X(-3 + i * bw) + 1)}" y="${f1(hy - (c / mx) * hh)}" width="${f1((bw / 6) * w - 2)}" height="${f1((c / mx) * hh)}" fill="${i === j ? ROSE : INDIGO}" fill-opacity="${i === j ? 0.85 : 0.5}" />`).join('')}
    <line x1="${x0}" y1="${hy}" x2="${x0 + w}" y2="${hy}" stroke="${SLATE}" />
    ${[-2, 0, 2].map((v) => `<text x="${f1(X(v))}" y="${hy + 15}" text-anchor="middle" font-size="12.4" fill="${SLATE}">${v < 0 ? '−' + -v : v}</text>`).join('')}
    ${footLines(W, H, [{ s: `横軸＝θ₁。上はサンプル、下は θ₁ だけのヒストグラム` }])}</svg>`;
  return fig(svg, 'θ₂ がいくつかを気にせず、θ₁ の値だけを数えれば、積分しなくても θ₁ の分布が見えます。');
}

// 3.1 節6：階層ベイズの3段
function hierTree(): string {
  const W = 344, H = 250;
  const xs = [44, 129, 215, 300], sch = [['A', '50人'], ['B', '5人'], ['C', '40人'], ['D', '4人']];
  const box = (x: number, y: number, w: number, h: number, c: string, s: string, bold = true) => `<rect x="${f1(x - w / 2)}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="1.5" /><text x="${x}" y="${y + h / 2 + 4.5}" text-anchor="middle" font-size="12.4"${bold ? ' font-weight="700"' : ''} fill="${c}">${s}</text>`;
  const arr = (a: number, y1: number, z: number, y2: number, c: string) => `<line x1="${a}" y1="${y1}" x2="${z}" y2="${y2}" stroke="${c}" stroke-width="1.5" marker-end="url(#hier-arr)" />`;
  const svg = `${svgOpen(W, H, '3段の木。上は全体の平均μと学校間の分散τ²（超事前分布を置く）、中は各校の本当の平均θ_Aからθ_D（共通の事前分布N(μ,τ²)）、下は各校の点数データ50人・5人・40人・4人')}
    <defs><marker id="hier-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    ${box(172, 8, 292, 34, ROSE, 'μ, τ²：全体の平均と学校間の分散')}
    ${arr(172, 42, 172, 58, SLATE)}${box(172, 60, 292, 28, INK, '共通の事前分布 N(μ, τ²)', false)}
    ${xs.map((x) => arr(x, 88, x, 106, SLATE)).join('')}
    ${xs.map((x, i) => box(x, 108, 72, 34, INDIGO, `θ${['ᴀ', 'ʙ', 'ᴄ', 'ᴅ'][i]}`.replace(/θ./u, `${sch[i][0]}校の θ`))).join('')}
    ${xs.map((x) => arr(x, 142, x, 172, SLATE)).join('')}
    ${xs.map((x, i) => box(x, 174, 72, 34, SLATE, sch[i][1], false)).join('')}
    ${footLines(W, H, [{ s: '赤＝超事前分布を置く、紫＝学校の本当の平均' }, { s: '灰＝各校の点数のデータ' }])}</svg>`;
  return fig(svg, '上の段の μ と τ² も母数なので、分布を置いてデータから推定します。母数の段が重なるので「階層」と呼びます。');
}

// 3.1 節4：平らにする場所で、10回中7回の事後分布が変わる
function flatPosterior(): string {
  const W = 344, H = 194;
  const b: Box = { x: 14, y: 20, w: 316, h: 116, xMin: 0, xMax: 1, yMax: 3.1 };
  const P = [{ a: 8, bb: 4, c: TEAL, s: 'p を平らに' }, { a: 7, bb: 3, c: AMBER, s: '対数オッズを平らに' }];
  const svg = `${svgOpen(W, H, '10回中7回表の事後分布。pを平らにした事前分布からはBeta(8,4)で平均0.67、対数オッズを平らにした事前分布からはBeta(7,3)で平均0.70')}
    ${P.map((q) => `${area(b, betaPdf(q.a, q.bb), 0.001, 0.999, q.c, 0.12)}${curve(b, betaPdf(q.a, q.bb), q.c, 0.001, 0.999, 2)}
      <line x1="${f1(PX(b, q.a / (q.a + q.bb)))}" y1="${f1(PY(b, betaPdf(q.a, q.bb)(q.a / (q.a + q.bb))))}" x2="${f1(PX(b, q.a / (q.a + q.bb)))}" y2="${b.y + b.h}" stroke="${q.c}" stroke-width="1.8" />`).join('')}
    ${P.map((q, i) => halo(16, b.y + 12 + i * 36, q.s, q.c === AMBER ? '#b45309' : q.c, { bold: true }) + halo(16, b.y + 27 + i * 36, `事後平均 ${f2(q.a / (q.a + q.bb))}`, q.c === AMBER ? '#b45309' : q.c)).join('')}
    ${axes(b, [0, 0.5, 1])}
    ${footLines(W, H, [{ s: '横軸＝表の確率 p、縦の線＝事後平均' }])}</svg>`;
  return fig(svg, '同じ「10回中7回」でも、どちらの書き方で平らにしたかで事後分布がずれます。');
}

// 3.1 節4：対数オッズで直接作った分布と、p で作って写した分布を比べる
function jeffreysInvariant(): string {
  const W = 344, H = 330, x0 = 14, w = 316, h = 88;
  const pq = (l: number) => Math.exp(-l) / (1 + Math.exp(-l)) ** 2;
  const panel = (y: number, title: string, direct: (l: number) => number, moved: (l: number) => number, res: string, c: string) => {
    const b: Box = { x: x0, y, w, h, xMin: -4, xMax: 4, yMax: 0.27 };
    return `<text x="${x0}" y="${y - 10}" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      ${curve(b, direct, INDIGO, -4, 4, 6).replace('<polyline', '<polyline stroke-opacity="0.35"')}${curve(b, moved, ROSE, -4, 4, 2, '6 4')}
      ${axes(b, [-4, -2, 0, 2, 4])}${halo(x0 + w, y + 6, res, c, { anchor: 'end', bold: true })}`;
  };
  const svg = `${svgOpen(W, H, '横軸は対数オッズ。平らと決めた場合は、直接作った平らな線と、pで平らにして写した山がずれる。√Iで決めた場合は、直接作った曲線とpで作って写した曲線がぴったり重なる')}
    ${panel(32, '「平ら」と決めると', () => 1 / 8, pq, 'ずれる', ROSE)}
    ${panel(168, '√I(θ) で決めると', (l) => Math.sqrt(pq(l)) / Math.PI, (l) => { const p = 1 / (1 + Math.exp(-l)); return betaPdf(0.5, 0.5)(p) * p * (1 - p); }, '重なる', TEAL)}
    ${footLines(W, H, [{ s: '紫の太線＝対数オッズで直接作った分布', color: INDIGO }, { s: '赤の破線＝p で作ってから写した分布', color: ROSE }, { s: '横軸＝対数オッズ' }])}</svg>`;
  return fig(svg, '√I(θ) で決めれば、p で作っても対数オッズで作っても同じ分布になります。');
}

// 3.1 節3：信頼区間は区間が動き、信用区間は母数が分布する
function credVsConf(): string {
  const W = 344, H = 262, w = 154, lx = 8, rx = 182, y0 = 42, h = 160;
  const z = normals(20, 4), p0 = 0.6, se = Math.sqrt((p0 * (1 - p0)) / 100);
  const X = (v: number) => lx + ((v - 0.35) / 0.5) * w;
  const rows = z.map((v, i) => { const c = p0 + se * v, out = Math.abs(v) > 1.96, y = y0 + 4 + i * 7.8; return { out, s: `<line x1="${f1(X(c - 1.96 * se))}" y1="${f1(y)}" x2="${f1(X(c + 1.96 * se))}" y2="${f1(y)}" stroke="${out ? ROSE : SLATE}" stroke-width="${out ? 3 : 2}" />` }; });
  if (rows.filter((r) => r.out).length !== 1) throw new Error('外れは1本のはず：' + rows.filter((r) => r.out).length);
  const b: Box = { x: rx, y: y0 + 30, w, h: h - 30, xMin: 0, xMax: 1, yMax: 3.9 };
  const fn = betaPdf(12, 8), lo = betaQuantile(12, 8, 0.025), hi = betaQuantile(12, 8, 0.975);
  const svg = `${svgOpen(W, H, '左は信頼区間。真の値を固定し、標本を取り直して作った20本の区間のうち19本が真の値を含み1本が外れる。右はベイズ信用区間。区間0.38から0.80は1本で、母数の事後分布の95%がその中にある')}
    <text x="${lx}" y="14" font-size="12.4" font-weight="700" fill="${INK}">95%信頼区間</text><text x="${lx}" y="30" font-size="12.4" fill="${SLATE}">動くのは区間</text>
    <text x="${rx}" y="14" font-size="12.4" font-weight="700" fill="${INK}">95%ベイズ信用区間</text><text x="${rx}" y="30" font-size="12.4" fill="${SLATE}">確率で表すのは母数</text>
    ${rows.map((r) => r.s).join('')}<line x1="${f1(X(p0))}" y1="${y0 - 4}" x2="${f1(X(p0))}" y2="${y0 + h}" stroke="${INK}" stroke-width="1.6" />
    <text x="${f1(X(p0))}" y="${y0 + h + 15}" text-anchor="middle" font-size="12.4" fill="${INK}">真の値（1つ）</text>
    ${area(b, fn, lo, hi, INDIGO, 0.3)}${curve(b, fn, INDIGO, 0.001, 0.999, 2)}
    <line x1="${rx}" y1="${y0 + h}" x2="${rx + w}" y2="${y0 + h}" stroke="${SLATE}" /><line x1="${f1(PX(b, lo))}" y1="${y0 + h}" x2="${f1(PX(b, hi))}" y2="${y0 + h}" stroke="${INDIGO}" stroke-width="5" />
    ${halo(PX(b, 0.6), y0 + h - 40, '95%', INDIGO, { anchor: 'middle', bold: true })}
    <text x="${f1(PX(b, lo))}" y="${y0 + h + 15}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">${f2(lo)}</text><text x="${f1(PX(b, hi))}" y="${y0 + h + 15}" text-anchor="middle" font-size="12.4" fill="${INDIGO}">${f2(hi)}</text>
    ${footLines(W, H, [{ s: '左の横線＝標本を取り直して作った20本' }, { s: '赤＝真の値を外した1本（模擬の例）' }])}</svg>`;
  return fig(svg, '信頼区間：標本を取り直すたびに作る区間の約95%が、真の値を含みます。信用区間：このデータを見た後で、母数がこの区間に入る確率が95%です。');
}

// 3.1 節6：人数が少ない学校の平均は、偶然の幅が広い
function schoolNoise(): string {
  const W = 344, H = 148, x0 = 74, w = 250, X = (v: number) => x0 + ((v - 60) / 25) * w;
  const row = (y: number, s: string, n: number, m: number, c: string) => { const e = 10 / Math.sqrt(n); return `<text x="4" y="${y + 5}" font-size="12.4" font-weight="700" fill="${c}">${s}</text>
      <line x1="${f1(X(m - e))}" y1="${y}" x2="${f1(X(m + e))}" y2="${y}" stroke="${c}" stroke-opacity="0.35" stroke-width="12" /><circle cx="${f1(X(m))}" cy="${y}" r="5" fill="${c}" />
      <text x="${f1(X(m))}" y="${y - 12}" text-anchor="middle" font-size="12.4" font-weight="700" fill="${c}">${m} ± ${f1(e)}</text>`; };
  const svg = `${svgOpen(W, H, '点数の標準偏差が10点のとき、平均の標準誤差は50人のA校で1.4点、5人のB校で4.5点。B校の75点には広い幅がある')}
    ${row(34, 'A校 50人', 50, 70, INDIGO)}${row(80, 'B校 5人', 5, 75, ROSE)}
    ${axes({ x: x0, y: 104, w, h: 0, xMin: 60, xMax: 85, yMax: 1 }, [60, 65, 70, 75, 80, 85])}
    ${footLines(W, H, [{ s: '横軸＝平均点、帯＝± 標準誤差 10/√人数' }])}</svg>`;
  return fig(svg, '点数の標準偏差を10点としました。5人の平均が偶然で動く幅は、50人のときの約3倍です。');
}

// 3.1 節6：縮小の重み（全体の平均は4人分）
function shrinkWeight(): string {
  const W = 344, H = 254, x0 = 14, w = 316, u = w / 54;
  const block = (y: number, s: string, n: number, m: number, c: string) => {
    const e = 60 + (n / (n + 4)) * (m - 60), X = (v: number) => x0 + ((v - 60) / 15) * w;
    return `<text x="${x0}" y="${y}" font-size="12.4" font-weight="700" fill="${INK}">${s}：重み ${n}/(${n}＋4)＝${f2(n / (n + 4))}</text>
      <rect x="${x0}" y="${y + 8}" width="${f1(4 * u)}" height="18" fill="${SLATE}" fill-opacity="0.7" /><rect x="${f1(x0 + 4 * u)}" y="${y + 8}" width="${f1(n * u)}" height="18" fill="${c}" fill-opacity="0.65" />
      <line x1="${x0}" y1="${y + 56}" x2="${x0 + w}" y2="${y + 56}" stroke="${SLATE}" />
      <circle cx="${x0}" cy="${y + 56}" r="5" fill="${SLATE}" /><circle cx="${f1(X(m))}" cy="${y + 56}" r="5" fill="#fff" stroke="${c}" stroke-width="2" /><circle cx="${f1(X(e))}" cy="${y + 56}" r="6" fill="${c}" />
      <text x="${x0 - 4}" y="${y + 76}" font-size="12.4" fill="${SLATE}">60</text><text x="${f1(X(m) + (m === 75 ? 4 : 10))}" y="${y + 76}" text-anchor="${m === 75 ? 'end' : 'middle'}" font-size="12.4" fill="${c}">${m}</text>
      ${halo(X(e), y + 46, `推定 ${num(e)}`, c, { anchor: 'middle', bold: true })}`;
  };
  const svg = `${svgOpen(W, H, '縮小の重み。全体の平均60は4人分の重み。50人のA校は重み0.93で推定69.3、5人のB校は重み0.56で推定68.3')}
    ${block(16, 'A校', 50, 70, INDIGO)}${block(118, 'B校', 5, 75, ROSE)}
    ${footLines(W, H, [{ s: '灰の帯＝全体の平均の4人分、色の帯＝学校の人数' }, { s: '白丸＝学校の平均、塗りの丸＝推定値' }])}</svg>`;
  return fig(svg, '全体の平均 60 は4人分のデータと同じ重みです。5人の学校では、ほぼ半分が全体の平均で決まります。');
}

// ============ 3.7b 節3：やる気が混ざった傾きと、同じやる気の中の傾き ============
function ivFour(): string {
  const W = 344, H = 268;
  const P = plane({ x0: 36, y0: 20, w: 294, h: 190, xMin: 2, xMax: 14, yMin: 56, yMax: 78 });
  const pts = [{ x: 12, y: 73, u: 1 }, { x: 8, y: 71, u: 1 }, { x: 8, y: 63, u: 0 }, { x: 4, y: 61, u: 0 }];
  const mx = pts.reduce((s, p) => s + p.x, 0) / 4, my = pts.reduce((s, p) => s + p.y, 0) / 4;
  const b = pts.reduce((s, p) => s + (p.x - mx) * (p.y - my), 0) / pts.reduce((s, p) => s + (p.x - mx) ** 2, 0);
  const c = (u: number) => (u ? INDIGO : TEAL);
  const svg = `${svgOpen(W, H, `4つのグループの平均点と回帰直線。全体をまとめた直線の傾きは1時間あたり${num(b)}点だが、やる気が同じグループどうしを結ぶ線の傾きは0.5点`)}
    ${P.yTicks([60, 65, 70, 75])}${P.xAxis([4, 6, 8, 10, 12])}
    ${P.line((x) => my + b * (x - mx), ROSE, 2.4, 2.4, 13.6)}
    ${P.line((x) => 71 + 0.5 * (x - 8), INDIGO, 2, 6.6, 13.4, '5 3')}${P.line((x) => 61 + 0.5 * (x - 4), TEAL, 2, 2.6, 9.4, '5 3')}
    ${pts.map((p) => `<circle cx="${f1(P.X(p.x))}" cy="${f1(P.Y(p.y))}" r="6" fill="${c(p.u)}" />`).join('')}
    ${halo(P.X(5.4), P.Y(72.6), 'やる気が高い 傾き0.5', INDIGO, { anchor: 'middle', bold: true })}
    ${halo(P.X(10.6), P.Y(61), 'やる気が低い 傾き0.5', TEAL, { anchor: 'middle', bold: true })}
    ${halo(P.X(13.9), P.Y(77), `まとめた直線 傾き${num(b)}`, ROSE, { anchor: 'end', bold: true })}
    ${footLines(W, H, [{ s: '横軸＝平均利用時間（時間）、縦軸＝平均点' }])}</svg>`;
  return fig(svg, `4つの丸は表の4行です。赤の直線は、右上にやる気の高い人、左下にやる気の低い人が集まるぶん、急になります。`);
}

// ============ 1.9c 節2：東京の年最大日降水量とガンベル分布 ============
function tokyoMaxRain(): string {
  const v = TOKYO_MAX_DAILY_RAIN, n = v.length, m = v.reduce((s, x) => s + x, 0) / n;
  const sd = Math.sqrt(v.reduce((s, x) => s + (x - m) ** 2, 0) / (n - 1)), sg = (sd * Math.sqrt(6)) / Math.PI, mu = m - 0.5772157 * sg;
  const q = (T: number) => mu - sg * Math.log(-Math.log(1 - 1 / T)), pdf = (x: number) => { const z = (x - mu) / sg; return Math.exp(-z - Math.exp(-z)) / sg; };
  const W = 344, H = 270, bw = 20;
  const P = plane({ x0: 34, y0: 34, w: 298, h: 170, xMin: 40, xMax: 340, yMin: 0, yMax: 11 });
  const bins = range(0, 14).map((i) => { const a = 40 + i * bw; return { a, c: v.filter((x) => x >= a && x < a + bw).length }; });
  const q10 = q(10), q100 = q(100), over = v.filter((x) => x >= q10).length;
  const vline = (x: number, c: string, y: number, s: string) => `<line x1="${f1(P.X(x))}" y1="${y + 4}" x2="${f1(P.X(x))}" y2="${f1(P.Y(0))}" stroke="${c}" stroke-width="1.8" stroke-dasharray="4 3" />${halo(P.X(x), y, s, c, { anchor: 'middle', bold: true })}`;
  const svg = `${svgOpen(W, H, `東京の年最大日降水量50年分のヒストグラムと、平均${f1(m)}と標準偏差${f1(sd)}から決めたガンベル分布。10年に1度は${Math.round(q10)}ミリ、100年に1度は${Math.round(q100)}ミリ`)}
    ${P.yTicks([0, 5, 10])}
    ${bins.map((b) => (b.c ? `<rect x="${f1(P.X(b.a) + 1)}" y="${f1(P.Y(b.c))}" width="${f1(P.X(b.a + bw) - P.X(b.a) - 2)}" height="${f1(P.Y(0) - P.Y(b.c))}" fill="${INDIGO}" fill-opacity="0.3" />` : '')).join('')}
    ${P.line((x) => pdf(x) * n * bw, INDIGO, 2.4)}${P.xAxis([50, 100, 150, 200, 250, 300])}
    ${vline(q10, '#b45309', 28, `10年に1度 ${Math.round(q10)}`)}${vline(q100, ROSE, 60, `100年に1度 ${Math.round(q100)}`)}
    ${footLines(W, H, [{ s: '横軸＝その年の最大の日降水量（mm）' }, { s: '棒＝年の数、曲線＝当てはめたガンベル分布×50年' }])}</svg>`;
  return fig(svg, `東京、1976〜2025年。${Math.round(q10)} mm 以上の年は50年で${over}回あり、10年に1度なら期待される5回に近い数です。${Math.round(q100)} mm は、観測された最大の ${Math.max(...v)} mm（1996年）より右にあります。`);
}

// ============ 1.10 節4：17歳男子の身長と体重に正規分布を重ねる ============
function height17(): string {
  const W = 344, H = 404;
  const panel = (d: typeof HEIGHT17, y0: number, xs: number[], yMax: number, c: string, title: string) => {
    const xMin = d.from - 0.5, xMax = d.from + d.perMille.length - 0.5;
    const P = plane({ x0: 14, y0, w: 316, h: 126, xMin, xMax, yMin: 0, yMax });
    const lo = P.X(d.mean - 2 * d.sd), hi = P.X(d.mean + 2 * d.sd);
    return `<text x="14" y="${y0 - 12}" font-size="12.4" font-weight="700" fill="${INK}">${title}</text>
      <rect x="${f1(lo)}" y="${y0}" width="${f1(hi - lo)}" height="126" fill="${SLATE}" fill-opacity="0.09" />
      ${d.perMille.map((h, i) => `<rect x="${f1(P.X(d.from + i - 0.5))}" y="${f1(P.Y(h))}" width="${f1(P.X(1) - P.X(0) - 0.6)}" height="${f1(P.Y(0) - P.Y(h))}" fill="${c}" fill-opacity="0.45" />`).join('')}
      ${P.line((x) => 1000 * normPdf(x, d.mean, d.sd), ROSE, 2)}${P.xAxis(xs)}`;
  };
  const svg = `${svgOpen(W, H, '17歳男子の身長の分布は、平均170.6、標準偏差5.99の正規分布の曲線とほぼ重なる。体重の分布は山が曲線より左にあり、右の裾が長い')}
    ${panel(HEIGHT17, 32, [155, 160, 165, 170, 175, 180, 185], 76, INDIGO, '身長（cm）平均170.6、標準偏差5.99')}
    ${panel(WEIGHT17, 218, [40, 50, 60, 70, 80, 90, 100, 110], 53, TEAL, '体重（kg）平均62.2、標準偏差10.74')}
    ${footLines(W, H, [{ s: '棒＝実際の割合、赤の線＝正規分布', color: INK }, { s: '灰の帯＝平均±標準偏差2つ分' }])}</svg>`;
  return fig(svg, '令和7年度の17歳男子です。身長の棒は赤の線にほぼ沿います。体重は山が左に寄り、右の裾が線より長く伸びます。');
}

// ---- 2.6：Oリング23回。係数はここで最尤推定する ----
function fitLogit(d: [number, 0 | 1][]) {
  let a = 0, b = 0, A = 0, B = 0, C = 0;
  for (let k = 0; k < 40; k++) {
    let g0 = 0, g1 = 0; A = B = C = 0;
    for (const [x, y] of d) { const p = 1 / (1 + Math.exp(-(a + b * x))), w = p * (1 - p); g0 += y - p; g1 += (y - p) * x; A += w; B += w * x; C += w * x * x; }
    const D = A * C - B * B; a += (C * g0 - B * g1) / D; b += (A * g1 - B * g0) / D;
  }
  return { a, b, se: Math.sqrt(A / (A * C - B * B)) };
}

// 2.6 節1：気温と、Oリングに異常が出る確率
function oringsLogit(): string {
  const { a, b } = fitLogit(ORINGS), p = (x: number) => 1 / (1 + Math.exp(-(a + b * x)));
  const n = ORINGS.length, mx = ORINGS.reduce((s, o) => s + o[0], 0) / n, my = ORINGS.reduce((s, o) => s + o[1], 0) / n;
  const s1 = ORINGS.reduce((s, o) => s + (o[0] - mx) * (o[1] - my), 0) / ORINGS.reduce((s, o) => s + (o[0] - mx) ** 2, 0);
  const W = 344, H = 268;
  const P = plane({ x0: 34, y0: 22, w: 298, h: 178, xMin: 25, xMax: 85, yMin: -0.25, yMax: 1.15 });
  const seen: Record<string, number> = {};
  const svg = `${svgOpen(W, H, `気温と異常の有無23回分。ロジスティック回帰の曲線は53度で${f2(p(53))}、70度で${f2(p(70))}、81度で${f2(p(81))}。直線を当てはめると約78度より上で確率が0を下回る。53度より低い所にはデータが無い`)}
    <rect x="${f1(P.X(25))}" y="22" width="${f1(P.X(53) - P.X(25))}" height="178" fill="${SLATE}" fill-opacity="0.1" />
    ${P.yTicks([0, 0.5, 1])}
    ${P.line((x) => my + s1 * (x - mx), SLATE, 1.8, 51, 85, '5 3')}
    ${P.line(p, ROSE, 2.4, 53, 85)}${P.line(p, ROSE, 2, 25, 53, '2 4')}
    ${ORINGS.map(([x, y]) => { const k = `${x}-${y}`; seen[k] = (seen[k] || 0) + 1; const dy = (seen[k] - 1) * 8 * (y ? -1 : 1); return `<circle cx="${f1(P.X(x))}" cy="${f1(P.Y(y) + dy)}" r="3.8" fill="${y ? AMBER : INDIGO}" />`; }).join('')}
    ${halo(P.X(39), P.Y(0.62), 'この範囲には', SLATE, { anchor: 'middle' })}${halo(P.X(39), P.Y(0.62) + 16, 'データが無い', SLATE, { anchor: 'middle' })}
    ${halo(P.X(66.5), P.Y(0.62), '曲線', ROSE, { bold: true })}${halo(P.X(80), P.Y(0.14), '直線', SLATE, { anchor: 'middle', bold: true })}
    ${P.xAxis([30, 40, 50, 60, 70, 80])}
    ${footLines(W, H, [{ s: '横軸＝気温（°F）、縦軸＝異常が出る確率' }, { s: '橙＝異常あり7回、紺＝異常なし16回' }])}</svg>`;
  return fig(svg, `曲線は 53°F で ${f2(p(53))}、70°F で ${f2(p(70))}、81°F で ${f2(p(81))} です。灰の破線は同じ点に最小二乗法で引いた直線で、約${Math.round(mx - my / s1)}°F より上では確率が0を下回ります。`);
}

// ============ 3.3 節1：東京の雨の連鎖（状態遷移図） ============
const RAIN_P = (() => { const t = TOKYO_2025_RAIN; return { dr: t.dryRain / (t.dryRain + t.dryDry), rr: t.rainRain / (t.rainRain + t.rainDry) }; })();
function markovTokyo(): string {
  const { dr, rr } = RAIN_P, W = 344, H = 176, mk = 'mk-tokyo';
  const p = (d: string) => `<path d="${d}" fill="none" stroke="${SLATE}" stroke-width="1.7" marker-end="url(#${mk})" />`;
  const node = (x: number, s: string, c: string, bg: string) => `<circle cx="${x}" cy="88" r="33" fill="${bg}" stroke="${c}" stroke-width="2" /><text x="${x}" y="93" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${s}</text>`;
  const t = (x: number, y: number, v: number, c: string) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="13" font-weight="700" fill="${c}">${f3(v)}</text>`;
  const svg = `${svgOpen(W, H, `状態遷移図。降らない日の翌日は、確率${f3(1 - dr)}で降らず、${f3(dr)}で雨。雨の翌日は、確率${f3(1 - rr)}で降らず、${f3(rr)}で雨`)}
    <defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${SLATE}" /></marker></defs>
    ${p('M136,70 Q172,34 208,70')}${p('M208,106 Q172,142 136,106')}${p('M80,72 C42,52 42,124 80,104')}${p('M264,72 C302,52 302,124 264,104')}
    ${node(110, '降らない', '#b45309', '#fef3c7')}${node(234, '雨', INDIGO, '#eef2ff')}
    ${t(172, 42, dr, '#b45309')}${t(172, 142, 1 - rr, INDIGO)}${t(28, 93, 1 - dr, '#b45309')}${t(316, 93, rr, INDIGO)}
    ${footLines(W, H, [{ s: '矢印＝今日から明日へ移る確率' }])}</svg>`;
  return fig(svg, `降らない日から出る2本を足すと1、雨の日から出る2本を足しても1です。雨の翌日が雨になる確率は、降らない日の翌日の約${num(rr / dr)}倍です。`);
}

export const SHAPE_FIGS: Record<string, () => string> = Object.fromEntries(
  Object.entries(SHAPE_FIGS_RAW).map(([k, fn]) => [k, () => enforceMinFont(fn())]),
);
