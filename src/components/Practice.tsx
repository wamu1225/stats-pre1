// 本番形式の演習場（/practice/・12-04）。設計：study-apps-pipeline/site-docs/stats-pre1/feature-practice.md
// 1問ずつの練習と、本番と同じ90分・25問の模試（短い30分・8問も）。数値は毎回変わり、答えは付表から計算してある
import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle, Timer, Table2, RotateCcw } from 'lucide-react';
import { GENERATORS, GENERATOR_BY_ID, AREAS, TABLE_NAMES, drawMock, fmt, type Area, type Problem } from '../data/practice/generators';
import { TableFor } from './StatTables';
import { recordTypeDue } from '../utils/practiceDue';
import { PRACTICE_INTRO } from '../data/practice/areas';

interface Props {
  renderContent: (text: string) => React.ReactNode;
  renderInline: (text: string) => React.ReactNode;
  onOpenModule: (id: string) => void;
  moduleTitle: (id: string) => string;
  // 最初に出す型（モジュールから「この計算を練習する」で来たとき）
  initialType?: string;
  // 出す型をこの中だけにする（分野の頁で使う）
  types?: string[];
}

type Mode = 'number' | 'choice';
const STAT_KEY = 'stats-pre1-practice-v1';
const MOCK_KEY = 'stats-pre1-mock-v1';
const RUN_KEY = 'stats-pre1-mock-run-v1'; // 途中の模試（再読み込みしても続きから）
interface MockRun { size: 'full' | 'short'; start: number; items: { gid: string; seed: number }[]; answers: string[]; }
const runMinutes = (size: 'full' | 'short') => (size === 'full' ? 90 : 30);
function loadRun(): MockRun | null {
  const r = load<MockRun | null>(RUN_KEY, null);
  if (!r || !r.items || Date.now() - r.start > runMinutes(r.size) * 60000 + 6 * 3600000) return null; // 時間切れから6時間を過ぎたものは捨てる
  return r;
}
type Stats = Record<string, [number, number]>; // 型ごとの [解いた数, 正解数]
interface MockRec { date: string; score: number; total: number; minutes: number; size: 'full' | 'short'; }
const load = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) || '') as T; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* noop */ } };
const newSeed = () => Math.floor(Math.random() * 2 ** 31);

// 数値入力を読む（全角数字・カンマ・全角マイナスも受ける）
function parseNum(s: string): number | null {
  const t = s.trim().replace(/[０-９．－]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/[−ー]/g, '-').replace(/,/g, '');
  if (!/^-?\d*\.?\d+$/.test(t)) return null;
  return Number(t);
}
// 本番の数値入力と同じく、指定の桁で一致したものだけを正解にする（最後の桁が1つ違うだけの誤りの選択肢があるため、±1 は正解にしない）
const numOk = (p: Problem, v: number) => Math.abs(v - p.answer) < 10 ** -p.digits * 0.5;
const numNear = (p: Problem, v: number) => !numOk(p, v) && Math.abs(v - p.answer) <= 10 ** -p.digits * 1.0001;
const digitNote = (d: number) => d === 0 ? '整数で答えてください' : `小数第${d}位まで答えてください（第${d + 1}位を四捨五入。途中の計算では丸めない）`;

function recordStat(gid: string, ok: boolean) {
  const s = load<Stats>(STAT_KEY, {});
  const [n, k] = s[gid] ?? [0, 0];
  s[gid] = [n + 1, k + (ok ? 1 : 0)];
  save(STAT_KEY, s);
  recordTypeDue(gid, ok);
}

