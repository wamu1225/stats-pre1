// トップの検索（12-26）。表記の揺れをそろえてから、題名、説明、本文の順に並べる
import type { Module } from '../data/modules';

const GREEK: Record<string, string> = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', theta: 'θ', lambda: 'λ', mu: 'μ', nu: 'ν', rho: 'ρ', sigma: 'σ', phi: 'φ', chi: 'χ', Phi: 'φ', Sigma: 'σ', Gamma: 'γ' };

// 入力と本文の両方に同じ直しを掛ける
export function foldText(s: string): string {
  return s.normalize('NFKC').toLowerCase()
    .replace(/第[一1]種/g, '第1種').replace(/第[二2]種/g, '第2種')
    .replace(/自乗|二乗/g, '2乗').replace(/一(?=元|標本|次|様抽出)/g, '1').replace(/二(?=元|標本|次|項)/g, '2').replace(/三(?=元|標本|次)/g, '3')
    .replace(/χ\s*\^?\s*(2乗|2)/g, 'カイ2乗').replace(/χ/g, 'カイ').replace(/カイ[\s・]*2乗/g, 'カイ2乗')
    .replace(/クラ[ー]?メ[ー]?ル/g, 'クラーメル').replace(/[ヴ][ァ]/g, 'バ').replace(/ウエルチ/g, 'ウェルチ').replace(/\banova\b/g, '分散分析')
    .replace(/[・･‐‑\-–—_^{}$*「」"'’]/g, '')
    // 英数字どうしの間の空白だけ1つ残す（AUC のような略語を、単語の区切りで照合するため）
    .replace(/([a-z0-9])\s+(?=[a-z0-9])/g, '$1␣').replace(/\s+/g, '').replace(/␣/g, ' ');
}

// 本文から、読む人に見えない所（図や部品の目印、リンク先のURL、LaTeX の命令）を外す
export function plainText(md: string): string {
  return md
    .replace(/\]\([^)\n]*\)/g, ']')
    .replace(/\[\[[^\]]*\]\]/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\\([A-Za-z]+)/g, (_, c: string) => GREEK[c] ?? ' ')
    .replace(/[[\]\\#|&]/g, ' ');
}

interface Entry { title: string; desc: string; body: string; }
const cache = new Map<string, Entry>();
const entryOf = (m: Module): Entry => {
  let e = cache.get(m.id);
  if (!e) {
    e = {
      title: foldText(plainText(m.title)), desc: foldText(plainText(m.description)),
      body: foldText(plainText(`${m.content}\n${(m.keyFormulas ?? []).map(k => k.label).join('\n')}`)),
    };
    cache.set(m.id, e);
  }
  return e;
};

// 空白で区切った語は、すべて含むものを探す。1文字の語は次の語とつなぐ（「t 検定」は「t検定」と同じ）
export function searchTerms(query: string): string[] {
  const out: string[] = [];
  let head = '';
  for (const w of query.normalize('NFKC').trim().split(/\s+/)) {
    if ([...(head + w)].length < 2) { head += w; continue; }
    const f = foldText(head + w);
    if (f) out.push(f);
    head = '';
  }
  if (head) { const f = foldText(head); if (f) out.push(f); }
  return [...new Set(out)];
}

// 出てくる位置を並べる。英字で始まる語と終わる語は、別の英単語の途中に当てない（AIC が AICc に、t検定が set検定に当たらない）
const letter = (c: string | undefined) => c !== undefined && c >= 'a' && c <= 'z';
function find(text: string, term: string): number[] {
  const out: number[] = [];
  const last = term.length - 1;
  for (let i = text.indexOf(term); i >= 0; i = text.indexOf(term, i + term.length)) {
    if (letter(term[0]) && letter(text[i - 1])) continue;
    if (letter(term[last]) && letter(text[i + term.length])) continue;
    out.push(i);
  }
  return out;
}

// where：すべての語が題名か説明にあれば 'head'、本文まで見て見つかったものは 'body'
export interface SearchHit<T extends Module = Module> { module: T; where: 'head' | 'body'; }

function run<T extends Module>(mods: T[], query: string): SearchHit<T>[] {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const rows = mods.flatMap((module, order) => {
    const e = entryOf(module);
    let low = 3, sum = 0, count = 0, inner = 0;
    for (const term of terms) {
      const inTitle = find(e.title, term), n = find(e.body, term).length;
      const level = inTitle.length ? 3 : find(e.desc, term).length ? 2 : n > 0 ? 1 : 0;
      if (level === 0) return [];
      low = Math.min(low, level); sum += level; count += n; 
      // 題名の頭か区切りの直後から始まるものを上に置く（「正規分布の性質」を「多変量正規分布」より前に）
      inner += inTitle[0] === 0 ? 0 : inTitle.some(i => /[:との、 ]/.test(e.title[i - 1])) ? 1 : 2;
    }
    return [{ module, order, low, sum, count, inner }];
  });
  rows.sort((a, b) => b.low - a.low || b.sum - a.sum || a.inner - b.inner || b.count - a.count || a.order - b.order);
  return rows.map(r => ({ module: r.module, where: r.low >= 2 ? 'head' as const : 'body' as const }));
}

// 1件も無いときは、「・」や「/」で区切り直し、それでも無ければ語尾（モデル、手法など）を外してもう一度探す。
// used は実際に探した語（画面に出す）
export function searchModules<T extends Module>(mods: T[], query: string): { hits: SearchHit<T>[]; used: string } {
  const split = query.replace(/[・･/／、,]/g, ' ');
  const tries = [query, split, split.replace(/(モデル|手法|統計量|補題|定理|の法則|の公式|とは|の下界)(?=\s|$)/g, ' ')];
  for (const q of tries) {
    const hits = run(mods, q);
    if (hits.length) return { hits, used: q.trim().replace(/\s+/g, ' ') };
  }
  return { hits: [], used: query.trim() };
}
