---
id: bl-data-vr-play-area
title: VR のプレイエリアの広さ（Meta Quest・PS VR2 の公式値）
category: data
aliases: [プレイエリア, ルームスケール, 静止モード, Quest 境界線, VR 何畳]
updated: 2026-12-06
---

## 事実

| ID | 主張 | 値 | 出典 URL | 確認日 | 期限 |
|---|---|---|---|---|---|
| F01 | Meta Quest（Quest 3）のルームスケール（歩行モード）の推奨スペース | 「Roomscale player mode requires a larger activity space (recommended 6.5 feet by 6.5 feet or more)」。6.5フィート四方（約2m×2m）以上。Meta の安全ガイド（Safety Hub）の記載 | https://www.meta.com/quest/safety-center/quest-3/ | 2026-12-06 | 2027-12-06 |
| F02 | Meta Quest の座る・立つモードの位置づけ | 「Sitting and standing player modes are suitable for smaller spaces with limited movement」「where a stationary boundary is recommended」。広さの数値は書かれていない | https://www.meta.com/quest/safety-center/quest-3/ | 2026-12-06 | 2027-12-06 |
| F03 | Meta Quest の境界を作るときの注意（安全ガイド） | 「When setting up your boundary, leave extra space around your activity area, especially near walls and objects that you won't be interacting with.」「the boundary may not detect people or pets」 | https://www.meta.com/quest/safety-center/quest-3/ | 2026-12-06 | 2027-12-06 |
| F04 | Meta の開発者向け資料が示すルームスケールの広さ（ヘルプとは別の値） | 「We recommended a 9ft x 9ft space with a 6ft x 6ft playable area free of obstructions.」（約2.7m四方に、障害物のない約1.8m四方）。静止（seated）は「smaller spaces」向けとだけ書かれ、数値なし。開発者向けの資料で、利用者向けヘルプの 6.5フィートとは値が違う | https://developers.meta.com/horizon/documentation/unity/unity-ovrboundary/ | 2026-12-06 | 2027-12-06 |
| F10 | PS VR2 のプレイエリア（ルームスケール） | 2m x 2m 以上 | https://www.playstation.com/ja-jp/support/hardware/ps-vr2-play-area/ | 2026-12-06 | 2027-12-06 |
| F11 | PS VR2 のプレイエリア（シーテッド・スタンディング） | 1m x 1m 以上 | https://www.playstation.com/ja-jp/support/hardware/ps-vr2-play-area/ | 2026-12-06 | 2027-12-06 |

## メモ（事実ではないこと: 経緯、出典どうしの食い違い、取れなかったこと）

- **確かめられず（1件）: Meta Quest の静止モードの初期境界「1m×1m」**。検索結果が Meta のヘルプ（https://www.meta.com/help/quest/1190192431422476/ と https://www.meta.com/help/quest/463504908043519/）の英文として「Stationary Mode ... default boundary area of 3 feet by 3 feet (1 meter by 1 meter) centered on yourself」「ルームスケールは 6.5 feet x 6.5 feet (2 m x 2 m) 以上」を引用していたが、このヘルプのページ本体は自動取得で開けなかった（本文が返らない）。記事に使う前に、ブラウザで開いて上の2文を確かめる。F01 の 6.5フィート（約2m）はヘルプと安全ガイドで同じ値と検索結果にあるが、開けて確かめたのは安全ガイド（F01）。
- 日本語のヘルプ（https://www.meta.com/ja-jp/help/quest/463504908043519/）は検索結果に「歩行モードは 6.5フィート×6.5フィート(2m×2m)以上」とあったが、ページ本体は開けず。
- 「四畳半（2.7m×2.7m）あればプレイできる」は、MoguraVR の記事が Meta Japan のアカウントの発信として紹介していたものだが、原文（Meta 公式の投稿）には当たれていない。使わない。
- Meta の安全ガイド（英語）は Quest 3 のページ。Quest 2 のページ（https://www.meta.com/quest/safety-center/quest-2/）にも同じ 6.5フィートの記載があった（取得時に確認）。
- 6.5フィート = 1.98m。「2m×2m」と書くときは「6.5フィート（約2m）四方」と併記する。
- 畳数の換算（1畳＝約1.6m²）は既存記事の換算に合わせる。2m×2m = 4m² = 約2.5畳。F04 の 6ft×6ft（約1.83m四方 = 約3.35m²）は約2.1畳。
