// stats-app/src/components/Quiz.tsx
// モジュール末尾の理解度チェック。12-04：間違えたら正解の選択肢も示す、1問ごとに記録して復習へ回す（utils/memory）、
// 終わったら結果と「間違えた問題だけもう一度」を出す。8割以上を「合格」として、届かなければやり直しを先に勧める。
import React, { useRef, useState } from 'react';
import { type QuizQuestion } from '../data/modules';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export const PASS_RATE = 0.8;

interface Props {
  questions: QuizQuestion[];
  onComplete: (score: number, total: number) => void;
  renderContent: (text: string) => React.ReactNode;
  showModuleLabel?: string;
  onAnswer?: (qid: string, correct: boolean) => void;
  // 合格に届かなかったときに勧める、このモジュールが本文で参照している前のモジュール
  prereqs?: { id: string; title: string }[];
  onOpenModule?: (id: string) => void;
  renderInline?: (text: string) => React.ReactNode;
  // これまでの最高点（再読み込みしても前回の結果が分かるように）
  best?: { score: number; total: number } | null;
}

export const Quiz: React.FC<Props> = ({ questions, onComplete, renderContent, showModuleLabel, onAnswer, prereqs, onOpenModule, renderInline, best }) => {
  // set：いま解いている問題の並び（最初は全問、やり直しでは間違えた問題だけ）
  const [set, setSet] = useState<QuizQuestion[]>(questions);
  const [round, setRound] = useState(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<QuizQuestion[]>([]);
  const [done, setDone] = useState(false);
  const [firstScore, setFirstScore] = useState<number | null>(null);
  const [firstWrong, setFirstWrong] = useState<QuizQuestion[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);

  const question = set[currentIdx];

  const handleSelect = (idx: number) => {
    if (selected !== null || !question) return;
    setSelected(idx);
    const correct = idx === question.correctAnswer;
    if (!correct) setWrong(w => [...w, question]);
    onAnswer?.(question.id, correct);
  };

  const scrollTop = () => {
    const el = rootRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top;
    if (y < 0) window.scrollTo({ top: window.scrollY + y - 12, behavior: 'instant' });
  };

  const next = () => {
    if (currentIdx + 1 < set.length) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
      scrollTop();
      return;
    }
    // 1周終わり
    const wrongNow = wrong.length;
    if (round === 1) {
      setFirstScore(set.length - wrongNow);
      setFirstWrong(wrong);
      onComplete(set.length - wrongNow, set.length); // 点は最初の1周で数える
    }
    setDone(true);
    scrollTop();
  };

  const restart = (qs: QuizQuestion[]) => {
    setSet(qs);
    setRound(r => r + 1);
    setCurrentIdx(0);
    setSelected(null);
    setWrong([]);
    setDone(false);
    scrollTop();
  };

  if (done) {
    const total = questions.length;
    const score = firstScore ?? 0;
    const passed = score >= Math.ceil(total * PASS_RATE);
    const roundWrong = wrong.length;
    return (
      <div ref={rootRef} className="card quiz-result" style={{ border: '1px solid var(--border)' }}>
        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>理解度チェックの結果</h3>
        <p style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, color: passed ? '#166534' : '#b45309' }}>
          {score} / {total} 問正解
        </p>
        <p style={{ margin: '0.4rem 0 0', fontSize: '0.88rem', lineHeight: 1.7 }}>
          {passed
            ? 'このモジュールは合格です（8割以上）。解いた問題は、忘れかけたころに「今日の復習」に出てきます。'
            : `合格は${Math.ceil(total * PASS_RATE)}問以上です。間違えた問題の解説を読み直してから、もう一度解いてみましょう。`}
        </p>
        {!passed && prereqs && prereqs.length > 0 && onOpenModule && (
          <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', lineHeight: 1.7 }}>
            <p style={{ margin: '0 0 0.3rem', fontWeight: 700 }}>このモジュールが前提にしているページ：</p>
            <div className="links-row">
              {prereqs.slice(0, 3).map(p => (
                <button key={p.id} className="btn-link" onClick={() => onOpenModule(p.id)}>{renderInline ? renderInline(p.title) : p.title}</button>
              ))}
            </div>
          </div>
        )}
        {round > 1 && (
          <p style={{ margin: '0.4rem 0 0', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {roundWrong === 0 ? 'やり直した問題はすべて正解しました。' : `やり直しで、まだ ${roundWrong} 問を間違えています。`}
            {!passed && ' やり直しの正解は合格の判定に入りません。合格を記録するには「最初から解き直す」で8割以上を正解してください。'}
          </p>
        )}
        {firstWrong.length > 0 && round === 1 && (
          <details className="quiz-wrong-list">
            <summary>間違えた {firstWrong.length} 問と解説を見る</summary>
            {firstWrong.map(q => (
              <div key={q.id} className="quiz-wrong-item">
                <div style={{ fontWeight: 600 }}>{renderContent(q.question)}</div>
                <div style={{ color: '#166534', fontWeight: 700, margin: '0.3rem 0' }}>正解：{renderContent(q.options[q.correctAnswer])}</div>
                <div>{renderContent(q.explanation)}</div>
              </div>
            ))}
          </details>
        )}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
          {roundWrong > 0 && (
            <button className="btn" style={{ width: 'auto' }} onClick={() => restart(wrong)}>
              <RotateCcw size={16} /> 間違えた {roundWrong} 問だけもう一度
            </button>
          )}
          <button className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }}
            onClick={() => { setFirstScore(null); setRound(0); restart(questions); }}>
            最初から解き直す
          </button>
        </div>
      </div>
    );
  }

  if (!question) return null;

  const isCorrect = selected !== null && selected === question.correctAnswer;
  // Decide if we should use 2-column layout based on option length
  const isCompact = question.options.every(opt => opt.length < 15);

  return (
    <div ref={rootRef} className="card" style={{ border: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{round > 1 ? '間違えた問題をもう一度' : '理解度チェック'}</h3>
          {showModuleLabel && <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>{showModuleLabel}</span>}
          {best && round === 1 && currentIdx === 0 && <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>これまでの最高：{best.score}/{best.total}{best.score >= Math.ceil(best.total * PASS_RATE) ? '（合格）' : ''}</span>}
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          質問 {currentIdx + 1} / {set.length}
        </span>
      </div>

      <div style={{ marginBottom: '1.25rem', fontSize: '1rem', fontWeight: 600, lineHeight: 1.6 }}>
        {renderContent(question.question)}
      </div>

      <div className={clsx("quiz-options", isCompact && "compact")}>
        {question.options.map((opt, i) => {
          const isAns = i === question.correctAnswer;
          const showAns = selected !== null && isAns && selected !== i; // 間違えたときに正解を示す
          return (
            <button
              key={`${round}-${currentIdx}-${i}`}
              className="btn"
              style={{
                background: selected === i
                  ? (isAns ? '#166534' : '#b91c1c')
                  : 'var(--card-bg)',
                color: selected === i ? 'white' : 'var(--text)',
                justifyContent: 'space-between',
                border: selected === i ? 'none' : showAns ? '2px solid #166534' : '1px solid var(--border)',
                textAlign: 'left',
                padding: '0.75rem 1rem',
                boxShadow: 'none',
                fontWeight: 500,
                fontSize: '0.9rem'
              }}
              onClick={() => handleSelect(i)}
            >
              <div style={{ flex: 1 }}>{renderContent(opt)}</div>
              {selected === i && (isAns ? <CheckCircle2 size={18} /> : <XCircle size={18} />)}
              {showAns && <span style={{ color: '#166534', fontSize: '0.75rem', fontWeight: 700, flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 2 }}><CheckCircle2 size={16} />正解</span>}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--bg-warm)', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
          >
            <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.6 }}>
              <strong style={{ color: isCorrect ? '#166534' : '#b91c1c' }}>
                {isCorrect ? '正解！' : '不正解。緑の枠が正解です。'}
              </strong><br />
              {renderContent(question.explanation)}
            </p>
            <button
              className="btn"
              style={{ marginTop: '1rem', width: 'auto', padding: '0.5rem 1rem' }}
              onClick={next}
            >
              {currentIdx + 1 < set.length ? '次の問題へ' : '結果を見る'}
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
