/**
 * deploy-root.ts
 * ルートドメイン（study-apps.com / wamu1225.github.io）への同期スクリプト。
 *
 * 【方針：2026-05-14 更新】
 * ルートドメインはポータル専用。旧ミラー由来の残骸ディレクトリは
 * 削除するだけで、noindex リダイレクトページも作成しない。
 * 存在しない URL は 404 を返すのが正しい。
 *
 * このスクリプトが行うこと：
 *   1. ポータル repo の自己修復（remote / branch）
 *   2. stats-pre1 由来の残骸（about/glossary/guide/cheatsheet/faq/
 *      randomquiz/privacy/assets）が誤って残っていれば削除
 *   3. 旧モジュールIDのディレクトリを削除（ミラー残骸の掃除）
 *   4. ads.txt のみ stats-pre1 ビルドから同期
 *
 * ポータル本体のファイルは wamu1225.github.io リポジトリで直接管理。
 *
 * 【一時的に非公開にするサイト（2026-12-26）】
 * 切り替えは scripts/portal-visibility.json の "hide" だけ（true＝"hiddenSites" を外した版、false＝全サイトの版）。
 * 手書きの頁の差し替えは scripts/portal-hidden-edits.ts。hide を false に戻すと、差し替えた文も元に戻る。
 *
 * 【確認だけする】commit・push をせず、ポータルの repo にも触らない：
 *   npx tsx scripts/deploy-root.ts --out <フォルダ>              # いまの設定の版を <フォルダ> に書き出す
 *   npx tsx scripts/deploy-root.ts --out <フォルダ> --as hidden  # 設定に関係なく非公開版（--as public は通常版）
 *   --from <フォルダ> を足すと、そのフォルダのポータルを元にする（戻し方の確認用）
 */
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';
import { modules } from '../src/data/modules';
import { GENERATORS } from '../src/data/practice/generators';
import { applyHiddenEdits } from './portal-hidden-edits';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const PORTAL_REPO = path.resolve(process.cwd(), '../../wamu1225.github.io');
const BASE_URL = 'https://study-apps.com';

// ── 引数。知らない引数は止める（--out の打ち間違いで本番に push しないため）──
const opts: Record<string, string> = {};
for (let i = 2; i < process.argv.length; i += 2) {
  const [key, value] = [process.argv[i], process.argv[i + 1]];
  if (!['--out', '--as', '--from'].includes(key) || !value || value.startsWith('--')) {
    console.error(`Error: 引数が正しくない: ${process.argv.slice(2).join(' ')}`);
    process.exit(1);
  }
  opts[key] = value;
}
const OUT_DIR = opts['--out'] ? path.resolve(opts['--out']) : null;
if (!OUT_DIR && (opts['--as'] || opts['--from'])) {
  console.error('Error: --as と --from は --out と一緒に使う（本番の切り替えは portal-visibility.json）');
  process.exit(1);
}
if (opts['--as'] && !['hidden', 'public'].includes(opts['--as'])) {
  console.error('Error: --as は hidden か public');
  process.exit(1);
}
/** 生成物の書き出し先。--out のときはポータルの写し */
const PORTAL_DIR = OUT_DIR ?? PORTAL_REPO;

// ── 公開中／非公開の切り替え（この1ファイルだけ）──
const visibility: { hide: boolean; hiddenSites: string[] } = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'scripts/portal-visibility.json'), 'utf-8')
);
if (typeof visibility.hide !== 'boolean') throw new Error('portal-visibility.json: hide は true か false');
const HIDE = opts['--as'] ? opts['--as'] === 'hidden' : visibility.hide;
const isHidden = (id: string) => HIDE && visibility.hiddenSites.includes(id);
console.log(HIDE ? `■ 非公開版（${visibility.hiddenSites.length}サイトを外す）` : '■ 通常版（全サイト）');

console.log('--- Deploying to root domain (study-apps.com portal) ---');

if (!fs.existsSync(DIST_DIR)) {
  console.error('Error: dist/ not found. Run "npm run build" first.');
  process.exit(1);
}

// ── 0. Portal repo: remote/branch の自己修復 ─────
if (OUT_DIR) {
  // 確認だけ：ポータルの repo には触らず、写しの中で生成する
  const from = path.resolve(opts['--from'] ?? PORTAL_REPO);
  if (fs.existsSync(OUT_DIR) && fs.readdirSync(OUT_DIR).length) {
    console.error(`Error: --out の先が空でない: ${OUT_DIR}`);
    process.exit(1);
  }
  fs.cpSync(from, OUT_DIR, { recursive: true, filter: (src) => path.basename(src) !== '.git' });
  console.log(`✅ ${from} を ${OUT_DIR} に写した（commit・push はしない）`);
} else {
  const EXPECTED_REMOTE = 'https://github.com/wamu1225/wamu1225.github.io.git';

  if (!fs.existsSync(path.join(PORTAL_DIR, '.git'))) {
    console.error(`Error: ${PORTAL_DIR} is not a git repository.`);
    process.exit(1);
  }

  try {
    const currentRemote = execSync(`git -C "${PORTAL_DIR}" remote get-url origin`, { encoding: 'utf-8' }).trim();
    if (currentRemote !== EXPECTED_REMOTE) {
      console.log(`[fix] Remote was "${currentRemote}" → setting to correct URL`);
      execSync(`git -C "${PORTAL_DIR}" remote set-url origin ${EXPECTED_REMOTE}`);
    }
  } catch {
    execSync(`git -C "${PORTAL_DIR}" remote add origin ${EXPECTED_REMOTE}`);
  }

  execSync(`git -C "${PORTAL_DIR}" fetch origin`, { stdio: 'inherit' });
  const currentBranch = execSync(`git -C "${PORTAL_DIR}" branch --show-current`, { encoding: 'utf-8' }).trim();
  if (currentBranch !== 'main') {
    console.log(`[fix] Branch was "${currentBranch}" → switching to main`);
    execSync(`git -C "${PORTAL_DIR}" checkout main`, { stdio: 'inherit' });
  }
  execSync(`git -C "${PORTAL_DIR}" reset --hard origin/main`, { stdio: 'inherit' });
  console.log('✅ Portal repo: main branch, up to date.');
}

// ポータルが管理する、絶対に触ってはいけないトップレベル領域
const PORTAL_PROTECTED = new Set<string>([
  '.git',
  '.gitignore',
  'CNAME',
  'index.html',
  '404.html',
  'about',
  'privacy',
  'contact',
  'terms',
  'faq',
  'learning-guide',
  'editorial-policy',
  'sitemap',
  'robots.txt',
  'sitemap.xml',
  'ogp.png',
  'favicon.svg',
  'icons.svg',
  'ads.txt',
]);

// stats-pre1 のミラー時代に作られた、もはやポータルでは不要な静的ページ
// 注: faq/ はポータル独自ページとして再構築されたため除外（PORTAL_PROTECTED 参照）
const LEGACY_STATIC_PAGES = ['glossary', 'cheatsheet', 'guide', 'randomquiz'];

// ── 1. 旧 stats-pre1 ミラーの残骸を削除 ─────────────
for (const name of LEGACY_STATIC_PAGES) {
  const dir = path.join(PORTAL_DIR, name);
  if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(`🗑️  Removed legacy mirrored page: ${name}/`);
  }
}

// assets/ もポータル本体では使用しないため削除（ポータルは静的HTMLで完結）
const portalAssetsDir = path.join(PORTAL_DIR, 'assets');
if (fs.existsSync(portalAssetsDir)) {
  fs.rmSync(portalAssetsDir, { recursive: true, force: true });
  console.log('🗑️  Removed legacy assets/ directory (portal is static HTML).');
}

// ── 2. 旧モジュールディレクトリ（mirror残骸）を全削除 ─
// 過去に stats-pre1 をミラーしていた頃に作られた 1.1-probability/ などのフォルダを
// noindex リダイレクトページに置き換える前にいったん全部消す。
const moduleIdPattern = /^\d+\.\d+[a-z]?-/;

for (const entry of fs.readdirSync(PORTAL_DIR)) {
  if (moduleIdPattern.test(entry)) {
    const entryPath = path.join(PORTAL_DIR, entry);
    if (fs.statSync(entryPath).isDirectory()) {
      fs.rmSync(entryPath, { recursive: true, force: true });
    }
  }
}

// ── 3. ポータル管理ファイルが消えていないかを念のため検証 ──
for (const name of PORTAL_PROTECTED) {
  const p = path.join(PORTAL_DIR, name);
  if (name === '.git' || name === '.gitignore') continue;
  if (!fs.existsSync(p)) {
    console.warn(`⚠️  Portal file/dir missing (not managed by this script): ${name}`);
  }
}

// ── 4. ads.txt のみ stats-pre1 ビルドから同期（広告審査用） ─
const adsTxtSrc = path.join(DIST_DIR, 'ads.txt');
if (fs.existsSync(adsTxtSrc)) {
  fs.copyFileSync(adsTxtSrc, path.join(PORTAL_DIR, 'ads.txt'));
}

// ── 5. SITES_REGISTRY = サブサイト情報の Single Source of Truth ──
// サブサイトを追加するときはこのリストに1エントリ追加するだけで、
// XMLサイトマップ・404.html・ポータルindex.htmlのカード/JSON-LD・
// ポータルsitemap.htmlの全てが自動更新される。
type Site = {
  id: string;
  name: string;
  shortName: string;        // 404やJSON-LDで使う簡潔名
  tag: string;              // カードの小バッジ
  tagModifier?: string;     // カードバッジの追加クラス（例: "kids"）
  target: string;           // カードの「対象」行
  desc: string;             // カード本文
  features: string[];       // カードの箇条書き
  sitemapMeta: string;      // HTMLサイトマップの一行説明
  sitemapPages: { label: string; subpath: string }[]; // HTMLサイトマップ内の下層リンク
  aboutDesc: string;        // about.html のサイト位置づけリストで使う1〜2文の説明
  useCaseLabel: string;     // 使い方ガイド「○○な方」のラベル
  useCaseDetail: string;    // 使い方ガイドの本文（HTMLを含むことを許容）
  changefreq: string;
  priority: string;
};

