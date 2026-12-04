// 統計数値表（付表1〜4に相当）。/tables/ のページと、演習場で問題ごとに開く表の両方で使う（12-04）
import React from 'react';
import { NORMAL_UPPER, T_TABLE, T_ALPHAS, CHI2_TABLE, CHI2_ALPHAS, F05, F025, F01, F_DF1, F_DF2 } from '../data/practice/tables';
import type { TableKind } from '../data/practice/generators';

const f3 = (x: number) => x.toFixed(3);
// 縦にも高さを決めて中でスクロールさせ、見出しの行と左の列を固定して見えるようにする
const wrap: React.CSSProperties = { maxWidth: '100%', maxHeight: '60vh', overflow: 'auto', WebkitOverflowScrolling: 'touch', margin: '0.5rem 0 1rem', border: '1px solid var(--border)', borderRadius: 8 };

export const NormalTable: React.FC = () => (
  <>
  <p className="stat-cap" id="tb-z">付表1 標準正規分布の上側確率 P(Z &gt; z)。行が z の小数第1位まで、列が小数第2位</p>
  <div style={wrap}>
    <table className="stat-table">      <thead><tr><th>z</th>{Array.from({ length: 10 }, (_, j) => <th key={j}>.0{j}</th>)}</tr></thead>
      <tbody>
        {Array.from({ length: 40 }, (_, i) => (
          <tr key={i}><th>{(i / 10).toFixed(1)}</th>{Array.from({ length: 10 }, (_, j) => <td key={j}>{NORMAL_UPPER[i * 10 + j].toFixed(4)}</td>)}</tr>
        ))}
      </tbody>
    </table>
  </div>
  </>
);

export const TTable: React.FC = () => (
  <>
  <p className="stat-cap" id="tb-t">付表2 t 分布の上側 α 点 t<sub>α</sub>(ν)。ν は自由度</p>
  <div style={wrap}>
    <table className="stat-table">      <thead><tr><th>ν＼α</th>{T_ALPHAS.map(a => <th key={a}>{a}</th>)}</tr></thead>
      <tbody>
        {Object.entries(T_TABLE).map(([df, v]) => <tr key={df}><th>{df}</th>{v.map((x, i) => <td key={i}>{f3(x)}</td>)}</tr>)}
        <tr><th>∞</th>{[1.282, 1.645, 1.96, 2.326, 2.576].map((x, i) => <td key={i}>{f3(x)}</td>)}</tr>
      </tbody>
    </table>
  </div>
  </>
);

export const Chi2Table: React.FC = () => (
  <>
  <p className="stat-cap" id="tb-chi2">付表3 χ² 分布の上側 α 点 χ²<sub>α</sub>(ν)</p>
  <div style={wrap}>
    <table className="stat-table">      <thead><tr><th>ν＼α</th>{CHI2_ALPHAS.map(a => <th key={a}>{a}</th>)}</tr></thead>
      <tbody>{Object.entries(CHI2_TABLE).map(([df, v]) => <tr key={df}><th>{df}</th>{v.map((x, i) => <td key={i}>{f3(x)}</td>)}</tr>)}</tbody>
    </table>
  </div>
  </>
);

export const FTable: React.FC<{ alpha: 0.05 | 0.025 | 0.01 }> = ({ alpha }) => {
  const T = alpha === 0.05 ? F05 : alpha === 0.025 ? F025 : F01;
  return (
    <>
    <p className="stat-cap" id={`tb-f-${alpha}`}>付表4 F 分布の上側 {alpha} 点 F<sub>{alpha}</sub>(ν₁, ν₂)。列が分子の自由度 ν₁、行が分母の自由度 ν₂</p>
    <div style={wrap}>
      <table className="stat-table">        <thead><tr><th>ν₂＼ν₁</th>{F_DF1.map(m => <th key={m}>{m}</th>)}</tr></thead>
        <tbody>{F_DF2.map(n => <tr key={n}><th>{n}</th>{F_DF1.map(m => <td key={m}>{f3(T[`${m},${n}`])}</td>)}</tr>)}</tbody>
      </table>
    </div>
    </>
  );
};

export const TableFor: React.FC<{ kind: TableKind }> = ({ kind }) =>
  kind === 'z' ? <NormalTable /> : kind === 't' ? <TTable /> : kind === 'chi2' ? <Chi2Table /> : <><FTable alpha={0.05} /><FTable alpha={0.025} /></>;

