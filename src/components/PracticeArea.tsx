// 分野ごとの例題の頁（/practice/<分野>/）。例題は読み込み後も残し、数値の変わる問題は頁の下に置く
import React, { useMemo, useState } from 'react';
import { ArrowRight, Timer } from 'lucide-react';
import type { AreaPage } from '../data/practice/areas';
import { GENERATOR_BY_ID } from '../data/practice/generators';
import { PracticeOne } from './Practice';
import { sitePath, spaClick } from '../utils/spaLink';

interface Props {
  area: AreaPage;
  initialType?: string;
  renderContent: (text: string) => React.ReactNode;
  renderInline: (text: string) => React.ReactNode;
  onOpenModule: (id: string) => void;
  moduleTitle: (id: string) => string;
}

export const PracticeArea: React.FC<Props> = (props) => {
  const { area, renderContent, renderInline, onOpenModule, moduleTitle } = props;
  const types = useMemo(() => area.items.map(i => i.gid), [area]);
  const [solve, setSolve] = useState<{ gid?: string; n: number }>({ gid: props.initialType, n: 0 });
  const start = (gid: string) => {
    setSolve(s => ({ gid, n: s.n + 1 }));
    document.getElementById('solve')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <div className="content-body area-page">
      <h1 className="page-title">{area.title}</h1>
      {renderContent(area.intro)}
      {area.items.map((it, i) => (
        <section key={it.gid} id={it.gid} className="area-item">
          <h3 className="content-h3">{i + 1}. {it.title}</h3>
          <div className="area-q">{renderContent(it.q)}</div>
          {renderContent(it.body)}
          <p className="area-links">
            <a href={sitePath(GENERATOR_BY_ID[it.gid].moduleId)} onClick={spaClick(() => onOpenModule(GENERATOR_BY_ID[it.gid].moduleId))}>解説：{renderInline(moduleTitle(GENERATOR_BY_ID[it.gid].moduleId))}</a>
            <a href="#solve" onClick={spaClick(() => start(it.gid))}>この型を数値を変えて解く <ArrowRight size={12} /></a>
          </p>
        </section>
      ))}
      <section id="solve" className="area-item">
        <h3 className="content-h3"><Timer size={18} /> 数値を変えて解く</h3>
        <p className="content-p">このページの{area.items.length}{area.items.length < 10 ? 'つ' : ''}の型から、本番と同じ数値入力の問題を出します。数値は出すたびに変わります。</p>
        <PracticeOne key={`${solve.gid ?? 'any'}-${solve.n}`} types={types} initialType={solve.gid} renderContent={renderContent} renderInline={renderInline} onOpenModule={onOpenModule} moduleTitle={moduleTitle} />
      </section>
    </div>
  );
};