// 1問の表示（練習と模試で共用）
const ProblemBody: React.FC<{
  p: Problem; mode: Mode; value: string; onValue: (v: string) => void; locked: boolean; showAnswer: boolean;
  renderContent: Props['renderContent'];
}> = ({ p, mode, value, onValue, locked, showAnswer, renderContent }) => (
  <>
    <div className="pr-stem">{renderContent(p.stem)}</div>
    {mode === 'number' ? (
      <div className="pr-num">
        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{digitNote(p.digits)}</label>
        <input className="pr-input" inputMode="decimal" value={value} disabled={locked}
          onChange={e => onValue(e.target.value)} placeholder="数値を入力" aria-label="答えの数値" />
        {showAnswer && <div className="pr-reveal">あなたの答え：{value || '（未回答）'}、正解：<strong>{fmt(p.answer, p.digits)}</strong></div>}
      </div>
    ) : (
      <div className="quiz-options">
        {p.choices.map((c, i) => {
          const sel = value === String(i);
          const isAns = i === p.correct;
          return (
            <button key={i} className="btn" disabled={locked && !showAnswer}
              style={{
                background: showAnswer && sel ? (isAns ? '#166534' : '#b91c1c') : sel ? 'var(--bg-warm)' : 'var(--card-bg)',
                color: showAnswer && sel ? 'white' : 'var(--text)', justifyContent: 'space-between', textAlign: 'left',
                border: showAnswer && isAns && !sel ? '2px solid #166534' : sel && !showAnswer ? '2px solid var(--primary)' : '1px solid var(--border)',
                padding: '0.7rem 1rem', boxShadow: 'none', fontWeight: 500, fontSize: '0.9rem',
              }}
              onClick={() => { if (!locked) onValue(String(i)); }}>
              <span style={{ flex: 1 }}><span className="pr-opt-no">{i + 1}</span>{c}</span>
              {showAnswer && sel && (isAns ? <CheckCircle2 size={18} /> : <XCircle size={18} />)}
              {showAnswer && isAns && !sel && <span style={{ color: '#166534', fontSize: '0.75rem', fontWeight: 700 }}>正解</span>}
            </button>
          );
        })}
      </div>
    )}
  </>
);

const Steps: React.FC<{ p: Problem; renderContent: Props['renderContent']; onOpenModule: Props['onOpenModule']; moduleTitle: Props['moduleTitle']; renderInline: Props['renderInline'] }> = ({ p, renderContent, onOpenModule, moduleTitle, renderInline }) => {
  const g = GENERATOR_BY_ID[p.gid];
  return (
    <div className="pr-steps">
      <h4>解き方</h4>
      <ol>{p.steps.map((s, i) => <li key={i}>{renderContent(s)}</li>)}</ol>
      {g && <button className="btn-link" onClick={() => onOpenModule(g.moduleId)}>読み直す：{renderInline(moduleTitle(g.moduleId))} <ArrowRight size={12} /></button>}
    </div>
  );
};

const TablesToggle: React.FC<{ p: Problem }> = ({ p }) => (p.tables && p.tables.length > 0 ? (
  <details className="pr-tables">
    <summary><Table2 size={14} /> 付表を開く（{p.tables.map(t => TABLE_NAMES[t]).join('、')}）</summary>
    <p className="pr-note" style={{ marginTop: '0.4rem' }}>表はどれも上側の確率（右の裾の面積）で引きます。両側5%の検定や95%の区間では、片側に2.5%ずつなので α = 0.025 の列を使います。</p>
    {p.tables.map(t => <TableFor key={t} kind={t} />)}
  </details>
) : null);

