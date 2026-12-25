import * as fs from 'fs';
import * as path from 'path';
import { createHash } from 'crypto';
import sharp from 'sharp';
import katex from 'katex';
import { modules } from '../src/data/modules';
import { chapterNames, sameTrack, chapterJa } from '../src/data/chapters';
import { glossary } from '../src/data/glossary';
import { covQuadrantsFigure, partialCorrFigure } from '../src/data/corrFigures';
import { cdfPdfFigure } from '../src/data/distFigures';
import { SHAPE_FIGS } from '../src/data/shapeFigures';
import { buildUsecaseHtml } from '../src/data/usecaseGuide';
import { moduleSources } from '../src/data/sources';
import { GENERATORS, fmt as pfmt } from '../src/data/practice/generators';
import { NORMAL_UPPER, T_TABLE, T_ALPHAS, CHI2_TABLE, CHI2_ALPHAS, F05, F025, F01, F_DF1, F_DF2 } from '../src/data/practice/tables';
import {
  buildCheatsheetHtml,
  buildGuideHtml,
  buildAboutHtml,
  buildRootStaticContent,
  buildModuleSeoHtml,
  buildFaqPageHtml,
} from './static-content.js';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');
const BASE_URL = 'https://study-apps.com/stats-pre1';
const BASE = '/stats-pre1';

const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// KaTeXでサーバーサイド描画（2026-07-30・O-2-6続報：$...$を除去すると地の文が破綻するため実描画に変更）。
// MathDisplay.tsx と同じオプション（displayMode/throwOnError/output:'html'）・同じクラス名を使い、
// ハイドレーション後との見た目の一致を狙う。renderToStringが失敗した場合のみ元のLaTeX文字列を残す。
function renderMath(formula: string, block: boolean): string {
  try {
    const html = katex.renderToString(formula, { displayMode: block, throwOnError: false, output: 'htmlAndMathml' });
    return block ? `<div class="math-block-container" style="margin:1rem 0"><div class="katex-display">${html}</div></div>` : `<span class="katex-inline">${html}</span>`;
  } catch {
    return escHtml(formula);
  }
}

// 素朴なトークナイザ：[[...]] / [ラベル](URL) / $$...$$ / $...$ / **太字** をこの優先順で切り出す。
// 残りの地の文はescHtmlし、数式はrenderMathでHTML化（escHtmlしない＝renderMathの出力はそのまま埋め込む）。
const inlineHtml = (raw: string): string => {
  const s = raw.replace(/\[\[think:(.*?)\]\]([\s\S]*?)\[\[\/think\]\]/g, '$1　答え：$2').replace(/\[\[.*?\]\]/g, '').replace(/\[([^\]\n]+)\]\([^)\n]+\)/g, '$1');
  return renderInline(s);
};
// 太字は数式を内包しうる（**一般化したのが$n$次モーメント**）。数式より先に太字を最外で切り、中身を再帰で処理する
// （数式を先に切ると太字が $...$ の両側に分断され、** が文字として残った＝O-3-47）。
function renderInline(s: string): string {
  const tokens = s.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\*\*[\s\S]+?\*\*)/g);
  return tokens
    .map((t) => {
      if (t.startsWith('$$') && t.endsWith('$$') && t.length >= 4) return renderMath(t.slice(2, -2), true);
      if (t.startsWith('**') && t.endsWith('**') && t.length >= 4) return '<strong>' + renderInline(t.slice(2, -2)) + '</strong>';
      if (t.startsWith('$') && t.endsWith('$') && t.length >= 2) return renderMath(t.slice(1, -1), false);
      return escHtml(t);
    })
    .join('');
}

// App.tsx内のJSX図（[[key]]でReact専用に描画されるSVG/表）を静的HTMLでも表示する（2026-07-30・O-2-6続報）。
// これまで行ごと除去され図が1つも無かった。固定座標・固定数式（props/state非依存）のもののみ複製し、
// [[interactive:TYPE]]（スライダー等の真の動的コンポーネント）は対象外のまま。
function ciCoverageSvg(): string {
  const trueX = 182;
  const intervals: [number, number][] = [
    [150, 214], [138, 202], [160, 226], [148, 210], [134, 198],
    [168, 230], [120, 168], [156, 220], [142, 206], [164, 228],
    [130, 194], [152, 216], [146, 208], [170, 232], [136, 200],
    [158, 222], [144, 204], [162, 226], [140, 202], [154, 218],
  ];
  const rows = intervals.map(([lo, hi], idx) => {
    const y = 30 + idx * 9;
    const covers = lo <= trueX && trueX <= hi;
    const color = covers ? '#4338ca' : '#dc2626';
    const cx = (lo + hi) / 2;
    return `<g><line x1="${lo}" y1="${y}" x2="${hi}" y2="${y}" stroke="${color}" stroke-width="2" /><line x1="${lo}" y1="${y - 3}" x2="${lo}" y2="${y + 3}" stroke="${color}" stroke-width="2" /><line x1="${hi}" y1="${y - 3}" x2="${hi}" y2="${y + 3}" stroke="${color}" stroke-width="2" /><circle cx="${cx}" cy="${y}" r="1.7" fill="${color}" /></g>`;
  }).join('');
  return `<svg viewBox="0 0 360 220" role="img" aria-label="信頼区間の被覆：別々の標本から作った95%信頼区間と、固定された真の値θ。約95%が真値をまたぐ" class="venn-svg ci-svg"><line x1="${trueX}" y1="22" x2="${trueX}" y2="210" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" /><text x="${trueX}" y="15" text-anchor="middle" font-size="12.6" font-weight="700" fill="#b91c1c">θ（真の値・固定）</text>${rows}</svg>`;
}
function powerCurveSvg(): string {
  const base = 190, A = 120, sig = 34, mu0 = 150, mu1 = 235, c = 206;
  const g = (x: number, mu: number) => base - A * Math.exp(-0.5 * ((x - mu) / sig) ** 2);
  const curve = (mu: number, a: number, b: number) => { let s = ''; for (let x = a; x <= b; x += 3) s += `${x},${g(x, mu).toFixed(1)} `; return s.trim(); };
  const fillArea = (mu: number, a: number, b: number) => { let s = `${a},${base} `; for (let x = a; x <= b; x += 3) s += `${x},${g(x, mu).toFixed(1)} `; return s + `${b},${base}`; };
  return `<svg viewBox="0 0 420 214" role="img" aria-label="検定の2分布図：H0とH1の重なりに第1種の過誤α・第2種の過誤β・検出力1−βを示す" class="venn-svg ci-svg">
    <line x1="48" y1="${base}" x2="372" y2="${base}" stroke="#9ca3af" stroke-width="1" />
    <polygon points="${fillArea(mu1, c, 360)}" fill="#16a34a" fill-opacity="0.16" />
    <polygon points="${fillArea(mu1, 140, c)}" fill="#6b7280" fill-opacity="0.3" />
    <polygon points="${fillArea(mu0, c, 290)}" fill="#dc2626" fill-opacity="0.32" />
    <polyline points="${curve(mu0, 52, 300)}" fill="none" stroke="#4338ca" stroke-width="2" />
    <polyline points="${curve(mu1, 130, 360)}" fill="none" stroke="#0f766e" stroke-width="2" />
    <line x1="${c}" y1="52" x2="${c}" y2="${base}" stroke="#111827" stroke-width="1.2" stroke-dasharray="4 3" />
    <text x="${mu0}" y="${base + 15}" text-anchor="middle" font-size="14.7" fill="#3730a3">μ₀</text>
    <text x="${mu1}" y="${base + 15}" text-anchor="middle" font-size="14.7" fill="#0f766e">μ₁</text>
    <text x="${c}" y="48" text-anchor="middle" font-size="14.7" fill="#111827">境界 c</text>
    <text x="${mu0}" y="64" text-anchor="middle" font-size="14.7" font-weight="700" fill="#3730a3">H₀ 真</text>
    <text x="${mu1}" y="64" text-anchor="middle" font-size="14.7" font-weight="700" fill="#0f766e">H₁ 真</text>
    <text x="224" y="183" text-anchor="middle" font-size="14.7" font-weight="700" fill="#991b1b">α</text>
    <text x="189" y="170" text-anchor="middle" font-size="14.7" font-weight="700" fill="#374151">β</text>
    <text x="262" y="150" text-anchor="middle" font-size="14.7" font-weight="700" fill="#166534">1−β</text>
  </svg>`;
}
function logisticSigmoidSvg(): string {
  const x0 = 44, x1 = 332, yTop = 30, yBot = 182;
  const px = (eta: number) => x0 + ((eta + 6) / 12) * (x1 - x0);
  const py = (p: number) => yBot - p * (yBot - yTop);
  const sig = (eta: number) => 1 / (1 + Math.exp(-eta));
  let scurve = '';
  for (let e = -6; e <= 6.0001; e += 0.25) scurve += `${px(e).toFixed(1)},${py(sig(e)).toFixed(1)} `;
  return `<svg viewBox="0 0 360 220" role="img" aria-label="ロジスティック回帰のシグモイド曲線：線形予測子に対し確率が0と1の間に収まる" class="venn-svg ci-svg">
    <line x1="${x0}" y1="${py(1)}" x2="${x1}" y2="${py(1)}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3" />
    <line x1="${x0}" y1="${py(0)}" x2="${x1}" y2="${py(0)}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3" />
    <line x1="${x0}" y1="${yTop - 6}" x2="${x0}" y2="${yBot + 6}" stroke="#9ca3af" stroke-width="1" />
    <line x1="${px(-6)}" y1="${py(0.5 + 0.11 * -6)}" x2="${px(6)}" y2="${py(0.5 + 0.11 * 6)}" stroke="#9ca3af" stroke-width="1.5" stroke-dasharray="5 3" />
    <polyline points="${scurve.trim()}" fill="none" stroke="#0f766e" stroke-width="2.4" />
    <circle cx="${px(0)}" cy="${py(0.5)}" r="2.8" fill="#0f766e" />
    <text x="${x0 - 6}" y="${py(1) + 4}" text-anchor="end" font-size="12.6" fill="#6b7280">1</text>
    <text x="${x0 - 6}" y="${py(0) + 4}" text-anchor="end" font-size="12.6" fill="#6b7280">0</text>
    <text x="${px(0) + 7}" y="${py(0.5) - 6}" text-anchor="start" font-size="12.6" font-weight="700" fill="#0f766e">p=0.5</text>
    <text x="${x1}" y="${yBot + 20}" text-anchor="end" font-size="12.6" fill="#6b7280">β₀+β·x（線形予測子）</text>
    <text x="${x0 - 4}" y="${yTop - 12}" text-anchor="start" font-size="12.6" fill="#6b7280">確率 p</text>
  </svg>`;
}

