/**
 * ポータルの手書きの頁の文を、公開中（full）と非公開（hidden）で差し替える。
 * 切り替えは portal-visibility.json の "hide"。deploy-root.ts から呼ぶ。
 *
 * どちら向きにも置き換えるので、hide を false に戻すと full の文に戻る。
 * full と hidden は、それぞれの頁の中で1か所だけに当たる長さで書く（片方がもう片方を含むときは full のほうを長くする）。
 * ポータルの頁の文を直したときは、ここの full（非公開の間なら hidden）も同じ文に直す。
 *
 * why: 'scope' = 非公開のサイトに触れる文、統計だけの入口と合わない文
 *      'fact'  = 事実と確かめられない文（消すだけ。代わりの文は足さない）
 *      'nav'   = リンクの抜け
 */
import * as fs from 'fs';
import * as path from 'path';

type Edit = { file: string; why: 'scope' | 'fact' | 'nav'; full: string; hidden: string };

const TITLE_FULL = 'study-apps.com｜資格試験対策と学習支援サイトのポータル';
const TITLE_HIDDEN = 'study-apps.com｜統計検定3級・2級・準1級の学習サイト';
const DESC_FULL = '資格試験対策、暮らしや健康に役立つ情報、子ども向け学習ゲームを集めた無料の学習支援ポータル。';
const DESC_HIDDEN = '統計検定3級・2級・準1級の出題範囲を、図と確認クイズで学べる無料の学習サイト。';
const ORGS_FULL = '一般社団法人 日本統計学会、大阪商工会議所、東京商工会議所など）';
const ORGS_HIDDEN = '一般社団法人 日本統計学会など）';

const INDEX = 'index.html';
const ABOUT = 'about/index.html';
const GUIDE = 'learning-guide/index.html';
const POLICY = 'editorial-policy/index.html';
const PRIVACY = 'privacy/index.html';
const TERMS = 'terms/index.html';
const FAQ = 'faq/index.html';
const SITEMAP = 'sitemap/index.html';

