// 「プライバシーポリシー」の本文。画面（App.tsx）と静的HTML（scripts/prerender.ts）で共用しています。
// 全サイト共通の内容はポータルの https://study-apps.com/privacy/ が元。書き換えるときは両方を見比べる
export const PRIVACY_UPDATED = '2026年12月26日';

export const privacyPage = (): string => `このサイトで、どんな情報が、だれに、何のために送られるかをまとめます。study-apps.com の全サイトに共通する内容は、[study-apps.com のプライバシーポリシー](https://study-apps.com/privacy/)にあります。

### 広告（Google AdSense）

第三者配信の広告サービス Google AdSense を使っています。

- Google などの第三者配信事業者は、Cookie を使って、利用者がこのサイトやほかのサイトに過去にアクセスした情報に基づいて広告を配信します
- Google は広告 Cookie を使うことで、このサイトやほかのサイトへのアクセスの情報に基づく広告を、Google とそのパートナーから利用者に表示できるようにしています
- Google 以外の第三者配信事業者や広告ネットワークの Cookie が使われることもあります

パーソナライズ広告を止めたいときは、Google の[広告設定](https://adssettings.google.com/)で無効にできます。Google 以外の事業者の Cookie は、[www.aboutads.info](https://www.aboutads.info/choices/)で無効にできます。Google による Cookie の使い方は、[Google の広告の説明](https://policies.google.com/technologies/ads?hl=ja)にあります。

このページ、サイトについて、章のテスト、学習計画のページには、広告のコードを入れていません。

### アクセス解析（Google アナリティクス）

どのページが読まれているかを知り、内容の改善に使うために、Google アナリティクスを使っています。Cookie を使い、見たページのURL、参照元、端末とブラウザの種類、おおよその地域、同じブラウザからの訪問かを見分ける番号などが Google に送られます。運営者は、この情報から利用者の名前や連絡先を知ることはできません。

送信を止めるには、[Google アナリティクス オプトアウト アドオン](https://tools.google.com/dlpage/gaoptout?hl=ja)を使えます。Google が受け取った情報の扱いは、[Google の説明](https://policies.google.com/technologies/partner-sites?hl=ja)にあります。

### 学習の記録

次の記録は、使っているブラウザの中（ローカルストレージ）だけに保存します。運営者のサーバーには送りません。

- 理解度チェックと章のテストの得点、問題ごとの正誤と復習の予定
- 計算問題と模試の結果、途中の模試
- 学習計画の試験日や学習時間
- 明るい配色と暗い配色のどちらを選んだか

ブラウザのサイトデータを消すと、記録も消えます。残したいときや別の端末へ移すときは、[学習計画](/stats-pre1/plan/)の「記録の書き出し」でファイルに保存できます。

### 書体（Google Fonts）

本文の書体に Google Fonts を使っています。ページを開くと、書体のファイルを受け取るためにブラウザが Google のサーバーへ接続し、IPアドレスなどが伝わります。

### Cookie を使わない設定

ブラウザの設定で Cookie を拒否できます。ブラウザによってはローカルストレージも一緒に使えなくなり、学習の記録が残りません。本文は、そのままでも読めます。

### お問い合わせと変更

このポリシーについての質問は、[お問い合わせのページ](https://study-apps.com/contact/)から送れます。運営者は個人（wamu）です。内容を変えたときは、このページを直し、更新日を書き換えます。`;