const FIGURES: Record<string, string> = {
  'cdf-pdf': cdfPdfFigure(),
  ...Object.fromEntries(Object.entries(SHAPE_FIGS).map(([k, f]) => [k, f()])),
  'cov-quadrants': covQuadrantsFigure(),
  'resid-steps': partialCorrFigure(),
  'venn-inclusion': `<figure class="venn-figure"><svg viewBox="0 0 340 200" role="img" aria-label="包除原理のベン図：A と B の重なりを一度だけ引く" class="venn-svg">
    <circle cx="132" cy="92" r="78" fill="#4338ca" fill-opacity="0.22" stroke="#4338ca" stroke-width="1.5" />
    <circle cx="208" cy="92" r="78" fill="#d97706" fill-opacity="0.22" stroke="#d97706" stroke-width="1.5" />
    <text x="94" y="99" text-anchor="middle" font-size="22" font-weight="700" fill="#3730a3">A</text>
    <text x="246" y="99" text-anchor="middle" font-size="22" font-weight="700" fill="#b45309">B</text>
    <text x="170" y="99" text-anchor="middle" font-size="13" font-weight="700" fill="#1f2937">A∩B</text>
  </svg><figcaption class="venn-caption">和事象 A∪B は、重なり A∩B を一度だけ引く：P(A∪B) = P(A) + P(B) − P(A∩B)。単純に足すと、重なり部分を二重に数えてしまうため。</figcaption></figure>`,
  'venn-conditional': `<figure class="venn-figure"><svg viewBox="0 0 340 200" role="img" aria-label="条件付き確率：A が起きた世界の中での B の割合" class="venn-svg">
    <rect x="6" y="6" width="328" height="188" rx="8" fill="#f3f4f6" stroke="#d1d5db" stroke-width="1" />
    <text x="20" y="26" font-size="12" fill="#6b7280">Ω</text>
    <circle cx="140" cy="104" r="68" fill="#4338ca" fill-opacity="0.16" stroke="#4338ca" stroke-width="3" />
    <circle cx="205" cy="104" r="68" fill="#d97706" fill-opacity="0.16" stroke="#d97706" stroke-width="1.2" />
    <text x="104" y="110" text-anchor="middle" font-size="22" font-weight="700" fill="#3730a3">A</text>
    <text x="242" y="110" text-anchor="middle" font-size="20" font-weight="700" fill="#b45309">B</text>
    <text x="172" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#1f2937">A∩B</text>
  </svg><figcaption class="venn-caption">条件付き確率 P(B∣A) = P(A∩B) / P(A)。A が起きたとわかった時点で、考える世界は A の中（太線）だけ。その中で B にも入っている割合が P(B∣A)。</figcaption></figure>`,
  'total-probability': `<figure class="venn-figure"><svg viewBox="0 0 360 200" role="img" aria-label="全確率の定理：原因 B1 B2 B3 ごとの寄与を足す" class="venn-svg">
    <rect x="10" y="22" width="340" height="150" fill="#ffffff" stroke="#9ca3af" stroke-width="1" />
    <line x1="158" y1="22" x2="158" y2="172" stroke="#9ca3af" stroke-width="1" />
    <line x1="262" y1="22" x2="262" y2="172" stroke="#9ca3af" stroke-width="1" />
    <rect x="10" y="120" width="148" height="52" fill="#4338ca" fill-opacity="0.3" />
    <rect x="158" y="92" width="104" height="80" fill="#4338ca" fill-opacity="0.3" />
    <rect x="262" y="146" width="88" height="26" fill="#4338ca" fill-opacity="0.3" />
    <text x="84" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#374151">B₁</text>
    <text x="210" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#374151">B₂</text>
    <text x="306" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#374151">B₃</text>
    <text x="84" y="150" text-anchor="middle" font-size="12.6" font-weight="700" fill="#312e81">A∩B₁</text>
    <text x="210" y="136" text-anchor="middle" font-size="12.6" font-weight="700" fill="#312e81">A∩B₂</text>
    <text x="306" y="162" text-anchor="middle" font-size="12.6" font-weight="700" fill="#312e81">A∩B₃</text>
  </svg><figcaption class="venn-caption">全確率の定理 P(A) = Σ P(A∣Bᵢ)·P(Bᵢ)。全体 Ω を排反な原因 B₁,B₂,B₃ … に分け、各原因の中で A が起きる量（青）を足し合わせると P(A) になる。列の幅が P(Bᵢ)、青い高さが P(A∣Bᵢ) のイメージ。</figcaption></figure>`,
  'ci-coverage': `<figure class="venn-figure">${ciCoverageSvg()}<figcaption class="venn-caption">各横線は、別々の標本から作った95%信頼区間（中央の点が標本平均 x̄）。真の値 θ は1つに決まっていて動かない（赤い縦線）。標本ごとに区間のほうが左右に揺れる。この手順をくり返すと約95%の区間が θ をまたぐ（青）が、たまに外す（赤）。「95%」はこの手順の長期的な成功率であって、ある1つの区間に θ が入る確率ではない。</figcaption></figure>`,
  'power-curve': `<figure class="venn-figure">${powerCurveSvg()}<figcaption class="venn-caption">左の山は差がない（H₀ が真）ときの検定統計量の分布、右の山は差がある（H₁ が真）ときの分布。境界 c より右に出たら H₀ を棄却する。α（赤）＝H₀ が真なのに棄却してしまう第1種の過誤、β（灰）＝H₁ が真なのに見逃す第2種の過誤、1−β（緑）＝検出力。境界 c を左へ動かすと α は増え β は減る（トレードオフ）。標本数 n を増やすと両方の山が細くなって重なりが減り、α を保ったまま検出力を上げられる。</figcaption></figure>`,
  'markov-chain': `<figure class="venn-figure"><svg viewBox="0 0 360 200" role="img" aria-label="マルコフ連鎖の状態遷移図：晴れと雨の2状態と推移確率" class="venn-svg ci-svg">
    <defs><marker id="mkArrow" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#475569" /></marker></defs>
    <path d="M139,93 Q180,55 221,93" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#mkArrow)" />
    <path d="M221,127 Q180,165 139,127" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#mkArrow)" />
    <path d="M78,98 C40,80 40,140 78,122" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#mkArrow)" />
    <path d="M282,98 C320,80 320,140 282,122" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#mkArrow)" />
    <circle cx="110" cy="110" r="34" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
    <circle cx="250" cy="110" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2" />
    <text x="110" y="117" text-anchor="middle" font-size="20" font-weight="700" fill="#b45309">晴</text>
    <text x="250" y="117" text-anchor="middle" font-size="20" font-weight="700" fill="#1d4ed8">雨</text>
    <text x="180" y="50" text-anchor="middle" font-size="12.6" font-weight="700" fill="#334155">0.2</text>
    <text x="180" y="181" text-anchor="middle" font-size="12.6" font-weight="700" fill="#334155">0.4</text>
    <text x="33" y="114" text-anchor="middle" font-size="12.6" font-weight="700" fill="#b45309">0.8</text>
    <text x="327" y="114" text-anchor="middle" font-size="12.6" font-weight="700" fill="#1d4ed8">0.6</text>
  </svg><figcaption class="venn-caption">行列 P の1行目（晴れから出る矢印）が 0.8 と 0.2、2行目（雨から出る矢印）が 0.4 と 0.6 で、どちらも足すと1です。</figcaption></figure>`,
  'logistic-sigmoid': `<figure class="venn-figure">${logisticSigmoidSvg()}<figcaption class="venn-caption">ロジスティック回帰のシグモイド関数 p = 1 / (1 + e^−(β₀+β·x))。線形予測子（横軸）がどれだけ大きく・小さくなっても、確率（縦軸）は必ず0と1の間に収まる。確率をそのまま直線で当てはめると（灰の破線）0を下回り1を超えてしまうのに対し、シグモイドはなめらかに0↔1を結ぶ。中央 β₀+β·x = 0 で p = 0.5、そこで傾きが最も急になる。</figcaption></figure>`,
  'pvalue-table': `<div style="overflow-x:auto;margin:1rem 0"><table style="width:100%;border-collapse:collapse;font-size:0.85rem">
    <thead><tr><th style="background:#fef2f2;color:#991b1b;padding:0.6rem 0.75rem;border:1px solid #fecaca;text-align:left;font-weight:800">❌ 間違った解釈</th><th style="background:#f0fdf4;color:#166534;padding:0.6rem 0.75rem;border:1px solid #bbf7d0;text-align:left;font-weight:800">✅ 正しい解釈</th></tr></thead>
    <tbody>
    <tr><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);vertical-align:top">「帰無仮説が正しい確率が3%」</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);vertical-align:top">「帰無仮説が正しいと仮定したとき、この結果が偶然起きる確率が3%」</td></tr>
    <tr style="background:var(--bg-warm)"><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);vertical-align:top">「P=0.03は効果が大きいことを示す」</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);vertical-align:top">P値はサンプルサイズに影響される。効果の大きさは<strong>効果量</strong>（コーエンの d など）で測る</td></tr>
    </tbody></table></div>`,
  'anova-table': `<div style="overflow-x:auto;margin:1rem 0"><table style="width:100%;border-collapse:collapse;font-size:0.85rem">
    <thead><tr><th style="background:#eff6ff;color:#1d4ed8;padding:0.6rem 0.75rem;border:1px solid #bfdbfe;text-align:left;font-weight:800">グループ</th><th style="background:#eff6ff;color:#1d4ed8;padding:0.6rem 0.75rem;border:1px solid #bfdbfe;text-align:left;font-weight:800">10日間の売上例</th><th style="background:#eff6ff;color:#1d4ed8;padding:0.6rem 0.75rem;border:1px solid #bfdbfe;text-align:left;font-weight:800">10日間の平均</th></tr></thead>
    <tbody>
    <tr><td style="padding:0.6rem 0.75rem;border:1px solid var(--border)">煮玉子</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border)">52, 48, 55, 51, 49, 50, 54, 47, 51, 53</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);font-weight:700">51万円</td></tr>
    <tr style="background:var(--bg-warm)"><td style="padding:0.6rem 0.75rem;border:1px solid var(--border)">チャーシュー</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border)">58, 61, 57, 60, 59, 60, 57, 61, 58, 59</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);font-weight:700;color:#1d4ed8">59万円</td></tr>
    <tr><td style="padding:0.6rem 0.75rem;border:1px solid var(--border)">メンマ</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border)">50, 52, 48, 51, 49, 50, 48, 52, 49, 51</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);font-weight:700">50万円</td></tr>
    </tbody></table></div>`,
  'type-error-table': `<div style="overflow-x:auto;margin:1rem 0"><table style="width:100%;border-collapse:collapse;font-size:0.85rem">
    <thead><tr><th style="background:var(--bg-warm);padding:0.6rem 0.75rem;border:1px solid var(--border);text-align:left;font-weight:800"></th><th style="background:#f0fdf4;color:#166534;padding:0.6rem 0.75rem;border:1px solid #bbf7d0;text-align:left;font-weight:800">H₀ が真（本当は差なし）</th><th style="background:#fef2f2;color:#991b1b;padding:0.6rem 0.75rem;border:1px solid #fecaca;text-align:left;font-weight:800">H₀ が偽（本当は差あり）</th></tr></thead>
    <tbody>
    <tr><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);font-weight:700">棄却（差ありと判断）</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);background:#fef2f2;color:#991b1b;font-weight:700">第1種の過誤 α（冤罪）</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);background:#f0fdf4;color:#166534">正解 ✓</td></tr>
    <tr><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);font-weight:700">棄却しない（差があるとは言えない）</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);background:#f0fdf4;color:#166534">正解 ✓</td><td style="padding:0.6rem 0.75rem;border:1px solid var(--border);background:#fef2f2;color:#991b1b;font-weight:700">第2種の過誤 β（見逃し）</td></tr>
    </tbody></table></div>`,
};

