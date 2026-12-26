/**
 * static-content.ts
 * prerender.ts と deploy-root.ts で共有する静的HTMLコンテンツ。
 * base: リンクのベースパス（stats-pre1側は'/stats-pre1', root側は''）
 */
import * as guide from '../src/data/examGuide';
import { jaDate, type Source } from '../src/data/sources';

// 学習サイト集への帯と、戻るリンクと、題。頁の骨組みはこれを使う
export function pageShell(base: string, title: string, body: string, opts: { home?: boolean; back?: [string, string] } = {}): string {
  const [backPath, backLabel] = opts.back ?? ['', 'ホームへ戻る'];
  return `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" class="content-body" style="font-family:sans-serif;line-height:1.8;max-width:860px;margin:0 auto;padding:24px 16px">
  ${opts.home ? '' : `<nav style="margin-bottom:16px"><a href="${base}/${backPath}" style="color:#2563eb;text-decoration:none">← ${backLabel}</a></nav>`}
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:16px">${title}</h1>
  ${body}
  <p style="font-size:0.8rem;color:#888;margin-top:24px;border-top:1px solid #eee;padding-top:12px">※本サイトは個人による学習支援サイトであり、統計質保証推進協会・日本統計学会の公式サイトではありません。</p>
</article>`;
}

export function buildGuideHtml(base: string, inline: (s: string) => string): string {
  // 本文は src/data/examGuide.ts（App の試験ガイドと共用）
  const h2 = (t: string) => `<h2 style="font-size:1.2rem;font-weight:700;margin:24px 0 8px">${t}</h2>`;
  const a = (href: string, label: string) => `<a href="${href}" style="color:#2563eb" target="_blank" rel="noopener noreferrer">${label}</a>`;
  return `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px"><a href="${base}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a></nav>
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:8px">試験ガイド</h1>
  <p style="color:#555;margin-bottom:24px">統計検定準1級の試験の概要、出題範囲、学習の進め方をまとめています。</p>
  ${h2('試験の概要')}
  <dl style="margin:0">${guide.overview.map((r) => `<dt style="color:#64748b;font-size:0.85rem;margin-top:8px">${r.label}</dt><dd style="margin:0;font-weight:700">${r.value}</dd>`).join('')}</dl>
  <p style="background:#f8fafc;border-radius:8px;padding:10px 14px;margin-top:12px">${guide.overviewTip}</p>
  <p style="color:#888;font-size:0.85rem">※ ${guide.CHECKED_AT}に${a(guide.OFFICIAL.apply, '統計検定公式サイトの試験要項')}で確認した内容です。受験料や試験形式は変わることがあるので、申し込み前に公式サイトで確かめてください。</p>
  ${h2('出題範囲')}
  ${guide.rangeParagraphs.map((p) => `<p style="color:#444">${p}</p>`).join('')}
  <p style="color:#666;font-size:0.9rem">範囲表：${a(guide.OFFICIAL.range2027, '2027年1月1日からの範囲表（PDF）')}、${a(guide.OFFICIAL.range2018, '2026年12月31日までの範囲表（PDF）')}</p>
  ${h2('学習時間の目安（合格者の体験記から）')}
  ${guide.studyTimeSummary.map((p) => `<p style="color:#444">${p}</p>`).join('')}
  <ul style="color:#444;padding-left:20px">${guide.studyTimeCases.map((c) => `<li><strong>${c.hours}</strong>：${c.who}（${a(c.href, c.source)}）</li>`).join('')}</ul>
  ${h2('学習の進め方')}
  <ol style="color:#444;padding-left:20px">${guide.phases.map((p) => `<li><strong>${p.title}：</strong>${p.body}</li>`).join('')}</ol>
  ${h2('本')}
  <ul style="color:#444;padding-left:20px">${guide.books.map((bk) => `<li><strong>${bk.title}</strong>（${bk.tag}）：${bk.desc}</li>`).join('')}</ul>
  ${h2('無料で使える学習の助け')}
  <ul style="color:#444;padding-left:20px">${guide.resources.map((r) => `<li><strong>${r.name}</strong>（${r.type}）：${r.desc}</li>`).join('')}</ul>
  ${h2('本番に向けて')}
  <ul style="color:#444;padding-left:20px">${guide.advice.map((x) => `<li><strong>${x.title}：</strong>${x.body}</li>`).join('')}</ul>
  <p style="color:#166534;background:#f0fdf4;border-radius:8px;padding:10px 14px">このサイトのモジュールは出題範囲に沿って並んでいます。各モジュールのクイズと章のまとめテストで、理解を確かめながら進めてください。</p>
  <section id="faq">${h2('よくある質問')}
  ${guide.faqs.map((f) => `<h3 style="font-size:1rem;font-weight:700;margin:16px 0 4px">${f.q}</h3><p style="color:#444;margin:0">${inline(f.a)}</p>`).join('')}</section>
  <p style="margin-top:16px"><a href="${base}/" style="color:#2563eb">← ホームへ戻る</a></p>
</article>`;
}

