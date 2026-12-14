# 指示書 2026-12-14 QFO 注文住宅のまとまり（新規の子1本＋既存の直し）

- 種別: 新規記事（完成稿）1本＋リライト（内容を直す）。常設部 `.workspace/codex/order-base.md` を先に読む
- アウトライン: `.workspace/codex/outlines/2026-12-14-QFO-custom-home-cluster.md`（§0〜§10 のとおり）
- 事実: `knowledge/products/housemaker-soundproof-official-spec.md`（数値は本文に写す前に出典のページで確かめる。画像内の数値で読めないものは書かない）
- 画像: 生成しない（新規のカバーはあとで Codex。`image` は書かない）

## アウトライン §11 の CC の決定

1. 依頼先の記事（builder-selection）の **title を変える**（4社の表が子へ移り、今の title の約束と合わなくなるため）。案: 「注文住宅で防音室を作る依頼先｜ハウスメーカー・工務店・設計事務所の選び方」。description も合わせる
2. 大和ハウスの戸建ての壁・床・窓の数値は**未確認のまま**。子では「公式で確かめられなかった」と書き、防音室の商品は `daiwa-house-jiyuku-soundproof-review` へ送る
3. 間取りの記事（地図）の title は変えない

## 対象

| ファイル（src/content/ja/…/index.mdx） | やること | アウトライン |
|---|---|---|
| soundproof-room/housemaker-soundproof-performance（新規の子） | §1〜§8 のとおり。会社の順位付けはしない。`LeadOfferBox` は §4 の位置だけ | §1〜§8 |
| soundproof-room/custom-home-soundproof-builder-selection | §9-1。title・description は上の決定1 | §9-1 |
| soundproof-room/custom-home-soundproof-room-layout | §9-2。title は変えない | §9-2 |
| money/custom-home-soundproof-price-guide | §9-3（`LeadOfferBox` は §4 の位置だけ） | §9-3 |
| soundproof-room/custom-home-soundproof-consultation-prep・soundproof-room/custom-home-soundproof-room-quote-check・soundproof-room/daiwa-house-jiyuku-soundproof-review | §9-4〜§9-6 | §9-4〜§9-6 |
| money/piano-soundproof-mortgage-tax-guide・soundproof-rental/soundproof-rental-brand-comparison・soundproof-room/maker-comparison-daiken-panasonic-others | builder-selection へのリンクの文言だけを、新しい title と中身（4社の表は子へ）に合わせる。4社の仕様を知りたい文脈なら、リンク先を新規の子に替える | §6 |

## この回だけの指定

- 新規の frontmatter は `soundproof-room/` の最近の記事を見本に。`date`・`lastmod` は 2026-12-14、`draft: false`、`image` は書かない
- `LeadOfferBox` はこの回だけ、アウトライン §4 の2か所に置いてよい（`offer="reform-estimate"`、場面はアウトラインのとおり）。直後を H2 にしない
- 移す節は、移した先に同じ数字・出典があることを確かめてから元の記事で短くする

## 完了条件（この回だけ）

- [ ] 新規の子のリードの最初の2文が「ハウスメーカーの家は防音性が高いか」への答え（条件つき）
- [ ] builder-selection が約3,800字前後で、4社の表が残っていない
- [ ] 報告書 `.workspace/codex/reports/2026-12-14-QFO-custom-home-cluster.md`（記事ごとの字数の前後、移した節の行き先、リンク文言を直した箇所、止めた箇所）
