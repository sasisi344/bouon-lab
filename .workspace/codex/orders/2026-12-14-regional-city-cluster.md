# 指示書 2026-12-14 地方都市の防音賃貸をターミナル＋都市別のクラスタに

- 常設部: `.workspace/codex/order-base.md`（最初に読む）。サイトパック `.workspace/harness/site-pack.md`、QFO の型 `.claude/skills/bouon-writing/references/qfo-writing-template.md`
- アウトライン: `.workspace/codex/outlines/2026-12-14-regional-city-cluster.md`（都市ごとの title・冒頭の答え・H2・使う事実、§5「使わない値」）
- 事実の正: knowledge `data/regional-city-rent-homes-2026-12.md`・`data/regional-city-portal-counts-2026-12.md`・`places/regional-city-music-spots-2026-12.md`・`data/regional-city-area-facts-2026-12.md`。ここにない数字は書かない。§5 の「使わない値」は使わない
- ユーザー決定（2026-12-14）: 元の長い記事 `local/regional-city-soundproof-rental-guide` をターミナルにし、都市ごとに「<都市> 防音賃貸 選び方」を入口にした記事を作って内部リンクでつなぐ。新しい slug（12/07 の統合の301はそのまま）。新潟は今回作らない（後回し）

## 担当

| 書き手 | 作るもの |
|---|---|
| X-1 | 札幌、広島 |
| X-2 | 岡山、熊本、金沢（金沢は練習室を「見つからないとき」の節に） |
| X-3 | 神戸（3,000字に届かなければ作らず、報告して止める）、共通の子 C0「防音賃貸の探し方｜ポータルで見つからないときの Google 検索」（サジェスト「防音賃貸 探し方」あり、2026-12-14 確認）、ターミナルの書き直し |

## 決めたこと

- 都市の子: slug は `local/<都市のローマ字>-soundproof-rental-guide`（例 `sapporo-soundproof-rental-guide`）。既存に同じ slug があれば `-selection` を付ける。3,000〜4,000字。title は「<都市>の防音賃貸の選び方｜…」（アウトラインの案）
- ターミナル（X-3）: title は「地方都市の防音賃貸ガイド｜都市別の選び方と、共通の確認点」。都市の羅列の節は、都市ごとの1〜2文＋子へのリンクの表に。Google 検索の節は基本の検索式だけ約700字残し、残りを C0 へ。家賃表は HOME'S の同じ条件で取った7都市の値（knowledge）で作り直す。新潟の行は表に残し、子へのリンクはなし
- 収益: 物販カードは置かない（`yamaha-avitex`・`kawai-nasal` は成果の形が未確認）。ユニット防音室・防音室レンタルの記事への内部リンクで受ける
- 未確認の7件（アウトライン記載）は書かないか「確かめる」の言い方に。「復興で築浅が増えた」は書かない
- frontmatter は `bouon-category` のひな形（date・lastmod 2026-12-14、image なし＝カバーは検収後に Codex）
- 子→ターミナル（「ほかの都市と比べるとき」「共通の確認点」）、ターミナル→子、子どうしは近い都市だけ。既存の地域記事（大阪・福岡など）はアウトラインのとおり
- 画像はマーカーとプロンプトまで。CRLF の記事は改行を保つ

## 報告

- `.workspace/codex/reports/2026-12-14-regional-city-<書き手>.md`（作った slug・字数、止めた箇所）。admin-lint を担当の全ファイルに通す。返答はパスと件数だけ
