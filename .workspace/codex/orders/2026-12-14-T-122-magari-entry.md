# 指示書 2026-12-14 T-122 配信スタジオの記事を時間貸し（間借り）の入口に作り直す

- 常設部: `.workspace/codex/order-base.md`（最初に読む）。サイトパック `.workspace/harness/site-pack.md`
- アウトライン: `.workspace/codex/outlines/2026-12-14-T-122-magari-entry.md`（このとおりに書く）
- 対象: `src/content/ja/business/shared-streaming-studio-growth-pricing-utilization/index.mdx` を全面的に書き直す。slug・date・category・image・先頭の `<RegionBanner />` は今のまま
- 事実の正: knowledge `data/room-sharing-cases.md`・`rules/room-rental-start-checks.md`・`serp/room-sharing-intent-2026-12-14.md`。ここにない数字・断定は書かない

## 司令が決めたこと（ユーザー承認 2026-12-14）

1. title は A「防音室・空き部屋を時間貸しするには？貸す前の確認と公開事例」。「間借り」はリードと H2 で言い換える。description はアウトラインの案
2. 成功例は「経緯と条件」の表（公開事例4件）。お金は「公開料金×手数料」の式で示し、「試算であって実績ではない」と書く。稼働率・月収の数字は作らない
3. 未確認の7点（標準契約書の本文、管理規約のコメント、保険の約款、建築・消防・旅館業の要否、防音室を置いた部屋を貸せるかの規約、稼働率、苦情の実例）は断定せず「貸主・管理会社・保険会社・消防署に聞く」に
4. tags は `稼働率` を外し、中身に合う既存のタグ（`bouon-category` のタグ一覧から）に替える
5. 字数は 3,500〜4,500字（上限5,000字）
6. 収益はアウトライン §4 のとおり（ブース比較・工事費の記事への内部送客。カードは無理に置かない）。税・法務・保険は免責を入れる

## ほかの記事の直し（このタスクの範囲）

- `soundproof-rental/soundproof-space-rental-guide`: 旧記事を指すリンク2本（L108・L177 付近）。L108 は「貸す側はこちら」の意味なら新しい記事のまま文言を合わせる。L177 の借りる側の配信スタジオ料金の受け皿は、`money/soundproof-room-rental-cost` へ付け替える（文言も合わせる）
- `business/japan-soundproof-market-size` L83 付近: 「1,000〜1,500円×月20時間」の試算は、この記事の式を正にし、試算の数字を消して「時間貸しの手残りの計算は→新しい記事」の1文に

## 画像

- マーカーとプロンプトまで（カバーは既存のまま。新しい図が要るならマーカーだけ）

## 報告

- `.workspace/codex/reports/2026-12-14-T-122.md`（変えた記事、字数、止めた箇所）。admin-lint を通す。返答はパスと件数だけ
