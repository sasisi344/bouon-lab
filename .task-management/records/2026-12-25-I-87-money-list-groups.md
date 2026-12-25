# I-87 費用の一覧ページを問い別に分けた（2026-12-25）

- 対象: `/ja/money/`（`src/data/categoryGroups.ts` を新設、`src/pages/[lang]/[category]/index.astro`）
- 内容: 新着順の一覧と「注目の記事」3本をやめ、目次と4つの問い（いくらかかる？6本／どう払う？5本／安くできる？4本／売る・移す2本）＋「そのほかの記事」2本に分けた。紹介文と検索結果用の説明文も変えた。ほかのカテゴリの一覧は変えていない
- 2026-12-17 の案から直した点: 統合でなくなった `soundproof-subsidy-news-2025` を外し、厚木基地・地下室・ヤマハとカワイの中古を振り分けた。目次に「そのほかの記事」を足し、余白とリンクの色を整えた
- **費用カテゴリに記事を足したら `categoryGroups.ts` の `slugs` にも足す**。足すまでは「そのほかの記事」に入る。記事を消したときは slug も外す（残すとビルドで `[categoryGroups]` の警告が出る）
- 入れなかった提案: トップの入口カードに `money/soundproof-room-loan-guide`（`money-market: 6`）と `money/soundproof-room-moving`（`money-market: 7`）を足す
