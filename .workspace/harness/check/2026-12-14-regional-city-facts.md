# 事実照合 地方都市クラスタ（2026-12-14。集める係の返答を CC が保存）

対象: 6都市の `-soundproof-rental-guide-selection`、ターミナル `local/regional-city-soundproof-rental-guide`、`soundproof-rental/google-search-how-to-find-rental`。一致79、knowledge にない9、値が違う2、期限切れ0、§5「使わない値」の混入0。

## 値が違う → 決定

- D値の表（ターミナル L99〜103、神戸 L89〜93）の「D-50前後 ピアノ、管楽器」: knowledge `instrument-unit-guideline` は「サックス・金管 D-55〜60」。ドラムの行は knowledge で確かめられない → **表をやめ**、楽器ごとの目安は `instrument-unit-guideline` の記事へ送る1〜2文に（ターミナルに1か所だけ。神戸は校正の指摘どおり写しをやめる）

## knowledge にない → 決定

- 神戸 L112〜114 の街の特徴（三宮・元町、灘区・六甲山麓、西宮・芦屋）: 家賃差（knowledge にある）だけ残し、街の性格の断定は外す
- 神戸 L122〜124「大阪のほうが件数・価格帯の幅が大きい」: 外す（校正 #5 と同じ）
- 神戸 L132「展示は事前予約が必要な店がある」: 「来店前に店に確かめる」に
- Google の演算子の挙動（OR は大文字、-site: の空白、after:、intitle:、数値範囲、loc: は使えない）: Google 公式ヘルプで確かめて knowledge に入れる（調べる係）。確かめられないものは書かない。記事の frontmatter に research: を付ける
