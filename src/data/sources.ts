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
};

export const jaDate = (d: string) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日');