// 表・見出し・リスト・コールアウトを静的HTMLへ変換（旧stripMarkdownは表を丸ごと削除していたため新設）。
// App.tsx のクラス名（content-h2/content-table/callout-tip等）と揃え、CSSを共有する。
// 「🔍 **見出し**」〜「🔍/」を「参考」ブロック（折りたたみ）にする。App.tsx の splitAsides と同じ規則
function mdToHtml(content: string): string {
  if (!content.includes('🔍 ')) return mdToHtmlPlain(content);
  const out: string[] = [];
  let buf: string[] = [];
  let open: { title: string; lines: string[] } | null = null;
  const flushAside = (o: { title: string; lines: string[] }) =>
    out.push(`<details class="callout-aside"><summary><span class="aside-tag">参考</span><span class="aside-title">${inlineHtml(o.title)}</span><span class="aside-note">読まなくても先へ進めます</span></summary><div class="aside-body">${mdToHtmlPlain(o.lines.join('\n'))}</div></details>`);
  for (const line of content.split('\n')) {
    const t = line.trim();
    if (!open && t.startsWith('🔍 ')) {
      if (buf.length) out.push(mdToHtmlPlain(buf.join('\n')));
      buf = [];
      open = { title: t.slice(3).replace(/\*\*/g, '').trim(), lines: [] };
    } else if (open && t === '🔍/') { flushAside(open); open = null; }
    else if (open) open.lines.push(line);
    else buf.push(line);
  }
  if (open) flushAside(open);
  if (buf.length) out.push(mdToHtmlPlain(buf.join('\n')));
  return out.join('\n');
}

