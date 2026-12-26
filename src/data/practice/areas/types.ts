// 分野ごとの例題の頁（/practice/<分野>/）の本文の型。画面（components/PracticeArea.tsx）と静的HTML（scripts/prerender.ts）で共用する。
// 記法はモジュールの本文と同じ。例題の数値は scripts/area-examples-check.py で別に計算して照合する
export interface AreaItem { gid: string; title: string; q: string; body: string }
export interface AreaPage { slug: string; name: string; title: string; description: string; intro: string; items: AreaItem[] }
