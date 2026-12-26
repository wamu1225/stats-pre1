// stats-app/src/components/InteractiveGraph.tsx
import React, { useState, useMemo } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Scatter,
  Line,
  ComposedChart,
  Area,
  Bar,
  ReferenceLine,
} from 'recharts';
import { motion } from 'framer-motion';
import { normalPDF, tPDF, chi2PDF, fPDF } from '../utils/math';
import { standardNormalPairs, whitenedPairs, mcmcTarget, runMetropolis } from '../utils/simDraws';
import { BarChart3 } from 'lucide-react';

interface Props {
  type: 'normal' | 't' | 'chi2' | 'f' | 'pca' | 'regression' | 'logistic' | 'mcmc' | 'gibbs' | 'update' | 'overfit' | 'outlier' | 'multico';
  renderContent?: (text: string) => React.ReactNode;
}

const typeToTitle: Record<string, string> = {
  normal: '中心極限定理：正規分布への収束',
  t: 't分布：自由度と裾の厚さ',
  chi2: 'χ²分布：自由度による形状の変化',
  f: 'F分布：2つの分散の比較',
  pca: '主成分分析：情報の集約',
  outlier: '判別分析：グループ境界の決まり方',
  mcmc: 'サンプルで分布を近似する',
  update: 'ベイズ更新：事後分布の変化',
  overfit: '過学習：モデルの複雑さと汎化性能',
  multico: '多重共線性：不安定な係数'
};

// 乱数の列は utils/simDraws に固定シードで置く。スライダーを動かすたびに点群が総入れ替えに
// なると「動かして観察する」体験にならないため、相関係数はその上への線形変換で表現する。
// χ² の横軸の右端（期待値 k ＋ 標準偏差 √(2k) の4つ分。小さい k でも 20 は確保）
function chi2XMax(k: number): number {
  return Math.max(20, Math.ceil((k + 4 * Math.sqrt(2 * k)) / 10) * 10);
}
function niceStep(xMax: number): number {
  return xMax <= 20 ? 5 : xMax <= 50 ? 10 : 20;
}
// t 分布の上側2.5%点：0 から x までの面積が 0.475 になる x を二分法で求める
function tUpper025(df: number): number {
  let lo = 0, hi = 15;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (simpson(x => tPDF(x, df), 0, mid, 400) < 0.475) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}
