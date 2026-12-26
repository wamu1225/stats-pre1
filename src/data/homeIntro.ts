// トップの導入と、頁の一覧。画面（App.tsx）と静的HTML（scripts/static-content.ts）で共用する
export const homeIntro = (n: number): string => `統計検定準1級の出題範囲を${n}のモジュールに分け、身近な例と小さな数から解説しています。どのモジュールにも図と10問の理解度チェックがあり、解いた問題は忘れかけたころに「今日の復習」に戻ってきます。

計算は[演習・模試](/stats-pre1/practice/)で、数値を変えながら本番と同じ数値入力の形で練習できます。どの検定を使うか迷ったら[使い分けガイド](/stats-pre1/usecase/)、試験の形式と準備は[試験ガイド](/stats-pre1/guide/)を見てください。`;

export const HOME_PAGES: { slug: string; label: string; note: string }[] = [
  { slug: 'practice', label: '演習・模試', note: '分野ごとの例題と、数値の変わる計算問題' },
  { slug: 'test', label: '章のテスト', note: '章ごとに10問、全範囲から20問' },
  { slug: 'usecase', label: '使い分けガイド', note: '分布と検定の選び方、式の一覧' },
  { slug: 'tables', label: '統計数値表', note: '付表1〜4と同じ種類の表' },
  { slug: 'guide', label: '試験ガイド', note: '試験の形式、範囲、よくある質問' },
  { slug: 'plan', label: '学習計画', note: '試験日から逆算する' },
];

export const CH_STAGES: { name: string; note: string; chapters: number[] }[] = [
  { name: '1. 確率と分布', note: '2級の内容を深める土台', chapters: [1, 2, 3, 4, 5] },
  { name: '2. 推定と検定', note: 'データから母集団を推し量る', chapters: [6, 7, 8, 9, 10] },
  { name: '3. モデル', note: '回帰で関係を表し、モデルを選ぶ', chapters: [11, 12] },
  { name: '4. 多変量と応用', note: '次元の縮約、判別、ベイズ、時系列、因果推論', chapters: [13, 14, 15, 16, 17] },
  { name: '付録. 数学の補習', note: '統計のページの式変形で止まったときに戻る章', chapters: [0] },
];