function mdToHtmlPlain(content: string): string {
  const lines = content.split('\n');
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const t = lines[i].trim();
    const figKey = t.match(/^\[\[([a-z0-9-]+)\]\]$/);
    if (figKey && FIGURES[figKey[1]]) { out.push(FIGURES[figKey[1]]); i++; continue; }
    const think = t.match(/^\[\[think:(.*?)\]\]([\s\S]*?)\[\[\/think\]\]$/);
    if (think) { out.push(`<div class="column-think"><p class="column-think-q">${inlineHtml(think[1])}</p><p class="column-think-a">答え：${inlineHtml(think[2])}</p></div>`); i++; continue; }
    if (t === '' || /^\[\[.*?\]\]$/.test(t)) { i++; continue; }
    if (t.startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i].trim()); i++; }
      const parsed = rows.map((r) => r.split('|').slice(1, -1).map((c) => c.trim()));
      const isSep = (r: string[]) => r.every((c) => /^[-:]+$/.test(c));
      if (parsed.length >= 2) {
        const [head, ...rest] = parsed;
        const body = rest.filter((r) => !isSep(r));
        const th = head.map((c) => `<th>${inlineHtml(c)}</th>`).join('');
        const trs = body.map((cells) => '<tr>' + cells.map((c) => `<td>${inlineHtml(c)}</td>`).join('') + '</tr>').join('');
        out.push(`<div class="content-table-wrap"><table class="content-table"><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table></div>`);
      }
      continue;
    }
    if (t.startsWith('#### ')) { out.push(`<h4 class="content-h4">${inlineHtml(t.slice(5))}</h4>`); i++; continue; }
    if (t.startsWith('### ')) { out.push(`<h3 class="content-h3">${inlineHtml(t.slice(4))}</h3>`); i++; continue; }
    if (t.startsWith('## ')) { out.push(`<h2 class="content-h2">${inlineHtml(t.slice(3))}</h2>`); i++; continue; }
    if (/^---+$/.test(t)) { out.push('<hr class="content-hr">'); i++; continue; }
    if (t.startsWith('💡 ')) { out.push(`<p class="content-p callout-tip">${inlineHtml(t.slice(2))}</p>`); i++; continue; }
    if (t.startsWith('🎯 ')) { out.push(`<p class="content-p callout-target">${inlineHtml(t.slice(2))}</p>`); i++; continue; }
    if (t.startsWith('⚠️ ')) { out.push(`<p class="content-p callout-warning">${inlineHtml(t.slice(3))}</p>`); i++; continue; }
    if (/^\d+\.\s/.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^\d+\.\s/, '')); i++; }
      out.push('<ol>' + items.map((it) => `<li>${inlineHtml(it)}</li>`).join('') + '</ol>');
      continue;
    }
    if (/^[-*]\s/.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^[-*]\s/, '')); i++; }
      out.push('<ul>' + items.map((it) => `<li>${inlineHtml(it)}</li>`).join('') + '</ul>');
      continue;
    }
    out.push(`<p class="content-p">${inlineHtml(t)}</p>`); i++;
  }
  return out.join('\n');
}

console.log('--- Starting Static Site Generation (SSG) Pre-rendering ---');

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error('Error: dist/index.html not found. Run "npm run build" first.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf-8');

// ── ルートindex.htmlに静的コンテンツを注入 ──────────
const moduleListHtml = modules.map(m =>
  `<li style="margin-bottom:12px"><a href="${BASE}/${m.id}/" style="color:#2563eb;font-weight:600;text-decoration:none">${m.title}</a><br><span style="color:#555;font-size:0.9rem">${m.description}</span></li>`
).join('\n');

const rootStaticContent = buildRootStaticContent(BASE, moduleListHtml);

// robots meta タグを全ページに追加 (E2)
const robotsMeta = '<meta name="robots" content="index, follow" />';

let rootIndexHtml = templateHtml
  .replace('</head>', `${robotsMeta}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${rootStaticContent}</div>`);
const homeJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': '統計検定 準1級 学習リファレンス',
  'url': `${BASE_URL}/`,
  'description': '確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説する統計検定準1級対策サイト。',
  'inLanguage': 'ja'
});
rootIndexHtml = rootIndexHtml.replace('</head>', `<script type="application/ld+json">${homeJsonLd}</script>\n  </head>`);
fs.writeFileSync(INDEX_HTML_PATH, rootIndexHtml);

const subDirTemplateHtml = templateHtml
  .replace(/href="\.\/assets\//g, 'href="../assets/')
  .replace(/src="\.\/assets\//g, 'src="../assets/')
  .replace(/href="\.\/favicon.svg"/g, 'href="../favicon.svg"')
  .replace(/href="\.\/icons.svg"/g, 'href="../icons.svg"')
  .replace('</head>', `${robotsMeta}\n  </head>`);  // E2

let generatedCount = 0;

// ── モジュールページ ─────────────────────────────────
for (let i = 0; i < modules.length; i++) {
  const mod = modules[i];
  const modDir = path.join(DIST_DIR, mod.id);
  if (!fs.existsSync(modDir)) {
    fs.mkdirSync(modDir, { recursive: true });
  }

  // A2: sections コンテンツも含めた本文
  const sectionsHtml = (mod.sections ?? []).map(s => `<h2 class="content-h2">${escHtml(s.title)}</h2>${mdToHtml(s.content)}`).join('\n');
  const seoText = mdToHtml(mod.content) + sectionsHtml;

  const pageUrl = `${BASE_URL}/${mod.id}/`;
  const pageTitle = `${mod.title} | 統計検定 準1級 学習リファレンス`;

  // クイズQ&Aスニペット（最初の3問）
  // クイズ抜粋の数式は削除でなくinlineHtmlで実描画（2026-08-04・O-2-6再監査で発見：
  // 従来は$...$を丸ごと削除しており、問題文が「n=25、、既知の のとき」のように破綻していた）。
  const quizSnippet = mod.quiz.slice(0, 3).map((q, qi) => {
    const correctAnswer = q.options[q.correctAnswer];
    return `<div style="margin-bottom:12px;padding:12px;background:#f8fafc;border-radius:6px;border-left:3px solid #2563eb">
  <p style="margin:0 0 6px;font-weight:600;color:#1e3a5f">Q${qi + 1}. ${inlineHtml(q.question)}</p>
  <p style="margin:0;color:#444;font-size:0.92rem">A. ${inlineHtml(correctAnswer)}</p>
</div>`;
  }).join('\n');

  const quizSnippetHtml = `<section style="margin-top:28px">
  <h2 style="font-size:1.1rem;font-weight:700;margin-bottom:12px;color:#1e3a5f">確認クイズ（抜粋）</h2>
  ${quizSnippet}
  <p style="margin-top:12px;font-size:0.9rem;color:#555">全10問のクイズはサイトのインタラクティブ版でお試しください。</p>
</section>`;

  // 前後モジュールリンク
  const prevMod = i > 0 && sameTrack(mod.chapter, modules[i - 1].chapter) ? modules[i - 1] : null;
  const nextMod = i < modules.length - 1 && sameTrack(mod.chapter, modules[i + 1].chapter) ? modules[i + 1] : null;
  const prevLink = prevMod
    ? `<a href="${BASE}/${prevMod.id}/" style="color:#2563eb;text-decoration:none">← ${prevMod.title}</a>`
    : '';
  const nextLink = nextMod
    ? `<a href="${BASE}/${nextMod.id}/" style="color:#2563eb;text-decoration:none">${nextMod.title} →</a>`
    : '';

  // C1: 同章の他モジュールリンク
  const chapterMods = modules.filter(m => m.chapter === mod.chapter && m.id !== mod.id);
  const relatedHtml = chapterMods.length > 0 ? `<section style="margin-top:28px;padding:16px;background:#f8fafc;border-radius:8px">
  <h2 style="font-size:1.05rem;font-weight:700;margin:0 0 10px;color:#1e3a5f">${chapterJa(mod.chapter)}の他のモジュール</h2>
  <ul style="list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px">
    ${chapterMods.map(m => `<li><a href="${BASE}/${m.id}/" style="color:#2563eb;text-decoration:none;font-size:0.9rem;background:#fff;border:1px solid #dbeafe;border-radius:4px;padding:3px 10px;display:inline-block">${m.title}</a></li>`).join('\n    ')}
  </ul>
</section>` : '';

  const seoContentHtml = buildModuleSeoHtml(BASE, mod.title, mod.description, seoText, quizSnippetHtml + relatedHtml, prevLink, nextLink, mod.updatedAt, moduleSources[mod.id]);

  let modHtml = subDirTemplateHtml
    .replace('<title>統計検定 準1級 学習リファレンス</title>', `<title>${pageTitle}</title>`)
    .replace('<meta name="description" content="統計検定準1級の合格を目指す学習リファレンス。確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説。" />', `<meta name="description" content="${mod.description}" />`)
    .replace('<meta property="og:title" content="統計検定 準1級 学習リファレンス" />', `<meta property="og:title" content="${pageTitle}" />`)
    .replace('<meta property="og:description" content="確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説する準1級対策サイト。" />', `<meta property="og:description" content="${mod.description}" />`)
    .replace('<meta property="og:url" content="https://study-apps.com/stats-pre1/" />', `<meta property="og:url" content="${pageUrl}" />`)
    .replace('<link rel="canonical" href="https://study-apps.com/stats-pre1/" />', `<link rel="canonical" href="${pageUrl}" />`)
    .replace('<meta name="twitter:title" content="統計検定 準1級 学習リファレンス" />', `<meta name="twitter:title" content="${pageTitle}" />`)
    .replace('<meta name="twitter:description" content="統計検定準1級の合格を目指す学習リファレンス。確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説。" />', `<meta name="twitter:description" content="${mod.description}" />`);

  modHtml = modHtml.replace('<div id="root"></div>', `<div id="root">${seoContentHtml}</div>`);

  // B1: BreadcrumbList + Article + FAQPage JSON-LD
  const faqItems = mod.quiz.slice(0, 3).map(q => ({
    '@type': 'Question',
    'name': q.question.replace(/\$[^$]+\$/g, '').replace(/\*\*(.*?)\*\*/g, '').trim(),
    'acceptedAnswer': {
      '@type': 'Answer',
      'text': q.options[q.correctAnswer].replace(/\$[^$]+\$/g, '').replace(/\*\*(.*?)\*\*/g, '').trim()
    }
  }));

  const modJsonLd = JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'ホーム', 'item': `${BASE_URL}/` },
        { '@type': 'ListItem', 'position': 2, 'name': chapterJa(mod.chapter), 'item': `${BASE_URL}/` },
        { '@type': 'ListItem', 'position': 3, 'name': mod.title, 'item': pageUrl }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': mod.title,
      'description': mod.description,
      'url': pageUrl,
      'inLanguage': 'ja',
      'dateModified': mod.updatedAt,
      ...(moduleSources[mod.id] ? { 'citation': moduleSources[mod.id].map(s => ({ '@type': 'CreativeWork', 'name': s.title, 'url': s.url })) } : {}),
      'author': { '@type': 'Organization', 'name': 'study-apps.com', 'url': 'https://study-apps.com' },
      'publisher': { '@type': 'Organization', 'name': 'study-apps.com', 'url': 'https://study-apps.com' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqItems
    }
  ]);
  modHtml = modHtml.replace('</head>', `<script type="application/ld+json">${modJsonLd}</script>\n  </head>`);

  fs.writeFileSync(path.join(modDir, 'index.html'), modHtml);
  generatedCount++;
}

