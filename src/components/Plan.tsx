// 学習計画の画面（/plan/・12-04）。試験日と1日の時間から日割りの計画を作り、進み具合を合格したモジュールで見せる
import React, { useMemo, useState } from 'react';
import { ArrowRight, CalendarDays, CheckCircle2, Circle } from 'lucide-react';
import { buildPlan, loadPlan, savePlan, costsFor, planOrder, addDays, daysBetween, type PlanSettings, type PlanModule } from '../utils/plan';
import { todayStr } from '../utils/memory';
import { readiness, exportRecords, importRecords } from '../utils/readiness';

interface Props {
  modules: PlanModule[];
  chapterNames: Record<number, string>;
  isPassed: (id: string) => boolean;
  onOpenModule: (id: string) => void;
  renderInline: (s: string) => React.ReactNode;
  renderContent: (s: string) => React.ReactNode;
  onChange: () => void;
}

const CHECK_CHAPTERS = [1, 2, 3, 4, 5]; // 2級と重なる章（確率、分布、標本分布）を確かめる
const DRAFT_KEY = 'stats-pre1-plan-draft-v1'; // 計画を始める前の入力（再読み込みで消えないように）
// 数学の問題：付録の3つから1問ずつ（統計の場面を使わない計算だけの問から選ぶ）。間違えた付録は計画に入れる
const MATH_CHECK: Record<string, string[]> = {
  '0.1-calculus': ['m0a-2', 'm0a-7', 'm0a-9'],
  '0.2-matrix': ['m0b-1', 'm0b-4', 'm0b-7'],
  '0.3-series': ['m0c-1', 'm0c-3', 'm0c-8'],
};
const pickOne = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
interface Draft { exam?: string; mins?: number; known?: number[]; detail?: Record<number, number>; math?: string[]; }
const loadDraft = (): Draft => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}'); } catch { return {}; } };
const saveDraft = (d: Draft) => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch { /* noop */ } };
const fmtDate = (s: string) => { const [, m, d] = s.split('-').map(Number); const w = '日月火水木金土'[new Date(s + 'T00:00:00').getDay()]; return `${m}/${d}（${w}）`; };


