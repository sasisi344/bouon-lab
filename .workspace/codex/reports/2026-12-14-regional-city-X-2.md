# 報告書 2026-12-14 地方都市クラスタ X-2（岡山・熊本・金沢）

- 書き手: CC サブエージェント（Sonnet 5.5）

## やったこと

新規3本（`src/content/ja/local/`。本文の字数は空白除く概数）:

| slug | 字数 |
|---|---|
| okayama-soundproof-rental-guide-selection | 約3,600 |
| kumamoto-soundproof-rental-guide-selection | 約3,040 |
| kanazawa-soundproof-rental-guide-selection | 約3,050 |

- frontmatter は date・lastmod 2026-12-14、image なし、research に knowledge の ID を記載
- カード（CtaBox・AffiliateCard）は置いていない。ユニット防音室・音レント・練習場所の記事への文中リンクだけ
- 岡山の兄弟リンクは `hiroshima-soundproof-rental-guide-selection`（X-1 作成済みを確認）。神戸・新潟へはリンクしていない

## 確認

- admin-lint: 3本とも ERROR 0・WARN 0
- ビルド・check:links は未実行。リンク先の実在は目視（hiroshima は存在確認済み）

## 画像計画

各記事に `{/* IMAGE: fig-01 */}` を1つ（岡山 memo-compare、熊本 memo-compare、金沢 memo-checklist）。カバー画像は検収後に Codex。

## 止めた箇所

1. 金沢: エイブルの楽器相談可の件数が未確認のため、「出せない」と本文に書いた
2. 金沢: 市民芸術村ミュージック工房の練習利用の可否が未確認。「工房別ページで確かめる」と書いた。公開前に /info/music を CC が確認
3. 岡山: 新大阪・東京までの所要時間は根拠がないため書いていない
4. 音レントの対象市は「申し込み前に公式で確かめる」とした

## 改善提案

- 指示書は slug を「-selection」とし、アウトラインは「-how-to-choose」だった。司令の決定どおり `-guide-selection` に統一した

## 差し戻し対応（校正 #10・#11）

- 金沢 #10: 「東京へ出る人の目安」を「金沢で足りないとき、ほかの都市まで広げる」に変え、件数を同じ条件で見比べる話に絞った
- 金沢 #11: 「確かめる順番」末尾の「私なら」を地の文にし、一人称は練習場所の節と広げる節の2か所に
- 照合表に岡山・熊本・金沢の記事の指摘はなし。#9（築年の使い回し）は推奨で未対応
- admin-lint: ERROR 0・WARN 0
