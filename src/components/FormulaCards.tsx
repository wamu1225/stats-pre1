// 公式カード（12-04）。モジュールの主要公式を、名前から式を思い出す練習にして、理解度チェックと同じ間隔で出し直す。
// 自分で「思い出せた／思い出せなかった」を選ぶ。記録は utils/memory の同じ台帳（id は f:モジュール:番号）。
import React, { useState } from 'react';
import { Eye, Check, X, ArrowRight } from 'lucide-react';
import { MathDisplay } from './MathDisplay';
import { recordAnswer } from '../utils/memory';

export interface FormulaCard { id: string; mod: string; label: string; formula: string; moduleTitle: string; isNew: boolean; }
interface Props {
  cards: FormulaCard[];
  renderInline: (s: string) => React.ReactNode;
  onOpenModule: (id: string) => void;
  onDone: () => void;
}

export const FormulaCards: React.FC<Props> = ({ cards, renderInline, onOpenModule, onDone }) => {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [okCount, setOkCount] = useState(0);
  if (cards.length === 0) return null;
  const c = cards[i];
  if (!c) {
    return (
      <div className="card fc-card">
        <p style={{ margin: 0, fontWeight: 700 }}>公式カードは今日の分が終わりました（{cards.length}枚中 {okCount}枚を思い出せました）。</p>
        <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>思い出せなかったカードは明日、思い出せたカードは数日後にまた出ます。</p>
      </div>
    );
  }
  const answer = (ok: boolean) => {
    recordAnswer(c.id, c.mod, ok);
    if (ok) setOkCount(n => n + 1);
    setOpen(false);
    if (i + 1 >= cards.length) onDone();
    setI(i + 1);
  };
  return (
    <div className="card fc-card">
      <div className="fc-head">
        <span>公式カード {i + 1} / {cards.length}{c.isNew ? '（初めて）' : ''}</span>
        <button className="btn-link" onClick={() => onOpenModule(c.mod)}>{renderInline(c.moduleTitle)} <ArrowRight size={12} /></button>
      </div>
      <p className="fc-label">{c.label}</p>
      {!open ? (
        <button className="btn" style={{ width: 'auto' }} onClick={() => setOpen(true)}><Eye size={16} /> 式を思い出してから開く</button>
      ) : (
        <>
          <div className="fc-formula"><MathDisplay formula={c.formula} /></div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button className="btn" style={{ width: 'auto', background: '#166534' }} onClick={() => answer(true)}><Check size={16} /> 思い出せた</button>
            <button className="btn" style={{ width: 'auto', background: 'var(--bg-warm)', color: 'var(--text)', border: '1px solid var(--border)' }} onClick={() => answer(false)}><X size={16} /> 思い出せなかった</button>
          </div>
        </>
      )}
    </div>
  );
};