// ── 用語集（全件）──────────────────────────────────
const glossaryTerms = Object.values(glossary);
const glossaryTermsHtml = glossaryTerms.map((t: { term: string; level: string; explanation: string }) =>
  `<div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid #eee">
    <strong style="font-size:1rem;color:#1e3a5f">${renderInline(t.term)}</strong>
    <span style="display:inline-block;font-size:0.75rem;color:#fff;background:${t.level === '基礎' ? '#16a34a' : t.level === '中級' ? '#2563eb' : '#9333ea'};padding:1px 6px;border-radius:4px;margin-left:8px">${t.level}</span>
    <p style="margin:6px 0 0;color:#444;line-height:1.6">${renderInline(t.explanation)}</p>
  </div>`
).join('\n');

// B2: 用語集FAQPage JSON-LD（先頭20件）
const glossaryFaqItems = glossaryTerms.slice(0, 20).map(t => ({
  '@type': 'Question',
  'name': `${t.term}とは何ですか？`,
  'acceptedAnswer': {
    '@type': 'Answer',
    'text': t.explanation.replace(/\$[^$]+\$/g, '').replace(/\*\*(.*?)\*\*/g, '$1')
  }
}));

// A3: randomquiz 静的コンテンツ
const randomQuizSampleHtml = `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:20px">全範囲ランダムクイズ</h1>
  <p style="color:#555;margin-bottom:20px">統計検定準1級の全${modules.length}モジュール（${modules.reduce((n, m) => n + m.quiz.length, 0)}問）から、違うモジュールの問題を1問ずつ、計20問出題するクイズです。確率論・推測統計・多変量解析・ベイズ統計・時系列分析など全範囲を横断的に復習できます。</p>
  <section style="background:#f0f7ff;padding:16px;border-radius:8px;margin-bottom:24px">
    <h2 style="font-size:1.1rem;font-weight:700;margin:0 0 10px">このクイズの特徴</h2>
    <ul style="color:#444;padding-left:20px;margin:0;line-height:2">
      <li>全${modules.length}モジュール・${modules.reduce((n, m) => n + m.quiz.length, 0)}問からランダムに20問</li>
      <li>各問題に詳しい解説付き</li>
      <li>どのモジュールの問題かが表示されるので復習しやすい</li>
      <li>スコアは自動集計（セッション内）</li>
    </ul>
  </section>
  <p style="color:#444">クイズを開始するには、JavaScriptを有効にしてこのページにアクセスしてください。</p>
  <h2 style="font-size:1.2rem;font-weight:700;margin:24px 0 12px">対象モジュール一覧</h2>
  <ul style="list-style:none;padding:0">
    ${modules.map(m => `<li style="margin-bottom:6px"><a href="${BASE}/${m.id}/" style="color:#2563eb;text-decoration:none;font-size:0.95rem">${m.title}</a></li>`).join('\n    ')}
  </ul>
  <p style="margin-top:24px"><a href="${BASE}/" style="color:#2563eb">← ホームへ戻る</a></p>
</article>`;


// ── 演習場と付表（12-04）。演習場は生成器から固定の種で作った例題を、付表は表の全体を静的HTMLに置く ──
const tableBox = (caption: string, head: string[], rows: (string | number)[][]) =>
  `<div style="overflow-x:auto;margin:12px 0;border:1px solid #e5e7eb;border-radius:8px"><table style="border-collapse:collapse;font-size:13px;white-space:nowrap"><caption style="text-align:left;font-weight:700;padding:6px 8px">${caption}</caption><thead><tr>${head.map(h => `<th style="padding:2px 8px;background:#f8fafc">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th style="padding:2px 8px;background:#f8fafc;text-align:right">${c}</th>` : `<td style="padding:2px 8px;text-align:right;border-top:1px solid #eee">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const tablesHtml = [
  tableBox('付表1 標準正規分布の上側確率 P(Z > z)', ['z', ...Array.from({ length: 10 }, (_, j) => `.0${j}`)], Array.from({ length: 40 }, (_, i) => [(i / 10).toFixed(1), ...Array.from({ length: 10 }, (_, j) => NORMAL_UPPER[i * 10 + j].toFixed(4))])),
  tableBox('付表2 t 分布の上側 α 点', ['ν＼α', ...T_ALPHAS.map(String)], Object.entries(T_TABLE).map(([df, v]) => [df, ...v.map(x => x.toFixed(3))])),
  tableBox('付表3 χ² 分布の上側 α 点', ['ν＼α', ...CHI2_ALPHAS.map(String)], Object.entries(CHI2_TABLE).map(([df, v]) => [df, ...v.map(x => x.toFixed(3))])),
  ...([[0.05, F05], [0.025, F025], [0.01, F01]] as const).map(([a, T]) => tableBox(`付表4 F 分布の上側 ${a} 点（列が分子の自由度 ν₁、行が分母の自由度 ν₂）`, ['ν₂＼ν₁', ...F_DF1.map(String)], F_DF2.map(n => [n, ...F_DF1.map(m => (T as Record<string, number>)[`${m},${n}`].toFixed(3))]))),
].join('');
const practiceSamples = GENERATORS.filter((_, i) => i % 3 === 0).map(g => {
  const p = g.gen(20261204);
  return `<section style="margin:20px 0;padding:12px 14px;border:1px solid #e5e7eb;border-radius:8px"><h3 style="font-size:1rem;margin:0 0 6px">${escHtml(g.title)}</h3><p>${renderInline(p.stem)}</p><details><summary>答えと解き方</summary><p>答え：${pfmt(p.answer, p.digits)}</p><ol>${p.steps.map(st => `<li>${renderInline(st)}</li>`).join('')}</ol><p><a href="${BASE}/${g.moduleId}/">解説のモジュールへ</a></p></details></section>`;
}).join('');

