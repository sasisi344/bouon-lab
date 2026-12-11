# T-111 床・配信音質・騒音苦情 公開前検収

対象は[確定構成](../outlines/2026-12-11-qfo-floor-streaming-noise.md)の3テーマ。新規11本、既存7本の差分を同じ作業ツリーで確認した。公開時に、親記事から参照している子記事と各カバーを含める。

## 今回の修正

- 下の階で足音を聞く記事から、管理会社に氏名と部屋番号を伏せてもらう依頼文にリンク。
- 上の階で苦情を受ける記事から、差出人不明の手紙を受け取った場合の手順にリンク。

## 確認結果

- 作業ツリーのHEADとGitHubの `main` は、確認時点で同じ `8a145c3`。
- 18本のMDXコンパイル、frontmatterの主要項目、公開URLの重複と既存URLの維持、カバー18本と本文画像8点の参照先を確認。新規カバー11枚は1200×800。
- 本番ビルドが呼ぶ `node scripts/check-internal-links.mjs` の記事255本の検査と、改行形式を考慮した差分チェックを通過。
- 総合ガイドのタイトルを「配信者・VTuberのための防音対策｜ワンルームから防音室まで」に修正し、内部リンク用索引を再生成した。
- 再検収の `admin-lint` はエラー0件、警告23件。警告は一人称の目安と既存の段落長。
- 公開前のベースラインでは新規11 URLすべて本番HTTP 404。

## 公開対象URL

ベースURLは `https://bouon-lab.com`。公開後は、各URLのHTTP 200、MDXの描画、カバー表示、親記事から子記事への導線を確認する。

| テーマ | 区分 | パス |
| --- | --- | --- |
| 床 | 更新 | `/ja/knowledge/floor-soundproof-rating/` |
| 床 | 更新 | `/ja/knowledge/vibration-reduction-science/` |
| 床 | 更新 | `/ja/soundproof-rental/upstairs-footsteps-noise/` |
| 配信音質 | 更新 | `/ja/creator/streaming-audio-first-low-budget/` |
| 配信音質 | 更新 | `/ja/creator/streamer-soundproof-room-comprehensive-guide/` |
| 配信音質 | 新規 | `/ja/creator/streaming-rain-noise/` |
| 配信音質 | 新規 | `/ja/creator/streaming-wind-noise/` |
| 配信音質 | 新規 | `/ja/creator/streaming-frog-calls/` |
| 配信音質 | 新規 | `/ja/creator/recording-insect-noise/` |
| 配信音質 | 新規 | `/ja/creator/streaming-nearby-lightning/` |
| 騒音苦情 | 更新 | `/ja/soundproof-rental/noise-complaint-letter-template/` |
| 騒音苦情 | 更新 | `/ja/soundproof-rental/noise-complaint-landlord-negotiation-guide/` |
| 騒音苦情 | 新規 | `/ja/soundproof-rental/noise-complaint-anonymous-letter/` |
| 騒音苦情 | 新規 | `/ja/soundproof-rental/noise-complaint-keep-identity-private/` |
| 騒音苦情 | 新規 | `/ja/soundproof-rental/noise-complaint-anonymous-police/` |
| 騒音苦情 | 新規 | `/ja/soundproof-rental/noise-complaint-building-notice/` |
| 騒音苦情 | 新規 | `/ja/soundproof-rental/noise-complaint-received-anonymous-letter/` |
| 騒音苦情 | 新規 | `/ja/soundproof-rental/noise-complaint-ignore-risks/` |