// ── ポータルの数字はビルド時に数える（O-2-41。手で書くと古くなる）──
const PRE1_MODULES = modules.length;
const PRE1_FIGURES = new Set(modules.flatMap((m: { content: string }) => m.content.match(/\[\[f-[a-z0-9-]+\]\]/g) || [])).size;
const PRE1_TYPES = GENERATORS.length; // 演習ページの「○○の型」と同じ数え方
/** 公開中のサイトの sitemap.xml から、ある階層の頁を数える。数えられなければ止める（古い数を出さない）。 */
function countPages(slug: string, under: string, exclude: string[] = []): number {
  if (isHidden(slug)) return 0; // 非公開のサイトは頁が無い。この数はどこにも出さない
  const xml = execSync(`curl -sf https://study-apps.com/${slug}/sitemap.xml`, { encoding: 'utf-8' });
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(`https://study-apps.com/${slug}/`, ''));
  const n = locs.filter(l => l.startsWith(under) && l !== under && !exclude.includes(l)).length;
  if (!n) throw new Error(`countPages: ${slug} の ${under} が0件`);
  return n;
}
const YANAKA_ARTICLES = countPages('yanaka-history', 'articles/', ['articles/faq/']);
const OJI_ARTICLES = countPages('oji-history', 'articles/', ['articles/faq/']);
const TSUKUDA_ARTICLES = countPages('tsukuda-history', 'articles/', ['articles/faq/']);
const FUKAGAWA_ARTICLES = countPages('fukagawa-history', 'articles/', ['articles/faq/']);
const DENSHA_GAMES = countPages('densha_asobi', '', ['about/', 'privacy/']);
const BEETS_SECTIONS = countPages('beets-info', '', ['about/', 'privacy/', 'glossary/']);

