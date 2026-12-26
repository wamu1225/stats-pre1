/**
 * ポータルの手書きの頁の文を、公開中（full）と非公開（hidden）で差し替える。
 * 切り替えは portal-visibility.json の "hide"。deploy-root.ts から呼ぶ。
 *
 * どちら向きにも置き換えるので、hide を false に戻すと full の文に戻る。
 * full と hidden は、それぞれの頁の中で1か所だけに当たる長さで書く（片方がもう片方を含むときは full のほうを長くする）。
 * ポータルの頁の文を直したときは、ここの full（非公開の間なら hidden）も同じ文に直す。
 *
 *
 * 2026-12-26 に手書きの頁を書き直し、どちらの版でも正しい文にした。差し替えが要るのは、入口の題と紹介だけ。
 */
import * as fs from 'fs';
import * as path from 'path';

type Edit = { file: string; full: string; hidden: string };

const INDEX = 'index.html';
const TITLE_FULL = 'study-apps.com｜資格の学習、暮らしの情報、子ども向けゲームのサイト一覧';
const TITLE_HIDDEN = 'study-apps.com｜統計検定3級・2級・準1級の学習サイト';
const OG_FULL = '資格試験の学習、暮らしや歴史の情報、子ども向けの学習ゲームを、無料で公開しているサイトの一覧。';
const OG_HIDDEN = '統計検定3級・2級・準1級の出題範囲を、計算例、図、確認クイズで学べる無料の学習サイト。';

const EDITS: Edit[] = [
  { file: INDEX, full: `<title>${TITLE_FULL}</title>`, hidden: `<title>${TITLE_HIDDEN}</title>` },
  { file: INDEX, full: `<meta property="og:title" content="${TITLE_FULL}" />`, hidden: `<meta property="og:title" content="${TITLE_HIDDEN}" />` },
  {
    file: INDEX,
    full: '<meta name="description" content="資格試験の学習、暮らしや歴史の情報、子ども向けの学習ゲームのサイトを一覧できます。統計検定は3級、2級、準1級があり、公的な統計を使った計算例で学べます。どれも無料で、登録はいりません。" />',
    hidden: '<meta name="description" content="統計検定3級・2級・準1級の学習サイトの入口です。出題範囲を、公的な統計を使った計算例、図、確認クイズで学べます。準1級には、数値を入力する計算問題と90分の模試があります。無料で、登録はいりません。" />',
  },
  { file: INDEX, full: `<meta property="og:description" content="${OG_FULL}" />`, hidden: `<meta property="og:description" content="${OG_HIDDEN}" />` },
  { file: INDEX, full: '"description": "資格試験の学習、暮らしや歴史の情報、子ども向けの学習ゲームの無料サイトの一覧",', hidden: '"description": "統計検定3級・2級・準1級の無料の学習サイト",' },
  { file: INDEX, full: '<h1>資格の学習、暮らしの情報、子ども向けゲームのサイト一覧</h1>', hidden: '<h1>統計検定3級・2級・準1級の学習サイト</h1>' },
  {
    file: INDEX,
    full: '<p class="lead">資格試験の学習、暮らしや歴史の情報、子ども向けの学習ゲームのサイトを、ここから選べます。無料で、登録はいりません。</p>',
    hidden: '<p class="lead">受ける級を選ぶと、出題範囲を計算例、図、確認クイズで学べます。無料で、登録はいりません。</p>',
  },
];

const count = (text: string, part: string) => text.split(part).length - 1;

/** 手書きの頁を hide に合わせる。1か所でも合わせられなければ、書き込む前に止める。 */
export function applyHiddenEdits(portalDir: string, hide: boolean): void {
  const pages = new Map<string, string>();
  const problems: string[] = [];
  let changed = 0;
  for (const e of EDITS) {
    const text = pages.get(e.file) ?? fs.readFileSync(path.join(portalDir, e.file), 'utf-8');
    pages.set(e.file, text);
    // hidden が full の一部になっていることがあるので、full を先に見る
    const [now, n] = count(text, e.full) ? (['full', count(text, e.full)] as const) : (['hidden', count(text, e.hidden)] as const);
    if (n !== 1) {
      problems.push(`${e.file}（${n}か所）: ${e.full.trim().slice(0, 60)}…`);
      continue;
    }
    if ((now === 'hidden') === hide) continue;
    const [from, to] = hide ? [e.full, e.hidden] : [e.hidden, e.full];
    pages.set(e.file, text.split(from).join(to));
    changed++;
  }
  if (problems.length) {
    const message = `手書きの頁の文が portal-hidden-edits.ts と合わない（頁が直された？）:\n  - ${problems.join('\n  - ')}`;
    // 公開中のままで何も差し替えないときは、頁が直されただけなので止めない
    if (!hide && changed === 0) {
      console.warn(`⚠️  ${message}\n  次に非公開へ切り替える前に、full を今の文に合わせること`);
      return;
    }
    throw new Error(message);
  }
  for (const [file, text] of pages) fs.writeFileSync(path.join(portalDir, file), text);
  console.log(`✅ 手書きの頁を${hide ? '非公開版' : '通常版'}に合わせた（${EDITS.length}か所のうち${changed}か所を差し替え）`);
}