const staticPageContents: Record<string, { title: string; description: string; bodyHtml: string; jsonLd?: object }> = {
  practice: {
    title: '本番形式の演習・模試（CBT・数値入力・付表つき）',
    description: `統計検定準1級の CBT と同じ5肢選択と数値入力の計算問題を、数値を変えながら何度でも練習できます。${GENERATORS.length}の型、90分25問の模試、付表1〜4つき。`,
    bodyHtml: `<article id="static-fallback" style="font-family:sans-serif;line-height:1.8;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.5rem;font-weight:700">本番形式の演習・模試</h1>
  <p>統計検定準1級は CBT で、5肢選択と数値入力の問題を90分で25〜30問解きます。電卓は普通電卓、数表は付表1〜4が配られます。このページでは、その形で計算問題を練習できます。数値は出すたびに変わり、答えは付表の値から計算してあります（${GENERATORS.length}の型。下は例題です）。</p>
  ${practiceSamples}
  <p><a href="${BASE}/tables/">付表1〜4（統計数値表）</a></p>
</article>`
  },
  tables: {
    title: '統計数値表（正規分布表・t 分布表・χ² 分布表・F 分布表）',
    description: '統計検定準1級の付表1〜4に相当する数表。標準正規分布の上側確率、t 分布・χ² 分布・F 分布のパーセント点（小数第3位）。',
    bodyHtml: `<article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:960px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.5rem;font-weight:700">統計数値表（付表1〜4）</h1>
  <p>統計検定準1級の CBT で配られる付表1〜4と同じ種類の数表です。値は計算で求め、小数第3位まで（正規分布は第4位まで）です。</p>
  ${tablesHtml}
  <p><a href="${BASE}/practice/">この表を使って計算問題を解く</a></p>
</article>`
  },
  glossary: {
    title: '用語集',
    description: '統計検定準1級の用語を一覧で解説。確率分布・推測統計・多変量解析・ベイズ統計・時系列分析など試験に出る統計用語を網羅。',
    bodyHtml: `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:20px">用語集</h1>
  <p style="color:#555;margin-bottom:24px">統計検定準1級の用語を一覧で解説します。全${glossaryTerms.length}用語を難易度別に表示しています。</p>
${glossaryTermsHtml}
</article>`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': glossaryFaqItems }
  },
  cheatsheet: {
    title: '公式集',
    description: '統計検定準1級の重要公式を一覧にまとめました。確率分布・推定・検定・回帰分析・主成分分析・ベイズ統計の公式をすばやく確認できます。',
    bodyHtml: buildCheatsheetHtml(BASE)
  },
  guide: {
    title: '試験ガイド',
    description: '統計検定準1級の試験概要・出題範囲・学習の進め方を解説。合格基準・試験時間・推奨学習時間など受験に必要な情報をまとめました。',
    bodyHtml: buildGuideHtml(BASE)
  },
  usecase: {
    title: '検定・分布の使い分けガイド',
    description: 'どんなデータ・問いにどの確率分布／検定／多変量解析を使うかを状況から逆引きできる早見表。二項・ポアソン・正規分布、t検定・分散分析・χ²検定、重回帰・主成分分析などの選び方を整理。',
    bodyHtml: buildUsecaseHtml(BASE)
  },
  about: {
    title: 'サイトについて',
    description: '統計検定準1級 学習リファレンスについて。サイトの目的・コンテンツ構成・利用方法を説明します。',
    bodyHtml: buildAboutHtml(BASE)
  },
  faq: {
    title: 'よくある質問',
    description: '統計検定準1級の試験・学習についてよくある質問（FAQ）。難易度・出題範囲・学習時間・P値の意味・主成分分析の使い方など。',
    bodyHtml: buildFaqPageHtml(BASE)
  },
  randomquiz: {
    title: '全範囲ランダムクイズ',
    description: `統計検定準1級の全${modules.length}モジュールからランダムに20問出題するクイズ。確率論・推測統計・多変量解析・ベイズ統計・時系列分析を横断的に復習。`,
    bodyHtml: randomQuizSampleHtml
  },
  privacy: {
    title: 'プライバシーポリシー',
    description: '統計検定準1級 学習リファレンスのプライバシーポリシー。個人情報の取り扱いについて説明します。',
    bodyHtml: `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:8px">プライバシーポリシー</h1>
  <p style="color:#888;font-size:0.9rem;margin-bottom:24px">最終更新：2026年12月</p>
  <section style="margin-bottom:20px">
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">1. サイトについて</h2>
    <p style="color:#444">本サイト「統計検定 準1級 学習リファレンス」は、統計検定準1級の学習を支援することを目的とした個人運営のサイトです。</p>
    <p style="color:#888;font-size:0.9rem;margin-top:8px">本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。試験の出題範囲・申込方法・合否については、必ず公式サイトをご確認ください。</p>
  </section>
  <section style="margin-bottom:20px">
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">2. Google Analytics の利用について</h2>
    <p style="color:#444">本サイトでは、アクセス状況を把握するために Google Analytics（Google LLC 提供）を使用しています。</p>
    <p style="color:#444"><strong>送信される情報の例：</strong>閲覧したページのURL・滞在時間・使用デバイス・おおまかな地域情報（IPアドレスから推定）など。これらの情報はCookieを通じてGoogleのサーバーに送信されます。個人を特定する情報は収集しません。</p>
    <p style="color:#444"><strong>利用目的：</strong>コンテンツ改善のためのアクセス分析</p>
    <p style="color:#444"><strong>オプトアウト：</strong><a href="https://tools.google.com/dlpage/gaoptout" style="color:#2563eb" target="_blank" rel="noopener noreferrer">Google アナリティクス オプトアウト アドオン</a>をインストールすることで、データ送信を無効にできます。</p>
    <p style="color:#444">Googleのプライバシーポリシーは<a href="https://policies.google.com/privacy" style="color:#2563eb" target="_blank" rel="noopener noreferrer">こちら</a>をご参照ください。</p>
  </section>
  <section style="margin-bottom:20px">
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">3. Google AdSense の利用について</h2>
    <p style="color:#444">本サイトでは、広告配信のために Google AdSense（Google LLC 提供）を使用しています。</p>
    <p style="color:#444"><strong>送信される情報の例：</strong>閲覧履歴・Cookieに保存された識別情報など。これらは広告のパーソナライズ（行動ターゲティング）に使用されます。</p>
    <p style="color:#444"><strong>利用目的：</strong>サイト運営費用の確保</p>
    <p style="color:#444"><strong>オプトアウト：</strong><a href="https://www.google.com/settings/ads" style="color:#2563eb" target="_blank" rel="noopener noreferrer">広告設定ページ</a>でパーソナライズ広告を無効にできます。また、<a href="https://www.aboutads.info/choices/" style="color:#2563eb" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance</a> のオプトアウトツールもご利用いただけます。</p>
  </section>
  <section style="margin-bottom:20px">
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">4. Cookieについて</h2>
    <p style="color:#444">本サイトでは、Google Analytics および Google AdSense の機能提供のためにCookieを使用しています。ブラウザの設定からCookieを無効にすることができますが、一部機能が正常に動作しない場合があります。</p>
  </section>
  <section style="margin-bottom:20px">
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">5. 学習進捗データについて</h2>
    <p style="color:#444">クイズの得点と合格の状況、問題ごとの正誤と復習の予定、学習計画、本番形式の演習と模試の結果は、お使いのブラウザのローカルストレージにのみ保存されます。これらのデータは外部サーバーへ送信されることはなく、運営者も閲覧できません。ブラウザのデータ削除により消去されます。「記録の書き出し」で作ったファイルも、お使いの端末にだけ保存されます。</p>
  </section>
  <section style="margin-bottom:20px">
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">6. コンテンツの免責事項</h2>
    <p style="color:#444">本サイトの解説・問題・公式は学習目的で作成されており、内容の正確性を保証するものではありません。本サイトの情報を利用したことによるいかなる損害についても、運営者は責任を負いかねます。また、本サイトは統計検定への合格を保証するものではありません。</p>
  </section>
  <section>
    <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:8px">7. 本ポリシーの変更</h2>
    <p style="color:#444">本ポリシーは予告なく変更される場合があります。変更後のポリシーはこのページへの掲載をもって効力を生じます。</p>
  </section>
  <p style="margin-top:32px"><a href="${BASE}/" style="color:#2563eb">← ホームへ戻る</a></p>
</article>`
  }
};