function simpson(f: (x: number) => number, a: number, b: number, m: number): number {
  const h = (b - a) / m;
  let s = f(a) + f(b);
  for (let i = 1; i < m; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
  return (s * h) / 3;
}

export const InteractiveGraph: React.FC<Props> = ({ type }) => {
  const title = typeToTitle[type] || '統計シミュレーター';
  const [n, setN] = useState(10);
  const [df, setDf] = useState(type === 't' ? 4 : 3);
  const [df2, setDf2] = useState(10);
  const [degree, setDegree] = useState(1);
  const [corr, setCorr] = useState(0.9);
  const [pcaCorr, setPcaCorr] = useState(0.4);
  const [ldaCorr, setLdaCorr] = useState(0.3);
  const [mcmcN, setMcmcN] = useState(300);
  const basePairs = useMemo(() => whitenedPairs(60, 42), []);
  const mcmcSamples = useMemo(() => runMetropolis(1500, 2), []);
  const ldaBasePairs = useMemo(
    () => ({ g1: standardNormalPairs(30, 7), g2: standardNormalPairs(30, 99) }),
    [],
  );

  // Data generation for charts
  const chartData = useMemo(() => {
    const data = [];
    if (type === 'normal') {
      // CLT visualization using Gamma distribution (exact sum of n Exp(1) variables).
      // Exp(1) has mean=1, var=1 and skewness=2 — visibly skewed at small n, converging
      // to N(0,1) around n=10~30, which matches the explanatory text.
      // Z = (X - n) / sqrt(n) standardizes Gamma(n,1) to mean=0, var=1.
      // f_Z(z) = gammaPDF(z*sqrt(n) + n, n) * sqrt(n)
      // gammaPDF computed in log-space to avoid factorial overflow.
      const sqrtN = Math.sqrt(n);

      const gammaPDF = (x: number, k: number): number => {
        if (x <= 0) return 0;
        let logFactKm1 = 0;
        for (let i = 2; i <= k - 1; i++) logFactKm1 += Math.log(i);
        return Math.exp((k - 1) * Math.log(x) - x - logFactKm1);
      };

      // Integer steps keep the x labels exact ("-3.00", not "-0.00"). The exact Gamma density is
      // drawn for every n: at n=30 the skewness 2/sqrt(n) is still 0.37, and the text says so.
      for (let i = -80; i <= 80; i++) {
        const z = i / 20;
        const s = z * sqrtN + n;
        const density = gammaPDF(s, n) * sqrtN;
        data.push({ x: z.toFixed(2), y: Math.max(0, density), ref: normalPDF(z, 0, 1) });
      }
    } else if (type === 't') {
      // 横軸は数値で持ち、目盛りを -4・-2・0・2・4 に固定する（文字列の x では目盛りが -2.2・-0.4 のように半端になっていた）
      const q = tUpper025(df);
      for (let i = -80; i <= 80; i++) {
        const x = i / 20;
        data.push({ x, y: tPDF(x, df), normal: normalPDF(x, 0, 1), tail: Math.abs(x) >= q - 1e-9 ? tPDF(x, df) : null });
      }
    } else if (type === 'chi2') {
      // 自由度が大きいと山が右へ動くので、横軸の右端を期待値＋標準偏差4つ分まで広げる
      const xMax = chi2XMax(df);
      for (let i = 1; i <= 160; i++) {
        const x = (xMax * i) / 160;
        data.push({ x, y: chi2PDF(x, df) });
      }
    } else if (type === 'f') {
      for (let i = 1; i <= 200; i++) {
        const x = i / 40;
        data.push({ x, y: fPDF(x, df, df2) });
      }
    } else if (type === 'update') {
      // Simple Bayesian Update Visualization
      const pMean = 0, pStd = 1.0;
      const dMean = 1.5, dStd = 0.5;
      const postVar = 1 / (1/(pStd**2) + n/(dStd**2));
      const postMean = postVar * (pMean/(pStd**2) + (n * dMean)/(dStd**2));
      const postStd = Math.sqrt(postVar);
      for (let x = -4; x <= 4; x += 0.1) {
        data.push({ x: Math.round(x * 10) / 10, prior: normalPDF(x, pMean, pStd), posterior: normalPDF(x, postMean, postStd) });
      }
    } else if (type === 'overfit') {
      const basePoints = [{ x: -3, y: -2 }, { x: -1, y: -0.5 }, { x: 0, y: 0.2 }, { x: 1, y: 0.8 }, { x: 3, y: 2.5 }];
      const line = [];
      for (let x = -4; x <= 4; x += 0.2) {
        let y = 0;
        if (degree === 1) y = 0.7 * x;
        else if (degree === 2) y = 0.1 * x * x + 0.7 * x;
        else y = 0.05 * Math.pow(x, 5) - 0.1 * Math.pow(x, 3) + 0.7 * x + Math.sin(x * 3) * 0.5;
        line.push({ x, y });
      }
      return { line, dots: basePoints };
    } else if (type === 'pca') {
      // 分散1の標準化済み2変数（相関 pcaCorr）。共分散行列 [[1,ρ],[ρ,1]] の固有ベクトルは
      // 常に (1,1)/√2 と (1,-1)/√2、固有値は 1+ρ と 1-ρ（ρ≥0の場合、第1主成分は(1,1)方向）。
      const rho = pcaCorr;
      const points = basePairs.map(({ z1, z2 }) => ({
        x: z1,
        y: rho * z1 + Math.sqrt(1 - rho * rho) * z2,
      }));
      const dir = { x: Math.SQRT1_2, y: Math.SQRT1_2 }; // 第1主成分の方向（ρ≥0）
      const span = 2.8;
      const axis = [
        { x: -span * dir.x, y: -span * dir.y },
        { x: span * dir.x, y: span * dir.y },
      ];
      const axis2 = [
        { x: -span * 0.5 * dir.x, y: span * 0.5 * dir.y },
        { x: span * 0.5 * dir.x, y: -span * 0.5 * dir.y },
      ];
      const contribution = (1 + rho) / 2;
      return { points, axis, axis2, contribution, rho };
    } else if (type === 'outlier') {
      // 判別分析：等分散2群 Σ=[[1,ρ],[ρ,1]]、平均差 μ1-μ2=(-2sep,0)（本文の例と同じ、差2） のとき、
      // フィッシャーの判別方向は w ∝ Σ^-1(μ1-μ2) ∝ (1, -ρ)。境界（wに直交）は方向 (ρ, 1) を通る。
      const rho = ldaCorr;
      const sep = 1;
      const transform = (z1: number, z2: number, cx: number) => ({
        x: cx + z1,
        y: rho * z1 + Math.sqrt(1 - rho * rho) * z2,
      });
      const group1 = ldaBasePairs.g1.map(({ z1, z2 }) => transform(z1, z2, -sep));
      const group2 = ldaBasePairs.g2.map(({ z1, z2 }) => transform(z1, z2, sep));
      const span = 5;
      const bLen = Math.sqrt(rho * rho + 1);
      const boundary = [
        { x: -span * (rho / bLen), y: -span * (1 / bLen) },
        { x: span * (rho / bLen), y: span * (1 / bLen) },
      ];
      // 誤りの数：LDA は w·x の符号（w ∝ (1, −ρ)）、中点で垂直に切る境界は x の符号で振り分ける
      const errLda = group1.filter((p) => p.x - rho * p.y > 0).length + group2.filter((p) => p.x - rho * p.y < 0).length;
      const errMid = group1.filter((p) => p.x > 0).length + group2.filter((p) => p.x < 0).length;
      return { group1, group2, boundary, errLda, errMid };
    } else if (type === 'mcmc') {
      const used = mcmcSamples.slice(0, mcmcN);
      const binWidth = 0.5;
      const min = -5, max = 5;
      const binCount = Math.round((max - min) / binWidth);
      const counts = new Array(binCount).fill(0);
      for (const s of used) {
        const idx = Math.min(binCount - 1, Math.max(0, Math.floor((s - min) / binWidth)));
        counts[idx]++;
      }
      const hist = counts.map((c, i) => {
        const x = min + (i + 0.5) * binWidth;
        return { x, density: c / (used.length * binWidth), target: mcmcTarget(x) };
      });
      return { hist };
    }
    return data;
  }, [type, n, df, df2, degree, pcaCorr, basePairs, ldaCorr, ldaBasePairs, mcmcN, mcmcSamples]);

  const renderChart = () => {
    if (type === 't' || type === 'chi2' || type === 'f') {
      const d = chartData as { x: number; y: number; normal?: number }[];
      const xMax = type === 't' ? 4 : type === 'chi2' ? chi2XMax(df) : 5;
      const step = type === 'chi2' ? niceStep(xMax) : 1;
      const ticks = type === 't' ? [-4, -2, 0, 2, 4] : Array.from({ length: Math.floor(xMax / step) + 1 }, (_, i) => i * step);
      // 自由度1・2では 0 の近くで密度が無限に大きくなるので、縦軸の上限を決めてはみ出した分は切る
      const yTop = type === 't' ? 0.42 : type === 'chi2' ? Math.min(0.5, Math.max(...d.map(p => p.y)) * 1.15) : Math.min(1.6, Math.max(...d.map(p => p.y)) * 1.15);
      return (
        <div>
          <ResponsiveContainer width="100%" height={190}>
            <ComposedChart data={d} margin={{ top: 10, right: 12, left: 4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis type="number" dataKey="x" domain={[type === 't' ? -4 : 0, xMax]} ticks={ticks} interval={0} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis hide domain={[0, yTop]} allowDataOverflow />
              {type === 't' && <Area type="monotone" dataKey="tail" fill="#be123c" fillOpacity={0.4} stroke="none" connectNulls={false} isAnimationActive={false} />}
              {type === 't' && <Line type="monotone" dataKey="normal" stroke="#94a3b8" strokeDasharray="5 5" dot={false} isAnimationActive={false} />}
              {type === 'chi2' && <ReferenceLine x={df} stroke="#dc2626" strokeDasharray="4 3" />}
              {type === 'f' && <ReferenceLine x={1} stroke="#dc2626" strokeDasharray="4 3" />}
              {type === 't'
                ? <Line type="monotone" dataKey="y" stroke="var(--primary)" strokeWidth={2} dot={false} isAnimationActive={false} />
                : <Area type="monotone" dataKey="y" fill="var(--primary)" stroke="var(--primary)" fillOpacity={0.3} dot={false} isAnimationActive={false} />}
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#475569', marginTop: 2 }}>
            {type === 't' ? '青：自由度 ' + df + ' の t 分布、点線：標準正規分布' : type === 'chi2' ? '赤い点線＝期待値 k。' : '赤い点線＝比が1（2つの標本分散が等しい）。'}
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: 4 }}>
            {type === 't'
              ? <>赤は左右2.5%ずつ。倍率（右側2.5%の点）：<b>{tUpper025(df).toFixed(3)}</b>（標準正規分布では 1.960）</>
              : type === 'chi2'
                ? <>自由度 k = {df}：期待値 {df}、分散 {2 * df}</>
                : <>F({df}, {df2})：{df2 > 2 ? <>期待値 {df2}/({df2}−2) ≈ {(df2 / (df2 - 2)).toFixed(2)}</> : <>分母の自由度が2以下では期待値なし</>}</>}
          </div>
        </div>
      );
    }
    if (type === 'overfit') {
      const { line, dots } = chartData as { line: { x: number; y: number }[], dots: { x: number; y: number }[] };
      const aic = degree === 1 ? 45 : degree === 2 ? 42 : 88;
      return (
        <div style={{ position: 'relative' }}>
          <div className="stat-badge" style={{ position: 'absolute', top: -10, right: 0, zIndex: 10, background: aic > 50 ? '#ef4444' : '#22c55e', color: 'white' }}>
            AIC: {aic} ({aic > 50 ? '過学習' : '良好'})
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={line} margin={{ top: 20, right: 20, left: 4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="x" hide />
              <YAxis domain={[-4, 4]} hide />
              <Line type="monotone" dataKey="y" stroke="var(--primary)" strokeWidth={3} dot={false} isAnimationActive={false} />
              <Scatter data={dots} fill="#1e293b" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (type === 'pca') {
      const { points, axis, axis2, contribution, rho } = chartData as { points: { x: number; y: number }[]; axis: { x: number; y: number }[]; axis2: { x: number; y: number }[]; contribution: number; rho: number };
      return (
        <div style={{ position: 'relative' }}>
          <div className="stat-badge" style={{ position: 'absolute', top: -10, right: 0, zIndex: 10, background: 'var(--primary-solid)', color: 'white' }}>
            赤線の向きの分散: {(1 + rho).toFixed(2)}
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart margin={{ top: 24, right: 16, left: 0, bottom: 18 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey="x" domain={[-3.5, 3.5]} ticks={[-3, -2, -1, 0, 1, 2, 3]} tick={{ fontSize: 11 }} label={{ value: '数学（標準化）', position: 'insideBottom', offset: -12, fontSize: 11 }} />
              <YAxis type="number" dataKey="y" domain={[-3.5, 3.5]} ticks={[-3, -2, -1, 0, 1, 2, 3]} tick={{ fontSize: 11 }} width={36} label={{ value: '理科（標準化）', angle: -90, position: 'insideLeft', offset: 6, fontSize: 11, style: { textAnchor: 'middle' } }} />
              <Scatter data={points} dataKey="y" fill="var(--primary)" fillOpacity={0.55} isAnimationActive={false} />
              <Line data={axis} dataKey="y" stroke="#ef4444" strokeWidth={2.5} dot={false} isAnimationActive={false} />
              <Line data={axis2} dataKey="y" stroke="#64748b" strokeWidth={2} strokeDasharray="5 4" dot={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary, #64748b)', marginTop: 2 }}>
            固有値 λ₁ = 1 + {rho.toFixed(2)} = {(1 + rho).toFixed(2)}、λ₂ = 1 − {rho.toFixed(2)} = {(1 - rho).toFixed(2)}
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
            赤線: 第1主成分、灰色の破線: 第2主成分。相関を強めるとデータが赤線上に集中します。
          </div>
        </div>
      );
    }

    if (type === 'outlier') {
      const { group1, group2, boundary, errLda, errMid } = chartData as { group1: { x: number; y: number }[]; group2: { x: number; y: number }[]; boundary: { x: number; y: number }[]; errLda: number; errMid: number };
      return (
        <div>
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart margin={{ top: 10, right: 16, left: 0, bottom: 18 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey="x" domain={[-4, 4]} ticks={[-4, -2, 0, 2, 4]} allowDataOverflow tick={{ fontSize: 11 }} label={{ value: '横軸 「無料」x₁（中点を0）・縦軸 長さ x₂', position: 'insideBottom', offset: -12, fontSize: 11 }} />
              <YAxis type="number" dataKey="y" domain={[-3, 3]} ticks={[-3, -2, -1, 0, 1, 2, 3]} allowDataOverflow tick={{ fontSize: 11 }} width={28} />
              <Scatter data={group1} dataKey="y" fill="#0f766e" fillOpacity={0.6} isAnimationActive={false} />
              <Scatter data={group2} dataKey="y" fill="#be123c" fillOpacity={0.6} isAnimationActive={false} />
              <Line data={[{ x: 0, y: -3 }, { x: 0, y: 3 }]} dataKey="y" stroke="#64748b" strokeWidth={2} strokeDasharray="5 4" dot={false} isAnimationActive={false} />
              <Line data={boundary} dataKey="y" stroke="#4338ca" strokeWidth={2.5} dot={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
            緑の点: 正常、赤の点: スパム。藍の線: LDA の境界、灰の破線:「無料」だけの境界。
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary, #64748b)', marginTop: 2 }}>
            誤って振り分けた点（{group1.length + group2.length}点中）：LDA の境界 {errLda}点／灰の破線 {errMid}点
          </div>
        </div>
      );
    }

    if (type === 'mcmc') {
      const { hist } = chartData as { hist: { x: number; density: number; target: number }[] };
      return (
        <div>
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={hist} margin={{ top: 10, right: 10, left: 4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="x" type="number" domain={[-5, 5]} ticks={[-4, -2, 0, 2, 4]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis hide />
              <Bar dataKey="density" fill="var(--primary)" fillOpacity={0.5} isAnimationActive={false} />
              <Line dataKey="target" stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
            横軸：母数の値。赤線：答えの分かっている事後分布の例（山が2つ）。棒：サンプルのヒストグラム。サンプル数を増やすと棒が赤線に近づきます。
          </div>
        </div>
      );
    }

    if (type === 'multico') {
      const instability = corr > 0.95 ? (corr - 0.95) * 100 : 0;
      return (
        <div style={{ height: 180, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-warm)', borderRadius: '12px' }}>
          <div className="stat-badge" style={{ marginBottom: '1rem', background: corr > 0.9 ? '#ef4444' : '#22c55e', color: 'white' }}>
            VIF: {(1 / (1 - corr * corr)).toFixed(1)}
          </div>
          <motion.div
            animate={{ rotateX: 45, rotateZ: instability * 10 }}
            style={{ width: 80, height: 80, background: 'var(--primary-solid)', opacity: 0.6, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.8rem', fontWeight: 800 }}
          >
            回帰平面
          </motion.div>
          <div style={{ fontSize: '0.75rem', marginTop: '1rem', color: '#64748b' }}>相関が高いと推定量が不安定になります</div>
        </div>
      );
    }

    if (type === 'normal') {
      const chartD = chartData as { x: string; y: number; ref: number }[];
      return (
        <div>
          <ResponsiveContainer width="100%" height={190}>
            <ComposedChart data={chartD} margin={{ top: 10, right: 10, left: 4, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="x" ticks={['-3.00', '-2.00', '-1.00', '0.00', '1.00', '2.00', '3.00']} tickFormatter={(v: string) => String(parseFloat(v))} tick={{ fontSize: 11 }} interval={0} />
              <YAxis hide />
              <Area type="monotone" dataKey="y" fill="var(--primary)" stroke="var(--primary)" fillOpacity={0.3} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="ref" stroke="#94a3b8" strokeDasharray="5 5" dot={false} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
          <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
            元の分布＝指数分布（右に歪み、歪度2）。点線: N(0,1)。横軸は標準化した平均。
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: 4 }}>
            n = {n} のとき、標準化した平均の歪度 2/√n ≈ {(2 / Math.sqrt(n)).toFixed(2)}（元の歪度2 ÷ √n。0 で左右対称）
          </div>
        </div>
      );
    }

    const data = chartData as { x: string | number; [key: string]: unknown }[];
    return (
      <>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="x" {...(type === 'update' ? { type: 'number' as const, domain: [-4, 4], ticks: [-4, -2, 0, 1.5, 4] } : {})} tick={{ fontSize: 11, fill: '#64748b' }} interval="preserveStartEnd" minTickGap={28} tickFormatter={(v) => (typeof v === 'number' ? String(Math.round(v * 100) / 100) : v)} />
          <YAxis width={38} tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => (typeof v === 'number' ? String(Math.round(v * 100) / 100) : v)} />
          <Tooltip />
          {type === 'update' ? (
            <>
              <Line type="monotone" dataKey="prior" stroke="#94a3b8" strokeDasharray="5 5" dot={false} name="事前分布" />
              <Area type="monotone" dataKey="posterior" fill="var(--primary)" stroke="var(--primary)" fillOpacity={0.3} name="事後分布" />
            </>
          ) : (
            <Area type="monotone" dataKey="y" fill="var(--primary)" stroke="var(--primary)" fillOpacity={0.3} dot={false} />
          )}
        </ComposedChart>
      </ResponsiveContainer>
      {type === 'update' && (
        <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
          横軸：平均 μ の値／縦軸：確率密度。点線＝事前分布、塗り＝事後分布
        </div>
      )}
      </>
    );
  };

  return (
    <div className="card-simulator">
      <div className="simulator-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className="simulator-icon"><BarChart3 size={18} color="var(--primary)" /></div>
          <h3 style={{ margin: 0, fontSize: '0.9rem' }}>{title}</h3>
        </div>
      </div>
      <div className="chart-area">{renderChart()}</div>
      <div className="controls">
        {type === 'normal' && (
          <div className="slider-container">
            <div className="slider-label"><span>サンプルサイズ n</span> <span>{n}</span></div>
            <input type="range" min="1" max="50" step="1" value={n} onChange={e => setN(parseInt(e.target.value))} />
          </div>
        )}
        {(type === 't' || type === 'chi2' || type === 'f') && (
          <div className="slider-container">
            <div className="slider-label"><span>{type === 'f' ? '分子の自由度 k₁' : type === 'chi2' ? '自由度 k' : '自由度'}</span> <span>{df}</span></div>
            <input type="range" min="1" max="50" step="1" value={df} onChange={e => setDf(parseInt(e.target.value))} aria-label={type === 'f' ? '分子の自由度' : '自由度'} />
          </div>
        )}
        {type === 'f' && (
          <div className="slider-container">
            <div className="slider-label"><span>分母の自由度 k₂</span> <span>{df2}</span></div>
            <input type="range" min="1" max="50" step="1" value={df2} onChange={e => setDf2(parseInt(e.target.value))} aria-label="分母の自由度" />
          </div>
        )}
        {type === 'update' && (
          <div className="slider-container">
            <div className="slider-label"><span>観測データ数 n</span> <span>{n}</span></div>
            <input type="range" min="1" max="50" step="1" value={n} onChange={e => setN(parseInt(e.target.value))} />
          </div>
        )}
        {type === 'overfit' && (
          <div className="slider-container">
            <div className="slider-label"><span>モデルの複雑さ</span></div>
            <div className="btn-group">
              {[1, 2, 5].map(d => <button key={d} className={`btn-sm ${degree === d ? 'active' : ''}`} onClick={() => setDegree(d)}>{d === 1 ? '直線' : d === 2 ? '曲線' : '複雑'}</button>)}
            </div>
          </div>
        )}
        {type === 'pca' && (
          <div className="slider-container">
            <div className="slider-label"><span>2変数の相関</span> <span>{pcaCorr.toFixed(2)}</span></div>
            <input type="range" min="0" max="0.95" step="0.05" value={pcaCorr} onChange={e => setPcaCorr(parseFloat(e.target.value))} />
          </div>
        )}
        {type === 'outlier' && (
          <div className="slider-container">
            <div className="slider-label"><span>2変数の相関（両群共通）</span> <span>{ldaCorr.toFixed(2)}</span></div>
            <input type="range" min="-0.9" max="0.9" step="0.1" value={ldaCorr} onChange={e => setLdaCorr(parseFloat(e.target.value))} />
          </div>
        )}
        {type === 'mcmc' && (
          <div className="slider-container">
            <div className="slider-label"><span>サンプル数</span> <span>{mcmcN}</span></div>
            <input type="range" min="50" max="1500" step="50" value={mcmcN} onChange={e => setMcmcN(parseInt(e.target.value))} />
          </div>
        )}
        {type === 'multico' && (
          <div className="slider-container">
            <div className="slider-label"><span>説明変数間の相関</span> <span>{corr.toFixed(2)}</span></div>
            <input type="range" min="0" max="0.99" step="0.01" value={corr} onChange={e => setCorr(parseFloat(e.target.value))} />
          </div>
        )}
      </div>
    </div>
  );
};