const EDITS: Edit[] = [
  // ── トップ：head ──
  { file: INDEX, why: 'scope', full: `<title>${TITLE_FULL}</title>`, hidden: `<title>${TITLE_HIDDEN}</title>` },
  { file: INDEX, why: 'scope', full: `<meta property="og:title" content="${TITLE_FULL}" />`, hidden: `<meta property="og:title" content="${TITLE_HIDDEN}" />` },
  { file: INDEX, why: 'scope', full: `<meta name="twitter:title" content="${TITLE_FULL}" />`, hidden: `<meta name="twitter:title" content="${TITLE_HIDDEN}" />` },
  {
    file: INDEX, why: 'scope',
    full: '<meta name="description" content="study-apps.com は、資格試験対策、暮らしや健康に役立つ情報、子ども向け学習ゲームを集めた、無料の学習支援ポータルです。「なぜそうなるか」を初学者目線で解説します。" />',
    hidden: '<meta name="description" content="統計検定3級・2級・準1級の学習サイトの入口です。出題範囲を図と確認クイズで学べます。準1級には、本番と同じ5肢選択と数値入力の計算問題と、90分の模試があります。無料・登録不要です。" />',
  },
  { file: INDEX, why: 'scope', full: `<meta property="og:description" content="${DESC_FULL}" />`, hidden: `<meta property="og:description" content="${DESC_HIDDEN}" />` },
  { file: INDEX, why: 'scope', full: `<meta name="twitter:description" content="${DESC_FULL}" />`, hidden: `<meta name="twitter:description" content="${DESC_HIDDEN}" />` },
  {
    file: INDEX, why: 'scope',
    full: '<meta name="keywords" content="資格試験,学習,無料,初学者,独学" />',
    hidden: '<meta name="keywords" content="統計検定,統計検定3級,統計検定2級,統計検定準1級,統計学" />',
  },
  { file: INDEX, why: 'scope', full: '"description": "資格試験対策と学習支援サイトの無料ポータル",', hidden: '"description": "統計検定3級・2級・準1級の無料の学習サイト",' },
  {
    file: INDEX, why: 'scope',
    full: '"description": "個人運営の学習支援サイト集。資格試験対策、暮らしや健康の情報、子ども向け学習ゲームを無料で公開。"',
    hidden: '"description": "個人運営の学習サイト。統計検定3級・2級・準1級の学習コンテンツを無料で公開。"',
  },
  // ── トップ：本文 ──
  { file: INDEX, why: 'scope', full: '<h1>資格試験対策と学習支援サイトのポータル</h1>', hidden: '<h1>統計検定3級・2級・準1級の学習サイト</h1>' },
  {
    file: INDEX, why: 'scope',
    full: '<p class="lead">資格試験対策、暮らしや健康に役立つ情報、子ども向け学習ゲーム——一人の運営者が「初学者目線で『なぜ』を説明する」という方針で作っているサイトを、ここから一覧できます。すべて無料・登録不要です。</p>',
    hidden: '<p class="lead">統計検定の出題範囲を、図と確認クイズで学べる3つのサイトの入口です。受ける級のサイトを選んで始められます。すべて無料・登録不要です。</p>',
  },
  {
    file: INDEX, why: 'fact',
    full: `<p>study-apps.com は、独学で何かを学ぼうとする人に「腑に落ちる説明」を提供することを目指して、個人で運営しているサイトの集約ポータルです。教科書には書かれていない「なぜそうなるか」「どこでつまずきやすいか」を、運営者自身が独学で苦労した経験をもとに制作・公開しています。</p>`,
    hidden: `<p>study-apps.com は、統計検定3級・2級・準1級の学習サイトをまとめた入口です。個人で運営しています。</p>`,
  },
  {
    file: INDEX, why: 'scope',
    full: '<p>同じ運営者が、対象読者の異なる複数のサイトを公開しています。資格試験対策の学習リファレンス、暮らしや健康に役立つ情報サイト、子ども向けのミニゲーム集など、目的に応じてサイトを選べる形にしています。各サイトの詳しい位置づけは下記「学習サイト一覧」と「使い方ガイド」をご覧ください。</p>',
    hidden: '<p>3級は高校レベル、2級は大学初年級レベル、準1級は大学院・実務レベルの統計学を扱います。各サイトの内容は、下の「サイト一覧」と「使い方ガイド」をご覧ください。</p>',
  },
  {
    file: INDEX, why: 'fact',
    full: `<span class="badge">進捗はブラウザに自動保存</span>
              <span class="badge">広告のみで運営</span>`,
    hidden: '<span class="badge">進捗はブラウザに自動保存</span>',
  },
  { file: INDEX, why: 'scope', full: '<h2 id="features-h">このサイト群の特徴<', hidden: '<h2 id="features-h">サイトの特徴<' },
  {
    file: INDEX, why: 'fact',
    full: 'という順番で説明します。初学者がつまずきやすい箇所を運営者の経験から潰しています。</p>',
    hidden: 'という順番で説明します。</p>',
  },
  {
    file: INDEX, why: 'fact',
    full: `            <div class="feature">
              <h3>共通の品質基準（A〜F フレームワーク）</h3>
              <p>全サイトで「正確性・明瞭さ・網羅性・実用性・到達度・継続性」の6軸で品質を内部評価し、不足があれば追記しています。学習サイトとしての一貫した水準を保つための独自運用です。</p>
            </div>
            <div class="feature">
              <h3>独学者目線</h3>
              <p>運営者自身が独学で資格に挑戦した経験をもとに、「教科書にあって調べないとわからない部分」を補完するスタンスで書いています。専門書の代わりではなく、専門書を読むための入口です。</p>
            </div>
            <div class="feature">
              <h3>完全無料・登録不要</h3>
              <p>すべてのコンテンツはアカウント登録なしで読めます。サイト運営は Google AdSense の広告収入のみで行われており、有料コースや教材販売は一切ありません。</p>`,
    hidden: `            <div class="feature">
              <h3>完全無料・登録不要</h3>
              <p>すべてのコンテンツはアカウント登録なしで読めます。有料コースや教材販売は一切ありません。</p>`,
  },
  {
    file: INDEX, why: 'fact',
    full: '<p>study-apps.com は、データ分析や社内の法務・労務に携わる中で、「もっと早くにここを教えてくれる教材があれば」と感じた経験を背景に、個人で運営している学習支援サイト集です。',
    hidden: '<p>study-apps.com は、個人で運営している学習支援サイト集です。',
  },

  // ── サイトについて ──
  {
    file: ABOUT, why: 'scope',
    full: 'を目指して、個人で運営している学習支援サイト群のポータルです。',
    hidden: 'を目指して、個人で運営している統計検定の学習サイトです。',
  },
  {
    file: ABOUT, why: 'scope',
    full: '<p>各サイトはそれぞれ独立した目的とターゲット読者を持っています。気になるテーマを選んで、その一つを腰を据えて読むのも、複数を行き来して使うのも自由です。</p>',
    hidden: '<p>3つのサイトは、対象の級が異なります。受ける級のサイトだけを使うことも、下の級に戻って確認することもできます。</p>',
  },
  { file: ABOUT, why: 'scope', full: '<p>サイトの種類によって扱う内容は異なりますが、共通して以下の方針で運営しています。</p>', hidden: '<p>以下の方針で運営しています。</p>' },
  {
    file: ABOUT, why: 'fact',
    full: `            <li><strong>正確性</strong>：一次資料（公式テキスト・条文・標準的な教科書）と照合してから書きます。</li>
            <li><strong>明瞭さ</strong>`,
    hidden: '            <li><strong>明瞭さ</strong>',
  },
  { file: ABOUT, why: 'scope', full: '<strong>網羅性（学習サイトの場合）</strong>', hidden: '<strong>網羅性</strong>' },
  { file: ABOUT, why: 'scope', full: '<strong>演習（学習サイトの場合）</strong>', hidden: '<strong>演習</strong>' },
  {
    file: ABOUT, why: 'fact',
    full: `          <h2>運営者の動機</h2>
          <p>運営者自身が、データ分析・社内法務・労務の現場や、日々の暮らしの中で「自分で調べ直したいけれど、信頼できる入口が見つからない」という経験を多く持ちます。同じ場所で詰まる人を一人でも減らしたい、という気持ちでこれらのサイトを作っています。</p>
          <p>サイト運営は Google AdSense の広告収入のみで賄っており、有料コンテンツ・教材販売・コンサルティングなどは一切行っていません。だからこそ「読者が読みたいものではなく、本当に必要なもの」を優先して書くことができます。</p>`,
    hidden: `          <h2>運営について</h2>
          <p>有料コンテンツ・教材販売・コンサルティングなどは一切行っていません。</p>`,
  },
  {
    file: ABOUT, why: 'nav',
    full: `          <a href="/">ホーム</a>
          <a href="/learning-guide/">学習の進め方</a>`,
    hidden: `          <a href="/">ホーム</a>
          <a href="/editorial-policy/">編集方針</a>
          <a href="/learning-guide/">学習の進め方</a>`,
  },

  // ── 学習の進め方 ──
  {
    file: GUIDE, why: 'fact',
    full: '合格までたどり着くための8章のガイドです。運営者自身が複数の検定試験を独学で取得した経験から、具体的なやり方を、できるだけ実用的な数字と事例で書きました。</p>',
    hidden: '合格までたどり着くための8章のガイドです。</p>',
  },
  { file: GUIDE, why: 'fact', full: '<p>独学が続かない人を観察していると、共通の理由がいくつかあります。「意志が弱い」', hidden: '<p>「意志が弱い」' },
  {
    file: GUIDE, why: 'scope',
    full: `<td>週10時間で6か月、または週15時間で4か月</td></tr>
              <tr><td>メンタルヘルスⅢ種</td><td>20〜30時間</td><td>週3時間で約2か月</td></tr>
              <tr><td>ビジネス実務法務3級</td><td>40〜60時間</td><td>週5時間で約2〜3か月</td></tr>`,
    hidden: '<td>週10時間で6か月、または週15時間で4か月</td></tr>',
  },
  { file: GUIDE, why: 'scope', full: '逆に数学・法律から遠ざかっている期間', hidden: '逆に数学から遠ざかっている期間' },
  {
    file: GUIDE, why: 'fact',
    full: '15分単位を3〜4個積み上げる前提で組むのが現実的です。本サイトの各モジュールは1モジュール約15〜25分で読み切れるよう調整しています。</p>',
    hidden: '15分単位を3〜4個積み上げる前提で組むのが現実的です。</p>',
  },
  {
    file: GUIDE, why: 'fact',
    full: '<p>このガイドは、運営者自身が複数の検定試験を独学で取り組んだ経験と、本サイト群を作る過程で考えてきたことをまとめたものです。すべての人に',
    hidden: '<p>すべての人に',
  },

  // ── 編集方針 ──
  {
    file: POLICY, why: 'scope',
    full: '<p>study-apps.com は、資格試験の対策や、暮らしの中で気になったことを調べるための、個人運営の情報サイト群です。',
    hidden: '<p>study-apps.com は、統計検定3級・2級・準1級の対策のための、個人運営の学習サイトです。',
  },
  {
    // 統計3サイトの頁に「参考にした情報源」の欄は無い（2026-12-26 に本番の全頁で確認）
    file: POLICY, why: 'fact',
    full: '信頼できる情報源にあたって事実を確認します。確認に使った情報源は、各記事の「参考にした情報源」に記載しています。</li>',
    hidden: '信頼できる情報源にあたって事実を確認します。</li>',
  },
  {
    file: POLICY, why: 'fact',
    full: `<li>情報源の文章をそのまま写すことはしません。内容を理解したうえで、自分の言葉で書き直しています。</li>
            <li>健康や安全に関わる内容では、効果を断定せず、判断が必要な場面では公的機関や専門家への相談を案内します。</li>`,
    hidden: '<li>情報源の文章をそのまま写すことはしません。</li>',
  },
  { file: POLICY, why: 'fact', full: '仕組みや違いは、自分で作った図や表で補っています。', hidden: '仕組みや違いは、図や表で補っています。' },
  {
    // 2級・3級の頁に最終更新の日付は無い（同上）
    file: POLICY, why: 'fact',
    full: '確認した年や時点をあわせて示すようにしています。各記事には最終更新の日付を表示しています。誤りに',
    hidden: '確認した年や時点をあわせて示すようにしています。誤りに',
  },
  {
    // 訂正の4件はどれも非公開のサイトのもの
    file: POLICY, why: 'scope',
    full: `          <h2>訂正履歴</h2>
          <p>公開後に事実の誤りが見つかり、確認のうえ修正したものを記録しています（表現の調整や見出しの変更などは含みません）。</p>
          <ul>
            <li><strong>2026年7月26日</strong>：メンタルヘルスマネジメント検定Ⅲ種サイトで、ストレスモデルの名称を誤って記載していた箇所を修正しました。要求度とコントロールの2要素からなる「JDCモデル」と、これにサポートを加えた3要素の「JDCSモデル」を混同していたため、それぞれを区別して記載し直しました。</li>
            <li><strong>2026年7月26日</strong>：ビジネス実務法務検定3級サイトで、「会社更生法」を「会社更正法」と誤記していた箇所（22か所）を修正しました。</li>
            <li><strong>2026年7月26日</strong>：ビジネス実務法務検定3級サイトで、民法566条（種類・品質に関する契約不適合の通知義務）の適用範囲について、数量や権利の不適合にも及ぶかのように読める記載を、条文どおり種類・品質のみに限定する記載へ修正しました。</li>
            <li><strong>2026年8月3日</strong>：マケドニア史サイトで、現代マケドニアに関する記事内の首都スコピエの位置についての記載を修正しました。</li>
          </ul>

          <h2>運営者について</h2>`,
    hidden: '          <h2>運営者について</h2>',
  },
  {
    file: POLICY, why: 'fact',
    full: '<p>このサイトは個人（wamu）が運営しています。自分が知りたかったテーマについて、信頼できる情報源を確認しながら記事にまとめ、同じことを知りたい方が使える形で公開しています。',
    hidden: '<p>このサイトは個人（wamu）が運営しています。',
  },

  // ── プライバシーポリシー・利用規約 ──
  {
    file: PRIVACY, why: 'scope',
    full: '個人運営による無料の学習支援サイト群です。各種資格試験対策コンテンツおよび学習支援コンテンツを提供しています。',
    hidden: '個人運営による無料の学習サイトです。統計検定3級・2級・準1級の学習コンテンツを提供しています。',
  },
  { file: PRIVACY, why: 'scope', full: ORGS_FULL, hidden: ORGS_HIDDEN },
  {
    file: TERMS, why: 'scope',
    full: '運営者が個人として提供する無料の学習支援サイト群です。各種資格試験対策コンテンツおよび学習支援コンテンツを提供しています。',
    hidden: '運営者が個人として提供する無料の学習サイトです。統計検定3級・2級・準1級の学習コンテンツを提供しています。',
  },
  { file: TERMS, why: 'scope', full: ORGS_FULL, hidden: ORGS_HIDDEN },

  // ── よくある質問（JSON-LD と本文の両方） ──
  {
    file: FAQ, why: 'fact',
    full: 'アカウント登録・有料プラン・教材販売は一切ありません。サイト運営は Google AdSense の広告収入のみで賄っています。"',
    hidden: 'アカウント登録・有料プラン・教材販売は一切ありません。"',
  },
  {
    file: FAQ, why: 'scope',
    full: '"text": "サイトによります。PWA対応のサイトは一度オンラインで開いたあとオフラインでも利用できます。学習サイトはオンライン前提の設計ですが、いったん',
    hidden: '"text": "オンライン前提の設計ですが、いったん',
  },
  { file: FAQ, why: 'scope', full: ORGS_FULL, hidden: ORGS_HIDDEN },
  {
    file: FAQ, why: 'fact',
    full: '<p class="lead">study-apps.com に寄せられる質問と、お問い合わせフォーム経由でいただいた質問を、ジャンル別にまとめました。具体的な',
    hidden: '<p class="lead">具体的な',
  },
  {
    file: FAQ, why: 'fact',
    full: 'サイト運営は Google AdSense の広告収入のみで賄われており、利用者が課金を求められることはありません。',
    hidden: '利用者が課金を求められることはありません。',
  },
  {
    file: FAQ, why: 'scope',
    full: '<p class="a">サイトによります。PWA（Progressive Web App）対応のサイトは、一度オンラインで開いたあとオフラインでも利用できます。スマートフォンで「ホーム画面に追加」しておくと、アプリのように起動できます。それ以外のサイトはオンライン前提の設計ですが、',
    hidden: '<p class="a">オンライン前提の設計ですが、',
  },
  {
    file: FAQ, why: 'fact',
    full: '本サイトはそれらを受験した個人運営者が「自分の学習ノートを整理して公開している」立場の補助教材です。',
    hidden: '本サイトは補助教材です。',
  },

  // ── 読者向けサイトマップ ──
  {
    file: SITEMAP, why: 'scope',
    full: '学習サイト一覧（統計検定準1級・2級・3級、メンタルヘルスマネジメント検定Ⅲ種、ビジネス実務法務検定3級、でんしゃあそび）と各種ページの一覧。',
    hidden: '学習サイト一覧（統計検定準1級・2級・3級）と各種ページの一覧。',
  },
  {
    file: SITEMAP, why: 'nav',
    full: `              <li><a href="/about/">サイトについて</a></li>
              <li><a href="/learning-guide/">学習の進め方ガイド</a></li>`,
    hidden: `              <li><a href="/about/">サイトについて</a></li>
              <li><a href="/editorial-policy/">編集方針</a></li>
              <li><a href="/learning-guide/">学習の進め方ガイド</a></li>`,
  },
  {
    file: SITEMAP, why: 'nav',
    full: `          <a href="/about/">サイトについて</a>
          <a href="/learning-guide/">学習の進め方</a>`,
    hidden: `          <a href="/about/">サイトについて</a>
          <a href="/editorial-policy/">編集方針</a>
          <a href="/learning-guide/">学習の進め方</a>`,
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