const staticPageNames = Object.keys(staticPageContents);

for (const [page, config] of Object.entries(staticPageContents)) {
  const pageDir = path.join(DIST_DIR, page);
  if (!fs.existsSync(pageDir)) {
    fs.mkdirSync(pageDir, { recursive: true });
  }

  const pageUrl = `${BASE_URL}/${page}/`;
  const pageTitle = `${config.title} | 統計検定 準1級 学習リファレンス`;

  let pageHtml = subDirTemplateHtml
    .replace('<title>統計検定 準1級 学習リファレンス</title>', `<title>${pageTitle}</title>`)
    .replace('<meta name="description" content="統計検定準1級の合格を目指す学習リファレンス。確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説。" />', `<meta name="description" content="${config.description}" />`)
    .replace('<meta property="og:title" content="統計検定 準1級 学習リファレンス" />', `<meta property="og:title" content="${pageTitle}" />`)
    .replace('<meta property="og:description" content="確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説する準1級対策サイト。" />', `<meta property="og:description" content="${config.description}" />`)
    .replace('<meta property="og:url" content="https://study-apps.com/stats-pre1/" />', `<meta property="og:url" content="${pageUrl}" />`)
    .replace('<link rel="canonical" href="https://study-apps.com/stats-pre1/" />', `<link rel="canonical" href="${pageUrl}" />`)
    .replace('<meta name="twitter:title" content="統計検定 準1級 学習リファレンス" />', `<meta name="twitter:title" content="${pageTitle}" />`)
    .replace('<meta name="twitter:description" content="統計検定準1級の合格を目指す学習リファレンス。確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説。" />', `<meta name="twitter:description" content="${config.description}" />`);

  pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${config.bodyHtml}</div>`);

  // B2: glossary に FAQPage JSON-LD。個別指定が無いページも WebPage JSON-LD を既定で付与
  const pageJsonLd = config.jsonLd ?? {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: config.title,
    description: config.description,
    url: pageUrl,
    inLanguage: 'ja',
    isPartOf: { '@type': 'WebSite', name: '統計検定 準1級 学習リファレンス', url: `${BASE_URL}/` },
  };
  pageHtml = pageHtml.replace('</head>', `<script type="application/ld+json">${JSON.stringify(pageJsonLd)}</script>\n  </head>`);

  fs.writeFileSync(path.join(pageDir, 'index.html'), pageHtml);
  generatedCount++;
}

// ── 章のまとめテスト（/chapter-N-test/） ──────────
// 中身はモジュールの問題の再掲なので、検索結果には出さない（noindex・sitemap にも入れない）。
// ページを置くのは、再読み込みや直接アクセスでもテスト画面を開けるようにするため
for (const ch of [...new Set(modules.map(m => m.chapter))]) {
  const mods = modules.filter(m => m.chapter === ch);
  const page = `chapter-${ch}-test`;
  const pageDir = path.join(DIST_DIR, page);
  fs.mkdirSync(pageDir, { recursive: true });
  const title = `${chapterJa(ch)}のまとめテスト（${chapterNames[ch]}） | 統計検定 準1級 学習リファレンス`;
  const body = `<article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.4rem;font-weight:700">${chapterJa(ch)}のまとめテスト：${chapterNames[ch]}</h1>
  <p style="color:#555">この章の${mods.length}モジュールから、10問をランダムに出題します。テストを始めるには、JavaScriptを有効にしてください。</p>
  <ul>${mods.map(m => `<li><a href="${BASE}/${m.id}/" style="color:#2563eb">${m.title}</a></li>`).join('')}</ul>
</article>`;
  const html = subDirTemplateHtml
    .replace(robotsMeta, '<meta name="robots" content="noindex, follow" />')
    .replace('<title>統計検定 準1級 学習リファレンス</title>', `<title>${title}</title>`)
    .replace('<link rel="canonical" href="https://study-apps.com/stats-pre1/" />', `<link rel="canonical" href="${BASE_URL}/${page}/" />`)
    .replace('<meta property="og:url" content="https://study-apps.com/stats-pre1/" />', `<meta property="og:url" content="${BASE_URL}/${page}/" />`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!html.includes('noindex')) throw new Error('chapter test: noindex not applied');
  fs.writeFileSync(path.join(pageDir, 'index.html'), html);
}

// ── 今日の復習（/review/・12-04） ──────────
// 中身は端末に残した記録から作るので、検索結果には出さない（noindex・sitemap に入れない）。直接アクセスで開けるようにページだけ置く
{
  const page = 'review';
  const pageDir = path.join(DIST_DIR, page);
  fs.mkdirSync(pageDir, { recursive: true });
  const title = '今日の復習 | 統計検定 準1級 学習リファレンス';
  const body = `<article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.4rem;font-weight:700">今日の復習</h1>
  <p style="color:#555">これまでに解いた問題のうち、忘れかけたころの問題をもう一度出します。記録はこの端末だけに残ります。始めるには、JavaScriptを有効にしてください。</p>
</article>`;
  const html = subDirTemplateHtml
    .replace(robotsMeta, '<meta name="robots" content="noindex, follow" />')
    .replace('<title>統計検定 準1級 学習リファレンス</title>', `<title>${title}</title>`)
    .replace('<link rel="canonical" href="https://study-apps.com/stats-pre1/" />', `<link rel="canonical" href="${BASE_URL}/${page}/" />`)
    .replace('<meta property="og:url" content="https://study-apps.com/stats-pre1/" />', `<meta property="og:url" content="${BASE_URL}/${page}/" />`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!html.includes('noindex')) throw new Error('review: noindex not applied');
  fs.writeFileSync(path.join(pageDir, 'index.html'), html);
}

// ── 学習計画（/plan/・12-04） ──────────
// 中身は端末に残した記録から作るので、検索結果には出さない（noindex・sitemap に入れない）。直接アクセスで開けるようにページだけ置く
{
  const page = 'plan';
  const pageDir = path.join(DIST_DIR, page);
  fs.mkdirSync(pageDir, { recursive: true });
  const title = '学習計画 | 統計検定 準1級 学習リファレンス';
  const body = `<article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.4rem;font-weight:700">学習計画</h1>
  <p style="color:#555">試験日と1日に使える時間から、毎日学ぶモジュールを決めます。記録はこの端末だけに残ります。使うには、JavaScriptを有効にしてください。</p>
</article>`;
  const html = subDirTemplateHtml
    .replace(robotsMeta, '<meta name="robots" content="noindex, follow" />')
    .replace('<title>統計検定 準1級 学習リファレンス</title>', `<title>${title}</title>`)
    .replace('<link rel="canonical" href="https://study-apps.com/stats-pre1/" />', `<link rel="canonical" href="${BASE_URL}/${page}/" />`)
    .replace('<meta property="og:url" content="https://study-apps.com/stats-pre1/" />', `<meta property="og:url" content="${BASE_URL}/${page}/" />`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!html.includes('noindex')) throw new Error('plan: noindex not applied');
  fs.writeFileSync(path.join(pageDir, 'index.html'), html);
}

// ── 演習の型ごとの例題ページ（/practice/<型>/・12-04） ──────────
// 型ごとに固定の種で3問を作り、問題・答え・解き方を静的HTMLに置く。画面では演習場がその型で開く
const typePages: Record<string, string> = {};
// 2階層下のページなので、資産への相対パスを ../../ にする
const deepTemplateHtml = subDirTemplateHtml.replace(/(href|src)="\.\.\/(assets\/|favicon\.svg|icons\.svg)/g, '$1="../../$2');
for (const g of GENERATORS) {
  const page = `practice/${g.id}`;
  const pageDir = path.join(DIST_DIR, page);
  fs.mkdirSync(pageDir, { recursive: true });
  const mod = modules.find(m => m.id === g.moduleId);
  const title = `${g.title}の例題と解き方 | 統計検定 準1級 学習リファレンス`;
  const desc = `統計検定準1級の「${g.title}」を、本番の CBT と同じ数値入力の形で練習する例題3問と、付表を使った解き方。数値を変えて何度でも解けます。`;
  const ex = [1, 2, 3].map(k => {
    const p = g.gen(20261204 + k * 7919);
    return `<section style="margin:18px 0;padding:12px 14px;border:1px solid #e5e7eb;border-radius:8px"><h2 style="font-size:1.05rem;margin:0 0 6px">例題${k}</h2><p>${renderInline(p.stem)}</p><details><summary>答えと解き方</summary><p>答え：${pfmt(p.answer, p.digits)}</p><ol>${p.steps.map(st => `<li>${renderInline(st)}</li>`).join('')}</ol></details></section>`;
  }).join('');
  const body = `<article id="static-fallback" style="font-family:sans-serif;line-height:1.8;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${BASE}/practice/" style="color:#2563eb;text-decoration:none">← 本番形式の演習・模試</a></nav>
  <h1 style="font-size:1.4rem;font-weight:700">${escHtml(g.title)}の例題と解き方</h1>
  <p>統計検定準1級の CBT と同じ、数値入力の計算問題です。分野は「${g.area}」で、考え方は<a href="${BASE}/${g.moduleId}/">${escHtml(mod ? mod.title : g.moduleId)}</a>で扱っています。演習場では数値を変えて何度でも解けます。</p>
  ${ex}
  <p><a href="${BASE}/tables/">付表1〜4（統計数値表）</a></p>
</article>`;
  const html = deepTemplateHtml
    .replace('<title>統計検定 準1級 学習リファレンス</title>', `<title>${title}</title>`)
    .replace('<meta name="description" content="統計検定準1級の合格を目指す学習リファレンス。確率分布・推測統計・多変量解析・ベイズ統計を、図と数式で解説。" />', `<meta name="description" content="${desc}" />`)
    .replace('<meta property="og:title" content="統計検定 準1級 学習リファレンス" />', `<meta property="og:title" content="${title}" />`)
    .replace('<link rel="canonical" href="https://study-apps.com/stats-pre1/" />', `<link rel="canonical" href="${BASE_URL}/${page}/" />`)
    .replace('<meta property="og:url" content="https://study-apps.com/stats-pre1/" />', `<meta property="og:url" content="${BASE_URL}/${page}/" />`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!html.includes(`<title>${title}</title>`) || !html.includes(`${BASE_URL}/${page}/`)) throw new Error('practice type page: head not replaced');
  fs.writeFileSync(path.join(pageDir, 'index.html'), html);
  typePages[page] = body;
}

// ── sitemap.xml ──────────────────────────────────
// lastmod はページ単位の実更新日（O-2-27）。モジュールは既存の m.updatedAt をそのまま使う。
// 静的ページと演習の型のページは src/data/pageDates.json の [中身の hash, 中身を変えた日] を使う。
// 中身が変わったのに日付が古いままだと、変えた日にならないので、hash が違うページは今日の日付にして知らせる。
// 知らせが出たら `npm run build && PAGE_DATES_WRITE=1 npx tsx scripts/prerender.ts` で json を書き直してコミットする。
const today = new Date().toISOString().split('T')[0];
const PAGE_DATES = path.resolve(process.cwd(), 'src/data/pageDates.json');
const pageDates: Record<string, [string, string]> = JSON.parse(fs.readFileSync(PAGE_DATES, 'utf-8'));
const stale: string[] = [];
const pageDate = (page: string, bodyHtml: string): string => {
  const hash = createHash('md5').update(bodyHtml.replace(/<[^>]*>|\s/g, '')).digest('hex').slice(0, 12);
  if (pageDates[page]?.[0] === hash) return pageDates[page][1];
  stale.push(page);
  pageDates[page] = [hash, today];
  return today;
};

const moduleUrls = modules.map(m =>
  `  <url>\n    <loc>${BASE_URL}/${m.id}/</loc>\n    <lastmod>${m.updatedAt}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
).join('\n');

