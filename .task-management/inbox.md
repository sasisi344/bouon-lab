# 防音Lab inbox

問題点・気づき・hq からの修正依頼を1行で書く。誰でも雑に書いてよい。作業を始めたセッションは「未処置」から処理する。未処置のまま2週間たった行は、必ず起票か見送りにする。処置済みの行は消す（起票したものは task.md、経緯は records と git に残る）。最終整理: 2026-12-15（処置済みの行と、HQ へ渡した I-84（→ hq:H-92）を消した。経緯は records・task.md・git）。

処置: `→ T-NN`／`→ hq:H-NN`／`見送り: 理由`／`未処置`

| ID | 日付 | 書いた人 | 内容（1〜2行） | 処置 |
|---|---|---|---|---|
| I-21 | 11/11 | Claude | site-admin の admin-lint が、図解マーカー（MDX コメント）内の `alt:` 行を段落90字超の WARN に数える（T-62 で8件すべて誤検知。11/25 の T-82 でも1件）。`{/* IMAGE: ... */}` の中を除外する。ツールは hq のものなので、サイトでは直せない | → hq（起票の判断待ち） |
| I-85 | 12/16 | Claude | `soundproof-rental/owner-renovation-shibuya-shinjuku-vtuber-strategy` に出典のない断定が多い（Dr-40 で「叫び声を完全遮断」、賃料+4〜6万円、回収4〜5年など）。直すか、統合・削除するかを決める（T-88 で発見） | 未処置 |
| I-86 | 12/16 | Claude | 商品カードのクリックの一部が GA4 の `affiliate_click` に入らない（11/16〜12/15 の Amazon への遷移は `click` で9件、`affiliate_click` で5件）。`Head.astro` の計測が `click` だけを聞いていて、中クリック（`auxclick`）を拾わないのが候補（未確認）。コードの変更は承認が要る。それまで物販の測定は `click` の linkUrl（amazon.co.jp）で見る | 未処置 |