const SITES_REGISTRY: Site[] = [
  {
    id: 'stats-pre1',
    name: '統計検定 準1級 学習リファレンス',
    shortName: '統計検定 準1級 学習リファレンス',
    tag: '統計検定',
    target: '統計学を体系的に学びたい社会人・大学生',
    desc: `確率分布から推測統計、多変量解析、ベイズ統計、時系列分析までの全範囲を、${PRE1_MODULES}モジュール・${PRE1_FIGURES}枚の図で解説。本番と同じ CBT 形式の計算問題と模試、試験日から逆算する学習計画で、合格まで進めます。`,
    features: [
      `本番と同じ5肢選択と数値入力の計算問題（${PRE1_TYPES}の型、数値を変えて何度でも）と、90分25問の模試`,
      '解いた問題と公式が、忘れかけたころに戻ってくる「今日の復習」',
      '試験日から逆算する学習計画と、本番の点の見込み',
      `全${PRE1_MODULES}モジュールに${PRE1_FIGURES}枚の図と確認クイズ、付表1〜4`,
    ],
    sitemapMeta: '全モジュールのクイズと図／確率分布・推測統計・多変量解析・ベイズ統計・時系列分析',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '試験ガイド・よくある質問', subpath: 'guide/' },
      { label: '検定・分布の使い分けガイド', subpath: 'usecase/' },
      { label: '本番形式の演習・模試', subpath: 'practice/' },
      { label: '例題：確率と分布', subpath: 'practice/distribution/' },
      { label: '例題：推定', subpath: 'practice/estimation/' },
      { label: '例題：平均の検定', subpath: 'practice/mean-tests/' },
      { label: '例題：分散・比率・度数・相関の検定', subpath: 'practice/variance-proportion-tests/' },
      { label: '例題：回帰と分散分析', subpath: 'practice/regression/' },
      { label: '例題：多変量・ベイズ・確率過程', subpath: 'practice/multivariate-bayes/' },
      { label: '統計数値表（付表1〜4）', subpath: 'tables/' },
      { label: '章のテスト・全範囲ランダムクイズ', subpath: 'test/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '大学院・実務レベルの統計学。多変量解析・ベイズ統計・時系列まで網羅するモジュール構成。各モジュールに図とクイズ。',
    useCaseLabel: '上級・実務レベルの統計学を学びたい方',
    useCaseDetail: '<a href="/stats-pre1/">統計検定準1級</a>で多変量解析・ベイズ統計・時系列分析まで網羅しています。本番と同じ CBT 形式の演習と模試で、分野ごとの弱点が分かります。',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'stats-g2',
    name: '統計検定 2級 学習リファレンス',
    shortName: '統計検定 2級 学習リファレンス',
    tag: '統計検定',
    target: '大学初年級レベルの統計学',
    desc: '記述統計・確率分布・推定・検定・回帰分析を、図解と練習問題で身につけます。準1級に進む前の橋渡しとしても利用できます。',
    features: [
      '全19モジュールに図と確認クイズ付き',
      '検定の選び方を、間違えると結論が変わる計算例で説明',
    ],
    sitemapMeta: '学部レベルの統計学／確率分布・推定・検定・回帰分析',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '試験ガイド・検定の選び方・公式集', subpath: 'guide/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '大学初年級レベルの推測統計。記述統計・確率分布・推定・検定・回帰分析をモジュール単位で整理。',
    useCaseLabel: '学部レベルの推測統計を学びたい方',
    useCaseDetail: '<a href="/stats-g2/">統計検定2級</a>で推定・検定・回帰分析を扱います。',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'stats-g3',
    name: '統計検定 3級 学習リファレンス',
    shortName: '統計検定 3級 学習リファレンス',
    tag: '統計検定',
    target: '高校レベルの統計学',
    desc: 'データの整理・代表値・散らばり・確率の基礎・標本調査など、統計検定3級の出題範囲を高校生でも読める言葉でまとめています。',
    features: [
      '全14モジュールに図と確認クイズ付き',
      '気温や物価など、公的統計の実データを使った計算例',
      '高校の「データの分析」分野の総まとめにも使えます',
    ],
    sitemapMeta: '高校レベルの統計学／データの整理・代表値・確率の基礎',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '試験ガイドと公式集', subpath: 'guide/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '高校レベルの統計学。データの整理・代表値・散らばり・確率の基礎・標本調査をモジュール単位で整理。',
    useCaseLabel: '高校レベルの統計を確認したい方',
    useCaseDetail: '<a href="/stats-g3/">統計検定3級</a>でデータの整理・代表値・確率の基礎を扱います。高校の「データの分析」分野の総まとめとしても使えます。',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'mhm-g3',
    name: 'メンタルヘルスマネジメント検定 Ⅲ種',
    shortName: 'メンタルヘルスマネジメント検定 Ⅲ種 学習サイト',
    tag: 'こころ・健康',
    target: 'セルフケアコース（社会人初学者向け）',
    desc: 'ストレスのメカニズム、セルフケア、職場で利用できる相談窓口など、Ⅲ種試験（セルフケアコース）の出題範囲を平易な言葉で整理しました。',
    features: [
      'Chapter 1〜6 をモジュールに整理',
      '用語集・全範囲ランダムクイズ・試験ガイド付き',
    ],
    sitemapMeta: 'セルフケアコース／ストレスの仕組み・気づき方・対処法・相談窓口',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '用語集', subpath: 'glossary/' },
      { label: '試験ガイド', subpath: 'guide/' },
      { label: 'セルフケア逆引きガイド', subpath: 'usecase/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: 'メンタルヘルスマネジメント検定Ⅲ種（セルフケアコース）の出題範囲をモジュール単位で整理。ストレス対処と相談窓口の使い方を扱う。',
    useCaseLabel: '仕事のストレスや職場の不調に関心のある方',
    useCaseDetail: '<a href="/mhm-g3/">メンタルヘルスマネジメント検定Ⅲ種</a>でセルフケア・ストレスへの気づき・相談窓口の使い方を扱います。資格取得の有無に関わらず役立ちます。',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'bizlaw-g3',
    name: 'ビジネス実務法務検定 3級',
    shortName: 'ビジネス実務法務検定 3級 学習サイト',
    tag: 'ビジネス法務',
    target: 'はじめてビジネス法務を学ぶ社会人',
    desc: '民法・商法・会社法・労働法・知的財産権など、ビジネスの現場で必要な法律知識を3級レベルでまとめました。条文の暗記ではなく「なぜそのルールがあるか」を理解する構成です。',
    features: [
      '全モジュールに確認クイズ',
      '身近な契約・労務トラブルの事例を多数収録',
    ],
    sitemapMeta: '全モジュールのクイズ／民法・商法・会社法・労働法・知的財産権・倒産法',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '用語集', subpath: 'glossary/' },
      { label: '試験ガイド', subpath: 'guide/' },
      { label: '法務逆引きガイド', subpath: 'usecase/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: 'ビジネス実務法務検定3級の出題範囲。民法・商法・会社法・労働法・知的財産権の基本をモジュールと確認クイズで整理。',
    useCaseLabel: 'ビジネスで法律トラブルを避けたい方',
    useCaseDetail: '<a href="/bizlaw-g3/">ビジネス実務法務検定3級</a>で契約・労務・著作権など、社会人なら知っておきたい基本知識をカバーします。',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'color-g3',
    name: '色彩検定3級 学習ノート',
    shortName: '色彩検定3級 学習ノート',
    tag: '色彩・デザイン',
    target: '色彩検定3級を独学する方',
    desc: '光と色のしくみ、PCCSの色相環とトーン、対比・同化、配色技法、慣用色名まで。色彩検定3級の出題範囲を、自作の色相環・トーンマップ図と各モジュールの確認問題でやさしく解説します。',
    features: [
      '章立てで整理・全モジュールに確認クイズ',
      'PCCSの色相環・トーンマップをSVG図で可視化',
      '混同しやすい用語（対比と同化・配色技法）の区別を整理',
    ],
    sitemapMeta: '章立てのモジュールとクイズ／光と色・PCCS色相環とトーン・色彩心理・配色技法・慣用色名',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '用語集', subpath: 'glossary/' },
      { label: '試験ガイド', subpath: 'guide/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '色彩検定3級の出題範囲。光と色・PCCSの色相環とトーン・色彩心理・配色技法・慣用色名を章立てのモジュールと確認クイズで整理。色相環とトーンマップの図つき。',
    useCaseLabel: '色彩・配色の基礎を学びたい方',
    useCaseDetail: '<a href="/color-g3/">色彩検定3級</a>でPCCSの色相環・トーン、配色技法、慣用色名を扱います。色相環・トーンマップの図で配色問題の土台を固められます。',
    changefreq: 'weekly',
    priority: '0.9',
  },
  {
    id: 'eng-confusables',
    name: 'まぎらわしい英単語・熟語ノート',
    shortName: 'まぎらわしい英単語・熟語ノート',
    tag: '英語・語彙',
    target: '大学受験・TOEIC・英検の学習者 / スペル・意味・品詞・発音・熟語の5カテゴリ',
    desc: 'affect/effect、lie/lay、look after/look up to…スペル・意味・品詞・発音が似た英単語と、前置詞ひとつで意味が変わる熟語・句動詞を、引いてすぐ違いと使い分けがわかる逆引きの比較リファレンス。比較表と例文つき。',
    features: [
      '混同ペアごとの比較表で違いを見分け',
      '熟語・句動詞は主要動詞（take・get・put ほか）のハブ頁から辿れる',
      '単語で検索・カテゴリで絞り込める逆引き形式',
      '各ペアに例文・覚え方・確認問題つき',
    ],
    sitemapMeta: '混同ペアの比較／スペル・意味・品詞・発音が似た英単語と、熟語・句動詞の違いと使い分け',
    sitemapPages: [
      { label: 'トップ・検索', subpath: '' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '混同しやすい英単語と熟語・句動詞を、スペル・意味・品詞・発音・熟語の5カテゴリで整理。1ペア1ページの比較表で違いと使い分けを引ける逆引きリファレンス。',
    useCaseLabel: '似た英単語・熟語の使い分けを確認したい方',
    useCaseDetail: '<a href="/eng-confusables/">まぎらわしい英単語・熟語ノート</a>で affect/effect・lie/lay のような単語の違いに加えて、look after／look up to のような熟語・句動詞の使い分けも、比較表と例文で引いて確認できます。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'color-uc',
    name: '色彩検定UC級 学習ノート',
    shortName: '色彩検定UC級 学習ノート',
    tag: '色彩・デザイン',
    target: '色彩検定UC級を独学する方',
    desc: '色のユニバーサルデザイン（UC級）を基礎から。色覚タイプや加齢による見え方の違い、だれにでも伝わる配色の工夫を、図と確認問題でやさしく解説します。色覚の記述は公的・学術的な解説に基づき中立に。',
    features: [
      '章立てで整理・全モジュールに確認クイズ',
      '色覚タイプ・高齢者の見え方を出典に基づき中立に解説',
      'CUD改善前後・明度差・PCCS色相環をSVG図で可視化',
    ],
    sitemapMeta: '章立てのモジュールとクイズ／色のUD・色覚タイプ・高齢者の見え方・だれにでも伝わる配色',
    sitemapPages: [
      { label: 'トップ・モジュール一覧', subpath: '' },
      { label: '用語集', subpath: 'glossary/' },
      { label: '試験ガイド', subpath: 'guide/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '色彩検定UC級（色のユニバーサルデザイン）の出題範囲。色覚タイプ・高齢者の見え方・だれにでも伝わる配色を章立てのモジュールと確認クイズで整理。色覚の記述は公的・学術的解説に基づき中立。',
    useCaseLabel: '色のユニバーサルデザインを学びたい方',
    useCaseDetail: '<a href="/color-uc/">色彩検定UC級</a>で色覚タイプ・高齢者の見え方・CUDの配色を扱います。色彩検定3級と共通の基礎は相互にリンクしています。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'kameido-history',
    name: '亀戸の歴史と文化ガイド',
    shortName: '亀戸の歴史と文化ガイド',
    tag: '歴史・文化',
    target: '亀戸の歴史・文化に興味のある方・観光や散策の前に',
    desc: '東京・下町の亀戸（江東区）の歴史と文化を、公的・一次資料で確かめながらやさしく紹介。地名の由来、「武」の香取神社と「文」の天神社、江戸東京野菜の亀戸大根、船橋屋のくず餅、歌川広重の浮世絵まで。',
    features: [
      '地名の由来・歴史・二つの神社・名物・浮世絵の記事',
      '江東区・各神社・JA東京・船橋屋・東京富士美術館の情報で事実確認',
      '太鼓橋やくず餅の製法などを自作SVG図で図解',
    ],
    sitemapMeta: '下町・亀戸の歴史と文化／地名の由来・天神社と香取神社・亀戸大根・くず餅・広重の浮世絵',
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: '地名の由来', subpath: 'name-origin/' },
      { label: '亀戸天神社', subpath: 'tenjin/' },
      { label: '亀戸香取神社', subpath: 'katori/' },
      { label: '亀戸大根', subpath: 'daikon/' },
      { label: 'くず餅（船橋屋）', subpath: 'kuzumochi/' },
      { label: '浮世絵と亀戸', subpath: 'ukiyoe/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '東京・下町の亀戸（江東区）の歴史と文化を、公的・一次資料で確かめながら紹介。地名の由来・天神社と香取神社・亀戸大根・船橋屋のくず餅・広重の浮世絵を記事にまとめて整理。',
    useCaseLabel: '亀戸の歴史と文化を知りたい方',
    useCaseDetail: '<a href="/kameido-history/">亀戸の歴史と文化ガイド</a>で、地名の由来・二つの神社・亀戸大根・くず餅・広重の浮世絵を、公的資料に基づいて紹介します。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'gajumaru-info',
    name: 'ガジュマルの育て方・種類ガイド',
    shortName: 'ガジュマルの育て方・種類ガイド',
    tag: '園芸・植物',
    target: 'ガジュマルを育てる人・ペットと暮らす家庭',
    desc: '観葉植物ガジュマル（Ficus microcarpa）を植物学的な深さで。絞め殺しの木としての生態、品種と育て方、ASPCAに基づくペット安全性、沖縄のキジムナー伝承と風水の文化までを、信頼できる出典で確かめながら解説します。',
    features: [
      '基礎から絞め殺しの木の生態、品種、育て方、増やし方まで',
      'ペットへの毒性をASPCAの記載に基づき正確に解説',
      '沖縄のキジムナー伝承と風水を、事実と言い伝えに分けて紹介',
    ],
    sitemapMeta: '観葉植物ガジュマルの総合ガイド／生態・品種・育て方・ペット安全性・キジムナー伝承',
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: '基礎知識', subpath: 'basics/' },
      { label: '絞め殺しの木の生態', subpath: 'strangler/' },
      { label: '種類と品種', subpath: 'varieties/' },
      { label: '育て方', subpath: 'growing/' },
      { label: 'ペットと安全性', subpath: 'pet-safety/' },
      { label: 'キジムナーと沖縄', subpath: 'folklore/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '観葉植物ガジュマル（Ficus microcarpa）を植物学的な深さで。絞め殺しの木の生態、品種と育て方、ASPCAに基づくペット安全性、沖縄のキジムナー伝承と風水までを記事で解説。',
    useCaseLabel: 'ガジュマルを育てたい・知りたい方',
    useCaseDetail: '<a href="/gajumaru-info/">ガジュマルの育て方・種類ガイド</a>で、絞め殺しの木の生態や品種、育て方、ペットへの注意、キジムナー伝承までを出典つきで紹介します。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'kofun-guide',
    name: '古墳の入門ガイド',
    shortName: '古墳の入門ガイド',
    tag: '歴史・文化',
    target: '古墳をはじめて学ぶ人・古墳めぐりの前に',
    desc: '古墳をはじめて学ぶ人のための入門ガイド。前方後円墳などの墳形、竪穴式と横穴式の石室、古墳時代の流れ、百舌鳥・古市古墳群と仁徳天皇陵古墳、世界三大墳墓の規模比較までを、図解と公的な出典で解説します。',
    features: [
      '墳形5種と石室の構造、古墳時代の流れを図解',
      '文化庁・堺市・宮内庁などの公的資料で事実を確認',
      '仁徳天皇陵古墳は治定と被葬者未確定を中立に両論併記',
    ],
    sitemapMeta: '古墳の入門ガイド／前方後円墳の形・石室の構造・仁徳天皇陵・世界三大墳墓の規模比較',
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: '古墳の基礎', subpath: 'basics/' },
      { label: '墳形と社会秩序', subpath: 'shapes/' },
      { label: '石室と埋葬施設', subpath: 'chambers/' },
      { label: '仁徳天皇陵古墳', subpath: 'nintoku/' },
      { label: '世界三大墳墓', subpath: 'scale/' },
      { label: '古墳の訪ね方', subpath: 'visiting/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '古墳の入門ガイド。前方後円墳などの墳形、竪穴式と横穴式の石室、古墳時代の流れ、仁徳天皇陵古墳、世界三大墳墓の規模比較を、公的な出典と図解でまとめる。',
    useCaseLabel: '古墳を学びたい・訪ねたい方',
    useCaseDetail: '<a href="/kofun-guide/">古墳の入門ガイド</a>で、前方後円墳の形や石室の構造、仁徳天皇陵古墳、世界三大墳墓の規模くらべを、図解と公的な出典で紹介します。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'sekki-guide',
    name: '二十四節気・七十二候ガイド',
    shortName: '二十四節気・七十二候ガイド',
    tag: '暦・季節',
    target: '季節の言葉や暦に興味のある方・今日の候を知りたい方',
    desc: '二十四節気と七十二候を、国立天文台などの一次資料で確かめながら紹介。トップでは今日の節気と候を示し、各節気の意味と太陽の動き、七十二候の日本と中国の対比、暦のしくみ、雑節までを扱います。',
    features: [
      'トップで今日の節気と候を表示（季節リングつき）',
      '二十四節気と七十二候の全一覧、日本と中国の候を対比',
      '定義と天文は国立天文台、行事食は農林水産省の情報にもとづく',
    ],
    sitemapMeta: '二十四節気・七十二候の総合ガイド／今日の節気と候・意味・暦のしくみ・雑節',
    sitemapPages: [
      { label: 'トップ（今日の節気と候）', subpath: '' },
      { label: '二十四節気とは', subpath: 'sekki-basics/' },
      { label: '二十四節気の一覧', subpath: 'sekki-list/' },
      { label: '七十二候とは', subpath: 'kou-basics/' },
      { label: '七十二候の一覧', subpath: 'kou-list/' },
      { label: '暦のしくみ', subpath: 'koyomi/' },
      { label: '雑節', subpath: 'zassetsu/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '二十四節気と七十二候を国立天文台などの一次資料で。今日の節気と候、各節気の意味と太陽の動き、日本と中国の候の対比、暦のしくみ、雑節を記事にまとめて扱う。',
    useCaseLabel: '今日の節気や候を知りたい方',
    useCaseDetail: '<a href="/sekki-guide/">二十四節気・七十二候ガイド</a>で、今日の候や各節気の意味、七十二候の日本と中国の対比、暦のしくみを、国立天文台などの一次資料で紹介します。',
    changefreq: 'daily',
    priority: '0.7',
  },
  {
    id: 'tide-guide',
    name: '潮の満ち引きガイド',
    shortName: '潮の満ち引きガイド',
    tag: '暦・季節',
    target: '潮の満ち引きの仕組みや今日の潮回りを知りたい方',
    desc: '潮の満ち引き（潮汐）を、気象庁や海上保安庁、国立天文台などの一次資料で確かめながら紹介。トップでは今日の潮回りを示し、起潮力と潮汐バルジ、大潮と小潮、地域で違う干満差、潮汐表と基準面の読み方、高潮や津波との違いまでを扱います。',
    features: [
      'トップで今日の潮回りを表示（月と地球と太陽の配置図つき）',
      '起潮力は気象庁の最新表記「慣性力」で図解し、潮汐バルジまで解説',
      '潮汐・高潮・津波の違いを表で整理、数値は一次資料で確認',
    ],
    sitemapMeta: '潮の満ち引き（潮汐）の総合ガイド／今日の潮回り・起潮力と潮汐バルジ・大潮と小潮・地域で違う干満差・潮汐表と基準面・高潮や津波との違い',
    sitemapPages: [
      { label: 'トップ（今日の潮回り）', subpath: '' },
      { label: '潮汐の仕組み', subpath: 'mechanism/' },
      { label: '大潮と小潮', subpath: 'spring-neap/' },
      { label: '潮回り', subpath: 'tide-cycle/' },
      { label: '地域で違う干満差', subpath: 'regional/' },
      { label: '潮汐表と基準面', subpath: 'datum/' },
      { label: '高潮や津波との違い', subpath: 'hazard/' },
      { label: '釣りと潮干狩り', subpath: 'life/' },
      { label: 'よくある疑問', subpath: 'faq/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '潮の満ち引き（潮汐）を気象庁や海上保安庁などの一次資料で。今日の潮回り、起潮力と潮汐バルジ、大潮と小潮、地域で違う干満差、潮汐表と基準面、高潮や津波との違いを記事にまとめて扱う。',
    useCaseLabel: '今日の潮回りや潮の仕組みを知りたい方',
    useCaseDetail: '<a href="/tide-guide/">潮の満ち引きガイド</a>で、今日の潮回りや起潮力と潮汐バルジ、大潮と小潮、地域で違う干満差、高潮や津波との違いを、気象庁や海上保安庁などの一次資料で紹介します。',
    changefreq: 'daily',
    priority: '0.7',
  },
  {
    id: 'macedonia-info',
    name: 'マケドニア史ガイド',
    shortName: 'マケドニア史ガイド',
    tag: '歴史・文化',
    target: '古代マケドニア王国やアレクサンドロス大王に興味のある方',
    desc: '古代マケドニア王国を中心に、フィリッポス2世の軍制改革、アレクサンドロス大王の東征、ヴェルギナの王墓、そして現代の北マケドニア共和国と国名問題までを、信頼できる史料で確かめながら紹介します。',
    features: [
      'トップは古代から現代までを結ぶ「マケドニアを貫く年表」',
      'ヴェルギナ王墓の比定など、諸説のある事項は両論を併記',
      '出典は World History Encyclopedia や Livius、NATO などの公開情報',
    ],
    sitemapMeta: '古代マケドニア王国から現代の北マケドニアまでの総合ガイド／年表・フィリッポス2世・アレクサンドロス大王・ディアドコイ・ヴェルギナ・国名問題',
    sitemapPages: [
      { label: 'トップ（マケドニアを貫く年表）', subpath: '' },
      { label: 'アルゲアス朝の起源', subpath: 'argead/' },
      { label: 'フィリッポス2世', subpath: 'philip/' },
      { label: 'アレクサンドロス大王', subpath: 'alexander/' },
      { label: 'ディアドコイとローマ', subpath: 'successors/' },
      { label: 'ヴェルギナとペラ', subpath: 'archaeology/' },
      { label: '中世と名の変遷', subpath: 'medieval/' },
      { label: '北マケドニアと国名問題', subpath: 'modern/' },
      { label: 'よくある疑問', subpath: 'faq/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '古代マケドニア王国を中心に、大王の東征、ヴェルギナの考古学、現代の北マケドニアと国名問題までを史料で。トップは古代から現代を結ぶ年表。',
    useCaseLabel: '古代マケドニアや大王の歴史を知りたい方',
    useCaseDetail: '<a href="/macedonia-info/">マケドニア史ガイド</a>で、フィリッポス2世の軍制改革、アレクサンドロス大王の東征、ヴェルギナの王墓、現代の北マケドニアと国名問題までを、信頼できる史料で紹介します。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'sprout-info',
    name: 'スプラウト栽培ノート',
    shortName: 'スプラウト栽培ノート',
    tag: '食・栽培',
    target: 'ブロッコリースプラウトを家庭で育てたい方',
    desc: 'ブロッコリースプラウトを中心に、家庭での水耕栽培を約1週間の手順で解説。トップでは種まきから収穫までの日ごとの作業と、根毛とカビの見分けを示し、生食の食中毒予防、選び方や調理までを、農林水産省や種苗メーカーの公開情報で確かめながらまとめています。',
    features: [
      'トップは「約1週間」の日ごとの栽培ステッパー',
      '根元の白いふわふわを、根毛とカビで見分ける判別カード',
      '衛生は農林水産省の指針、栽培は種苗メーカーの育て方にもとづく',
    ],
    sitemapMeta: 'スプラウトの栽培ガイド／約1週間の育て方・根毛とカビの見分け・食中毒予防・選び方・調理',
    sitemapPages: [
      { label: 'トップ（栽培ステッパーと判別）', subpath: '' },
      { label: 'スプラウトとは', subpath: 'intro/' },
      { label: 'スプラウトと育苗のちがい', subpath: 'vs-seedling/' },
      { label: '栽培の手順', subpath: 'grow/' },
      { label: '根毛とカビの見分け', subpath: 'discern/' },
      { label: '食中毒を防ぐ衛生', subpath: 'safety/' },
      { label: '選び方・保存・調理', subpath: 'choose/' },
      { label: 'よくある疑問', subpath: 'faq/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: 'ブロッコリースプラウトを家庭で。約1週間の育て方、根毛とカビの見分け、生食の食中毒予防、選び方や調理を、農林水産省や種苗メーカーの公開情報で扱う。健康効果はうたわない。',
    useCaseLabel: 'スプラウトを家庭で育てて食べたい方',
    useCaseDetail: '<a href="/sprout-info/">スプラウト栽培ノート</a>で、約1週間の育て方や、根元の白いふわふわ（根毛かカビか）の見分け、生食の食中毒予防、選び方や調理を、農林水産省や種苗メーカーの公開情報で紹介します。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'beets-info',
    name: 'ビーツの基本ガイド',
    shortName: 'ビーツの基本ガイド',
    tag: '食・健康',
    target: `ビーツに興味を持った一般家庭・健康志向の方 / ${BEETS_SECTIONS}セクション`,
    desc: 'ビーツ（テーブルビート）の栄養と健康効果、品種、産地、レシピ、選び方、保存方法、注意点まで網羅した総合情報サイト。公開されている情報をもとに、家庭の読者向けに分かりやすく整理しています。',
    features: [
      `基礎・栄養・栽培・カレンダー・選び方・下ごしらえ・レシピ・保存・注意点の${BEETS_SECTIONS}セクション`,
      '硝酸塩・ベタレインなど機能性成分の作用を平易に解説',
    ],
    sitemapMeta: `食品・健康情報サイト・${BEETS_SECTIONS}セクション／ビーツの栄養・効能・レシピ・保存方法・注意点`,
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: '基礎知識', subpath: 'basics/' },
      { label: '栄養と健康効果', subpath: 'nutrition/' },
      { label: '栽培・産地・旬', subpath: 'cultivation/' },
      { label: '旬カレンダー', subpath: 'calendar/' },
      { label: '料理とレシピ', subpath: 'recipes/' },
      { label: '選び方と保存', subpath: 'storage/' },
      { label: '注意点と副作用', subpath: 'cautions/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: `ビーツ（テーブルビート）の基礎・栄養・産地・レシピ・保存・注意点を${BEETS_SECTIONS}セクションで整理した食品情報サイト。`,
    useCaseLabel: 'ビーツや食材情報に興味のある方',
    useCaseDetail: '<a href="/beets-info/">ビーツの基本ガイド</a>でビーツの栄養・効能・選び方・調理・注意点をまとめています。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'monstera-info',
    name: 'モンステラの基本ガイド',
    shortName: 'モンステラの基本ガイド',
    tag: '園芸・観葉植物',
    target: 'モンステラに興味のある方・観葉植物初心者 / 6セクション',
    desc: '人気観葉植物モンステラ（Monstera deliciosa）の基礎知識、育て方、剪定や増やし方、病害虫対処、選び方、ペット安全性まで網羅した総合情報サイト。',
    features: [
      '基礎知識・育て方・季節管理／剪定／増やし方・トラブル・選び方・安全性の6セクション',
      '不溶性シュウ酸カルシウムによるペット誤食リスクをASPCAベースで整理',
    ],
    sitemapMeta: '園芸情報サイト・6セクション／モンステラの育て方・剪定・増やし方・病害虫・選び方・ペット安全性',
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: '症状逆引き診断', subpath: 'diagnose/' },
      { label: '品種判別ガイド', subpath: 'variety-check/' },
      { label: '斑入り苗チェックリスト', subpath: 'variegated-check/' },
      { label: '基礎知識', subpath: 'basics/' },
      { label: '育て方の基本', subpath: 'growing/' },
      { label: '季節管理・剪定・増やし方', subpath: 'seasonal/' },
      { label: '月別育て方カレンダー', subpath: 'care-calendar/' },
      { label: '病害虫・トラブル', subpath: 'troubles/' },
      { label: '選び方・購入後の管理', subpath: 'selection/' },
      { label: '安全性・ペット注意', subpath: 'safety/' },
      { label: '用語集', subpath: 'glossary/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: 'モンステラ（Monstera deliciosa）の基礎知識・育て方・剪定や増やし方・病害虫・選び方・ペット安全性を6セクションで整理した観葉植物情報サイト。',
    useCaseLabel: 'モンステラを育てている・育てたい方',
    useCaseDetail: '<a href="/monstera-info/">モンステラの基本ガイド</a>で育て方・剪定・増やし方・病害虫対処・選び方・ペット安全性を扱います。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'chalk-lab',
    name: 'チョークラボ',
    shortName: 'チョークラボ',
    tag: '科学・雑学',
    target: 'チョークの雑学に興味のある全年齢 / よみもの＋図鑑＋検定',
    desc: 'チョークの成分・種類・作り方・歴史（伝説の羽衣チョーク）・白亜と白亜紀の関係・スポーツ用まで、読んで・解いて・集めて学べる情報サイト。チョーク図鑑のカードを集めながら楽しめます。',
    features: [
      'チョークの科学・歴史・トリビアをよみもので解説',
      '読むと集まる「チョーク図鑑」＋チョーク検定',
    ],
    sitemapMeta: '情報サイト・全年齢／チョークの成分・種類・作り方・羽衣チョーク・白亜・スポーツ用＋図鑑コレクション',
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: 'チョーク図鑑', subpath: 'dex/' },
      { label: 'チョークの基礎', subpath: 'basics/' },
      { label: 'チョークの種類', subpath: 'types/' },
      { label: 'チョークの作り方', subpath: 'making/' },
      { label: '羽衣チョーク', subpath: 'hagoromo/' },
      { label: 'チョーク vs ホワイトボード', subpath: 'whiteboard/' },
      { label: '白亜と白亜紀', subpath: 'geology/' },
      { label: 'スポーツのチョーク', subpath: 'sports/' },
      { label: '粉と健康・掃除', subpath: 'health/' },
      { label: 'チョーク検定', subpath: 'quiz/' },
      { label: '用語集', subpath: 'glossary/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: 'チョークの成分・種類・作り方・歴史（羽衣チョーク）・白亜と白亜紀・スポーツ用までを、よみもの＋図鑑コレクション＋クイズで学べる全年齢向け情報サイト。',
    useCaseLabel: 'チョークの意外な雑学を楽しみたい方',
    useCaseDetail: '<a href="/chalk-lab/">チョークラボ</a>でチョークの成分・歴史・トリビアを、よみもの・チョーク図鑑・チョーク検定で楽しく学べます。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'densha_asobi',
    name: 'でんしゃあそび',
    shortName: 'でんしゃあそび（幼児・小学生向けミニゲーム集）',
    tag: 'こども向け',
    tagModifier: 'kids',
    target: '幼稚園〜小学3年生 / ミニゲーム集',
    desc: '電車での移動中の暇つぶし用に作った、ひらがな探し・時計の読み・暗算・記憶ゲームなどのミニゲーム集です。PWA対応でオフラインでも遊べます。',
    features: [
      `${DENSHA_GAMES}ゲーム：ひらがな・時計・算数・記憶など`,
      'オフライン対応（PWA）・スマホ／タブレット推奨',
    ],
    sitemapMeta: 'こども向け（幼稚園〜小学3年生）・ミニゲーム／オフライン対応（PWA）',
    sitemapPages: [
      { label: 'トップ・ゲーム一覧', subpath: '' },
    ],
    aboutDesc: '幼稚園〜小学3年生向けのミニゲーム集。PWA対応でオフライン利用可。',
    useCaseLabel: '子どもとの移動時間を有効活用したい方',
    useCaseDetail: '<a href="/densha_asobi/">でんしゃあそび</a>はひらがな探し・時計の読み・暗算・記憶ゲームなどミニゲーム集です。PWA対応でオフラインでも遊べます。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'kuku-oukoku',
    name: '九九おうこく',
    shortName: '九九おうこく（小学2年生向け九九学習ゲーム）',
    tag: '算数ゲーム',
    tagModifier: 'kids',
    target: '小学2年生〜 / 九九学習＋王国育成のハイブリッド',
    desc: '九九を解くたびに「知識ポイント(KP)」がたまり、なかまが集まり、おうこくが大きくなる学習ゲーム。無料・登録不要で、ブラウザだけで遊べます。',
    features: [
      'まなぶ・アタック・だんいにんてい・おうこくの4モード',
      '段階的に解放される進行設計。スマホ・タブレット・PC 対応',
    ],
    sitemapMeta: 'こども向け（小学2年生〜）／九九の学習ゲーム・段位認定・王国育成（放置要素）',
    sitemapPages: [
      { label: 'トップ', subpath: '' },
      { label: 'あそびかた', subpath: 'guide/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '小学2年生向けの九九学習ゲーム。解くたびに王国が広がる体験で、九九の習得を楽しく続けられる。無料・登録不要。',
    useCaseLabel: 'お子さんの九九学習をサポートしたい方',
    useCaseDetail: '<a href="/kuku-oukoku/">九九おうこく</a>で1の段から9の段までを楽しく学べます。問題を解くたびに王国が広がり、なかまが自動でKPを集めてくれる放置ゲーム要素もあります。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'butsuzo-guide',
    name: '仏像の見分け方ガイド',
    shortName: '仏像の見分け方ガイド',
    tag: '文化・宗教美術',
    target: '寺や博物館で見た仏像の名前を知りたい方',
    desc: '髪型・印相（手の形）・持物の3つの手がかりから、如来・菩薩・明王・天部のどの尊格かを絞り込める判定ツールが中心。図鑑では代表的な仏や有名な仏像も紹介し、間違えやすい仏どうしの違いも解説します。',
    features: [
      'トップは髪型→分類→印相／持物で絞り込む見分けフロー',
      '印相は手の形そのものを図解（指の重なり・輪・貫通などを再現）',
      '如来・菩薩・明王・天部の図鑑と、有名な仏像の紹介',
    ],
    sitemapMeta: '仏像の見分け方ガイド／髪型・印相・持物から尊格を判定・図鑑・間違えやすい仏の違い',
    sitemapPages: [
      { label: 'トップ（見分けフロー）', subpath: '' },
      { label: '図鑑', subpath: 'zukan/' },
      { label: '読みもの一覧', subpath: 'articles/' },
      { label: '仏像の基本（如来・菩薩・明王・天部）', subpath: 'articles/basics/' },
      { label: '髪型で見分ける', subpath: 'articles/hairstyle/' },
      { label: '印相（手の形）で見分ける', subpath: 'articles/mudra/' },
      { label: '持物で見分ける', subpath: 'articles/attributes/' },
      { label: '間違えやすい仏の違い', subpath: 'articles/confusions/' },
      { label: 'よくある疑問', subpath: 'articles/faq/' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '髪型・印相・持物の3つの手がかりから、如来・菩薩・明王・天部のどの尊格かを絞り込める判定ツール。図鑑と、間違えやすい仏どうしの違いも扱う。',
    useCaseLabel: '寺や博物館で見た仏像の名前を知りたい方',
    useCaseDetail: '<a href="/butsuzo-guide/">仏像の見分け方ガイド</a>で、髪型・印相（手の形）・持物の手がかりから尊格を絞り込めます。印相は指の形そのものを図解し、間違えやすい仏どうしの違いも紹介します。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'todofuken-master',
    name: '都道府県マスター',
    shortName: '都道府県マスター（47都道府県の地図学習ゲーム）',
    tag: '地理ゲーム',
    tagModifier: 'kids',
    target: '小学3〜4年生 / 47都道府県の位置と形を覚えたい方',
    desc: '実際の海岸線・県境データで描いた日本地図をさわりながら、47都道府県の位置と形を覚えるゲームです。名前が見える「さんぽ」、名前だけを頼りに探す「かくれんぼ」、輪郭だけで当てる「かたち」の3つの遊び方が、同じ地図の上でつながっています。',
    features: [
      'さんぽ・かくれんぼ・かたちの3モードが同じ地図を共有',
      '地図はNatural Earthの実座標データを投影（手描きの模式図ではない）',
      '地方区分での絞り込み表示にも対応',
    ],
    sitemapMeta: '47都道府県の地図学習ゲーム／さんぽ・かくれんぼ・かたちの3モード・地方区分フィルタ',
    sitemapPages: [
      { label: 'トップ（ゲーム）', subpath: '' },
      { label: 'サイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '実際の地図データで47都道府県の位置と形を覚えるゲーム。さんぽ・かくれんぼ・かたちの3モードが同じ地図を共有する。',
    useCaseLabel: 'お子さんの都道府県学習をサポートしたい方',
    useCaseDetail: '<a href="/todofuken-master/">都道府県マスター</a>で、実際の地図データをさわりながら47都道府県を覚えられます。名前が見える「さんぽ」から、名前を頼りに探す「かくれんぼ」、形だけで当てる「かたち」まで、同じ地図の上で難易度が上がっていきます。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'snowpark-guide',
    name: 'Snowpark 実践ガイド',
    shortName: 'Snowpark 実践ガイド（基礎知識＋DataFrame API 逆引き）',
    tag: '技術リファレンス',
    target: 'Snowpark Pythonを業務で使うデータエンジニア・アナリスト',
    desc: 'Snowpark Pythonのアーキテクチャ・Spark比較・料金構造・MLといった基礎知識と、DataFrame/Column APIをPolarsの同等コードと並べて確認できる逆引きリファレンスをまとめたサイト。',
    features: [
      '基礎知識6分野（アーキテクチャ／vs Spark／vs Polars総論／UDF・UDTF・SPROC／料金／ML）と、1メソッド=1ページの関数リファレンスの2本柱',
      'Polarsコードは実行確認済み、Snowparkコードは静的検証（inspect.signature/hasattr）済み',
      '各ページに検証日・ライブラリバージョン・公式リファレンスURLを明記',
    ],
    sitemapMeta: 'Snowpark実践ガイド／基礎知識＋DataFrame API逆引き（⇄Polars）比較／順次拡張中',
    sitemapPages: [
      { label: 'トップ・検索', subpath: '' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: 'Snowpark Pythonの基礎知識とDataFrame/Column APIの逆引き比較。挙動の違いと移行時の落とし穴、検証済みコード例つき。',
    useCaseLabel: 'Snowparkを業務で使い始めた・使うことを検討している方',
    useCaseDetail: '<a href="/snowpark-guide/">Snowpark 実践ガイド</a>で、アーキテクチャ・料金・MLなどの基礎知識から、select・with_columns・group_byなどのメソッドをSnowparkとPolarsのコードで並べて確認できる逆引きリファレンスまで学べます。',
    changefreq: 'weekly',
    priority: '0.8',
  },
  {
    id: 'capital-quiz',
    name: '世界の首都クイズ',
    shortName: '世界の首都クイズ（国旗・位置・タイムアタックで覚える地理ゲーム）',
    tag: 'ゲーム',
    target: '世界地理が好きな中高生〜大人 / 遊びながら国と首都を覚えたい方',
    desc: '1回5問・1分で遊べる世界の首都クイズ。首都名だけでなく国旗と地図上の位置からも出題し、答えるたびに実座標の世界地図で場所を確かめられます。自己ベスト・196か国の到達度・間違えた国だけの復習・60秒のタイムアタックつき。「訳ありの首都」は外務省の公表情報にもとづいて解説します。',
    features: [
      '地域別・国旗・位置・タイムアタック・訳ありトリビアの5つの遊び方（すべて1回5問・1分）',
      '自己ベストと196か国の到達度が残り、間違えた国だけを復習できる',
      '200の国・地域それぞれに個別ページ（首都・正式名称・出典・訳あり解説・習得バッジ）',
      '出典はすべて外務省の公表情報。国ごとにMOFAの一次情報ページへ直接リンク',
    ],
    sitemapMeta: '世界の首都クイズ／地域別・国旗・位置・タイムアタック・訳ありトリビアと国別ページ200件',
    sitemapPages: [
      { label: 'トップ（モード選択）', subpath: '' },
      { label: '国と首都の一覧', subpath: 'countries/' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '1回5問・1分で遊べる世界の首都クイズ。国旗・位置・タイムアタックの遊び方と、自己ベスト・到達度・復習つき。「訳あり」の首都は外務省の公表情報にもとづいて解説。',
    useCaseLabel: '遊びながら世界の国と首都を覚えたい方',
    useCaseDetail: '<a href="/capital-quiz/">世界の首都クイズ</a>で、国旗や地図の位置からも出題される1回5問のクイズに挑戦できます。答えるたびに世界地図で場所を確かめられ、自己ベストと196か国の到達度が残ります。「訳ありの首都」は外務省の公表情報にもとづく解説つきです。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'fukagawa-history',
    name: '深川の歴史と文化ガイド',
    shortName: '深川の歴史と文化ガイド（八幡祭り・芭蕉・木場・深川めし）',
    tag: '歴史・散策',
    target: '深川を歩く方、江戸東京の歴史と文化に興味のある方',
    desc: '東京都江東区の深川を、地名の由来から通史、富岡八幡宮の深川八幡祭り、松尾芭蕉と辰巳芸者、木場の材木業と深川めしまで、一次情報で確かめながら紹介します。街路や公園の形に残る運河の痕跡は実座標地図つきでたどれます。',
    features: [
      `地名の由来・通史・社寺・名物・産業・文化を${FUKAGAWA_ARTICLES}記事で通して読める`,
      '油堀川の川幅28m、和倉橋の親柱など、現地で確認できる具体的な数値と実物を明記',
      '江東区公式、深川江戸資料館、首都高速道路株式会社、ROIS-DS人文学オープンデータ共同利用センターなどの一次情報で事実確認',
    ],
    sitemapMeta: '深川の歴史と文化ガイド／地名の由来・通史・社寺・名物・産業・文化の記事12本（富岡八幡宮、芭蕉、木場、深川めしほか）',
    sitemapPages: [
      { label: 'トップ（さんぽルート）', subpath: '' },
      { label: '記事一覧', subpath: 'articles/' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '深川の地名の由来、通史、富岡八幡宮と深川八幡祭り、芭蕉と辰巳芸者、木場の材木業と深川めしを一次情報で紹介。街路に残る運河の痕跡は実座標地図つき。',
    useCaseLabel: '深川の歴史と文化をひととおり知りたい方',
    useCaseDetail: '<a href="/fukagawa-history/">深川の歴史と文化ガイド</a>で、地名の由来から富岡八幡宮の祭礼、芭蕉と辰巳芸者、木場の材木業と深川めしまでを一次情報で確かめながら読めます。街路に残る運河の痕跡は実座標地図つきでたどれます。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'yanaka-history',
    name: '谷中の歴史と文化ガイド',
    shortName: '谷中の歴史と文化ガイド（寺町・名物・災害史）',
    tag: '歴史・文化',
    target: '谷中を歩く方、東京の下町の歴史と文化に興味のある方',
    desc: '東京都台東区の谷中を、地名の由来から寺町の成り立ち、天王寺や観音寺などの社寺、谷中生姜と羽二重団子、石工や植木職人の生業まで一次情報で紹介します。戦前の木造家屋が残る理由は、関東大震災と東京大空襲の被災境界から読み解きます。',
    features: [
      `地名の由来・寺町の成立・社寺・名物・産業・災害史を${YANAKA_ARTICLES}記事で通して読める`,
      '谷中生姜や羽二重団子が実際にどこで作られたか（現・荒川区）まで明記',
      '総務省、台東区公式、JA東京中央会、国立国会図書館レファレンス協同データベースなどの一次情報で事実確認',
    ],
    sitemapMeta: '谷中の歴史と文化ガイド／地名の由来・寺町・社寺・名物・産業・災害史の記事12本',
    sitemapPages: [
      { label: 'トップ（分野別の入口）', subpath: '' },
      { label: '記事一覧', subpath: 'articles/' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '谷中の地名の由来、寺町の成立、社寺、谷中生姜と羽二重団子、石工や植木職人の生業を一次情報で紹介。戦前の町並みが残る理由は震災と空襲の被災境界から解説。',
    useCaseLabel: '谷中の歴史と文化をひととおり知りたい方',
    useCaseDetail: '<a href="/yanaka-history/">谷中の歴史と文化ガイド</a>で、寺町の成り立ちから谷中生姜や羽二重団子の由来まで読めます。戦前の町並みが残る理由も、震災と空襲の被災境界から確かめられます。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'oji-history',
    name: '王子の歴史と文化ガイド',
    shortName: '王子の歴史と文化ガイド（王子田楽・製紙業・狐火伝承）',
    tag: '歴史・散策',
    target: '王子を歩く方、近代化産業遺産や東京の下町の歴史に興味のある方',
    desc: '東京都北区の王子を、若一王子勧請による地名の由来から通史、王子神社・王子稲荷神社と中世様式の王子田楽、渋沢栄一の製紙業と軍需産業、装束稲荷の狐火伝承まで一次情報で紹介します。飛鳥山公園から装束稲荷神社までの6地点は実座標地図つきでたどれます。',
    features: [
      `地名の由来・通史・社寺・名物・産業・文化を${OJI_ARTICLES}記事で通して読める`,
      '抄紙会社の出願(1872)・設立(1873)・操業開始(1875)の3年を峻別するなど、年代の混同を避けて記述',
      '北区公式、渋沢史料館、文化庁文化財データベース、国立国会図書館デジタルなどの一次情報で事実確認',
    ],
    sitemapMeta: '王子の歴史と文化ガイド／地名の由来・通史・社寺・名物・産業・文化の記事10本（王子田楽、製紙業、装束稲荷の狐火伝承ほか）',
    sitemapPages: [
      { label: 'トップ（分野別の入口）', subpath: '' },
      { label: '記事一覧', subpath: 'articles/' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '王子の地名の由来、通史、王子神社・王子稲荷神社と王子田楽、渋沢栄一の製紙業と軍需産業、装束稲荷の狐火伝承を一次情報で紹介。飛鳥山公園から装束稲荷神社までの6地点は実座標地図つき。',
    useCaseLabel: '王子の歴史と文化をひととおり知りたい方',
    useCaseDetail: '<a href="/oji-history/">王子の歴史と文化ガイド</a>で、地名の由来から王子田楽、渋沢栄一の製紙業、装束稲荷の狐火伝承までを一次情報で確かめながら読めます。飛鳥山公園から装束稲荷神社までの6地点は実座標地図つきでたどれます。',
    changefreq: 'monthly',
    priority: '0.7',
  },
  {
    id: 'tsukuda-history',
    name: '佃島の歴史と文化ガイド',
    shortName: '佃島の歴史と文化ガイド（住吉神社・佃煮・リバーシティ21）',
    tag: '歴史・散策',
    target: '佃島・月島を歩く方、江戸の漁村と超高層再開発の対比に興味のある方',
    desc: '東京都中央区の佃島を、摂津の漁民が埋め立てた地名の由来から通史、創建以来続く住吉神社の信仰、佃煮の老舗3軒、石川島造船所からリバーシティ21への変貌まで一次情報で紹介します。元佃の路地とリバーシティ21の超高層群がどれだけ近いかは、境界線を歩く記事でたどれます。',
    features: [
      `地名の由来・通史・社寺・名物・産業・文化を${TSUKUDA_ARTICLES}記事で通して読める`,
      'リバーシティ21の3タワー（31階290戸〜54階756戸）の規模比較や、IHIの社名変遷（石川島重工業→石川島播磨重工業→株式会社IHI）など具体的な数値と年で記述',
      '中央区公式、住吉神社、IHI公式、三井不動産などの一次情報で事実確認',
    ],
    sitemapMeta: '佃島の歴史と文化ガイド／地名の由来・通史・社寺・名物・産業・文化の記事9本（住吉神社、佃煮、リバーシティ21ほか）',
    sitemapPages: [
      { label: 'トップ（分野別の入口）', subpath: '' },
      { label: '記事一覧', subpath: 'articles/' },
      { label: 'このサイトについて', subpath: 'about/' },
      { label: 'プライバシーポリシー', subpath: 'privacy/' },
    ],
    aboutDesc: '佃島の地名の由来、通史、住吉神社、佃煮の老舗3軒、石川島造船所からリバーシティ21への変貌を一次情報で紹介。元佃とリバーシティ21の境界線は歩いてたどれる形で解説。',
    useCaseLabel: '佃島の歴史と文化をひととおり知りたい方',
    useCaseDetail: '<a href="/tsukuda-history/">佃島の歴史と文化ガイド</a>で、地名の由来から住吉神社の信仰、佃煮の老舗、石川島造船所からリバーシティ21への変貌までを一次情報で確かめながら読めます。',
    changefreq: 'monthly',
    priority: '0.7',
  },
];

for (const id of visibility.hiddenSites) {
  if (!SITES_REGISTRY.some((s) => s.id === id)) throw new Error(`portal-visibility.json: 登録に無いサイト ${id}`);
}
/** ポータルに出すサイト。生成はすべてこれを使う（SITES_REGISTRY は消さない） */
const SITES = SITES_REGISTRY.filter((s) => !isHidden(s.id));

const PORTAL_PAGES_SITEMAP = [
  { path: '/',                changefreq: 'weekly',  priority: '1.0' },
  { path: '/about/',          changefreq: 'monthly', priority: '0.7' },
  { path: '/privacy/',        changefreq: 'yearly',  priority: '0.4' },
  { path: '/contact/',        changefreq: 'yearly',  priority: '0.4' },
  { path: '/sitemap/',        changefreq: 'monthly', priority: '0.4' },
  { path: '/terms/',          changefreq: 'yearly',  priority: '0.4' },
  { path: '/learning-guide/', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq/',            changefreq: 'monthly', priority: '0.7' },
  { path: '/editorial-policy/', changefreq: 'monthly', priority: '0.6' },
];

const today = new Date().toISOString().split('T')[0];

// ── 5a. portal sitemap.xml の自動生成 ──────────────
const sitemapEntries = [
  ...PORTAL_PAGES_SITEMAP,
  ...SITES.map((s) => ({ path: `/${s.id}/`, changefreq: s.changefreq, priority: s.priority })),
];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(e => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(PORTAL_DIR, 'sitemap.xml'), sitemapXml);
console.log(`✅ Portal sitemap.xml regenerated (${sitemapEntries.length} URLs, lastmod=${today})`);

// ── 5a-2. portal sitemap-index.xml（ポータル＋全サブサイトの sitemap を束ねる）──
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_URL}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
${SITES.map((s) => `  <sitemap>
    <loc>${BASE_URL}/${s.id}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>
`;
fs.writeFileSync(path.join(PORTAL_DIR, 'sitemap-index.xml'), sitemapIndexXml);
console.log(`✅ Portal sitemap-index.xml regenerated (${SITES.length + 1} sitemaps)`);

// ── 5a-3. portal robots.txt（サイトマップを列挙・自動維持）──
// index だけを指していた時期（〜2026-08）に、GSC が sitemap-index.xml を
// 2026-05-31 以降読み込まず、06-11 以降に公開した17サイト分の
// サイトマップが一度も検出されないという事故が起きた。
// robots.txt は index より高頻度で読まれるため、個別サイトマップも全て列挙して
// 発見経路を二重化する（Sitemap 行の複数指定は sitemaps.org 仕様で許容）。
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap-index.xml
Sitemap: ${BASE_URL}/sitemap.xml
${SITES.map((s) => `Sitemap: ${BASE_URL}/${s.id}/sitemap.xml`).join('\n')}
`;
fs.writeFileSync(path.join(PORTAL_DIR, 'robots.txt'), robotsTxt);
console.log(`✅ Portal robots.txt regenerated (${SITES.length + 2} sitemap lines)`);

// ── 5b. portal 404.html の自動生成 ──────────────
const notFoundHtml = `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>ページが見つかりません｜study-apps.com</title>
    <meta name="description" content="お探しのページが見つかりません。study-apps.com の学習サイト一覧からお探しのコンテンツへお進みください。" />
    <script>
      // 旧URL（stats-pre1 がルート直下にあった時代の /1.X-name/ や /2.X-name/ 等）→ /stats-pre1/ 配下へ
      // クライアントリダイレクトで救済（Search Console の 404 を解消し、被リンクの SEO 価値を維持）
      // ⚠️2026-05-29導入時は[12]（chapter1-2）のみだったが、後日追加されたchapter3（3.1-3.6）が
      // 404のまま放置されていた（2026-07-28 GSC実測で判明・O-2-7）。[1-9]へ拡張して将来のchapter追加にも対応。
      // ⚠️2026-07-30追加：実在しないidも無条件に転送していた（soft-404。監督実測・O-2-7）ため、
      // 実在するstats-pre1モジュールidの一覧と照合し、一致しないものは /stats-pre1/ トップへ送る。
      var STATS_PRE1_IDS = ${JSON.stringify(modules.map((m) => m.id))};
      (function () {
        var p = window.location.pathname;
        var m = p.match(/^\\/([1-9]\\.[0-9]+[a-z]?-[a-z0-9-]+)\\/?$/);
        if (m) {
          var id = m[1];
          var base = STATS_PRE1_IDS.indexOf(id) >= 0 ? '/stats-pre1/' + id + '/' : '/stats-pre1/';
          window.location.replace(base + window.location.search + window.location.hash);
          return;
        }
      })();
    </script>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-G6K27V3P4S"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-G6K27V3P4S');
    </script>
    <style>
      body { font-family: "Yu Gothic UI","Hiragino Sans",sans-serif; background: #f8fafc; color: #1f2937; margin: 0; padding: 80px 20px; line-height: 1.8; }
      .box { max-width: 640px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 32px 28px; text-align: center; }
      h1 { font-size: 1.5rem; margin: 0 0 12px; color: #1e3a8a; }
      .code { display: inline-block; background: #eff6ff; color: #1e3a8a; padding: 2px 10px; border-radius: 999px; font-weight: 700; margin-bottom: 12px; font-size: 0.85rem; }
      ul { text-align: left; padding-left: 22px; margin: 16px 0 0; }
      ul a { color: #2563eb; text-decoration: none; }
      ul a:hover { text-decoration: underline; }
      .home { display: inline-block; margin-top: 20px; background: #2563eb; color: #fff; padding: 10px 24px; text-decoration: none; border-radius: 6px; font-weight: 700; }
    </style>
  </head>
  <body>
    <div class="box">
      <span class="code">404 Not Found</span>
      <h1>ページが見つかりません</h1>
      <p>お探しのページは移動・削除されたか、URL が間違っている可能性があります。</p>
      <ul>
${SITES.map((s) => `        <li><a href="/${s.id}/">${s.name}</a></li>`).join('\n')}
      </ul>
      <a class="home" href="/">study-apps.com トップへ</a>
    </div>
  </body>
</html>
`;
fs.writeFileSync(path.join(PORTAL_DIR, '404.html'), notFoundHtml);
console.log(`✅ Portal 404.html regenerated (${SITES.length} sites listed)`);

// ── 5b-2. 旧ルート直下URL（stats-pre1 がルート配信だった時代）の実ファイル転送ページ ──
//
// なぜ必要か（2026-08-28・ユーザー提供の GSC カバレッジで発覚）：
// 404.html のクライアントサイド `location.replace` はブラウザでは正しく動くが、
// **Googlebot が最初に受け取るのは HTTP 404** なので、検索エンジンから見ると何も解決していない。
// GSC「見つかりませんでした（404）」に 48ページが 2026/05/02 から 4か月横ばいで残り、
// 前回クロール日は全て 2026/06 ＝ 07-29 の修正以降 Google は一度もクロールしていなかった。
//
// GitHub Pages はサーバーサイドの 301 を返せないため、**実ファイルを置いて HTTP 200 を返し、
// canonical で正規URLを指す**のが唯一の方法。noindex は付けない（付けると canonical による
// 評価の移転が働かなくなる）。読者が来ても迷わないよう本文に移転案内とリンクを置く。
//
// ⚠️ 実在する37モジュールIDだけを対象にする。存在しないパスを 200 で返すのは soft-404 で
// かえって有害なので、対象外は 404.html のクライアントリダイレクトに任せる（そちらは残す）。
{
  const legacyRedirects = modules.map((m) => ({ id: m.id, title: m.title }));
  let written = 0;
  for (const { id, title } of legacyRedirects) {
    const dir = path.join(PORTAL_DIR, id);
    const canonical = `https://study-apps.com/stats-pre1/${id}/`;
    const html = `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="canonical" href="${canonical}" />
    <meta http-equiv="refresh" content="0; url=${canonical}" />
    <title>移転しました：${title}｜統計検定 準1級 学習リファレンス</title>
    <meta name="description" content="このページは ${canonical} へ移転しました。統計検定準1級の「${title}」の解説は移転先でご覧いただけます。" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <style>
      body{font-family:system-ui,-apple-system,"Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;
        line-height:1.8;max-width:640px;margin:0 auto;padding:48px 20px;color:#1f2937}
      a{color:#1d4ed8}
      .note{background:#f1f5f9;border-left:4px solid #94a3b8;padding:12px 16px;margin:24px 0}
    </style>
  </head>
  <body>
    <h1>ページが移転しました</h1>
    <p class="note">
      統計検定 準1級 学習リファレンスの「${title}」は、以下のURLへ移転しました。
    </p>
    <p><a href="${canonical}">${canonical}</a></p>
    <p>自動で移動しない場合は、上のリンクをクリックしてください。</p>
    <p><a href="/">study-apps.com のトップへ</a></p>
  </body>
</html>
`;
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html);
    written++;
  }
  console.log(`✅ Legacy root redirects written as real files (${written} module ids → /stats-pre1/<id>/)`);
}

// ── 5c. portal index.html のサイトカード + JSON-LD 自動更新 ──
const portalIndexPath = path.join(PORTAL_DIR, 'index.html');
if (fs.existsSync(portalIndexPath)) {
  let portalIndex = fs.readFileSync(portalIndexPath, 'utf-8');

  // カテゴリ定義（学習→情報→ゲームの3ブロック。順序は build-loop.md 凍結タスク4）
  // 🔒 並び順の規則（2026-09-12 ユーザー指摘「ポータルのサイトの並びがぐちゃぐちゃ」）
  //    **新しいサイトを配列の末尾に足さない**。下の小見出しが示す主題のかたまりの中へ入れる。
  //    かたまりの中は「入門→専門」「級の易しい順」「対象年齢の低い順」で並べる。
  const CATEGORIES: { label: string; ids: string[] }[] = [
    {
      label: '学習サイト',
      ids: [
        'stats-g3', 'stats-g2', 'stats-pre1',      // 統計検定（級の易しい順）
        'color-g3', 'color-uc',                     // 色彩検定
        'bizlaw-g3', 'mhm-g3',                      // 働くための法務・メンタルヘルス
        'eng-confusables',                          // 語学
      ],
    },
    {
      label: '情報サイト',
      ids: [
        'kameido-history', 'fukagawa-history', 'yanaka-history', 'oji-history', 'tsukuda-history',   // 東京の地域史
        'kofun-guide', 'butsuzo-guide', 'macedonia-info',          // 歴史と文化
        'sekki-guide', 'tide-guide',                               // 暮らしの中の自然の周期
        'monstera-info', 'gajumaru-info', 'sprout-info', 'beets-info', // 植物（観葉→育てて食べる）
        'chalk-lab', 'snowpark-guide',                             // ものと技術
      ],
    },
    {
      label: 'ゲーム',
      ids: ['densha_asobi', 'kuku-oukoku', 'todofuken-master', 'capital-quiz'],  // 対象年齢の低い順
    },
  ];
  const findSite = (id: string) => SITES.find((s) => s.id === id);
  const orderedSites = CATEGORIES.flatMap((c) => c.ids.map(findSite).filter((s): s is Site => !!s));
  const uncategorized = SITES.filter((s) => !orderedSites.includes(s));
  if (uncategorized.length) console.warn(`⚠️  未分類サイト（カテゴリ順に追加を）: ${uncategorized.map((s) => s.id).join(', ')}`);

  // JSON-LD ItemList: カテゴリ順（学習→情報→ゲーム）で position を再生成
  const jsonSites = [...orderedSites, ...uncategorized];
  const itemListJson = jsonSites.map((s, i) =>
    `            { "@type": "ListItem", "position": ${i + 1}, "name": "${s.shortName}", "url": "${BASE_URL}/${s.id}/" }`
  ).join(',\n');
  portalIndex = portalIndex.replace(
    /("itemListElement"\s*:\s*\[)[\s\S]*?(\s*\])/,
    `$1\n${itemListJson}$2`
  );
  // 3カテゴリになったので JSON-LD name と見出しから「学習」限定を外す（静的部・冪等）
  portalIndex = portalIndex.replace(/"name":\s*"study-apps\.com の学習サイト一覧"/, '"name": "study-apps.com のサイト一覧"');
  portalIndex = portalIndex.replace(/(<h2 id="sites-h">)学習サイト一覧(<span class="ja-sub">SITES<\/span><\/h2>)/, '$1サイト一覧$2');

  // サイトカード: 単一 .cards グリッド内に「カテゴリ見出し（全幅）＋そのカテゴリのカード」を3ブロック
  const renderCard = (s: Site) => `
            <article class="card">
              <span class="tag${s.tagModifier ? ' ' + s.tagModifier : ''}">${s.tag}</span>
              <h3>${s.name}</h3>
              <p class="meta">対象：${s.target}</p>
              <p class="desc">${s.desc}</p>
              <ul class="features">
${s.features.map(f => `                <li>${f}</li>`).join('\n')}
              </ul>
              <a class="open" href="/${s.id}/">サイトを開く</a>
            </article>`;
  const catHeading = (label: string, n: number) =>
    `\n            <h3 class="cat-heading" style="grid-column:1/-1;margin:26px 0 2px;padding-bottom:7px;border-bottom:2px solid #cbd5e1;font-size:1.12rem;color:#0f172a;letter-spacing:.02em;">${label} <span style="font-weight:400;color:#64748b;font-size:.78em;">${n}件</span></h3>`;
  const cardsHtml = CATEGORIES.map((c) => {
    const sites = c.ids.map(findSite).filter((s): s is Site => !!s);
    if (!sites.length) return ''; // 全部が非公開の分野は見出しも出さない
    return catHeading(c.label, sites.length) + '\n' + sites.map(renderCard).join('\n');
  }).filter(Boolean).join('\n');
  const cardsBlock = `<div class="cards">\n            <!-- AUTO_SITES_START -->${cardsHtml}\n            <!-- AUTO_SITES_END -->\n          </div>`;
  portalIndex = portalIndex.replace(
    /<div class="cards">[\s\S]*?<\/div>\s*<\/section>/,
    `${cardsBlock}\n        </section>`
  );

  // 使い方ガイド: <ol> ... </ol> の中身を SITES から自動生成
  const useCaseHtml = SITES.map((s) =>
    `              <li><strong>${s.useCaseLabel}</strong>：${s.useCaseDetail}</li>`
  ).join('\n');
  const useCaseBlock = `<ol>\n              <!-- AUTO_USECASE_START -->\n${useCaseHtml}\n              <!-- AUTO_USECASE_END -->\n            </ol>`;
  portalIndex = portalIndex.replace(
    /<div class="guide">\s*<ol>[\s\S]*?<\/ol>\s*<\/div>/,
    `<div class="guide">\n            ${useCaseBlock}\n          </div>`
  );

  fs.writeFileSync(portalIndexPath, portalIndex);
  console.log(`✅ Portal index.html regenerated (${SITES.length} site cards + JSON-LD + use cases)`);
} else {
  console.warn(`⚠️  ${portalIndexPath} not found, skipping index.html update`);
}

// ── 5e. portal about/index.html のサイト一覧自動更新 ──
const portalAboutPath = path.join(PORTAL_DIR, 'about', 'index.html');
if (fs.existsSync(portalAboutPath)) {
  let portalAbout = fs.readFileSync(portalAboutPath, 'utf-8');

  const aboutItemsHtml = SITES.map((s) =>
    `            <div class="item"><strong>${s.name}（/${s.id}/）</strong> — ${s.aboutDesc}</div>`
  ).join('\n');
  const aboutBlock = `<div class="grid">\n            <!-- AUTO_ABOUT_SITES_START -->\n${aboutItemsHtml}\n            <!-- AUTO_ABOUT_SITES_END -->\n          </div>`;

  portalAbout = portalAbout.replace(
    /<div class="grid">[\s\S]*?<\/div>(?=\s*<p>|\s*<h2>|\s*<\/article>)/,
    aboutBlock
  );

  fs.writeFileSync(portalAboutPath, portalAbout);
  console.log(`✅ Portal about/index.html regenerated (${SITES.length} sites)`);
} else {
  console.warn(`⚠️  ${portalAboutPath} not found, skipping about update`);
}

// ── 5d. portal sitemap/index.html のサブサイト一覧自動更新 ──
const portalSitemapPath = path.join(PORTAL_DIR, 'sitemap', 'index.html');
if (fs.existsSync(portalSitemapPath)) {
  let portalSitemap = fs.readFileSync(portalSitemapPath, 'utf-8');

  const sitemapGroupsHtml = SITES.map((s) => `
          <div class="group">
            <h3><a href="/${s.id}/">${s.name}</a></h3>
            <p class="meta">${s.sitemapMeta}</p>
            <ul>
${s.sitemapPages.map(p => `              <li><a href="/${s.id}/${p.subpath}">${p.label}</a></li>`).join('\n')}
            </ul>
          </div>`).join('\n');

  // <h2>学習サイト一覧</h2> 以降、</section> までの <div class="group"> を全て置換
  const groupsBlock = `<h2>学習サイト一覧</h2>\n          <!-- AUTO_SITEMAP_GROUPS_START -->${sitemapGroupsHtml}\n          <!-- AUTO_SITEMAP_GROUPS_END -->`;
  portalSitemap = portalSitemap.replace(
    /<h2>学習サイト一覧<\/h2>[\s\S]*?(<\/section>)/,
    `${groupsBlock}\n        $1`
  );

  fs.writeFileSync(portalSitemapPath, portalSitemap);
  console.log(`✅ Portal sitemap/index.html regenerated (${SITES.length} site groups)`);
} else {
  console.warn(`⚠️  ${portalSitemapPath} not found, skipping sitemap update`);
}

// ── 5b. ポータルの OGP 画像（12-09 監督。共有したときの画像が、ミラー時代の stats-pre1 の画像のまま残っていた） ──
// ポータルの見出しの青いグラデーションと同じ色で、ポータルの題と、扱う3つの分野、サイトの数を出す。サイトの数は SITES から数える
{
  const sharp = (await import('sharp')).default;
  const F = 'Yu Gothic UI,Yu Gothic,Hiragino Sans,Meiryo,Noto Sans CJK JP,sans-serif';
  const chips = HIDE ? ['3級', '2級', '準1級'] : ['資格試験の対策', '暮らしと健康の情報', '子ども向けの学習ゲーム'];
  const [title1, title2] = HIDE ? ['統計検定', '3級・2級・準1級の学習サイト'] : ['資格試験対策と学習支援', 'サイトのポータル'];
  const count = HIDE ? '無料・登録不要' : `${SITES.length}の無料サイト　初学者目線で「なぜ」を説明`;
  let x = 80;
  const chipSvg = chips.map((c) => {
    const w = 40 + c.length * 28;
    const out = `<rect x="${x}" y="402" width="${w}" height="54" rx="27" fill="#ffffff" fill-opacity="0.16"/><text x="${x + w / 2}" y="438" text-anchor="middle" font-family="${F}" font-size="26" font-weight="700" fill="#ffffff">${c}</text>`;
    x += w + 16;
    return out;
  }).join('');
  const portalOgp = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e40af"/><stop offset="0.55" stop-color="#2563eb"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="80" y="150" font-family="Arial,Helvetica,sans-serif" font-size="34" fill="#dbeafe">study-apps.com</text>
  <text x="80" y="250" font-family="${F}" font-size="64" font-weight="700" fill="#ffffff">${title1}</text>
  <text x="80" y="335" font-family="${F}" font-size="64" font-weight="700" fill="#ffffff">${title2}</text>
  ${chipSvg}
  <text x="80" y="560" font-family="${F}" font-size="30" fill="#dbeafe">${count}</text>
</svg>`;
  fs.writeFileSync(path.join(PORTAL_DIR, 'ogp.png'), await sharp(Buffer.from(portalOgp)).png().toBuffer());
  console.log(`✅ Portal ogp.png regenerated (${SITES.length} sites)`);
}

// ── 5f. 手書きの頁の文を、公開中／非公開に合わせる ──
applyHiddenEdits(PORTAL_DIR, HIDE);

// ── 6. git commit & push ─────────────────────────
if (OUT_DIR) {
  console.log(`✅ 書き出しだけで終了（commit・push なし）: ${OUT_DIR}`);
  process.exit(0);
}
console.log('--- Committing and pushing to wamu1225.github.io ---');

const statusOutput = execSync(`git -C "${PORTAL_DIR}" status --porcelain`, { encoding: 'utf-8' });
if (!statusOutput.trim()) {
  console.log('No changes to commit on portal repo. Skip push.');
} else {
  execSync(`git -C "${PORTAL_DIR}" add -A`, { stdio: 'inherit' });
  execSync(
    `git -C "${PORTAL_DIR}" commit -m "chore: sync portal (sitemap + ads.txt) from stats-pre1 (${today})"`,
    { stdio: 'inherit' }
  );
  execSync(`git -C "${PORTAL_DIR}" push origin main`, { stdio: 'inherit' });
  console.log('✅ Root domain (portal) deployed successfully!');
}
