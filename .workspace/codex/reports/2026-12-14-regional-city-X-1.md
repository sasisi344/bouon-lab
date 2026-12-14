# 報告書 2026-12-14 地方都市クラスタ X-1（札幌・広島）

- 書き手: CC サブエージェント（Sonnet 5.5）

## やったこと
- `local/sapporo-soundproof-rental-guide-selection`（札幌。本文約3,500字）、`local/hiroshima-soundproof-rental-guide-selection`（広島。同約3,300字）を新規作成。frontmatter は date・lastmod 2026-12-14、image なし、research に knowledge ID を記載
- 物販カードは置かず、内部リンク（rental-unit-soundproof-room、soundproof-room-rental-cost ほか）で受けた

## 確認
- admin-lint: 札幌・広島とも ERROR 0、WARN 0（最終）
- ビルド・check:links 未実行。広島の `/ja/local/okayama-soundproof-rental-guide-selection/` は X-2 の作成待ちで、それまでリンク切れになる

## 画像計画
- カバー・説明画像のマーカーは置いていない（カバーは検収後に Codex）

## 止めた箇所・申し送り（3件）
1. slug: 指示書「-selection を付ける」を文字どおり `-guide-selection` とした（旧 `<都市>-soundproof-rental-guide` は 301 で使用済み）。アウトラインの `-how-to-choose` とも違うため、X-2・X-3 の slug と CC で統一してほしい
2. 広島から岡山の子（上記 slug）へリンク。神戸は未作成のため広島からリンクせず、大阪の記事へ送った
3. 札幌の暖房の節は事実がなく、聞く項目の整理だけ。厚くしていない

## 改善提案
- 札幌の description は件数入り。公開後に表示を見て調整

## 差し戻しの対応（校正 2026-12-14-regional-city）
- #7 広島「どの楽器でもよい」に直した。#8 広島「夜の周辺」を「夜の人通りや、隣家との距離」に直した
- #9 札幌の中段を札幌の事実（339件と60件を足せない、掲載例の特徴欄に防音の記載がない物件がある）に書き分けた。広島は変更なし
- 事実照合に札幌・広島の指摘はなし。admin-lint 両本 ERROR 0・WARN 0
