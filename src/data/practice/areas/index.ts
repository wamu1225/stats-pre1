import type { AreaPage } from './types';
import { distribution } from './distribution';
import { estimation } from './estimation';
import { meanTests } from './meanTests';
import { otherTests } from './otherTests';
import { regression } from './regression';
import { multivariate } from './multivariate';

export type { AreaPage, AreaItem } from './types';
export const AREA_PAGES: AreaPage[] = [distribution, estimation, meanTests, otherTests, regression, multivariate];
export const AREA_OF_TYPE: Record<string, string> = Object.fromEntries(AREA_PAGES.flatMap(a => a.items.map(i => [i.gid, a.slug])));

export const areaUrl = (slug: string) => `/stats-pre1/practice/${slug}/`;
// 旧 /practice/<型>/（12-26 に分野の頁へまとめた）と、数学の補習の3つの型の行き先
export const REFRESHER_TARGET: Record<string, string> = { 'calc-gamma-moment': '0.1-calculus/#h-5', 'eigen-2x2': '0.2-matrix/#h-4', 'geo-series-prob': '0.3-series/#h-2' };

// 演習・模試の頁（/practice/）の本文。画面と静的HTMLで共用する
export const practiceIndexMarkdown = (): string => `### 分野別の例題と解き方

どのページも、問題文のどこを見て型を決めるかの表から始まります。型ごとに例題を1問、途中を省かずに解き、よく似た別の解き方をすると答えがいくつになるかも並べました。

${AREA_PAGES.map(a => `#### [${a.name}](${areaUrl(a.slug)})\n\n${a.items.map(i => `- [${i.title}](${areaUrl(a.slug)}#${i.gid})`).join('\n')}`).join('\n\n')}

#### 数学の補習

計算の練習の3つの型は、数学の補習のページで解き方を説明しています。

- [置換積分とガンマ関数](/stats-pre1/${REFRESHER_TARGET['calc-gamma-moment']})
- [2×2 の行列の固有値](/stats-pre1/${REFRESHER_TARGET['eigen-2x2']})
- [等比級数で求める確率](/stats-pre1/${REFRESHER_TARGET['geo-series-prob']})`;
export const PRACTICE_INTRO = '本番は CBT で、5肢選択と数値入力の問題を90分で25〜30問解きます。電卓は一般電卓か事務用電卓、数表は付表1〜4が使えます。ここでは、その形で計算問題を練習できます。数値は出すたびに変わり、答えは付表の値から計算してあります。';