// 入口の確認テスト：章ごとに2問。2問とも正解の章は「分かっている」とする
const Placement: React.FC<{ mods: PlanModule[]; renderContent: Props['renderContent']; chapterNames: Props['chapterNames']; onDone: (known: number[], detail: Record<number, number>, math: string[]) => void }> = ({ mods, renderContent, chapterNames, onDone }) => {
  const items = useMemo(() => [
    ...CHECK_CHAPTERS.flatMap(ch => {
      const ms = mods.filter(m => m.chapter === ch && !m.refresher);
      const pick = [...ms].sort(() => Math.random() - 0.5).slice(0, 2);
      return pick.map(m => ({ ch, mod: m, q: m.quiz[Math.floor(Math.random() * m.quiz.length)] }));
    }),
    ...mods.filter(m => m.refresher && MATH_CHECK[m.id]).flatMap(m => {
      const pool = m.quiz.filter(q => MATH_CHECK[m.id].includes(q.id));
      return pool.length ? [{ ch: m.chapter, mod: m, q: pickOne(pool) }] : [];
    }),
  ], [mods]);
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [ok, setOk] = useState<Record<number, number>>({});
  const [miss, setMiss] = useState<string[]>([]);
  const cur = items[i];
  if (!cur) return null;
  const next = () => {
    const good = sel === cur.q.correctAnswer;
    const nok = cur.mod.refresher ? ok : { ...ok, [cur.ch]: (ok[cur.ch] ?? 0) + (good ? 1 : 0) };
    const nmiss = cur.mod.refresher && !good ? [...miss, cur.mod.id] : miss;
    setOk(nok); setMiss(nmiss); setSel(null);
    if (i + 1 < items.length) setI(i + 1);
    else onDone(CHECK_CHAPTERS.filter(ch => (nok[ch] ?? 0) >= 2), nok, nmiss);
  };
  return (
    <div className="card" style={{ border: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
        <span>{cur.mod.refresher ? `確認テスト：数学（${cur.mod.title.split('：')[0]}）` : `確認テスト：第${cur.ch}章 ${chapterNames[cur.ch]}`}</span><span>{i + 1} / {items.length}</span>
      </div>
      <div style={{ fontWeight: 600, lineHeight: 1.7, marginBottom: '1rem' }}>{renderContent(cur.q.question)}</div>
      <div className="quiz-options">
        {cur.q.options.map((o, k) => (
          <button key={k} className="btn" onClick={() => sel === null && setSel(k)}
            style={{ background: sel === k ? 'var(--bg-warm)' : 'var(--card-bg)', color: 'var(--text)', border: sel === k ? '2px solid var(--primary)' : '1px solid var(--border)', textAlign: 'left', justifyContent: 'flex-start', boxShadow: 'none', fontWeight: 500, fontSize: '0.9rem', padding: '0.7rem 1rem' }}>
            {renderContent(o)}
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: '0.75rem 0 0' }}>答え合わせは最後にまとめて計画に反映します（ここでは正誤を出しません）。分からなければ、いちばん近いと思うものを選んでください。</p>
      <button className="btn" style={{ marginTop: '0.75rem', width: 'auto' }} disabled={sel === null} onClick={next}>{i + 1 < items.length ? '次へ' : '結果を計画に入れる'} <ArrowRight size={16} /></button>
    </div>
  );
};

// 記録の書き出しと読み込み（計画を作る前の画面でも使えるように部品にする）
const Backup: React.FC<{ today: string }> = ({ today }) => (
  <div className="card plan-backup">
    <h3 style={{ margin: '0 0 0.4rem', fontSize: '0.95rem' }}>記録の書き出しと読み込み</h3>
    <p style={{ margin: '0 0 0.6rem', fontSize: '0.82rem', lineHeight: 1.7 }}>記録（合格、復習、計画、演習と模試の結果）は、この端末のブラウザだけに残ります。別の端末で続けるときや、ブラウザの記録を消す前に、ファイルに書き出してください。</p>
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <button className="btn" style={{ width: 'auto' }} onClick={() => {
        const blob = new Blob([exportRecords()], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `stats-pre1-records-${today}.json`; a.click(); URL.revokeObjectURL(a.href);
      }}>書き出す</button>
      <label className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)', cursor: 'pointer' }}>
        読み込む
        <input type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={async e => {
          const f = e.target.files?.[0]; if (!f) return;
          try { const n = importRecords(await f.text()); window.alert(`${n}件の記録を読み込みました。画面を読み込み直します。`); window.location.reload(); }
          catch (err) { window.alert(`読み込めませんでした：${(err as Error).message}`); }
        }} />
      </label>
    </div>
  </div>
);

export const Plan: React.FC<Props> = (props) => {
  const { modules: mods, chapterNames, isPassed, onOpenModule, renderInline, onChange } = props;
  const [plan, setPlan] = useState<PlanSettings | null>(loadPlan);
  const today = todayStr();
  const [draft] = useState<Draft>(loadDraft);
  const [exam, setExamS] = useState(draft.exam ?? addDays(today, 90));
  const [mins, setMinsS] = useState(draft.mins ?? 60);
  const [known, setKnown] = useState<number[] | null>(draft.known ?? null);
  const [detail, setDetail] = useState<Record<number, number>>(draft.detail ?? {});
  const [math, setMath] = useState<string[] | null>(draft.math ?? null); // null＝数学の問題をまだ受けていない（12-08 より前の下書き）
  const refreshers = mods.filter(m => m.refresher);
  const shortTitle = (id: string) => (mods.find(m => m.id === id)?.title ?? id).split('：')[0];
  const setExam = (v: string) => { setExamS(v); saveDraft({ ...loadDraft(), exam: v }); };
  const setMins = (v: number) => { setMinsS(v); saveDraft({ ...loadDraft(), mins: v }); };
  const [checking, setChecking] = useState(false);

  const planMods = useMemo(() => planOrder(mods, plan?.math ?? []), [plan, mods]);
  const built = useMemo(() => plan ? buildPlan(plan, costsFor(planMods, plan.known)) : null, [plan, planMods]);
  const title = (id: string) => mods.find(m => m.id === id)?.title ?? id;

  if (!plan || !built) {
    if (checking) return <Placement mods={mods} renderContent={props.renderContent} chapterNames={chapterNames} onDone={(k, d, mt) => { setKnown(k); setDetail(d); setMath(mt); setChecking(false); saveDraft({ ...loadDraft(), known: k, detail: d, math: mt }); }} />;
    const preview = buildPlan({ exam, start: today, minutesPerDay: mins, known: known ?? [] }, costsFor(planOrder(mods, math ?? []), known ?? []));
    const valid = daysBetween(today, exam) >= 7;
    return (
      <>
      <div className="card plan-form">
        <h3><CalendarDays size={18} /> 試験日から逆算して、毎日やることを決めます</h3>
        <label>試験日（CBT の予約日）<input type="date" value={exam} min={addDays(today, 7)} onChange={e => setExam(e.target.value)} /></label>
        <label>1日に使える時間
          <select value={mins} onChange={e => setMins(Number(e.target.value))}>
            {[30, 45, 60, 90, 120, 180].map(m => <option key={m} value={m}>{m}分</option>)}
          </select>
        </label>
        <div className="plan-check">
          {known === null ? (
            <>
              <p>2級で学んだ内容（第1〜5章：確率、分布、標本分布）に自信があれば、確認テストで、分かっている章の本文を読む時間を省けます（任意。章ごとに2問とも正解した章だけ）。</p>
              <p>テストの最後の{refreshers.length}問は、統計のページの式変形で使う数学（{refreshers.map(m => shortTitle(m.id)).join('、')}）です。間違えた分野は、付録の数学の補習のページを、その計算を初めて使う統計のページの前に並べます。</p>
              <button className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }} onClick={() => setChecking(true)}>確認テストを受ける（{CHECK_CHAPTERS.length * 2 + refreshers.length}問）</button>
            </>
          ) : (
            <>
              <p>確認テストの結果（章ごとの正解数）：{CHECK_CHAPTERS.map(ch => `第${ch}章 ${detail[ch] ?? 0}/2`).join('、')}</p>
              <p>{known.length ? `第${known.join('、第')}章は、読む時間を省いて理解度チェックだけにします（チェックで8割に届かなければ、そのモジュールを読んでください）。` : 'どの章も最初から読む計画にします。'}</p>
              {math !== null && <p>{math.length ? `数学 ${refreshers.length - math.length}/${refreshers.length}：「${math.map(shortTitle).join('」「')}」を、それを使う統計のページの前に並べます（見積もりの時間に含めています）。` : `数学 ${refreshers.length}/${refreshers.length}：すべて正解だったので、付録は計画に入れません（式変形で止まったら、そのページのリンクから戻れます）。`}</p>}
              <button className="btn-link" onClick={() => setChecking(true)}>もう一度受ける</button>
            </>
          )}
        </div>
        {valid && (
          <p className="plan-preview">
            ひととおり学ぶ時間の見積もりは約{Math.round(preview.totalMinutes / 60)}時間です（本文を2回読む、理解度チェック、計算の練習）。学ぶ期間は{preview.studyDays}日で、最後の{Math.min(14, daysBetween(today, exam) - preview.studyDays)}日は模試と復習にします。
            {preview.tight ? ` 1日${mins}分では、ひととおり学ぶのに足りません。1日約${preview.needPerDay}分の計画になります。` : ` 1日${mins}分で、ひととおり学び終えます。`}
          </p>
        )}
        <button className="btn" disabled={!valid} onClick={() => { const p = { exam, start: today, minutesPerDay: mins, known: known ?? [], math: math ?? [] }; savePlan(p); setPlan(p); saveDraft({}); onChange(); }}>
          この計画で始める <ArrowRight size={16} />
        </button>
        <p className="plan-note">これは「ひととおり学ぶ」時間です。合格者の体験記では全体で200〜400時間をかけた人が多く、差の多くは、復習、計算の練習、模試の時間です。計画で余った日は、今日の復習と本番形式の演習に使ってください。</p>
      </div>
      <Backup today={today} />
      </>
    );
  }

  const daysLeft = daysBetween(today, plan.exam);
  const behind = built.days.filter(d => d.date < today && d.kind === 'study').flatMap(d => d.modules).filter(id => !isPassed(id));
  const todayDay = built.days.find(d => d.date === today);
  const doneCount = planMods.filter(m => isPassed(m.id)).length;
  // 週ごとにまとめる
  const weeks: { start: string; days: typeof built.days }[] = [];
  for (const d of built.days) {
    const w = Math.floor(daysBetween(plan.start, d.date) / 7);
    if (!weeks[w]) weeks[w] = { start: addDays(plan.start, w * 7), days: [] };
    weeks[w].days.push(d);
  }
  const curWeek = Math.floor(daysBetween(plan.start, today) / 7);
  const rd = readiness();
  return (
    <div>
      <div className="card plan-summary">
        <p className="plan-big">試験まで あと <strong>{daysLeft}</strong> 日</p>
        <p>試験日 {fmtDate(plan.exam)}、1日 {Math.max(plan.minutesPerDay, built.needPerDay)}分の計画。合格したモジュール {doneCount} / {planMods.length}</p>
        {built.tight && <p className="plan-warn">1日{plan.minutesPerDay}分では足りないため、1日約{built.needPerDay}分で割り当てています。</p>}
        {behind.length > 0 ? <p className="plan-warn">予定より {behind.length} モジュール遅れています。今日の分の前に、遅れている分から進めましょう。</p> : <p className="plan-ok">予定どおりです。</p>}
      </div>
      <div className="card plan-ready">
        <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem' }}>本番の力の見込み</h3>
        {rd.score !== null ? (
          <p className="plan-big" style={{ margin: 0 }}>いまの力で <strong style={{ color: rd.score >= 60 ? '#166534' : '#b45309' }}>約{rd.score}</strong> 点 <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>（合格の目安は60点）</span></p>
        ) : (
          <p style={{ margin: 0, fontSize: '0.85rem' }}>本番形式の演習や模試で、3つ以上の分野をそれぞれ5問以上解くと、ここに見込みの点が出ます。</p>
        )}
        <div className="plan-areas">
          {rd.byArea.map(a => (
            <div key={a.area} className="plan-area">
              <span>{a.area}</span>
              <span className="chmap-bar" style={{ flex: 1 }}><span style={{ width: `${(a.rate ?? 0) * 100}%`, background: a.rate === null ? 'transparent' : (a.rate >= 0.6 ? '#16a34a' : '#d97706') }} /></span>
              <span className="plan-area-n">{a.rate === null ? `${a.n}問・未測定` : `${Math.round(a.rate * 100)}%（${a.n}問）`}</span>
            </div>
          ))}
        </div>
        {rd.weakest && <p style={{ margin: '0.5rem 0 0', fontSize: '0.82rem' }}>いちばん弱い分野は「{rd.weakest}」です。演習・模試の画面で分野を選んで練習しましょう。</p>}
        <p className="plan-note">見込みは、本番形式の演習と模試で型ごとに正解した割合を、模試の分野の配分で重みづけしたものです。理解度チェック（4択）と、付録の数学の型の点は入れていません。</p>
      </div>
      <div className="card">
        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>今日の分（{fmtDate(today)}）</h3>
        {[...behind.slice(0, 3), ...(todayDay?.modules ?? [])].length === 0 && todayDay?.kind !== 'final' && <p style={{ fontSize: '0.88rem' }}>今日の予定はありません。「今日の復習」を進めましょう。</p>}
        {todayDay?.kind === 'final' && <p style={{ fontSize: '0.88rem' }}>{todayDay.note}</p>}
        {[...new Set([...behind.slice(0, 3), ...(todayDay?.modules ?? [])])].map(id => (
          <button key={id} className="plan-row" onClick={() => onOpenModule(id)}>
            {isPassed(id) ? <CheckCircle2 size={18} color="#16a34a" /> : <Circle size={18} />}
            <span>{renderInline(title(id))}{behind.includes(id) && <span className="plan-late">遅れ</span>}</span>
            <ArrowRight size={14} />
          </button>
        ))}
      </div>
      <h3 style={{ fontSize: '1rem', margin: '1.25rem 0 0.5rem' }}>全体の予定</h3>
      {weeks.map((w, wi) => w && (
        <details key={wi} className="card plan-week" open={wi === curWeek}>
          <summary>第{wi + 1}週（{fmtDate(w.start)}〜）{w.days.every(d => d.kind === 'final') ? '模試と復習' : `${w.days.flatMap(d => d.modules).filter(isPassed).length}/${w.days.flatMap(d => d.modules).length} 合格`}</summary>
          {w.days.map(d => (
            <div key={d.date} className={`plan-day ${d.date === today ? 'today' : ''}`}>
              <span className="plan-date">{fmtDate(d.date)}</span>
              <span className="plan-items">
                {d.kind === 'study' && d.note && <span className="plan-mock">{d.note}</span>}
                {d.kind === 'final' ? <span>{d.note}</span> : d.modules.map(id => (
                  <button key={id} className="plan-mod" onClick={() => onOpenModule(id)}>
                    {isPassed(id) ? '✓ ' : ''}{renderInline(title(id))}
                  </button>
                ))}
              </span>
            </div>
          ))}
        </details>
      ))}
      <button className="btn" style={{ width: 'auto', marginTop: '1rem', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }}
        onClick={() => { if (window.confirm('計画を消して作り直しますか？（合格の記録と復習の記録は残ります）')) { savePlan(null); setPlan(null); setKnown(null); setMath(null); onChange(); } }}>
        計画を作り直す
      </button>
      <Backup today={today} />
    </div>
  );
};