// ── 1問ずつの練習 ─────────────────────
export const PracticeOne: React.FC<Props> = (props) => {
  const { renderContent, types } = props;
  const init = props.initialType && GENERATOR_BY_ID[props.initialType] ? GENERATOR_BY_ID[props.initialType] : null;
  const [area, setArea] = useState<Area | 'all'>(init && !types ? init.area : 'all');
  const [gid, setGid] = useState<string>(init ? init.id : 'any');
  const [mode, setMode] = useState<Mode>('number');
  const pool = useMemo(() => (types ? types.map(id => GENERATOR_BY_ID[id]) : GENERATORS.filter(g => area === 'all' || g.area === area)), [area, types]);
  const draw = () => {
    let g = gid !== 'any' && gid !== 'weak' && GENERATOR_BY_ID[gid] ? GENERATOR_BY_ID[gid] : pool[Math.floor(Math.random() * pool.length)];
    if (gid === 'weak') {
      // 苦手から：正答率が低い型ほど、まだ解いていない型ほど出やすくする（解いた数が少ないほど不確かなので重みを足す）
      const st = load<Stats>(STAT_KEY, {});
      const w = pool.map(x => { const [n, k] = st[x.id] ?? [0, 0]; return 1 - (k + 1) / (n + 2) + 1 / (n + 2); });
      let t = Math.random() * w.reduce((a, b) => a + b, 0);
      for (let i = 0; i < pool.length; i++) { t -= w[i]; if (t <= 0) { g = pool[i]; break; } }
    }
    return g.gen(newSeed());
  };
  const [p, setP] = useState<Problem>(draw);
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [stats, setStats] = useState<Stats>(() => load<Stats>(STAT_KEY, {}));
  const effMode: Mode = p.choiceOnly ? 'choice' : mode;
  const ok = effMode === 'number' ? (parseNum(value) !== null && numOk(p, parseNum(value)!)) : value === String(p.correct);
  const next = (np?: Problem) => { setP(np ?? draw()); setValue(''); setChecked(false); };
  // 分野や型を変えたら、その条件で出し直す
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { next(); }, [area, gid]);
  const check = () => {
    if (checked || value === '') return;
    setChecked(true);
    recordStat(p.gid, ok);
    setStats(load<Stats>(STAT_KEY, {}));
  };
  const st = stats[p.gid];
  return (
    <div>
      <div className="pr-filters">
        {!types && (
          <select value={area} onChange={e => { setArea(e.target.value as Area | 'all'); setGid('any'); }} aria-label="分野">
            <option value="all">すべての分野</option>
            {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        )}
        <select value={gid} onChange={e => setGid(e.target.value)} aria-label="問題の型">
          <option value="any">型はおまかせ</option>
          <option value="weak">苦手な型から（正答率の低い型を多めに）</option>
          {pool.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
        </select>
        <div className="pr-mode" role="group" aria-label="答え方">
          <button className={mode === 'number' ? 'on' : ''} onClick={() => { setMode('number'); if (checked) next(); else setValue(''); }}>数値で入力</button>
          <button className={mode === 'choice' ? 'on' : ''} onClick={() => { setMode('choice'); if (checked) next(); else setValue(''); }}>5つから選ぶ</button>
        </div>
      </div>
      <div className="card pr-card">
        <div className="pr-head">
          <span className="pr-type">{GENERATOR_BY_ID[p.gid]?.title}</span>
          {st && <span className="pr-stat">この型 {st[1]}/{st[0]} 正解</span>}
        </div>
        {GENERATOR_BY_ID[p.gid]?.area === '数学の補習' && <p className="pr-note">付録「数学の補習」の計算の練習です。模試と、学習計画の本番の力の見込みには入れていません。</p>}
        {p.choiceOnly && mode === 'number' && <p className="pr-note">この型は判断を選ぶ問題なので、5つから選びます。</p>}
        <ProblemBody p={p} mode={effMode} value={value} onValue={setValue} locked={checked} showAnswer={checked} renderContent={renderContent} />
        <TablesToggle p={p} />
        {!checked ? (
          <>
            {effMode === 'number' && value !== '' && parseNum(value) === null && <p className="pr-note" style={{ color: '#b45309', marginTop: '0.5rem' }}>数値だけを入力してください（％や単位は付けず、例：0.514）。</p>}
            <button className="btn" style={{ marginTop: '1rem' }} disabled={value === '' || (effMode === 'number' && parseNum(value) === null)} onClick={check}>答え合わせ</button>
          </>
        ) : (
          <>
            <p className="pr-verdict" style={{ color: ok ? '#166534' : '#b91c1c' }}>
              {ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />} {ok ? '正解です。' : '不正解です。'}
              {!ok && effMode === 'number' && parseNum(value) !== null && numNear(p, parseNum(value)!) && <span className="pr-sub">最後の桁だけが違います。途中で丸めたときのほか、自由度や表の点の取り違えでも起きます。解き方と見比べてください。</span>}
            </p>
            <Steps p={p} {...props} />
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              <button className="btn" style={{ width: 'auto' }} onClick={() => next()}>次の問題 <ArrowRight size={16} /></button>
              <button className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }}
                onClick={() => next(GENERATOR_BY_ID[p.gid].gen(newSeed()))}><RotateCcw size={16} /> 同じ型を数値を変えてもう一度</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ── 模試 ─────────────────────────────
const Mock: React.FC<Props & { size: 'full' | 'short'; onExit: () => void; resume?: MockRun | null }> = (props) => {
  const { size, renderContent, onExit, resume } = props;
  const minutes = runMinutes(size);
  const [probs] = useState<Problem[]>(() => resume ? resume.items.map(it => GENERATOR_BY_ID[it.gid].gen(it.seed)) : drawMock(newSeed(), size === 'full' ? 1 : 0.32));
  const modes = useMemo<Mode[]>(() => probs.map((p, i) => (p.choiceOnly || i % 2 === 1 ? 'choice' : 'number')), [probs]);
  const [answers, setAnswers] = useState<string[]>(() => resume ? resume.answers : probs.map(() => ''));
  const [idx, setIdx] = useState(0);
  const [start] = useState(() => resume ? resume.start : Date.now());
  const [now, setNow] = useState(() => Date.now());
  const [done, setDone] = useState(false);
  // 答えるたびに端末へ残す（再読み込みや中断から続けられるように）
  useEffect(() => { if (!done) save(RUN_KEY, { size, start, items: probs.map(p => ({ gid: p.gid, seed: p.seed })), answers }); }, [answers, done, probs, size, start]);
  useEffect(() => { if (done) return; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, [done]);
  const left = Math.max(0, minutes * 60 - Math.floor((now - start) / 1000));
  const correctOf = (i: number) => {
    const p = probs[i], v = answers[i];
    if (v === '') return false;
    if (modes[i] === 'choice') return v === String(p.correct);
    const n = parseNum(v); return n !== null && numOk(p, n);
  };
  const finish = () => {
    if (done) return;
    setDone(true);
    try { localStorage.removeItem(RUN_KEY); } catch { /* noop */ }
    probs.forEach((p, i) => recordStat(p.gid, correctOf(i)));
    const score = probs.filter((_, i) => correctOf(i)).length;
    const hist = load<MockRec[]>(MOCK_KEY, []);
    hist.push({ date: new Date().toLocaleDateString('ja-JP'), score, total: probs.length, minutes: Math.round((Date.now() - start) / 60000), size });
    save(MOCK_KEY, hist.slice(-20));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (left === 0 && !done) finish(); }, [left]);

  if (done) {
    const score = probs.filter((_, i) => correctOf(i)).length;
    const pts = Math.round((score / probs.length) * 100);
    const byArea = AREAS.map(a => {
      const is = probs.map((p, i) => ({ p, i })).filter(x => GENERATOR_BY_ID[x.p.gid].area === a);
      return { a, n: is.length, ok: is.filter(x => correctOf(x.i)).length };
    }).filter(x => x.n > 0);
    const hist = load<MockRec[]>(MOCK_KEY, []).filter(h => h.size === size);
    return (
      <div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2.4rem', fontWeight: 900, color: pts >= 60 ? '#166534' : '#b45309' }}>{pts} <span style={{ fontSize: '1rem' }}>点</span></div>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem' }}>{probs.length}問中 {score}問正解（本番の合格の目安は60点）</p>
          {hist.length > 1 && <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>これまで：{hist.slice(-5).map(h => `${Math.round(h.score / h.total * 100)}点`).join(' → ')}</p>}
        </div>
        <div className="card">
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>分野別</h3>
          {byArea.map(x => (
            <div key={x.a} className="rq-result-row">
              <span className={`rq-result-dot ${x.ok === x.n ? 'ok' : 'ng'}`} />
              <span style={{ flex: 1, fontSize: '0.85rem' }}>{x.a}</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>{x.ok}/{x.n}</span>
            </div>
          ))}
        </div>
        <h3 style={{ fontSize: '1rem', margin: '1.25rem 0 0.5rem' }}>1問ずつの答え合わせ</h3>
        {probs.map((p, i) => (
          <details key={i} className="card pr-review" open={!correctOf(i)}>
            <summary>
              {correctOf(i) ? <CheckCircle2 size={16} color="#166534" /> : <XCircle size={16} color="#b91c1c" />}
              <span>問{i + 1}：{GENERATOR_BY_ID[p.gid].title}</span>
            </summary>
            <ProblemBody p={p} mode={modes[i]} value={answers[i]} onValue={() => { }} locked showAnswer renderContent={renderContent} />
            {modes[i] === 'number' && <p style={{ fontSize: '0.85rem' }}>あなたの答え：{answers[i] || '（未回答）'}</p>}
            <Steps p={p} {...props} />
          </details>
        ))}
        <button className="btn" onClick={onExit}>演習場に戻る</button>
      </div>
    );
  }

  const p = probs[idx];
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0');
  const answered = answers.filter(a => a !== '').length;
  return (
    <div>
      <div className="pr-mockbar">
        <span><Timer size={16} /> 残り {mm}:{ss}</span>
        <span>回答 {answered}/{probs.length}</span>
        <button className="btn" style={{ width: 'auto', padding: '0.35rem 0.8rem' }}
          onClick={() => { if (answered === probs.length || window.confirm(`まだ ${probs.length - answered} 問が未回答です。採点しますか？`)) finish(); }}>採点する</button>
      </div>
      <div className="pr-grid">
        {probs.map((_, i) => (
          <button key={i} className={`${i === idx ? 'cur' : ''} ${answers[i] !== '' ? 'ans' : ''}`} onClick={() => setIdx(i)} aria-label={`問${i + 1}${answers[i] !== '' ? '（回答済み）' : ''}`}>{answers[i] !== '' ? '✓' : ''}{i + 1}</button>
        ))}
      </div>
      <div className="card pr-card">
        <div className="pr-head"><span className="pr-type">問{idx + 1}（{modes[idx] === 'number' ? '数値入力' : '5肢選択'}）</span></div>
        <ProblemBody p={p} mode={modes[idx]} value={answers[idx]} locked={false} showAnswer={false} renderContent={renderContent}
          onValue={v => setAnswers(a => a.map((x, i) => (i === idx ? v : x)))} />
        <TablesToggle p={p} />
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          <button className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }} disabled={idx === 0} onClick={() => setIdx(idx - 1)}>前の問題</button>
          <button className="btn" style={{ width: 'auto' }} disabled={idx === probs.length - 1} onClick={() => setIdx(idx + 1)}>次の問題 <ArrowRight size={16} /></button>
        </div>
      </div>
    </div>
  );
};

export const Practice: React.FC<Props> = (props) => {
  const [tab, setTab] = useState<'one' | 'mock'>('one');
  const [run] = useState<MockRun | null>(loadRun);
  const [resume, setResume] = useState<MockRun | null>(null);
  const [mock, setMock] = useState<'full' | 'short' | null>(null);
  const [mockKey, setMockKey] = useState(0);
  if (mock) return <Mock key={mockKey} {...props} size={mock} resume={resume} onExit={() => { setMock(null); setResume(null); }} />;
  const hist = load<MockRec[]>(MOCK_KEY, []);
  return (
    <div>
      <p className="pr-intro">{PRACTICE_INTRO}</p>
      {run && (
        <div className="card pr-resume">
          <p style={{ margin: 0, fontWeight: 700 }}>途中の模試があります（{run.size === 'full' ? '90分・25問' : '30分・8問'}、回答 {run.answers.filter(a => a !== '').length}/{run.items.length}）</p>
          <p style={{ margin: '0.2rem 0 0.6rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>時間は始めたときから進んでいます。時間が過ぎていれば、続きを開くとすぐ採点します。</p>
          <button className="btn" style={{ width: 'auto' }} onClick={() => { setResume(run); setMockKey(k => k + 1); setMock(run.size); }}><Timer size={16} /> 模試の続きから</button>
        </div>
      )}
      <div className="pr-tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'one'} className={tab === 'one' ? 'on' : ''} onClick={() => setTab('one')}>1問ずつ練習</button>
        <button role="tab" aria-selected={tab === 'mock'} className={tab === 'mock' ? 'on' : ''} onClick={() => setTab('mock')}>模試</button>
      </div>
      {tab === 'one' ? <PracticeOne {...props} /> : (
        <div className="card" style={{ lineHeight: 1.8 }}>
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem' }}>模試</h3>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            5つの分野から、推定と検定をやや多めに出題します（公式の範囲表は配点を示していないので、配分はこのサイトの目安です）。数値入力と5肢選択が混ざり、時間が来ると自動で採点します。終わったら分野別の結果と、1問ずつの解き方が見られます。
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button className="btn" style={{ width: 'auto' }} onClick={() => { setMockKey(k => k + 1); setMock('full'); }}><Timer size={16} /> 本番と同じ 90分・25問</button>
            <button className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }} onClick={() => { setMockKey(k => k + 1); setMock('short'); }}>短い 30分・8問</button>
          </div>
          {hist.length > 0 && <p style={{ margin: '0.75rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>これまでの模試：{hist.slice(-5).map(h => `${h.date} ${Math.round(h.score / h.total * 100)}点`).join('、')}</p>}
        </div>
      )}
    </div>
  );
};