export function buildModuleSeoHtml(
  base: string,
  title: string,
  description: string,
  seoText: string,
  quizSnippet: string,
  prevLink: string,
  nextLink: string,
  updatedAt: string,
  sources: Source[] = []
): string {
  return `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:10px 16px;font-size:0.88rem;text-align:center;margin-bottom:16px;border-radius:6px;max-width:860px;margin-left:auto;margin-right:auto"><a href="https://study-apps.com/" style="color:#1e3a8a;text-decoration:none;font-weight:600">← study-apps.com 学習サイト集トップへ</a></div><article id="static-fallback" style="font-family:sans-serif;line-height:1.7;max-width:860px;margin:0 auto;padding:24px 16px">
  <nav style="margin-bottom:16px;display:flex;gap:12px;font-size:0.9rem">
    <a href="${base}/" style="color:#2563eb;text-decoration:none">← ホーム</a>
    ${prevLink}
    ${nextLink}
  </nav>
  <h1 style="font-size:1.6rem;font-weight:700;border-bottom:2px solid #2563eb;padding-bottom:8px;margin-bottom:12px">${title}</h1>
  <p style="color:#555;margin-bottom:20px;font-size:1.05rem">${description}</p>
  <div style="color:#333">${seoText}</div>
  ${sources.length ? `<section style="margin-top:28px"><h2 style="font-size:1.1rem;font-weight:700;color:#1e3a5f">出典</h2><ul style="padding-left:20px;color:#444;font-size:0.92rem">${sources.map(s => `<li style="margin-bottom:8px"><a href="${s.url}" style="color:#2563eb" target="_blank" rel="noopener noreferrer">${s.title}</a>（${s.publisher}、${jaDate(s.viewed)}閲覧）<br>${s.use}</li>`).join('')}</ul></section>` : ''}
  <p style="font-size:0.85rem;color:#666;text-align:right">最終更新：<time datetime="${updatedAt}">${jaDate(updatedAt)}</time></p>
  ${quizSnippet}
  <nav style="margin-top:32px;border-top:1px solid #ddd;padding-top:16px;display:flex;gap:12px;font-size:0.9rem;flex-wrap:wrap">
    <a href="${base}/" style="color:#2563eb;text-decoration:none">← ホームへ戻る</a>
    ${prevLink}
    ${nextLink}
  </nav>
  <nav style="margin-top:12px;display:flex;gap:14px;flex-wrap:wrap;font-size:0.82rem">
    <a href="${base}/practice/" style="color:#6b7280;text-decoration:none">演習・模試</a>
    <a href="${base}/test/" style="color:#6b7280;text-decoration:none">章のテスト</a>
    <a href="${base}/usecase/" style="color:#6b7280;text-decoration:none">使い分けガイド</a>
    <a href="${base}/guide/" style="color:#6b7280;text-decoration:none">試験ガイド</a>
    <a href="${base}/about/" style="color:#6b7280;text-decoration:none">サイトについて</a>
    <a href="${base}/privacy/" style="color:#6b7280;text-decoration:none">プライバシーポリシー</a>
  </nav>
  <p style="font-size:0.8rem;color:#888;margin-top:16px;border-top:1px solid #eee;padding-top:12px">※本サイトは個人による学習支援サイトであり、統計質保証推進協会・日本統計学会の公式サイトではありません。</p>
</article>`;
}
