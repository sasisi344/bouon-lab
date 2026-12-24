# 防音Lab inbox

問題点・気づき・hq からの修正依頼を1行で書く。誰でも雑に書いてよい。作業を始めたセッションは「未処置」から処理する。未処置のまま2週間たった行は、必ず起票か見送りにする。処置済みの行は消す（起票したものは task.md、経緯は records と git に残る）。最終整理: 2026-12-15（処置済みの行と、HQ へ渡した I-84（→ hq:H-92）を消した。経緯は records・task.md・git）。

処置: `→ T-NN`／`→ hq:H-NN`／`見送り: 理由`／`未処置`

| ID | 日付 | 書いた人 | 内容（1〜2行） | 処置 |
|---|---|---|---|---|
| I-21 | 11/11 | Claude | site-admin の admin-lint が、図解マーカー（MDX コメント）内の `alt:` 行を段落90字超の WARN に数える（T-62 で8件すべて誤検知。11/25 の T-82 でも1件）。`{/* IMAGE: ... */}` の中を除外する。ツールは hq のものなので、サイトでは直せない | → hq（起票の判断待ち） |
| I-88 | 12/24 | Claude | `money/owner-renovation-roi-simulation-tool`（オーナー向けの防音リノベの試算）も、回収4.2年・賃料+2〜5万円などの数字に出典がない。直すか、削除して転送するかを決める（I-85 の処置で発見） 案を作成（12/25）: 削除して工事費の比較記事へ転送を推奨。[plan.md](../.workspace/projects/i88-owner-roi/plan.md) | 処置済み 12/25: 削除・転送（[記録](records/2026-12-25-I-88-delete-owner-roi.md)） |
| I-89 | 12/25 | Claude | `soundproof-rental/report-japan-soundproof-rental-market-needs`（トップの入口カード）の上乗せ率 +17〜+100% は条件がそろわず再現できない（knowledge `musision-rent-props-2026-12` のメモ）。`owner-renovation-musician-24h-practice-strategy` の「供給は需要の1〜3%」「平均5年以上」も出典なし。直し方を決める（I-88 の調査で発見） 案を作成（12/25）: 市場レポートは数字を差し替えて残し、音楽家向けは削除・転送。[plan.md](../.workspace/projects/i89-rent-premium/plan.md) | 処置済み 12/25: 書き直し・削除・転送（[記録](records/2026-12-25-I-89-rent-premium-fix.md)） |
| I-86 | 12/16 | Claude | 商品カードのクリックの一部が GA4 の `affiliate_click` に入らない（11/16〜12/15 の Amazon への遷移は `click` で9件、`affiliate_click` で5件）。`Head.astro` の計測が `click` だけを聞いていて、中クリック（`auxclick`）を拾わないのが候補（未確認）。コードの変更は承認が要る。それまで物販の測定は `click` の linkUrl（amazon.co.jp）で見る | 処置済み（12/16 ユーザー承認。`Head.astro` で中クリックも送る。12/17 以降の数字と前の数字は混ぜない） |
| I-87 | 12/17 | hq | 費用4記事は 12/17 に公開。旅館の記事（T-132）も 12/17 に公開。費用一覧の改修案は `.workspace/_draft/ready-2026-12-17/` にある（未公開。手順は同じ場所の README）。残り: ①by-tatami・custom-home が頼る施工会社6社の公表価格（2026年10月確認）を knowledge の表にする（期限 2027-01）②出典のない「＋20万円前後」を `soundproof-room/million-yen-soundproof-room-professional`・`buy-home-with-soundproof-room` から外すか出典を付ける ③カード `danbocchi-standard` の価格欄（¥96,100〜、公式は 83,500円・送料別）を見直す。旧ブランチ `hq/money-publish-1207` の I-67 から移した | 未処置。**12/23: ②③は修正して公開（`.workspace/codex/reports/2026-12-22-I-87.md`）。残りは①の6社の価格表だけ** |
