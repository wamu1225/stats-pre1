// モジュールごとの出典（原典を開いて、そのモジュールの数字か定義と突き合わせたものだけを載せる）。
// 確かめていないモジュールは書かない（書いていなければ画面にも静的HTMLにも欄が出ない）。
// use には「このページのどこで何に使ったか」を書く。viewed は原典を開いた日。

export interface Source {
  title: string;
  publisher: string;
  url: string;
  use: string;
  viewed: string;
}

export const moduleSources: Record<string, Source[]> = {
  '1.1-probability': [
    { title: "Introduction to Probability（C. M. Grinstead・J. L. Snell）", publisher: "Dartmouth College", url: "https://math.dartmouth.edu/~prob/prob/prob.pdf", use: "包除原理（定理1.4と定理3.8）。プレゼント交換と同じ形の「帽子の問題」の確率（例3.12）。", viewed: '2026-12-25' },
  ],
  '1.2-conditional': [
    { title: "学校基本調査 令和8年度（旧報告書掲載集計）表10「関係学科別 学生数」", publisher: "文部科学省、e-Stat", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040546692", use: "学部学生の合計・女子・工学の人数（2026年12月16日公開の表）。割合はこの表から計算した値。", viewed: '2026-12-25' },
    { title: "Introduction to Probability（C. M. Grinstead・J. L. Snell）", publisher: "Dartmouth College", url: "https://math.dartmouth.edu/~prob/prob/prob.pdf", use: "独立と互いに独立の定義（定義4.1、定理4.1、定義4.2）、誕生日の問題（第3.1節）。", viewed: '2026-12-25' },
  ],
};

export const jaDate = (d: string) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日');
