# T-57・T-87 未登録記事7本の統合（後続6本とハウスメーカー比較）

- 完了日: 2026-12-07
- 種別: 施策
- テーマ: 統合, 301, インデックス, 食い合い
- 対象: diy/danbotchi-diy-blueprints → diy/closet-diy-soundproof-room、soundproof-room/hsp-soundproof-curtain-guide → soundproof-room/hsp-soundproof-room-guide、local/hiroshima・sapporo・kobe-soundproof-rental-guide → local/regional-city-soundproof-rental-guide、money/telework-soundproof-loan-strategy → soundproof-rental/remote-work-family-harmony-soundproof、soundproof-rental/housing-builder-soundproof-comparison → soundproof-room/custom-home-soundproof-builder-selection
- 起票元: 分析:2026-11（T-57）、inbox:I-27（T-87）、hq の連絡 I-56・I-60

## 何をしたか

- 前提の確認: 12/05 の URL 検査で、統合元7本はすべて「クロール済み - インデックス未登録」。統合先は loan-guide を除いて登録済み（closet-diy 12/04、regional-city 11/29、hsp-room-guide 11/27、remote-work・builder-selection 11/28 前後）
- 2026-12-07 ユーザー決定: テレワークのローン記事は、未登録の `money/soundproof-room-loan-guide` ではなく、在宅ワークの記事の「費用・ローン・経費の考え方」へ統合する。T-87 は、ハウスメーカー比較（8/31 から再クロールなし、10月・11月とも表示0）を依頼先選びへ統合して301
- CC が指示書を書き、hb-write 2体（A・B・D と C・E）が統合先5本へ固有の内容を移した。出典のない数値・断定（地域の家賃、「42%」、ANC と中耳炎、ローン利息は全額経費、SIAA など）は移していない（報告書に統合元の行番号つきで一覧）
- title・description を変えたのは2本: regional-city（7都市）、builder-selection（「ハウスメーカー4社の防音仕様」）。在宅ワークの記事の少額減価償却は「40万円未満（2026-04-01 以後の取得）」で、財務省の大綱を出典にした
- CC: 統合元7本を削除、`astro.config.mjs`・`public/.htaccess` に301を7本追加し、統合元へ向いていた旧URLの転送11本ずつを統合先へ付け替えた（二重301なし）。ほかの記事19本のリンクを統合先・防音カーテンの2記事へ付け替え、統合先と重なる行は消した。音大生の記事の表から、出典が広島ガイドだけだった家賃の行を消した
- ビルド OK（218ページ、内部リンクチェック OK）。admin-lint の ERROR は既存の2件だけ（loan-guide の title「完全ガイド」、間取りの記事の出典の題名「徹底解説」）

## 使ったデータ・資料

- URL 検査: `hq/.local/access-data/bouon-lab/api/2026-12-05-t39-sitemap-inspect/inspect.csv`、分析 `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §6.2
- 判定表: `.workspace/projects/rewrite-priority/2026-11-06-t47-unindexed-decisions.md`
- 指示書・報告書: `.workspace/codex/orders/2026-12-07-T-57-T-87-merge.md`、`.workspace/codex/reports/2026-12-07-T-57-T-87-merge-ABD.md`・`-CE.md`

## 結果

- 7本を統合・301済み。統合元の16か月の実績はほぼ0（判定表）。統合先5本の URL 検査の申請と効果測定の起票は HQ（inbox I-66）

## 次に使える知見

- 統合の前に、統合先が登録されているかを URL 検査で確かめる（loan-guide のように統合先が外れていることがある）
- 地域記事の統合では、出典のある家賃・所要時間がない都市は比較表に入れず、「土地柄と遮音性能の混同」の型で節を書くと、数値なしでも固有の内容が残る
- ほかの記事のリンクを付け替えるときは、統合先へのリンクが近くの行にすでにあるかを見て、あれば行を消して近くの文に話題を足す
- 残り: `money/soundproof-room-loan-guide` の未登録（作り直すか）は未着手。A の統合元にあったカード `danbocchi-standard` は closet-diy に置いていない
