// stats-app/src/App.tsx
import { covQuadrantsFigure, partialCorrFigure } from './data/corrFigures';
import { cdfPdfFigure } from './data/distFigures';
import { SHAPE_FIGS } from './data/shapeFigures';
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './App.css';
import { modules } from './data/modules';
import { moduleSources, jaDate } from './data/sources';
import { chapterNames, chapterColors, isRefresherChapter, sameTrack, chapterOrder, chapterJa, chapterEn } from './data/chapters';
import { glossary } from './data/glossary';
import { InteractiveGraph } from './components/InteractiveGraph';
import { CoverageSim, SdCoverageSim } from './components/CoverageSim';
import { MathDisplay } from './components/MathDisplay';
import { Quiz, PASS_RATE } from './components/Quiz';
import { recordAnswer, loadLog, dueIds, todayStr } from './utils/memory';
import { TermText } from './components/TermGlossary';
import { DistributionSelector } from './components/DistributionSelector';
import { ModuleSidebar } from './components/ModuleSidebar';
import { ExamGuide } from './components/ExamGuide';
import { Practice } from './components/Practice';
import { FormulaCards, type FormulaCard } from './components/FormulaCards';
import { Plan } from './components/Plan';
import { loadPlan, buildPlan, costsFor, planOrder, type PlanModule } from './utils/plan';
import { GENERATORS } from './data/practice/generators';
import { dueTypes } from './utils/practiceDue';
import { NormalTable, TTable, Chi2Table, FTable } from './components/StatTables';
import { MixedQuiz, type MixedItem } from './components/MixedQuiz';
import { shuffle } from './utils/shuffle';
import { sitePath, spaClick } from './utils/spaLink';
import { buildUsecaseHtml } from './data/usecaseGuide';
import { ChevronLeft, Book, LayoutDashboard, ArrowRight, Search as SearchIcon, X, Lightbulb, Target, ArrowDown, Dumbbell, Trash2, FileText, Shuffle, Sigma, ChevronUp, ListOrdered, Sun, Moon, RotateCcw, PlayCircle, Timer, Table2, CalendarDays, MoreHorizontal, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


const PROGRESS_KEY = 'stats-pre1-progress';
const THEME_KEY = 'stats-pre1-theme';

function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch { return 'light'; }
}
function saveTheme(t: 'light' | 'dark') {
  try { localStorage.setItem(THEME_KEY, t); } catch { /* noop */ }
}

interface ProgressEntry { score: number; total: number; completedAt: string; }
type Progress = Record<string, ProgressEntry>;

