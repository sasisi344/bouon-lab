# I-85 オーナー向けVTuber物件の記事を削除

- 完了日: 2026-12-24
- 種別: 削除・転送
- テーマ: 防音リノベ, オーナー, VTuber, 出典なし, 301
- 対象: `/ja/soundproof-rental/owner-renovation-shibuya-shinjuku-vtuber-strategy/`
- 起票元: inbox I-85（2026-12-24 ユーザー承認）

## 何をしたか

記事とカバー画像を削除し、`/ja/soundproof-rental/` へ301。前からあった旧URL2本（`/ja/soundproof-rental/others/…`、`/ja/solutions/…`）も、二段にならないよう一覧へ直接つないだ。`money/owner-renovation-roi-simulation-tool` からのリンク1本を外した（ほかの本文と lastmod は変えていない）。

## 理由

Google 未登録（クロール済み - 未登録）、90日で1表示。「叫び声を完全遮断」「賃料+4〜6万円」「回収4〜5年」に、確かめられる出典がない。直すと全面の書き直しになる。

## 次に使える知見

- 本文は git の履歴（`7dc3050a` 以前）から戻せる
- 転送は `public/.htaccess` と `astro.config.mjs` の両方に書く
