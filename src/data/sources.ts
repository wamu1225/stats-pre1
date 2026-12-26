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
  '1.20b-nonparametric': [
    { title: "過去の気象データ検索「東京 降水量の月合計値（mm）」", publisher: "気象庁", url: "https://www.data.jma.go.jp/stats/etrn/view/monthly_s3.php?prec_no=44&block_no=47662&view=p5", use: "1976〜2025年の月ごとの降水量。年の合計、平均、歪度、尖度、P値はこの表から計算した値。", viewed: '2026-12-25' },
    { title: "e-Handbook of Statistical Methods「Normal Probability Plot」", publisher: "NIST/SEMATECH", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/normprpl.htm", use: "点の離れ方と分布の形の対応。", viewed: '2026-12-25' },
    { title: "ppoints: Ordinates for Probability Plotting", publisher: "R Core Team", url: "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/ppoints.html", use: "順位を確率に直す式 (i−a)/(n+1−2a)。このページは a=0.5 の (i−0.5)/n を使用。", viewed: '2026-12-25' },
  ],
  '1.8b-ratio-lognormal-cauchy': [
    { title: "人口推計（2024年10月1日現在）第3表 都道府県、年齢（3区分）、男女別人口", publisher: "総務省統計局", url: "https://www.stat.go.jp/data/jinsui/2024np/index.html", use: "都道府県と全国の65歳以上人口（千人単位）。割合、平均、標準偏差、α と β はこの表から計算した値。", viewed: '2026-12-25' },
    { title: "e-Handbook of Statistical Methods「Beta Distribution」", publisher: "NIST/SEMATECH", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda366h.htm", use: "密度、期待値、分散、モーメント法で α と β を決める式。", viewed: '2026-12-25' },
    { title: "e-Handbook of Statistical Methods「Cauchy Distribution」", publisher: "NIST/SEMATECH", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda3663.htm", use: "密度と累積分布関数、平均と標準偏差が定義されないこと。", viewed: '2026-12-25' },
  ],
  '2.1-regression': [
    { title: "e-Handbook of Statistical Methods「Least Squares」", publisher: "NIST/SEMATECH", url: "https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm", use: "残差の二乗和を最小にして係数を決める基準。", viewed: '2026-12-25' },
    { title: "Least squares, method of", publisher: "Encyclopedia of Mathematics", url: "https://encyclopediaofmath.org/wiki/Least_squares,_method_of", use: "最小二乗推定量が観測値の1次式で不偏なこと、正規分布の誤差で有効になること、ガウス＝マルコフの定理の呼び名。", viewed: '2026-12-25' },
  ],
  '2.3b-qda-canonical': [
    { title: "Iris（iris.data）", publisher: "UCI Machine Learning Repository", url: "https://archive.ics.uci.edu/dataset/53/iris", use: "アイリス150本の測定値。固有値、正準軸の係数、誤りの本数はこのデータから計算した値。同梱の説明では、35本目と38本目に原論文との食い違いがある。", viewed: '2026-12-25' },
    { title: "Linear and Quadratic Discriminant Analysis", publisher: "scikit-learn", url: "https://scikit-learn.org/stable/modules/lda_qda.html", use: "QDA の比べる量と、共分散行列が等しいとき LDA になること。", viewed: '2026-12-25' },
    { title: "Support Vector Machines", publisher: "scikit-learn", url: "https://scikit-learn.org/stable/modules/svm.html", use: "マージンの最大化とサポートベクターの定義。", viewed: '2026-12-25' },
  ],
  '2.4-factor': [
    { title: "Ability and Intelligence Tests（ability.cov）", publisher: "R Core Team、datasets パッケージ", url: "https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/ability.cov.html", use: "112人、6つのテストの分散共分散行列。固有値、負荷量、適合の検定は、これを相関行列に直して計算した値。", viewed: '2026-12-25' },
    { title: "Factor Analysis（factanal）", publisher: "R Core Team、stats パッケージ", url: "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/factanal.html", use: "最尤法による推定と、因子の数の適合の検定。", viewed: '2026-12-25' },
    { title: "Factor analysis", publisher: "Encyclopedia of Mathematics", url: "https://encyclopediaofmath.org/wiki/Factor_analysis", use: "因子モデルの式と、独自因子の仮定。", viewed: '2026-12-25' },
  ],
  '2.8-sampling': [
    { title: "過去の気象データ検索：東京 日平均気温の月平均値", publisher: "気象庁", url: "https://www.data.jma.go.jp/stats/etrn/view/monthly_s3.php?prec_no=44&block_no=47662&view=a1", use: "2016年1月から2025年12月までの120か月。標本平均の範囲と標準誤差はこの値から計算。", viewed: '2026-12-25' },
    { title: "Designing Household Survey Samples: Practical Guidelines（Series F No. 98）", publisher: "国際連合統計部、2008年", url: "https://unstats.un.org/unsd/publication/seriesf/seriesf_98e.pdf", use: "有限修正係数を省く5%の目安（7章）と、周期のある並びで系統抽出が偏ること（付録）。", viewed: '2026-12-25' },
  ],
  '3.6b-missing-em': [
    { title: "Flexible Imputation of Missing Data 第2版、1.2節", publisher: "S. van Buuren", url: "https://stefvanbuuren.name/fimd/sec-MCAR.html", use: "Rubin（1976）による欠測の3つの型の定義。", viewed: '2026-12-25' },
    { title: "Flexible Imputation of Missing Data 第2版、2.3節", publisher: "S. van Buuren", url: "https://stefvanbuuren.name/fimd/sec-whyandwhen.html", use: "多重代入の結果を合わせる式（合計の分散 T）。", viewed: '2026-12-25' },
    { title: "Maximum Likelihood from Incomplete Data via the EM Algorithm（Journal of the Royal Statistical Society: Series B 39巻1号、1〜22ページ）", publisher: "A. P. Dempster、N. M. Laird、D. B. Rubin、1977年", url: "https://doi.org/10.1111/j.2517-6161.1977.tb01600.x", use: "EM アルゴリズムの原論文。要約で、更新のたびに尤度が減らないことと、混合分布への応用。", viewed: '2026-12-25' },
  ],
  '1.9c-extreme-value': [
    { title: "過去の気象データ検索「東京 年ごとの値」", publisher: "気象庁", url: "https://www.data.jma.go.jp/stats/etrn/view/annually_s.php?prec_no=44&block_no=47662&year=&month=&day=&view=", use: "1976〜2025年の日降水量の最大。平均、標準偏差、ガンベル分布の母数、10年と100年に1度の値はこの表から計算した値。", viewed: '2026-12-26' },
  ],
  '1.10-normal-dist': [
    { title: "学校保健統計調査 令和7年度 全国表 表1「身長・体重の平均値及び標準偏差」", publisher: "文部科学省、e-Stat", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040409507", use: "17歳男子の平均と標準偏差。", viewed: '2026-12-26' },
    { title: "同 表2「身長の年齢別分布」", publisher: "文部科学省、e-Stat", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040409508", use: "17歳男子の1cm刻みの割合。平均±標準偏差の範囲に入る割合はこの表から計算した値。", viewed: '2026-12-26' },
    { title: "同 表3「体重の年齢別分布」", publisher: "文部科学省、e-Stat", url: "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040409509", use: "17歳男子の1kg刻みの割合。範囲に入る割合はこの表から計算した値。", viewed: '2026-12-26' },
  ],
  '2.6-glm': [
    { title: "Challenger O-rings Data（orings）", publisher: "R パッケージ DAAG、Rdatasets", url: "https://vincentarelbundock.github.io/Rdatasets/doc/DAAG/orings.html", use: "23回の気温と、異常の件数。係数、標準誤差、オッズ比、逸脱度はこのデータから計算した値。", viewed: '2026-12-26' },
    { title: "Report of the Presidential Commission on the Space Shuttle Challenger Accident 第1巻 第4章", publisher: "NASA", url: "https://www.nasa.gov/history/rogersrep/v1ch4.htm", use: "事故の日の継ぎ目の計算上の温度（最も低い所で28±5°F）。", viewed: '2026-12-26' },
  ],
  '3.3-markov': [
    { title: "過去の気象データ検索「東京 2025年 日ごとの値」", publisher: "気象庁", url: "https://www.data.jma.go.jp/stats/etrn/view/daily_s1.php?prec_no=44&block_no=47662&year=2025&month=1&day=&view=", use: "2025年1月から12月までの日降水量。雨の日数、推移確率、2日後の割合はこの表から数えた値。", viewed: '2026-12-26' },
  ],
  '3.4-contingency': [
    { title: "Smoking and Carcinoma of the Lung（Doll, Hill、BMJ 1950年9月30日、739〜748ページ）", publisher: "PubMed Central", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2038856/", use: "男性の肺がん患者と対照の患者の、喫煙者と非喫煙者の人数（Table IV）。オッズ比と区間はこの人数から計算した値。", viewed: '2026-12-26' },
  ],
  '3.7-causal': [
    { title: "Simpson's paradox（Kidney stone treatment の節）", publisher: "Wikipedia 英語版", url: "https://en.wikipedia.org/wiki/Simpson%27s_paradox", use: "結石の大きさ別の人数と成功数の表。調整した割合はこの人数から計算した値。", viewed: '2026-12-26' },
    { title: "Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy（BMJ 1986年、879〜882ページ）の要旨", publisher: "Europe PMC", url: "https://europepmc.org/article/MED/3083922", use: "もとの報告。350人ずつの人数と、全体の成功数（273人と289人）を要旨で確認。", viewed: '2026-12-26' },
  ],
};

export const jaDate = (d: string) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日');