function loadProgress(): Progress {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch { return {}; }
}
function saveProgress(p: Progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

const CHAPTER_TEST_KEY = 'stats-pre1-chapter-tests-v4';  // 17章に再編（2026-11-25・上限を超えた5章を分割）したため v4（v3 は11章）
const CHAPTER_TEST_SIZE = 10;
const RANDOM_QUIZ_SIZE = 20;
type ChapterBest = Record<string, { score: number; total: number; completedAt: string }>;
function loadChapterBest(): ChapterBest {
  try { return JSON.parse(localStorage.getItem(CHAPTER_TEST_KEY) || '{}'); } catch { return {}; }
}
function saveChapterBest(b: ChapterBest) {
  try { localStorage.setItem(CHAPTER_TEST_KEY, JSON.stringify(b)); } catch { /* noop */ }
}

// 章のまとめテスト：各モジュールから最低1問、残りは章の全問からランダム（モジュールが偏らないように）
function drawChapterTest(ch: number): MixedItem[] {
  const mods = modules.filter(m => m.chapter === ch);
  const item = (m: typeof modules[0], q: typeof modules[0]['quiz'][0]): MixedItem => ({ q, moduleId: m.id, moduleTitle: m.title });
  const first = shuffle(mods).slice(0, CHAPTER_TEST_SIZE).map(m => item(m, m.quiz[Math.floor(Math.random() * m.quiz.length)]));
  const used = new Set(first.map(x => x.q));
  const rest = shuffle(mods.flatMap(m => m.quiz.filter(q => !used.has(q)).map(q => item(m, q))))
    .slice(0, Math.max(0, CHAPTER_TEST_SIZE - first.length));
  return shuffle([...first, ...rest]);
}

// 全範囲クイズ：違うモジュールから1問ずつ、計20問
function drawRandomQuiz(): MixedItem[] {
  return shuffle(modules).slice(0, RANDOM_QUIZ_SIZE)
    .map(m => ({ q: m.quiz[Math.floor(Math.random() * m.quiz.length)], moduleId: m.id, moduleTitle: m.title }));
}

// 問題IDから問題とモジュールを引く（今日の復習で使う）
const QUESTION_INDEX: Record<string, MixedItem> = {};
for (const m of modules) for (const q of m.quiz) QUESTION_INDEX[q.id] = { q, moduleId: m.id, moduleTitle: m.title };
// 公式カード：解いたことのあるモジュールの主要公式から、期日の来たカードと、新しいカードを1日5枚まで
const FORMULA_INDEX: Record<string, FormulaCard> = {};
for (const m of modules) (m.keyFormulas ?? []).forEach((f, i) => { const id = `f:${m.id}:${i}`; FORMULA_INDEX[id] = { id, mod: m.id, label: f.label, formula: f.formula, moduleTitle: m.title, isNew: false }; });
const NEW_CARDS_PER_DAY = 5;
function drawFormulaCards(progressIds: string[]): FormulaCard[] {
  const log = loadLog();
  const due = dueIds(log).filter(id => FORMULA_INDEX[id]).map(id => FORMULA_INDEX[id]);
  const fresh = Object.values(FORMULA_INDEX).filter(c => progressIds.includes(c.mod) && !log[c.id]).slice(0, NEW_CARDS_PER_DAY).map(c => ({ ...c, isNew: true }));
  return [...due, ...fresh];
}
const REVIEW_SIZE = 20;
function drawReview(): MixedItem[] {
  return dueIds().map(id => QUESTION_INDEX[id]).filter(Boolean).slice(0, REVIEW_SIZE);
}
const passed = (p?: { score: number; total: number }) => !!p && p.score >= Math.ceil(p.total * PASS_RATE);
// 本文で参照している前のモジュール（理解度チェックで合格に届かなかったときに勧める）。後ろの方で参照しているものほど直接の前提なので、近い順に並べる
const PREREQS: Record<string, { id: string; title: string }[]> = Object.fromEntries(modules.map((m, k) => {
  const seen = new Set<string>();
  for (const x of m.content.matchAll(/\/stats-pre1\/([\w.-]+)\//g)) seen.add(x[1]);
  const prev = modules.slice(0, k).filter(p => seen.has(p.id)).reverse().map(p => ({ id: p.id, title: p.title }));
  return [m.id, prev];
}));
// 全体の地図の4つの段階（上の段階が下の段階の土台）
const SECONDARY_VIEWS: string[] = ['glossary', 'cheatsheet', 'tables', 'randomquiz', 'guide', 'usecase'];
const CH_STAGES: { name: string; note: string; chapters: number[] }[] = [
    { name: '1. 確率と分布', note: '2級の内容を深める土台', chapters: [1, 2, 3, 4, 5] },
  { name: '2. 推定と検定', note: 'データから母集団を推し量る', chapters: [6, 7, 8, 9, 10] },
  { name: '3. モデル', note: '回帰で関係を表し、モデルを選ぶ', chapters: [11, 12] },
  { name: '4. 多変量と応用', note: '試験の後半に出る発展的な手法', chapters: [13, 14, 15, 16, 17] },
  { name: '付録. 数学の補習', note: '統計のページの式変形で止まったときに戻る章', chapters: [0] },
];
// 付録（数学の補習）は、確認テストで数学の問題を間違えたときだけ、そのページへ最初にリンクする統計のページの直前に入れる
const PLAN_MODULES: PlanModule[] = modules.map(m => {
  const refresher = isRefresherChapter(m.chapter);
  const before = refresher ? modules.find(o => !isRefresherChapter(o.chapter) && o.content.includes(`/${m.id}/`))?.id : undefined;
  return { id: m.id, title: m.title, chapter: m.chapter, chars: m.content.length, hasPractice: GENERATORS.some(g => g.moduleId === m.id), quiz: m.quiz, refresher, before };
});

// 「🔍 **見出し**」の行から「🔍/」の行までを「参考」ブロックに分ける（scripts/prerender.ts の splitAsides と同じ規則）。
// 読まなくても先へ進める補足（導出の計算など）を、本文と見た目で区別して折りたたむ
type ContentSeg = { aside: false; body: string } | { aside: true; title: string; body: string };
function splitAsides(text: string): ContentSeg[] {
  const segs: ContentSeg[] = [];
  let buf: string[] = [];
  let open: { title: string; lines: string[] } | null = null;
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!open && t.startsWith('🔍 ')) {
      if (buf.length) segs.push({ aside: false, body: buf.join('\n') });
      buf = [];
      open = { title: t.slice(3).replace(/\*\*/g, '').trim(), lines: [] };
    } else if (open && t === '🔍/') {
      segs.push({ aside: true, title: open.title, body: open.lines.join('\n') });
      open = null;
    } else if (open) open.lines.push(line);
    else buf.push(line);
  }
  if (open) segs.push({ aside: true, title: open.title, body: open.lines.join('\n') });
  if (buf.length) segs.push({ aside: false, body: buf.join('\n') });
  return segs;
}


type View = 'dashboard' | 'glossary' | 'cheatsheet' | 'randomquiz' | 'chaptertest' | 'privacy' | 'about' | 'guide' | 'usecase' | 'review' | 'practice' | 'tables' | 'plan';

function App() {
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [view, setView] = useState<View>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [moreOpen, setMoreOpen] = useState(false);
  // 章ごとの一覧は、開いた章だけを見せる（初めは次に学ぶ章）
  const [openChapters, setOpenChapters] = useState<Set<number> | null>(null);
  const [, setQuizCompleted] = useState(false);
  const [progress, setProgress] = useState<Progress>(loadProgress);
  const [theme, setTheme] = useState<'light' | 'dark'>(loadTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);

  // まとめテスト・全範囲クイズ（開くたびに nonce を変えて出題をやり直す）
  const [quizNonce, setQuizNonce] = useState(0);
  const [testChapter, setTestChapter] = useState<number | null>(null);
  const [chapterBest, setChapterBest] = useState<ChapterBest>(loadChapterBest);
  // 問題ごとの記録（utils/memory）が変わったら数え直すための目印
  const [logTick, setLogTick] = useState(0);
  const answerMixed = useCallback((qid: string, moduleId: string, ok: boolean) => { recordAnswer(qid, moduleId, ok); setLogTick(t => t + 1); }, []);
  const dueCount = useMemo(() => { void logTick; void view; void activeModuleId; return dueIds().length; }, [logTick, view, activeModuleId]);
  const dueTypeIds = useMemo(() => { void view; return dueTypes().filter(g => GENERATORS.some(x => x.id === g)); }, [view]);
  const solidCount = useMemo(() => { void logTick; void view; return Object.values(loadLog()).filter(r => r.box >= 3).length; }, [logTick, view]);
  const [planTick, setPlanTick] = useState(0);
  // 公式カードは復習を開いた時点で決める（答えるたびに並びが変わらないように）
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const reviewCards = useMemo(() => (view === 'review' ? drawFormulaCards(Object.keys(progress)) : []), [quizNonce, view]);
  // 計画があれば、今日の分と遅れ（予定日を過ぎて合格していないモジュール）
  const planToday = useMemo(() => {
    void planTick;
    const pl = loadPlan();
    if (!pl) return null;
    const built = buildPlan(pl, costsFor(planOrder(PLAN_MODULES, pl.math ?? []), pl.known));
    const t = todayStr();
    const behind = built.days.filter(d => d.date < t && d.kind === 'study').flatMap(d => d.modules).filter(id => !passed(progress[id]));
    const todays = (built.days.find(d => d.date === t)?.modules ?? []).filter(id => !passed(progress[id]));
    const first = behind[0] ?? todays[0] ?? null;
    return { first, behind: behind.length, todays: todays.length };
  }, [planTick, progress]);
  const nextToStudy = useMemo(() => modules.find(m => !isRefresherChapter(m.chapter) && !passed(progress[m.id])) ?? null, [progress]);
  const chapterOpen = (ch: number) => !!searchQuery || (openChapters ? openChapters.has(ch) : ch === (nextToStudy?.chapter ?? 1));
  const setChapter = (ch: number, open: boolean) => setOpenChapters(prev => {
    const next = new Set(prev ?? [nextToStudy?.chapter ?? 1]);
    if (open) next.add(ch); else next.delete(ch);
    return next;
  });

  const finishChapterTest = useCallback((ch: number, score: number, total: number) => {
    const cur = loadChapterBest();
    const prev = cur[ch];
    if (prev && prev.score / prev.total >= score / total) return;
    const next = { ...cur, [ch]: { score, total, completedAt: new Date().toLocaleDateString('ja-JP') } };
    saveChapterBest(next);
    setChapterBest(next);
  }, []);

  const updateModuleId = useCallback((id: string | null) => {
    // pathnameの変更とHistory APIの活用
    const basePath = window.location.pathname.startsWith('/stats-pre1/') ? '/stats-pre1' : '';
    const newPath = id ? `${basePath}/${id}/` : `${basePath}/`;
    window.history.pushState(null, '', newPath);
    
    if (!id) {
      setActiveModuleId(null);
      setView('dashboard');
    } else {
      setActiveModuleId(id);
      setView('dashboard');
    }
    setQuizCompleted(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const switchView = useCallback((newView: View) => {
    setActiveModuleId(null);
    setView(newView);
    const basePath = window.location.pathname.startsWith('/stats-pre1/') ? '/stats-pre1' : '';
    const newPath = newView === 'dashboard' ? `${basePath}/` : `${basePath}/${newView}/`;
    window.history.pushState(null, '', newPath);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const startRandomQuiz = useCallback(() => {
    setQuizNonce(n => n + 1);
    switchView('randomquiz');
  }, [switchView]);

  // 演習場をある型から開く（モジュールの末尾から）。URL に ?type= を残し、再読み込みでも同じ型から始める
  const [practiceType, setPracticeType] = useState<string | undefined>(() => new URLSearchParams(window.location.search).get('type') ?? undefined);
  const openPractice = useCallback((gid?: string) => {
    setPracticeType(gid);
    switchView('practice');
    if (gid) window.history.replaceState(null, '', `${window.location.pathname}?type=${gid}`);
  }, [switchView]);

  const startReview = useCallback(() => {
    setQuizNonce(n => n + 1);
    switchView('review');
  }, [switchView]);

  const openChapterTest = useCallback((ch: number) => {
    setActiveModuleId(null);
    setTestChapter(ch);
    setView('chaptertest');
    setQuizNonce(n => n + 1);
    const basePath = window.location.pathname.startsWith('/stats-pre1/') ? '/stats-pre1' : '';
    window.history.pushState(null, '', `${basePath}/chapter-${ch}-test/`);
    document.title = `${chapterJa(ch)}のまとめテスト（${chapterNames[ch]}） | 統計検定 準1級`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleQuizComplete = useCallback((moduleId: string, score: number, total: number) => {
    setQuizCompleted(true);
    const cur = loadProgress();
    const prev = cur[moduleId];
    // 点は最高点を残す（12-04。前は最新で上書きしていた）
    if (prev && prev.score / prev.total >= score / total) { setProgress(cur); return; }
    const entry: ProgressEntry = { score, total, completedAt: new Date().toLocaleDateString('ja-JP') };
    const next = { ...cur, [moduleId]: entry };
    saveProgress(next);
    setProgress(next);
  }, []);

  useEffect(() => {
    const handlePath = () => {
      const segments = window.location.pathname.split('/').filter(Boolean);
      const lastSegment = segments[segments.length - 1];
      
      const isCustomView = ['glossary', 'cheatsheet', 'privacy', 'about', 'guide', 'usecase', 'randomquiz', 'review', 'practice', 'tables', 'plan'].includes(lastSegment || '');
      const testMatch = (lastSegment || '').match(/^chapter-(\d+)-test$/);
      // 演習の型ごとのページ（/practice/<型>/）は、演習場をその型で開く
      const practiceType = segments[segments.length - 2] === 'practice' && GENERATORS.some(g => g.id === lastSegment) ? lastSegment : null;

      if (practiceType) {
        setActiveModuleId(null);
        setPracticeType(practiceType);
        setView('practice');
        document.title = `${GENERATORS.find(g => g.id === practiceType)!.title}の例題と解き方 | 統計検定 準1級`;
      } else if (testMatch && chapterNames[Number(testMatch[1])]) {
        const ch = Number(testMatch[1]);
        setActiveModuleId(null);
        setTestChapter(ch);
        setView('chaptertest');
        document.title = `${chapterJa(ch)}のまとめテスト（${chapterNames[ch]}） | 統計検定 準1級`;
      } else if (isCustomView) {
        setView(lastSegment as View);
        setActiveModuleId(null);
        if (lastSegment === 'privacy') document.title = 'プライバシーポリシー | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'about') document.title = 'サイトについて | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'guide') document.title = '試験ガイド | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'usecase') document.title = '検定・分布の使い分けガイド | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'randomquiz') document.title = '全範囲クイズ | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'review') document.title = '今日の復習 | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'plan') document.title = '学習計画 | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'practice') document.title = '本番形式の演習・模試 | 統計検定 準1級 学習リファレンス';
        else if (lastSegment === 'tables') document.title = '統計数値表（正規・t・χ²・F 分布表） | 統計検定 準1級 学習リファレンス';
      } else if (lastSegment && lastSegment !== 'stats-pre1') {
        const found = modules.find(m => m.id === lastSegment);
        if (found) {
          setActiveModuleId(found.id);
          setView('dashboard');
          document.title = `${found.title} | 統計検定 準1級`;
        } else {
          setActiveModuleId(null);
          setView('dashboard');
        }
      } else {
        setActiveModuleId(null);
        setView('dashboard');
        document.title = '統計検定 準1級 学習リファレンス';
      }
    };
    handlePath();
    window.addEventListener('popstate', handlePath);
    return () => window.removeEventListener('popstate', handlePath);
  }, []);

  const parseInlineContent = useCallback((text: string): React.ReactNode => {
    function parseInline(t: string): React.ReactNode {
      const regex = /(\$\$[\s\S]*?\$\$|\$[\s\S]*?\$|\*\*[\s\S]*?\*\*|\[\[term:.*?\]\][\s\S]*?\[\[\/term\]\]|\[\[translate:.*?\]\][\s\S]*?\[\[\/translate\]\]|\[\[darts\]\]|\[\[practical:.*?\]\][\s\S]*?\[\[\/practical\]\]|\[\[think:.*?\]\][\s\S]*?\[\[\/think\]\]|\[\[conjugate\]\]|\[\[hierarchy\]\]|\[\[venn-inclusion\]\]|\[\[venn-conditional\]\]|\[\[total-probability\]\]|\[\[ci-coverage\]\]|\[\[cov-quadrants\]\]|\[\[cdf-pdf\]\]|\[\[f-[a-z0-9-]+\]\]|\[\[resid-steps\]\]|\[\[power-curve\]\]|\[\[markov-chain\]\]|\[\[logistic-sigmoid\]\]|\[\[interactive:.*?\]\]|\[\[regularization-card\]\]|\[\[pvalue-table\]\]|\[\[anova-table\]\]|\[\[type-error-table\]\]|\[\[confusion-matrix\]\]|\[\[pca-vs-fa-table\]\]|\[\[conjugate-table\]\]|\[[^\]\n]+\]\([^)\n]+\))/g;
      const parts = t.split(regex);
      return (
        <>
          {parts.map((part, i) => {
            if (!part) return null;
            const key = `inline-${i}`;
            if (part.startsWith('$$') && part.endsWith('$$')) return <MathDisplay key={key} formula={part.slice(2, -2)} block={true} />;
            if (part.startsWith('$') && part.endsWith('$')) return <MathDisplay key={key} formula={part.slice(1, -1)} wrap />;
            if (part.startsWith('**') && part.endsWith('**')) return <strong key={key}>{parseInline(part.slice(2, -2))}</strong>;
            // [ラベル](URL) — 主に study-apps.com 内の姉妹サイトへ渡すための記法。
            // サイト内の移動は [[term:]] とモジュールナビが担うため、ここでは
            // preventDefault せずブラウザに通常遷移させる（SPA ルータに渡さない）。
            {
              const link = part.match(/^\[([^\]\n]+)\]\(([^)\n]+)\)$/);
              if (link) {
                const [, label, url] = link;
                const external = /^https?:\/\//.test(url);
                return <a key={key} href={url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{parseInline(label)}</a>;
              }
            }
            if (part.startsWith('[[term:')) {
              const idMatch = part.match(/\[\[term:(.*?)\]\]/);
              const contentMatch = part.match(/\]\]([\s\S]*?)\[\[\/term\]\]/);
              if (idMatch && contentMatch) return <TermText key={key} termId={idMatch[1]} onNavigate={updateModuleId} renderMath={parseInline}>{contentMatch[1]}</TermText>;
            }
            if (part.startsWith('[[translate:')) {
              const transMatch = part.match(/\[\[translate:(.*?)\]\]/);
              const contentMatch = part.match(/\]\]([\s\S]*?)\[\[\/translate\]\]/);
              if (transMatch && contentMatch) return <span key={key} className="formula-wrapper">{parseInline(contentMatch[1])}<span className="formula-translation">{transMatch[1]}</span></span>;
            }
            if (part === '[[darts]]') return (
              <div key={key} className="darts-container">
                <div className="dart-target"><Target size={32} color="#22c55e" className="target-svg" /><div className="dart-label">不偏性あり</div><div className="dart-desc">中心が真値を射抜いている</div></div>
                <div className="dart-target"><Target size={32} color="#3b82f6" className="target-svg" /><div className="dart-label">一致性あり</div><div className="dart-desc">n増で一点に集中する</div></div>
              </div>
            );
            if (part === '[[conjugate]]') return (
              <div key={key} className="conjugate-card">
                <div className="pair-row">
                  <div className="dist-box"><strong>二項分布</strong><br/><small>成功確率 p</small></div>
                  <div className="update-arrow"><ArrowRight size={16}/><span>共役</span></div>
                  <div className="dist-box"><strong>ベータ分布</strong><br/><small>形状 α, β</small></div>
                </div>
                <div className="update-arrow" style={{ margin: '8px 0' }}><ArrowDown size={16}/><span>更新</span></div>
                <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 800 }}>α' = α + 成功数 , β' = β + 失敗数</div>
              </div>
            );
            if (part === '[[hierarchy]]') return (
              <div key={key} className="matryoshka-container">
                <div className="shell shell-outer"><span className="shell-label">集団の差 (学校)</span>
                  <div className="shell shell-mid"><span className="shell-label">個人の差 (クラス)</span><div className="shell shell-inner">データ</div></div>
                </div>
              </div>
            );
            if (part === '[[venn-inclusion]]') return (
              <figure key={key} className="venn-figure">
                <svg viewBox="0 0 340 200" role="img" aria-label="包除原理のベン図：A と B の重なりを一度だけ引く" className="venn-svg">
                  <circle cx="132" cy="92" r="78" fill="#4338ca" fillOpacity={0.22} stroke="#4338ca" strokeWidth={1.5} />
                  <circle cx="208" cy="92" r="78" fill="#d97706" fillOpacity={0.22} stroke="#d97706" strokeWidth={1.5} />
                  <text x="94" y="99" textAnchor="middle" fontSize={22} fontWeight={700} fill="#3730a3">A</text>
                  <text x="246" y="99" textAnchor="middle" fontSize={22} fontWeight={700} fill="#b45309">B</text>
                  <text x="170" y="99" textAnchor="middle" fontSize={13} fontWeight={700} fill="#1f2937">A∩B</text>
                </svg>
                <figcaption className="venn-caption">
                  和事象 A∪B は、重なり A∩B を一度だけ引く：P(A∪B) = P(A) + P(B) − P(A∩B)。単純に足すと、重なり部分を二重に数えてしまうため。
                </figcaption>
              </figure>
            );
            if (part === '[[venn-conditional]]') return (
              <figure key={key} className="venn-figure">
                <svg viewBox="0 0 340 200" role="img" aria-label="条件付き確率：A が起きた世界の中での B の割合" className="venn-svg">
                  <rect x="6" y="6" width="328" height="188" rx="8" fill="#f3f4f6" stroke="#d1d5db" strokeWidth={1} />
                  <text x="20" y="26" fontSize={12} fill="#6b7280">Ω</text>
                  <circle cx="140" cy="104" r="68" fill="#4338ca" fillOpacity={0.16} stroke="#4338ca" strokeWidth={3} />
                  <circle cx="205" cy="104" r="68" fill="#d97706" fillOpacity={0.16} stroke="#d97706" strokeWidth={1.2} />
                  <text x="104" y="110" textAnchor="middle" fontSize={22} fontWeight={700} fill="#3730a3">A</text>
                  <text x="242" y="110" textAnchor="middle" fontSize={20} fontWeight={700} fill="#b45309">B</text>
                  <text x="172" y="110" textAnchor="middle" fontSize={12} fontWeight={700} fill="#1f2937">A∩B</text>
                </svg>
                <figcaption className="venn-caption">
                  条件付き確率 P(B∣A) = P(A∩B) / P(A)。A が起きたとわかった時点で、考える世界は A の中（太線）だけ。その中で B にも入っている割合が P(B∣A)。
                </figcaption>
              </figure>
            );
            if (part === '[[total-probability]]') return (
              <figure key={key} className="venn-figure">
                <svg viewBox="0 0 360 200" role="img" aria-label="全確率の定理：原因 B1 B2 B3 ごとの寄与を足す" className="venn-svg">
                  <rect x="10" y="22" width="340" height="150" fill="#ffffff" stroke="#9ca3af" strokeWidth={1} />
                  <line x1="158" y1="22" x2="158" y2="172" stroke="#9ca3af" strokeWidth={1} />
                  <line x1="262" y1="22" x2="262" y2="172" stroke="#9ca3af" strokeWidth={1} />
                  <rect x="10" y="120" width="148" height="52" fill="#4338ca" fillOpacity={0.3} />
                  <rect x="158" y="92" width="104" height="80" fill="#4338ca" fillOpacity={0.3} />
                  <rect x="262" y="146" width="88" height="26" fill="#4338ca" fillOpacity={0.3} />
                  <text x="84" y="40" textAnchor="middle" fontSize={13} fontWeight={700} fill="#374151">B₁</text>
                  <text x="210" y="40" textAnchor="middle" fontSize={13} fontWeight={700} fill="#374151">B₂</text>
                  <text x="306" y="40" textAnchor="middle" fontSize={13} fontWeight={700} fill="#374151">B₃</text>
                  <text x="84" y="150" textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#312e81">A∩B₁</text>
                  <text x="210" y="136" textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#312e81">A∩B₂</text>
                  <text x="306" y="162" textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#312e81">A∩B₃</text>
                </svg>
                <figcaption className="venn-caption">
                  全確率の定理 P(A) = Σ P(A∣Bᵢ)·P(Bᵢ)。全体 Ω を排反な原因 B₁,B₂,B₃ … に分け、各原因の中で A が起きる量（青）を足し合わせると P(A) になる。列の幅が P(Bᵢ)、青い高さが P(A∣Bᵢ) のイメージ。
                </figcaption>
              </figure>
            );
            if (/^\[\[f-[a-z0-9-]+\]\]$/.test(part) && SHAPE_FIGS[part.slice(2, -2)]) return <div key={key} dangerouslySetInnerHTML={{ __html: SHAPE_FIGS[part.slice(2, -2)]() }} />;
            if (part === '[[cdf-pdf]]') return <div key={key} dangerouslySetInnerHTML={{ __html: cdfPdfFigure() }} />;
            if (part === '[[cov-quadrants]]') return <div key={key} dangerouslySetInnerHTML={{ __html: covQuadrantsFigure() }} />;
            if (part === '[[resid-steps]]') return <div key={key} dangerouslySetInnerHTML={{ __html: partialCorrFigure() }} />;
            if (part === '[[ci-coverage]]') {
              const trueX = 182;
              const intervals: [number, number][] = [
                [150, 214], [138, 202], [160, 226], [148, 210], [134, 198],
                [168, 230], [120, 168], [156, 220], [142, 206], [164, 228],
                [130, 194], [152, 216], [146, 208], [170, 232], [136, 200],
                [158, 222], [144, 204], [162, 226], [140, 202], [154, 218],
              ];
              return (
                <figure key={key} className="venn-figure">
                  <svg viewBox="0 0 360 220" role="img" aria-label="信頼区間の被覆：別々の標本から作った95%信頼区間と、固定された真の値θ。約95%が真値をまたぐ" className="venn-svg ci-svg">
                    <line x1={trueX} y1={22} x2={trueX} y2={210} stroke="#dc2626" strokeWidth={1.5} strokeDasharray="4 3" />
                    <text x={trueX} y={15} textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#b91c1c">θ（真の値・固定）</text>
                    {intervals.map(([lo, hi], idx) => {
                      const y = 30 + idx * 9;
                      const covers = lo <= trueX && trueX <= hi;
                      const color = covers ? '#4338ca' : '#dc2626';
                      const cx = (lo + hi) / 2;
                      return (
                        <g key={idx}>
                          <line x1={lo} y1={y} x2={hi} y2={y} stroke={color} strokeWidth={2} />
                          <line x1={lo} y1={y - 3} x2={lo} y2={y + 3} stroke={color} strokeWidth={2} />
                          <line x1={hi} y1={y - 3} x2={hi} y2={y + 3} stroke={color} strokeWidth={2} />
                          <circle cx={cx} cy={y} r={1.7} fill={color} />
                        </g>
                      );
                    })}
                  </svg>
                  <figcaption className="venn-caption">
                    各横線は、別々の標本から作った95%信頼区間（中央の点が標本平均 x̄）。真の値 θ は1つに決まっていて動かない（赤い縦線）。標本ごとに区間のほうが左右に揺れる。この手順をくり返すと約95%の区間が θ をまたぐ（青）が、たまに外す（赤）。「95%」はこの手順の長期的な成功率であって、ある1つの区間に θ が入る確率ではない。
                  </figcaption>
                </figure>
              );
            }
            if (part === '[[power-curve]]') {
              const base = 190, A = 120, sig = 34, mu0 = 150, mu1 = 235, c = 206;
              const g = (x: number, mu: number) => base - A * Math.exp(-0.5 * ((x - mu) / sig) ** 2);
              const curve = (mu: number, a: number, b: number) => {
                let s = '';
                for (let x = a; x <= b; x += 3) s += `${x},${g(x, mu).toFixed(1)} `;
                return s.trim();
              };
              const fillArea = (mu: number, a: number, b: number) => {
                let s = `${a},${base} `;
                for (let x = a; x <= b; x += 3) s += `${x},${g(x, mu).toFixed(1)} `;
                return s + `${b},${base}`;
              };
              return (
                <figure key={key} className="venn-figure">
                  <svg viewBox="0 0 420 214" role="img" aria-label="検定の2分布図：H0とH1の重なりに第1種の過誤α・第2種の過誤β・検出力1−βを示す" className="venn-svg ci-svg">
                    <line x1={48} y1={base} x2={372} y2={base} stroke="#9ca3af" strokeWidth={1} />
                    <polygon points={fillArea(mu1, c, 360)} fill="#16a34a" fillOpacity={0.16} />
                    <polygon points={fillArea(mu1, 140, c)} fill="#6b7280" fillOpacity={0.3} />
                    <polygon points={fillArea(mu0, c, 290)} fill="#dc2626" fillOpacity={0.32} />
                    <polyline points={curve(mu0, 52, 300)} fill="none" stroke="#4338ca" strokeWidth={2} />
                    <polyline points={curve(mu1, 130, 360)} fill="none" stroke="#0f766e" strokeWidth={2} />
                    <line x1={c} y1={52} x2={c} y2={base} stroke="#111827" strokeWidth={1.2} strokeDasharray="4 3" />
                    <text x={mu0} y={base + 15} textAnchor="middle" fontSize={14.7} fill="#3730a3">μ<tspan baselineShift="-2.5" fontSize={11}>0</tspan></text>
                    <text x={mu1} y={base + 15} textAnchor="middle" fontSize={14.7} fill="#0f766e">μ₁</text>
                    <text x={c} y={48} textAnchor="middle" fontSize={14.7} fill="#111827">境界 c</text>
                    <text x={mu0} y={64} textAnchor="middle" fontSize={14.7} fontWeight={700} fill="#3730a3">H<tspan baselineShift="-2.5" fontSize={11}>0</tspan> 真</text>
                    <text x={mu1} y={64} textAnchor="middle" fontSize={14.7} fontWeight={700} fill="#0f766e">H₁ 真</text>
                    <text x={224} y={183} textAnchor="middle" fontSize={14.7} fontWeight={700} fill="#991b1b">α</text>
                    <text x={189} y={170} textAnchor="middle" fontSize={14.7} fontWeight={700} fill="#374151">β</text>
                    <text x={262} y={150} textAnchor="middle" fontSize={14.7} fontWeight={700} fill="#166534">1−β</text>
                  </svg>
                  <figcaption className="venn-caption">
                    左の山は差がない（H₀ が真）ときの検定統計量の分布、右の山は差がある（H₁ が真）ときの分布。境界 c より右に出たら H₀ を棄却する。α（赤）＝H₀ が真なのに棄却してしまう第1種の過誤、β（灰）＝H₁ が真なのに見逃す第2種の過誤、1−β（緑）＝検出力。境界 c を左へ動かすと α は増え β は減る（トレードオフ）。標本数 n を増やすと両方の山が細くなって重なりが減り、α を保ったまま検出力を上げられる。
                  </figcaption>
                </figure>
              );
            }
            if (part === '[[markov-chain]]') return (
              <figure key={key} className="venn-figure">
                <svg viewBox="0 0 360 200" role="img" aria-label="マルコフ連鎖の状態遷移図：晴れと雨の2状態と推移確率" className="venn-svg ci-svg">
                  <defs>
                    <marker id="mkArrow" markerUnits="userSpaceOnUse" markerWidth={10} markerHeight={10} refX={7} refY={4} orient="auto">
                      <path d="M0,0 L8,4 L0,8 Z" fill="#475569" />
                    </marker>
                  </defs>
                  <path d="M139,93 Q180,55 221,93" fill="none" stroke="#475569" strokeWidth={1.6} markerEnd="url(#mkArrow)" />
                  <path d="M221,127 Q180,165 139,127" fill="none" stroke="#475569" strokeWidth={1.6} markerEnd="url(#mkArrow)" />
                  <path d="M78,98 C40,80 40,140 78,122" fill="none" stroke="#475569" strokeWidth={1.6} markerEnd="url(#mkArrow)" />
                  <path d="M282,98 C320,80 320,140 282,122" fill="none" stroke="#475569" strokeWidth={1.6} markerEnd="url(#mkArrow)" />
                  <circle cx={110} cy={110} r={34} fill="#fef3c7" stroke="#d97706" strokeWidth={2} />
                  <circle cx={250} cy={110} r={34} fill="#dbeafe" stroke="#2563eb" strokeWidth={2} />
                  <text x={110} y={117} textAnchor="middle" fontSize={20} fontWeight={700} fill="#b45309">晴</text>
                  <text x={250} y={117} textAnchor="middle" fontSize={20} fontWeight={700} fill="#1d4ed8">雨</text>
                  <text x={180} y={50} textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#334155">0.2</text>
                  <text x={180} y={181} textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#334155">0.4</text>
                  <text x={33} y={114} textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#b45309">0.8</text>
                  <text x={327} y={114} textAnchor="middle" fontSize={12.6} fontWeight={700} fill="#1d4ed8">0.6</text>
                </svg>
                <figcaption className="venn-caption">
                  行列 P の1行目（晴れから出る矢印）が 0.8 と 0.2、2行目（雨から出る矢印）が 0.4 と 0.6 で、どちらも足すと1です。
                </figcaption>
              </figure>
            );
            if (part === '[[logistic-sigmoid]]') {
              const x0 = 44, x1 = 332, yTop = 30, yBot = 182;
              const px = (eta: number) => x0 + ((eta + 6) / 12) * (x1 - x0);
              const py = (p: number) => yBot - p * (yBot - yTop);
              const sig = (eta: number) => 1 / (1 + Math.exp(-eta));
              let scurve = '';
              for (let e = -6; e <= 6.0001; e += 0.25) scurve += `${px(e).toFixed(1)},${py(sig(e)).toFixed(1)} `;
              return (
                <figure key={key} className="venn-figure">
                  <svg viewBox="0 0 360 220" role="img" aria-label="ロジスティック回帰のシグモイド曲線：線形予測子に対し確率が0と1の間に収まる" className="venn-svg ci-svg">
                    <line x1={x0} y1={py(1)} x2={x1} y2={py(1)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                    <line x1={x0} y1={py(0)} x2={x1} y2={py(0)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                    <line x1={x0} y1={yTop - 6} x2={x0} y2={yBot + 6} stroke="#9ca3af" strokeWidth={1} />
                    <line x1={px(-6)} y1={py(0.5 + 0.11 * -6)} x2={px(6)} y2={py(0.5 + 0.11 * 6)} stroke="#9ca3af" strokeWidth={1.5} strokeDasharray="5 3" />
                    <polyline points={scurve.trim()} fill="none" stroke="#0f766e" strokeWidth={2.4} />
                    <circle cx={px(0)} cy={py(0.5)} r={2.8} fill="#0f766e" />
                    <text x={x0 - 6} y={py(1) + 4} textAnchor="end" fontSize={12.6} fill="#6b7280">1</text>
                    <text x={x0 - 6} y={py(0) + 4} textAnchor="end" fontSize={12.6} fill="#6b7280">0</text>
                    <text x={px(0) + 7} y={py(0.5) - 6} textAnchor="start" fontSize={12.6} fontWeight={700} fill="#0f766e">p=0.5</text>
                    <text x={x1} y={yBot + 20} textAnchor="end" fontSize={12.6} fill="#6b7280">β<tspan baselineShift="-2.5" fontSize={11}>0</tspan>+β·x（線形予測子）</text>
                    <text x={x0 - 4} y={yTop - 12} textAnchor="start" fontSize={12.6} fill="#6b7280">確率 p</text>
                  </svg>
                  <figcaption className="venn-caption">
                    ロジスティック回帰のシグモイド関数 p = 1 / (1 + e^−(β₀+β·x))。線形予測子（横軸）がどれだけ大きく・小さくなっても、確率（縦軸）は必ず0と1の間に収まる。確率をそのまま直線で当てはめると（灰の破線）0を下回り1を超えてしまうのに対し、シグモイドはなめらかに0↔1を結ぶ。中央 β₀+β·x = 0 で p = 0.5、そこで傾きが最も急になる。
                  </figcaption>
                </figure>
              );
            }
            if (part === '[[interactive:coverage]]') return <CoverageSim key={key} />;
            if (part === '[[interactive:coverage-s]]') return <SdCoverageSim key={key} />;
            if (part.startsWith('[[interactive:')) {
              const typeMatch = part.match(/\[\[interactive:(.*?)\]\]/);
              if (typeMatch) {
                const type = typeMatch[1] as 'normal' | 't' | 'chi2' | 'f' | 'pca' | 'regression' | 'logistic' | 'mcmc' | 'gibbs' | 'update' | 'overfit' | 'outlier' | 'multico';
                return <InteractiveGraph key={key} type={type} renderContent={parseInline} />;
              }
            }
            if (part === '[[pvalue-table]]') return (
              <div key={key} style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ background: '#fef2f2', color: '#991b1b', padding: '0.6rem 0.75rem', border: '1px solid #fecaca', textAlign: 'left', fontWeight: 800 }}>❌ 間違った解釈</th>
                      <th style={{ background: '#f0fdf4', color: '#166534', padding: '0.6rem 0.75rem', border: '1px solid #bbf7d0', textAlign: 'left', fontWeight: 800 }}>✅ 正しい解釈</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', verticalAlign: 'top' }}>「帰無仮説が正しい確率が3%」</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', verticalAlign: 'top' }}>「帰無仮説が正しいと仮定したとき、この結果が偶然起きる確率が3%」</td>
                    </tr>
                    <tr style={{ background: 'var(--bg-warm)' }}>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', verticalAlign: 'top' }}>「P=0.03は効果が大きいことを示す」</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', verticalAlign: 'top' }}>P値はサンプルサイズに影響される。効果の大きさは<strong>効果量</strong>（コーエンの d など）で測る</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
            if (part === '[[anova-table]]') return (
              <div key={key} style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'left', fontWeight: 800 }}>グループ</th>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'left', fontWeight: 800 }}>10日間の売上例</th>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'left', fontWeight: 800 }}>10日間の平均</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>煮玉子</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>52, 48, 55, 51, 49, 50, 54, 47, 51, 53</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>51万円</td>
                    </tr>
                    <tr style={{ background: 'var(--bg-warm)' }}>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>チャーシュー</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>58, 61, 57, 60, 59, 60, 57, 61, 58, 59</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700, color: '#1d4ed8' }}>59万円</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>メンマ</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>50, 52, 48, 51, 49, 50, 48, 52, 49, 51</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>50万円</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
            if (part === '[[type-error-table]]') return (
              <div key={key} style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ background: 'var(--bg-warm)', padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'left', fontWeight: 800 }}></th>
                      <th style={{ background: '#f0fdf4', color: '#166534', padding: '0.6rem 0.75rem', border: '1px solid #bbf7d0', textAlign: 'left', fontWeight: 800 }}>H₀ が真（本当は差なし）</th>
                      <th style={{ background: '#fef2f2', color: '#991b1b', padding: '0.6rem 0.75rem', border: '1px solid #fecaca', textAlign: 'left', fontWeight: 800 }}>H₀ が偽（本当は差あり）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>棄却（差ありと判断）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#fef2f2', color: '#991b1b', fontWeight: 700 }}>第1種の過誤 α（冤罪）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#f0fdf4', color: '#166534' }}>正解 ✓</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>棄却しない（差があるとは言えない）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#f0fdf4', color: '#166534' }}>正解 ✓</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#fef2f2', color: '#991b1b', fontWeight: 700 }}>第2種の過誤 β（見逃し）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
            if (part === '[[confusion-matrix]]') return (
              <div key={key} style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ background: 'var(--bg-warm)', padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'left', fontWeight: 800 }}></th>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'left', fontWeight: 800 }}>予測: スパム</th>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'left', fontWeight: 800 }}>予測: 正常</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>実際: スパム</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#f0fdf4', color: '#166534', fontWeight: 700 }}>正解（TP）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#fef2f2', color: '#991b1b' }}>見逃し（FN）</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>実際: 正常</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#fef2f2', color: '#991b1b' }}>誤検知（FP）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', background: '#f0fdf4', color: '#166534', fontWeight: 700 }}>正解（TN）</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
            if (part === '[[pca-vs-fa-table]]') return (
              <div key={key} style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ background: 'var(--bg-warm)', padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'left', fontWeight: 800 }}></th>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'center', fontWeight: 800 }}>主成分分析（PCA）</th>
                      <th style={{ background: '#fdf4ff', color: '#7e22ce', padding: '0.6rem 0.75rem', border: '1px solid #e9d5ff', textAlign: 'center', fontWeight: 800 }}>因子分析</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>目的</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'center' }}>データの次元圧縮・要約</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'center' }}>潜在因子の発見</td>
                    </tr>
                    <tr style={{ background: 'var(--bg-warm)' }}>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>方向性</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'center' }}>観測変数 → 主成分</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'center' }}>因子 → 観測変数（因果的解釈）</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>扱う分散</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'center' }}>ノイズを含む「全分散」</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', textAlign: 'center' }}>共通性（共分散部分）だけ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
            if (part === '[[conjugate-table]]') return (
              <div key={key} style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ background: '#eff6ff', color: '#1d4ed8', padding: '0.6rem 0.75rem', border: '1px solid #bfdbfe', textAlign: 'left', fontWeight: 800 }}>尤度</th>
                      <th style={{ background: '#fdf4ff', color: '#7e22ce', padding: '0.6rem 0.75rem', border: '1px solid #e9d5ff', textAlign: 'left', fontWeight: 800 }}>共役事前分布</th>
                      <th style={{ background: '#f0fdf4', color: '#166534', padding: '0.6rem 0.75rem', border: '1px solid #bbf7d0', textAlign: 'left', fontWeight: 800 }}>事後分布</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>二項分布（成功/失敗）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>ベータ分布</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>ベータ分布</td>
                    </tr>
                    <tr style={{ background: 'var(--bg-warm)' }}>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>ポアソン分布（回数）</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)' }}>ガンマ分布</td>
                      <td style={{ padding: '0.6rem 0.75rem', border: '1px solid var(--border)', fontWeight: 700 }}>ガンマ分布</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            );
            if (part === '[[regularization-card]]') return (
              <div key={key} className="reg-card-container">
                <div className="reg-side lasso">
                  <div className="reg-header"><Trash2 size={20}/> <strong>Lasso (L1)</strong></div>
                  <div className="reg-metaphor">「断捨離」</div>
                  <ul className="reg-list">
                    <li>不要な係数を **完全に 0** にする</li>
                    <li>**変数選択** の機能がある</li>
                    <li>スパースな解を得やすい</li>
                  </ul>
                </div>
                <div className="reg-side ridge">
                  <div className="reg-header"><Dumbbell size={20}/> <strong>Ridge (L2)</strong></div>
                  <div className="reg-metaphor">「シェイプアップ」</div>
                  <ul className="reg-list">
                    <li>係数を **全体的に縮小** する</li>
                    <li>完全に 0 にはならない</li>
                    <li>マルチコに強く安定する</li>
                  </ul>
                </div>
              </div>
            );
            if (part.startsWith('[[think:')) {
              const q = part.match(/\[\[think:(.*?)\]\]/), a = part.match(/\]\]([\s\S]*?)\[\[\/think\]\]/);
              if (q && a) return <div key={key} className="column-think"><div className="column-think-q">{parseInline(q[1])}</div><details><summary>答えを見る</summary><div className="column-think-a">{parseInline(a[1])}</div></details></div>;
            }
            if (part.startsWith('[[practical:')) {
              const titleMatch = part.match(/\[\[practical:(.*?)\]\]/);
              const contentMatch = part.match(/\]\]([\s\S]*?)\[\[\/practical\]\]/);
              if (titleMatch && contentMatch) return <div key={key} className="column-practical"><div className="column-title"><Lightbulb size={16} /> 実務Tips: {titleMatch[1]}</div><div style={{ fontSize: '0.85rem' }}>{parseInline(contentMatch[1])}</div></div>;
            }
            return <span key={key} style={{ whiteSpace: 'pre-wrap' }}>{part}</span>;
          })}
        </>
      );
    }
    return parseInline(text);
  }, [updateModuleId]);

  const parsePlain = useCallback((text: string): React.ReactNode => {
    if (!text) return null;
    const lines = text.split('\n');
    const result: React.ReactNode[] = [];
    let currentList: React.ReactNode[] = [];
    let currentOL: React.ReactNode[] = [];
    let tableLines: string[] = [];
    let h2Counter = 0;
    const flushList = (key: string) => {
      if (currentList.length > 0) {
        result.push(<ul key={`list-${key}`}>{currentList}</ul>);
        currentList = [];
      }
      if (currentOL.length > 0) {
        result.push(<ol key={`ol-${key}`}>{currentOL}</ol>);
        currentOL = [];
      }
    };
    const flushTable = (key: string) => {
      if (tableLines.length < 2) { tableLines = []; return; }
      const rows = tableLines.map(r =>
        r.split('|').slice(1, -1).map(cell => cell.trim())
      );
      const isSep = (r: string[]) => r.every(c => /^[-:]+$/.test(c));
      const headerRow = rows[0];
      const dataRows = rows.slice(1).filter(r => !isSep(r));
      result.push(
        <div key={`table-${key}`} className="content-table-wrap">
          <table className="content-table">
            <thead>
              <tr>{headerRow.map((cell, ci) => <th key={ci}>{parseInlineContent(cell)}</th>)}</tr>
            </thead>
            <tbody>
              {dataRows.map((row, ri) => (
                <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{parseInlineContent(cell)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableLines = [];
    };
    lines.forEach((line, lineIdx) => {
      const trimmedLine = line.trim();
      const key = `line-${lineIdx}`;
      if (trimmedLine.startsWith('|')) {
        flushList(key);
        tableLines.push(trimmedLine);
        return;
      }
      if (tableLines.length > 0) { flushTable(key); }
      if (trimmedLine.startsWith('#### ')) { flushList(key); result.push(<h4 key={key} className="content-h4">{parseInlineContent(trimmedLine.slice(5))}</h4>); return; }
      if (trimmedLine.startsWith('### ')) { flushList(key); result.push(<h3 key={key} className="content-h3">{parseInlineContent(trimmedLine.slice(4))}</h3>); return; }
      if (trimmedLine.startsWith('## ')) { flushList(key); const sectionId = `section-${h2Counter++}`; result.push(<h2 key={key} id={sectionId} className="content-h2">{parseInlineContent(trimmedLine.slice(3))}</h2>); return; }
      if (trimmedLine.startsWith('---')) { flushList(key); result.push(<hr key={key} className="content-hr" />); return; }
      if (trimmedLine.startsWith('- ')) { if (currentOL.length > 0) { result.push(<ol key={`ol-${key}`}>{currentOL}</ol>); currentOL = []; } currentList.push(<li key={`li-${lineIdx}`}>{parseInlineContent(trimmedLine.slice(2))}</li>); return; }
      const olMatch = trimmedLine.match(/^(\d+)\. (.*)$/);
      if (olMatch) { if (currentList.length > 0) { result.push(<ul key={`list-${key}`}>{currentList}</ul>); currentList = []; } currentOL.push(<li key={`oli-${lineIdx}`}>{parseInlineContent(olMatch[2])}</li>); return; }
      if (trimmedLine === '') { flushList(key); return; }
      flushList(key);
      // 💡 と 🎯 と ⚠️ で始まる行を視覚的なコールアウトに
      if (trimmedLine.startsWith('💡 ')) {
        result.push(<p key={key} className="content-p callout-tip">{parseInlineContent(trimmedLine.slice(2))}</p>);
        return;
      }
      if (trimmedLine.startsWith('🎯 ')) {
        result.push(<p key={key} className="content-p callout-target">{parseInlineContent(trimmedLine.slice(2))}</p>);
        return;
      }
      if (trimmedLine.startsWith('⚠️ ')) {
        result.push(<p key={key} className="content-p callout-warning">{parseInlineContent(trimmedLine.slice(3))}</p>);
        return;
      }
      result.push(<p key={key} className="content-p">{parseInlineContent(line)}</p>);
    });
    flushTable('final');
    flushList('final');
    return <>{result}</>;
  }, [parseInlineContent]);

  const parseContent = useCallback((text: string): React.ReactNode => {
    if (!text) return null;
    if (!text.includes('🔍 ')) return parsePlain(text);
    return (
      <>
        {splitAsides(text).map((s, i) => s.aside ? (
          <details key={`aside-${i}`} className="callout-aside">
            <summary>
              <span className="aside-tag">参考</span>
              <span className="aside-title">{parseInlineContent(s.title)}</span>
              <span className="aside-note">読まなくても先へ進めます</span>
            </summary>
            <div className="aside-body">{parsePlain(s.body)}</div>
          </details>
        ) : <React.Fragment key={`seg-${i}`}>{parsePlain(s.body)}</React.Fragment>)}
      </>
    );
  }, [parsePlain, parseInlineContent]);

  const filteredModules = useMemo(() => {
    const base = !searchQuery ? modules : modules.filter(m =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    // 章順にソート（同一章内は配列の元順序を維持＝stable sort）
    return [...base].sort((a, b) => chapterOrder.indexOf(a.chapter) - chapterOrder.indexOf(b.chapter));
  }, [searchQuery]);

  const activeModule = useMemo(() => modules.find(m => m.id === activeModuleId), [activeModuleId]);
  const lastInChapter = useMemo(() => {
    if (!activeModule) return false;
    // 1モジュールだけの章（第0章の新設中）は、まとめテストがこのページのクイズの並べ替えになるので出さない
    if (modules.filter(m => m.chapter === activeModule.chapter).length < 2) return false;
    return !modules.some((m, i) => m.chapter === activeModule.chapter && i > modules.indexOf(activeModule));
  }, [activeModule]);
  const nextModule = useMemo(() => {
    if (!activeModuleId) return null;
    const idx = modules.findIndex(m => m.id === activeModuleId);
    return idx >= 0 && idx < modules.length - 1 && sameTrack(modules[idx].chapter, modules[idx + 1].chapter) ? modules[idx + 1] : null;
  }, [activeModuleId]);
  const prevModule = useMemo(() => {
    if (!activeModuleId) return null;
    const idx = modules.findIndex(m => m.id === activeModuleId);
    return idx > 0 && sameTrack(modules[idx].chapter, modules[idx - 1].chapter) ? modules[idx - 1] : null;
  }, [activeModuleId]);
  const findModulesByTerm = useCallback((termId: string) => modules.filter(m => m.content.includes(`[[term:${termId}]]`)), []);

  // モジュール目次（h2 見出しを抽出）
  const tocItems = useMemo(() => {
    if (!activeModule) return [];
    const items: { id: string; text: string }[] = [];
    let counter = 0;
    for (const line of activeModule.content.split('\n')) {
      const trimmed = line.trim();
      if (trimmed.startsWith('## ') && !trimmed.startsWith('### ')) {
        items.push({
          id: `section-${counter++}`,
          text: trimmed.slice(3).replace(/\*\*/g, '').replace(/\$[^$]+\$/g, '').trim(),
        });
      }
    }
    return items;
  }, [activeModule]);

  // スクロール進捗とトップ戻るボタン
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (!activeModuleId) { setScrollProgress(0); setShowBackToTop(false); return; }
    let lastY = window.scrollY;
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
      // 読み進めている間（下へ動かしている間）は本文に重なるので出さない。上へ戻し始めたら出す
      if (scrollTop <= 500) setShowBackToTop(false);
      else if (scrollTop < lastY - 4) setShowBackToTop(true);
      else if (scrollTop > lastY + 4) setShowBackToTop(false);
      lastY = scrollTop;
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeModuleId]);

  const totalModules = modules.length;

  return (
    <div className="container" style={{ maxWidth: activeModuleId ? '800px' : view === 'glossary' ? '1000px' : '800px' }}>
      <header className="header">
        <a className="brand" href={sitePath(null)} onClick={spaClick(() => updateModuleId(null))}>
          <Sigma className="brand-icon" strokeWidth={1.5} />
          <h1 className="title">統計検定 準1級</h1>
        </a>
        <button onClick={toggleTheme} className="theme-toggle" title={theme === 'light' ? 'ダークモードに切替' : 'ライトモードに切替'} aria-label="テーマ切替">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </header>

      {!activeModuleId && (
        <nav className="site-nav">
          {/* スマホでも1行に収まる5つ。調べものは「その他」にまとめる（12-04） */}
          <div className="nav-primary">
          <a href={sitePath(null)} onClick={spaClick(() => switchView('dashboard'))} className={`nav-tab ${view === 'dashboard' ? 'active' : ''}`}>
            <LayoutDashboard size={18} /> <span>ホーム</span>
          </a>
          <a href={sitePath('review')} onClick={spaClick(startReview)} className={`nav-tab ${view === 'review' ? 'active' : ''}`}>
            <RotateCcw size={18} /> <span>復習</span>
            {dueCount + dueTypeIds.length > 0 && <span className="nav-progress-badge">{dueCount + dueTypeIds.length}</span>}
          </a>
          <a href={sitePath('plan')} onClick={spaClick(() => switchView('plan'))} className={`nav-tab ${view === 'plan' ? 'active' : ''}`}>
            <CalendarDays size={18} /> <span>計画</span>
          </a>
          <a href={sitePath('practice')} onClick={spaClick(() => openPractice())} className={`nav-tab ${view === 'practice' ? 'active' : ''}`}>
            <Timer size={18} /> <span>演習・模試</span>
          </a>
          <button onClick={() => setMoreOpen(o => !o)} aria-expanded={moreOpen} aria-controls="nav-more"
            className={`nav-tab ${moreOpen || SECONDARY_VIEWS.includes(view) ? 'active' : ''}`}>
            <MoreHorizontal size={18} /> <span>その他</span>
          </button>
          </div>
          <div id="nav-more" className="nav-more" hidden={!moreOpen}>
            <a href={sitePath('glossary')} onClick={spaClick(() => { setMoreOpen(false); switchView('glossary'); })}><Book size={16} /> 用語集</a>
            <a href={sitePath('cheatsheet')} onClick={spaClick(() => { setMoreOpen(false); switchView('cheatsheet'); })}><FileText size={16} /> 公式集</a>
            <a href={sitePath('tables')} onClick={spaClick(() => { setMoreOpen(false); switchView('tables'); })}><Table2 size={16} /> 付表</a>
            <a href={sitePath('randomquiz')} onClick={spaClick(() => { setMoreOpen(false); startRandomQuiz(); })}><Shuffle size={16} /> 全範囲クイズ</a>
            <a href={sitePath('guide')} onClick={spaClick(() => { setMoreOpen(false); switchView('guide'); })}><Target size={16} /> 試験ガイド</a>
            <a href={sitePath('usecase')} onClick={spaClick(() => { setMoreOpen(false); switchView('usecase'); })}><Lightbulb size={16} /> 使い分けガイド</a>
          </div>
        </nav>
      )}

      <main>
        <AnimatePresence mode="wait">
          {activeModuleId ? (
            <motion.div key={activeModuleId} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
              <ModuleSidebar modules={modules} activeId={activeModuleId} onSelect={updateModuleId} onSelectTest={openChapterTest} chapterNames={chapterNames} chapterColors={chapterColors} />
              <a className="btn-back" href={sitePath(null)} onClick={spaClick(() => updateModuleId(null))}><ChevronLeft size={18} /> 一覧に戻る</a>
              <div
                className="scroll-progress"
                style={{
                  width: `${scrollProgress}%`,
                  background: chapterColors[activeModule?.chapter ?? 1].accent,
                }}
              />
              <div
                className="card"
                style={{
                  borderTop: `4px solid ${chapterColors[activeModule?.chapter ?? 1].accent}`,
                  '--ch-accent': chapterColors[activeModule?.chapter ?? 1].accent,
                } as React.CSSProperties}
              >
                <span style={{
                  background: chapterColors[activeModule?.chapter ?? 1].bg,
                  color: chapterColors[activeModule?.chapter ?? 1].text,
                  fontSize: '0.6875rem', fontWeight: 700,
                  padding: '3px 10px', borderRadius: '9999px',
                  display: 'inline-block', marginBottom: '0.5rem',
                }}>{chapterEn(activeModule?.chapter ?? 1)}：{chapterNames[activeModule?.chapter ?? 1]}</span>
                <h2 style={{ marginTop: '0.5rem' }}>{parseContent(activeModule?.title || '')}</h2>
                {tocItems.length > 2 && (
                  <details className="module-toc" open>
                    <summary>
                      <ListOrdered size={14} />
                      このモジュールの目次（{tocItems.length}セクション）
                    </summary>
                    <ol>
                      {tocItems.map(item => (
                        <li key={item.id}>
                          <a href={`#${item.id}`}>{item.text}</a>
                        </li>
                      ))}
                    </ol>
                  </details>
                )}
                <div className="content-body">{activeModule && parseContent(activeModule.content)}</div>
                {activeModule && moduleSources[activeModule.id] && (
                  <section className="module-sources">
                    <h2>出典</h2>
                    <ul>
                      {moduleSources[activeModule.id].map(s => (
                        <li key={s.url}>
                          <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>（{s.publisher}、{jaDate(s.viewed)}閲覧）<br />{s.use}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {activeModule && <p className="module-updated">最終更新：<time dateTime={activeModule.updatedAt}>{jaDate(activeModule.updatedAt)}</time></p>}
                {activeModule?.keyFormulas && activeModule.keyFormulas.length > 0 && (
                  <div className="module-key-formulas">
                    <h3 className="module-key-formulas-title">
                      <span className="module-key-formulas-icon">🔑</span>
                      このモジュールの主要公式
                    </h3>
                    {activeModule.keyFormulas.map((kf, i) => (
                      <div key={i} className="module-key-formula-row">
                        <span className="module-key-formula-label">{kf.label}</span>
                        <div className="module-key-formula-math"><MathDisplay formula={kf.formula} /></div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button
                className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{ background: chapterColors[activeModule?.chapter ?? 1].accent }}
                aria-label="ページトップへ戻る"
              >
                <ChevronUp size={22} />
              </button>
              <div style={{ marginTop: '2rem' }}>
                <Quiz
                  key={activeModuleId}
                  questions={activeModule?.quiz || []}
                  onComplete={(score, total) => handleQuizComplete(activeModuleId, score, total)}
                  onAnswer={(qid, ok) => { recordAnswer(qid, activeModuleId, ok); setLogTick(t => t + 1); }}
                  prereqs={PREREQS[activeModuleId]} onOpenModule={updateModuleId} renderInline={parseInlineContent} best={progress[activeModuleId] ?? null}
                  renderContent={parseContent}
                />
              </div>
              {activeModuleId && GENERATORS.some(g => g.moduleId === activeModuleId) && (
                <div className="card practice-entry">
                  <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}><Timer size={16} /> 本番形式で計算を練習する</h3>
                  <p style={{ margin: '0 0 0.6rem', fontSize: '0.85rem', lineHeight: 1.7 }}>{GENERATORS.some(g => g.moduleId === activeModuleId && g.area === '数学の補習')
                    ? 'このページの計算を、本番の CBT と同じ数値入力の形で練習できます。数値は出すたびに変わります。'
                    : '本番の CBT と同じ数値入力の問題です。数値は出すたびに変わり、付表を引いて解きます。'}</p>
                  <div className="links-row">
                    {GENERATORS.filter(g => g.moduleId === activeModuleId).map(g => (
                      <a key={g.id} className="btn-link" href={`${sitePath('practice')}?type=${g.id}`} onClick={spaClick(() => openPractice(g.id))}>{g.title} <ArrowRight size={12} /></a>
                    ))}
                  </div>
                </div>
              )}
              <div style={{ marginTop: '1rem' }}>
                  <div className="module-bottom-nav">
                    {prevModule && (
                      <a
                        className="btn-back-to-list"
                        href={sitePath(prevModule.id)}
                        onClick={spaClick(() => updateModuleId(prevModule.id))}
                      >
                        <ChevronLeft size={16} /> 前のモジュール：{prevModule.title}
                      </a>
                    )}
                    <a
                      className="btn-back-to-list"
                      href={sitePath(null)}
                      onClick={spaClick(() => updateModuleId(null))}
                    >
                      モジュール一覧へ
                    </a>
                    {planToday && (
                      <a className="btn-back-to-list" href={sitePath('plan')} onClick={spaClick(() => switchView('plan'))}>学習計画へ</a>
                    )}
                    {lastInChapter && activeModule && (
                      <button
                        className="btn-next-module btn-chapter-test"
                        onClick={() => openChapterTest(activeModule.chapter)}
                      >
                        この章のまとめテストへ（10問） <ArrowRight size={16} />
                      </button>
                    )}
                    {nextModule && (
                      <a
                        className={`btn-next-module ${passed(progress[activeModuleId]) ? '' : 'muted'}`}
                        href={sitePath(nextModule.id)}
                        onClick={spaClick(() => updateModuleId(nextModule.id))}
                      >
                        次のモジュール：{nextModule.title} <ArrowRight size={16} />
                      </a>
                    )}
                  </div>
              </div>
            </motion.div>
          ) : view === 'review' ? (
            <motion.div key="rv" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <a className="btn-back" href={sitePath(null)} onClick={spaClick(() => switchView('dashboard'))}><ChevronLeft size={18} /> 一覧に戻る</a>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 1rem', lineHeight: 1.7 }}>
                これまでに解いた問題と、学んだモジュールの公式のうち、今日もう一度確かめるとよいものです。正解するたびに、次に出るまでの間が延びます（初めて正解したものは3日後、続けて正解すると1週間、2週間、1か月後）。間違えたものは翌日に出て、また短い間から始まります。
              </p>
              {dueTypeIds.length > 0 && (
                <div className="card practice-entry" style={{ marginTop: 0, marginBottom: '1rem' }}>
                  <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}><Timer size={16} /> 本番形式で間違えた型（数値を変えてもう一度）</h3>
                  <div className="links-row">
                    {dueTypeIds.map(g => (
                      <a key={g} className="btn-link" href={`${sitePath('practice')}?type=${g}`} onClick={spaClick(() => openPractice(g))}>{GENERATORS.find(x => x.id === g)!.title} <ArrowRight size={12} /></a>
                    ))}
                  </div>
                </div>
              )}
              <h3 className="rv-section">理解度チェックの問題</h3>
              <MixedQuiz key={`rv-${quizNonce}`} title="今日の復習" draw={drawReview}
                renderContent={parseContent} renderInline={parseInlineContent} onOpenModule={updateModuleId}
                onAnswer={answerMixed} retryLabel="残りの復習を続ける"
                empty={
                  <div className="card" style={{ lineHeight: 1.8 }}>
                    <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem' }}>{reviewCards.length > 0 ? '今日解き直す問題はありません（公式カードは下にあります）' : '今日の復習はありません'}</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem' }}>
                      モジュールの理解度チェックを解くと、その問題が忘れかけたころにここへ戻ってきます。
                    </p>
                    {nextToStudy && (
                      <a className="btn" style={{ marginTop: '1rem', width: 'auto', display: 'inline-flex' }} href={sitePath(nextToStudy.id)} onClick={spaClick(() => updateModuleId(nextToStudy.id))}>
                        次に学ぶモジュール：{parseInlineContent(nextToStudy.title)} <ArrowRight size={16} />
                      </a>
                    )}
                  </div>
                } />
              {reviewCards.length > 0 && (
                <>
                  <h3 className="rv-section">公式カード（{reviewCards.length}枚）</h3>
                  <p className="rv-section-note">学んだモジュールの主要な公式を、名前だけを見て思い出す練習です。式を頭に浮かべてから開き、思い出せたかどうかを自分で選びます。</p>
                  <FormulaCards key={`fc-${quizNonce}`} cards={reviewCards} renderInline={parseInlineContent} onOpenModule={updateModuleId} onDone={() => setLogTick(t => t + 1)} />
                </>
              )}
            </motion.div>
          ) : view === 'plan' ? (
            <motion.div key="pl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.25rem', fontWeight: 800 }}>学習計画</h2>
              <Plan modules={PLAN_MODULES} chapterNames={chapterNames} isPassed={(id) => passed(progress[id])} onOpenModule={updateModuleId}
                renderInline={parseInlineContent} renderContent={parseContent} onChange={() => setPlanTick(t => t + 1)} />
            </motion.div>
          ) : view === 'practice' ? (
            <motion.div key="pr" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', fontWeight: 800 }}>本番形式の演習・模試</h2>
              <Practice key={practiceType ?? 'all'} initialType={practiceType} renderContent={parseContent} renderInline={parseInlineContent} onOpenModule={updateModuleId}
                moduleTitle={(id) => modules.find(m => m.id === id)?.title ?? id} />
              <details className="pr-tables" style={{ marginTop: '1.5rem' }}>
                <summary><Table2 size={14} /> 付表1〜4をすべて、このページで開く（解いている問題はそのまま）</summary>
                <p className="pr-note" style={{ marginTop: '0.4rem' }}>表はどれも上側の確率（右の裾の面積）で引きます。<a href={sitePath('tables')} target="_blank" rel="noopener">付表だけのページを別のタブで開く</a></p>
                <NormalTable /><TTable /><Chi2Table /><FTable alpha={0.05} /><FTable alpha={0.025} /><FTable alpha={0.01} />
              </details>
            </motion.div>
          ) : view === 'tables' ? (
            <motion.div key="tb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem', fontWeight: 800 }}>統計数値表（付表1〜4）</h2>
              <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
                統計検定準1級の CBT では、正規分布、t 分布、χ² 分布、F 分布の数表（付表1〜4）が配られます。ここに同じ種類の表をまとめました。値は計算で求め、小数第3位まで（正規分布は第4位まで）です。表が横に長いときは、表の中を横に動かせます。
              </p>
              <nav className="tables-toc" aria-label="付表の目次">
                {[['tb-z', '付表1 正規分布'], ['tb-t', '付表2 t 分布'], ['tb-chi2', '付表3 χ² 分布'], ['tb-f-0.05', '付表4 F（5%）'], ['tb-f-0.025', 'F（2.5%）'], ['tb-f-0.01', 'F（1%）']].map(([id, label]) => (
                  <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>{label}</a>
                ))}
              </nav>
              <NormalTable /><TTable /><Chi2Table /><FTable alpha={0.05} /><FTable alpha={0.025} /><FTable alpha={0.01} />
              <a className="btn" style={{ width: 'auto', display: 'inline-flex', marginTop: '0.5rem' }} href={sitePath('practice')} onClick={spaClick(() => switchView('practice'))}>この表を使って計算問題を解く <ArrowRight size={16} /></a>
            </motion.div>
          ) : view === 'randomquiz' ? (
            <motion.div key="rq" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <a className="btn-back" href={sitePath(null)} onClick={spaClick(() => switchView('dashboard'))}><ChevronLeft size={18} /> 一覧に戻る</a>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 1rem' }}>
                全{modules.length}モジュールのうち{RANDOM_QUIZ_SIZE}モジュールから、1問ずつ出題します。
              </p>
              <MixedQuiz key={`rq-${quizNonce}`} title="全範囲クイズ" draw={drawRandomQuiz}
                renderContent={parseContent} renderInline={parseInlineContent} onOpenModule={updateModuleId} onAnswer={answerMixed} />
            </motion.div>
          ) : view === 'chaptertest' && testChapter ? (
            <motion.div key={`ct-${testChapter}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <ModuleSidebar modules={modules} activeId={null} activeTest={testChapter} onSelect={updateModuleId} onSelectTest={openChapterTest} chapterNames={chapterNames} chapterColors={chapterColors} />
              <a className="btn-back" href={sitePath(null)} onClick={spaClick(() => updateModuleId(null))}><ChevronLeft size={18} /> 一覧に戻る</a>
              <div className="chapter-test-head" style={{ '--ch-accent': chapterColors[testChapter].accent, '--ch-bg': chapterColors[testChapter].bg, '--ch-text': chapterColors[testChapter].text } as React.CSSProperties}>
                <span className="chapter-test-badge" style={{ background: chapterColors[testChapter].accent }}>{chapterJa(testChapter)}のまとめテスト</span>
                <h2 className="chapter-test-title">{chapterNames[testChapter]}</h2>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  この章の{modules.filter(m => m.chapter === testChapter).length}モジュールから、{CHAPTER_TEST_SIZE}問をランダムに出題します。どのモジュールからも最低1問は出ます。
                </p>
              </div>
              <MixedQuiz key={`ct-${testChapter}-${quizNonce}`} title={`${chapterJa(testChapter)}のまとめテスト`}
                draw={() => drawChapterTest(testChapter)} renderContent={parseContent} renderInline={parseInlineContent} onOpenModule={updateModuleId}
                onFinish={(score, total) => finishChapterTest(testChapter, score, total)} onAnswer={answerMixed}
                best={chapterBest[testChapter] ?? null} accent={chapterColors[testChapter].accent} />
            </motion.div>
          ) : view === 'cheatsheet' ? (
            <motion.div key="cs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.25rem', fontWeight: 800 }}>公式集</h2>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>試験直前の確認用。各モジュールの重要公式をまとめました。</p>
              </div>
              {chapterOrder.map(ch => (
                <div key={ch}>
                  <div className="chapter-header">
                    <span className="badge-chapter" style={{ fontSize: '0.7rem' }}>{chapterEn(ch)}</span>
                    <h3 className="content-h3" style={{ margin: '0.25rem 0 0' }}>{chapterNames[ch]}</h3>
                  </div>
                  {modules.filter(m => m.chapter === ch && m.keyFormulas && m.keyFormulas.length > 0).map(m => (
                    <div key={m.id} className="card cs-module-card card-linked">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800 }}><a className="card-link" href={sitePath(m.id)} onClick={spaClick(() => updateModuleId(m.id))}>{m.title}</a></h4>
                        {progress[m.id] && (
                          <span className="progress-badge-small">
                            {progress[m.id].score}/{progress[m.id].total}点
                          </span>
                        )}
                      </div>
                      <div className="cs-formulas">
                        {m.keyFormulas!.map((kf, i) => (
                          <div key={i} className="cs-formula-row">
                            <span className="cs-label">{kf.label}</span>
                            <div className="cs-formula"><MathDisplay formula={kf.formula} /></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </motion.div>
          ) : view === 'dashboard' ? (
            <motion.div key="dash" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <section className="card today-card" aria-label="今日やること">
                <h2 className="today-title">今日やること</h2>
                {planToday ? (
                  <a className="today-row" href={sitePath(planToday.first ?? 'plan')} onClick={spaClick(() => planToday.first ? updateModuleId(planToday.first) : switchView('plan'))}>
                    <CalendarDays size={22} className="today-icon" />
                    <span className="today-text">
                      <span className="today-label">計画の今日の分{planToday.todays + planToday.behind > 1 ? `（残り${planToday.todays + planToday.behind}モジュール）` : ''}{planToday.behind > 0 ? `、予定より${planToday.behind}遅れ` : ''}</span>
                      <span className="today-main">{planToday.first ? parseInlineContent(modules.find(m => m.id === planToday.first)?.title ?? '') : '今日の分は済みました'}</span>
                    </span>
                    <ArrowRight size={18} />
                  </a>
                ) : null}
                {!planToday && nextToStudy && (
                  <a className="today-row" href={sitePath(nextToStudy.id)} onClick={spaClick(() => updateModuleId(nextToStudy.id))}>
                    <PlayCircle size={22} className="today-icon" />
                    <span className="today-text">
                      <span className="today-label">{Object.keys(progress).length === 0 ? '最初のモジュールから始める' : '続きから学ぶ'}</span>
                      <span className="today-main">{parseInlineContent(nextToStudy.title)}</span>
                    </span>
                    <ArrowRight size={18} />
                  </a>
                )}
                {dueCount + dueTypeIds.length > 0 && (
                <a className="today-row" href={sitePath('review')} onClick={spaClick(startReview)}>
                  <RotateCcw size={22} className="today-icon" />
                  <span className="today-text">
                    <span className="today-label">今日の復習</span>
                    <span className="today-main">{dueCount + dueTypeIds.length}件が復習の時期です</span>
                  </span>
                  <ArrowRight size={18} />
                </a>
                )}
                {!planToday && (
                  <a className="today-sub" href={sitePath('plan')} onClick={spaClick(() => switchView('plan'))}>
                    <CalendarDays size={16} /> 試験日から逆算して、学習計画を作る
                  </a>
                )}
                <p className="today-stats" title="理解度チェックで8割以上を合格、1週間以上あけて正解し続けた問題を「覚えた」と数えます。記録はこの端末だけに残ります">
                  合格 {modules.filter(m => passed(progress[m.id])).length}/{totalModules}モジュール、覚えた問題 {solidCount}/{modules.length * 10}
                </p>
              </section>
              <div className="search-container">
                <div className="search-input-wrapper">
                  <SearchIcon size={18} className="search-icon" />
                  <input type="text" placeholder="トピックを検索..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input" />
                  {searchQuery && <button onClick={() => setSearchQuery('')} className="search-clear"><X size={16} /></button>}
                </div>
              </div>
              <div className="roadmap-grid">
                {filteredModules.reduce<React.ReactNode[]>((acc, m, idx) => {
                  const prev = filteredModules[idx - 1];
                  const cc = chapterColors[m.chapter] ?? chapterColors[1];
                  if (!prev || prev.chapter !== m.chapter) {
                    if (prev && chapterOpen(prev.chapter)) acc.push(<div key={`ch-end-${prev.chapter}`} style={{ marginBottom: '1.5rem' }} />);
                    const chMods = modules.filter(x => x.chapter === m.chapter);
                    const chDone = chMods.filter(x => passed(progress[x.id])).length;
                    const stage = !searchQuery && CH_STAGES.find(st => st.chapters[0] === m.chapter);
                    if (stage) acc.push(
                      <div key={`st-${stage.name}`} className="stage-label">{stage.name}<span>{stage.note}</span></div>
                    );
                    acc.push(
                      <div key={`ch-${m.chapter}`} id={`chapter-${m.chapter}`} className={`chapter-header chapter-toggle ${chapterOpen(m.chapter) ? 'open' : ''}`}
                        role="button" tabIndex={0} aria-expanded={chapterOpen(m.chapter)}
                        onClick={() => setChapter(m.chapter, !chapterOpen(m.chapter))}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setChapter(m.chapter, !chapterOpen(m.chapter)); } }}
                        style={{
                          '--ch-accent': cc.accent,
                          '--ch-bg': cc.bg,
                        } as React.CSSProperties}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{
                            background: cc.text, color: '#fff',
                            fontSize: '0.7rem', fontWeight: 700,
                            padding: '2px 8px', borderRadius: '9999px', letterSpacing: '0.05em',
                          }}>{chapterEn(m.chapter)}</span>
                          <span style={{ fontSize: '0.7rem', color: cc.text, fontWeight: 600 }}>
                            合格 {chDone}/{chMods.length}
                          </span>
                        </div>
                        <h3 style={{
                          margin: '0.35rem 0 0', fontSize: '1.05rem', fontWeight: 800,
                          color: cc.text, letterSpacing: '-0.2px',
                        }}>{chapterNames[m.chapter]}</h3>
                        <ChevronDown size={18} className="chapter-chevron" style={{ color: cc.text }} />
                      </div>
                    );
                  }
                  if (!chapterOpen(m.chapter)) return acc;
                  const p = progress[m.id];
                  const hasGraph = m.content.includes('[[interactive:');
                  // 文字数から学習時間を概算（日本語600文字/分）
                  const charCount = m.content.length;
                  const readMin = Math.max(5, Math.round(charCount / 600));
                  acc.push(
                    <div key={m.id} className="card-module card-linked"
                      style={{
                        '--ch-accent': cc.accent,
                        '--ch-light': cc.light,
                        borderRadius: searchQuery && (idx === filteredModules.length - 1 || filteredModules[idx + 1]?.chapter !== m.chapter)
                          ? '0 0 var(--radius-card) var(--radius-card)' : '0',
                        marginBottom: 0,
                        borderTop: 'none',
                      } as React.CSSProperties}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span style={{
                            background: cc.bg, color: cc.text,
                            fontSize: '0.6875rem', fontWeight: 600,
                            padding: '2px 8px', borderRadius: '9999px',
                          }}>{m.chapter === 0 ? "付録" : `Ch${m.chapter}`}</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>約{readMin}分</span>
                          {hasGraph && (
                            <span title="インタラクティブグラフあり" style={{ fontSize: '0.7rem' }} aria-label="グラフ">📊</span>
                          )}
                          {m.keyFormulas && m.keyFormulas.length > 0 && (
                            <span title="主要公式あり" style={{ fontSize: '0.7rem' }} aria-label="公式">🔑</span>
                          )}
                        </div>
                        {p && (
                          <span className={`progress-badge ${passed(p) ? 'perfect' : 'retry'}`}>
                            {passed(p) ? '✓ 合格 ' : 'もう一度 '}{p.score}/{p.total}
                          </span>
                        )}
                      </div>
                      <h4 style={{ margin: '0.4rem 0 0.2rem', fontSize: '0.95rem' }}><a className="card-link" href={sitePath(m.id)} onClick={spaClick(() => updateModuleId(m.id))}>{parseContent(m.title)}</a></h4>
                      <div className="module-desc">{parseContent(m.description)}</div>
                    </div>
                  );
                  if (!searchQuery && (idx === filteredModules.length - 1 || filteredModules[idx + 1]?.chapter !== m.chapter)) {
                    const best = chapterBest[m.chapter];
                    const n = modules.filter(x => x.chapter === m.chapter).length;
                    acc.push(
                      <div key={`ct-${m.chapter}`} className="card-module card-chapter-test" onClick={() => openChapterTest(m.chapter)}
                        role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') openChapterTest(m.chapter); }}
                        style={{ '--ch-accent': cc.accent, '--ch-light': cc.light, '--ch-bg': cc.bg, '--ch-text': cc.text } as React.CSSProperties}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                          <h4 style={{ margin: 0, fontSize: '0.95rem' }}>{chapterJa(m.chapter)}のまとめテスト</h4>
                          {best && (
                            <span className={`progress-badge ${best.score === best.total ? 'perfect' : ''}`}>
                              最高 {best.score}/{best.total}
                            </span>
                          )}
                        </div>
                        <div className="module-desc">この章の{n}モジュールから10問をランダムに出題します。</div>
                      </div>
                    );
                  }
                  return acc;
                }, [])}
              </div>
              <DistributionSelector onSelect={updateModuleId} />
            </motion.div>
          ) : view === 'about' ? (
            <motion.div key="about" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="privacy-page">
                <h2>サイトについて</h2>

                <section>
                  <h3>このサイトについて</h3>
                  <p>「統計検定 準1級 学習リファレンス」は、統計検定準1級の合格を目指す方のために作られた、個人運営の学習支援サイトです。</p>
                  <p>数学的な素養が中学〜高校レベルの方でも理解できるよう、概念の直感的な説明・図・確認クイズを提供しています。</p>
                  <p className="privacy-disclaimer">⚠️ 本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。試験の最新情報・申込方法・合否については、必ず公式サイトをご確認ください。</p>
                </section>

                <section>
                  <h3>コンテンツ構成</h3>
                  <ul>
                    <li><strong>学習モジュール（全{totalModules}モジュール）</strong>：確率分布・推定・検定・多変量解析・ベイズ統計・時系列分析など</li>
                    <li><strong>用語集</strong>：準1級の用語解説</li>
                    <li><strong>公式集</strong>：重要公式の一覧（印刷対応）</li>
                    <li><strong>まとめテスト</strong>：各章の最後に、その章の問題からランダムに10問</li>
                    <li><strong>全範囲クイズ</strong>：全モジュールからランダムに20問</li>
                  </ul>
                </section>

                <section>
                  <h3>編集・制作方針</h3>
                  <p>本サイトのコンテンツは、統計検定の公式の出題範囲（試験要項）や、一般に流通している統計学の教科書・専門書を参照しつつ、運営者が内容を一から再構成し、初学者がつまずきやすい点を補う形で独自に解説しています。他サイトの文章をそのまま転載することはありません。</p>
                  <p>図解・グラフ・確認クイズは、すべて本サイト向けに独自に制作したものです。内容の誤りや古くなった情報に気づいた場合は、お問い合わせフォームからお知らせください。確認して修正します。</p>
                </section>

                <section>
                  <h3>運営者について</h3>
                  <p>本サイトは、統計学の学習を個人的に進める中で、同じように学んでいる方の助けになればと思い作成・公開しています。</p>
                  <p>お問い合わせは<a href="https://forms.gle/ccMv7oKwz6ysDHBe6" target="_blank" rel="noopener noreferrer">こちらのGoogleフォーム</a>からお願いします。</p>
                </section>

                <section>
                  <h3>免責事項</h3>
                  <p>本サイトの解説・問題・公式は学習目的で作成されており、内容の正確性・完全性を保証するものではありません。本サイトの情報を利用したことによるいかなる損害についても、運営者は責任を負いかねます。また、本サイトは統計検定への合格を保証するものではありません。</p>
                </section>
              </div>
            </motion.div>
          ) : view === 'guide' ? (
            <motion.div key="guide" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <ExamGuide />
            </motion.div>
          ) : view === 'usecase' ? (
            <motion.div key="usecase" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div dangerouslySetInnerHTML={{ __html: buildUsecaseHtml(window.location.pathname.startsWith('/stats-pre1/') ? '/stats-pre1' : '') }} />
            </motion.div>
          ) : view === 'privacy' ? (
            <motion.div key="privacy" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="privacy-page">
                <h2>プライバシーポリシー</h2>
                <p className="privacy-updated">最終更新：2026年12月</p>

                <section>
                  <h3>1. サイトについて</h3>
                  <p>本サイト「統計検定 準1級 学習リファレンス」は、統計検定準1級の学習を支援することを目的とした個人運営のサイトです。</p>
                  <p className="privacy-disclaimer">⚠️ 本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。試験の出題範囲・申込方法・合否については、必ず公式サイトをご確認ください。</p>
                </section>

                <section>
                  <h3>2. Google Analytics の利用について</h3>
                  <p>本サイトでは、アクセス状況を把握するために <strong>Google Analytics</strong>（Google LLC 提供）を使用しています。</p>
                  <p><strong>送信される情報の例：</strong>閲覧したページのURL・滞在時間・使用デバイス・おおまかな地域情報（IPアドレスから推定）など。これらの情報はCookieを通じてGoogleのサーバーに送信されます。個人を特定する情報は収集しません。</p>
                  <p><strong>利用目的：</strong>コンテンツ改善のためのアクセス分析</p>
                  <p><strong>オプトアウト：</strong><a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google アナリティクス オプトアウト アドオン</a>をインストールすることで、データ送信を無効にできます。</p>
                  <p>Googleのプライバシーポリシーは<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">こちら</a>をご参照ください。</p>
                </section>

                <section>
                  <h3>3. Google AdSense の利用について</h3>
                  <p>本サイトでは、広告配信のために <strong>Google AdSense</strong>（Google LLC 提供）を使用しています。</p>
                  <p><strong>送信される情報の例：</strong>閲覧履歴・Cookieに保存された識別情報など。これらは広告のパーソナライズ（行動ターゲティング）に使用されます。</p>
                  <p><strong>利用目的：</strong>サイト運営費用の確保</p>
                  <p><strong>オプトアウト：</strong><a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">広告設定ページ</a>でパーソナライズ広告を無効にできます。また、<a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance</a> のオプトアウトツールもご利用いただけます。</p>
                </section>

                <section>
                  <h3>4. Cookieについて</h3>
                  <p>本サイトでは、Google Analytics および Google AdSense の機能提供のためにCookieを使用しています。ブラウザの設定からCookieを無効にすることができますが、一部機能が正常に動作しない場合があります。</p>
                </section>

                <section>
                  <h3>5. 学習進捗データについて</h3>
                  <p>クイズの得点と合格の状況、問題ごとの正誤と復習の予定、学習計画、本番形式の演習と模試の結果は、お使いのブラウザの <strong>ローカルストレージ</strong> にのみ保存されます。これらのデータは外部サーバーへ送信されることはなく、運営者も閲覧できません。ブラウザのデータ削除により消去されます。「記録の書き出し」で作ったファイルも、お使いの端末にだけ保存されます。</p>
                </section>

                <section>
                  <h3>6. コンテンツの免責事項</h3>
                  <p>本サイトの解説・問題・公式は学習目的で作成されており、内容の正確性を保証するものではありません。本サイトの情報を利用したことによるいかなる損害についても、運営者は責任を負いかねます。また、本サイトは統計検定への合格を保証するものではありません。</p>
                </section>

                <section>
                  <h3>7. 本ポリシーの変更</h3>
                  <p>本ポリシーは予告なく変更される場合があります。変更後のポリシーはこのページへの掲載をもって効力を生じます。</p>
                </section>
              </div>
            </motion.div>
          ) : (
            /* Glossary view */
            <motion.div key="glos" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="search-container" style={{ marginBottom: '2rem' }}>
                <div className="search-input-wrapper">
                  <SearchIcon size={18} className="search-icon" />
                  <input type="text" placeholder="用語を検索..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-input" />
                  {searchQuery && <button onClick={() => setSearchQuery('')} className="search-clear"><X size={16} /></button>}
                </div>
              </div>
              <div className="glossary-grid">
                {Object.values(glossary)
                  .filter(term => !searchQuery || term.term.toLowerCase().includes(searchQuery.toLowerCase()) || term.explanation.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map(term => {
                    const relatedModules = findModulesByTerm(term.id);
                    return (
                      <div key={term.id} id={`glossary-${term.id}`} className="card-glossary">
                        <div className="glossary-header">
                          <h4>{parseContent(term.term)}</h4>
                          <span className={`badge-level ${{ '基礎': 'basic', '中級': 'intermediate', '上級': 'advanced' }[term.level] ?? 'basic'}`}>{term.level}</span>
                        </div>
                        <div className="glossary-explanation">{parseContent(term.explanation)}</div>
                        {term.formula && (
                          <div className="glossary-formula">
                            <MathDisplay formula={term.formula} />
                          </div>
                        )}
                        {term.relatedTerms && term.relatedTerms.length > 0 && (
                          <div className="related-links">
                            <p className="label-related">関連用語：</p>
                            <div className="links-row">
                              {term.relatedTerms.map(rtId => glossary[rtId] && (
                                <button key={rtId} className="btn-link" onClick={() => {
                                  const el = document.getElementById(`glossary-${rtId}`);
                                  el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                }}>
                                  {glossary[rtId].term} <ArrowRight size={12} />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {relatedModules.length > 0 && (
                          <div className="related-links">
                            <p className="label-related">解説ページ：</p>
                            <div className="links-row">
                              {relatedModules.map(m => (
                                <a key={m.id} className="btn-link" href={sitePath(m.id)} onClick={spaClick(() => updateModuleId(m.id))}>
                                  {parseContent(m.title)} <ArrowRight size={12} />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <p className="footer-disclaimer">
          本サイトは個人による学習支援サイトであり、統計質保証推進協会および日本統計学会の公式サイトではありません。掲載内容は個人の見解に基づくものであり、公式の情報を保証するものではありません。
        </p>
        <div className="footer-links">
          <a className="footer-link" href={sitePath('about')} onClick={spaClick(() => switchView('about'))}>サイトについて</a>
          <a className="footer-link" href={sitePath('privacy')} onClick={spaClick(() => switchView('privacy'))}>プライバシーポリシー</a>
          <a className="footer-link" href="https://study-apps.com/editorial-policy/">編集方針</a>
          <a className="footer-link" href="https://forms.gle/ccMv7oKwz6ysDHBe6" target="_blank" rel="noopener noreferrer">お問い合わせ</a>
        </div>
        <p className="footer-series">同じシリーズ：<a className="footer-link" href="https://study-apps.com/stats-g3/">統計検定 3級</a> <a className="footer-link" href="https://study-apps.com/stats-g2/">統計検定 2級</a></p>
        <p className="footer-copy">© {new Date().getFullYear()} 統計検定 準1級 学習リファレンス</p>
      </footer>
    </div>
  );
}

export default App;