const staticUrls = staticPageNames.map(p =>
  `  <url>\n    <loc>${BASE_URL}/${p}/</loc>\n    <lastmod>${pageDate(p, staticPageContents[p].bodyHtml)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${p === 'faq' || p === 'cheatsheet' || p === 'guide' || p === 'usecase' ? '0.7' : '0.6'}</priority>\n  </url>`
).join('\n');

const typeUrls = Object.entries(typePages).map(([p, body]) =>
  `  <url>\n    <loc>${BASE_URL}/${p}/</loc>\n    <lastmod>${pageDate(p, body)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.5</priority>\n  </url>`
).join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${BASE_URL}/</loc>
    <lastmod>${pageDate('home', rootStaticContent)}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
${moduleUrls}
${staticUrls}
${typeUrls}
</urlset>`;

fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml);
if (process.env.PAGE_DATES_WRITE) fs.writeFileSync(PAGE_DATES, '{\n' + Object.entries(pageDates).map(([k, v]) => ` "${k}": ["${v[0]}", "${v[1]}"]`).join(',\n') + '\n}\n');
else if (stale.length) console.warn(`⚠️ 中身が変わったのに日付が古いページ ${stale.length}（今日の日付で出した。PAGE_DATES_WRITE=1 で記録する）：${stale.join(', ')}`);

console.log(`✅ Generated ${generatedCount} static HTML files successfully!`);
console.log(`✅ Generated sitemap.xml with ${(sitemapXml.match(/<loc>/g) || []).length} URLs.`);

// ── OGP Image Generation ─────────────────────────
const ogpSvg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f8fafc"/>
  <rect width="1200" height="12" fill="#0075de"/>
  <rect x="0" y="0" width="360" height="630" fill="#0075de" fill-opacity="0.05"/>
  <rect x="80" y="230" width="8" height="160" rx="4" fill="#0075de"/>
  <text x="112" y="300" font-family="Yu Gothic UI,Yu Gothic,Meiryo,Hiragino Sans,sans-serif" font-size="52" font-weight="700" fill="#0f172a">統計検定 準1級</text>
  <text x="112" y="368" font-family="Yu Gothic UI,Yu Gothic,Meiryo,Hiragino Sans,sans-serif" font-size="52" font-weight="700" fill="#0f172a">学習リファレンス</text>
  <text x="112" y="430" font-family="Yu Gothic UI,Yu Gothic,Meiryo,Hiragino Sans,sans-serif" font-size="26" fill="#64748b">確率分布・推測統計・多変量解析・ベイズ統計</text>
  <text x="1120" y="600" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="22" fill="#94a3b8">study-apps.com</text>
</svg>`;

const ogpBuffer = await sharp(Buffer.from(ogpSvg)).png().toBuffer();
fs.writeFileSync(path.join(DIST_DIR, 'ogp.png'), ogpBuffer);
console.log('✅ Generated ogp.png');
