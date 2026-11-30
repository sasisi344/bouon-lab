# T-75 `shanon-vs-bouon-window` を「内窓の防音効果」に作り直す

- 完了日: 2026-11-30
- 種別: 施策
- テーマ: リライト, 内窓, 窓リノベ2026, 補助金, 見積もりの送客枠
- 対象: https://bouon-lab.com/ja/soundproof-room/shanon-vs-bouon-window/（「内窓 防音」）
- 起票元: hq:H-51

## 何をしたか

- hb-workflow のリライトで全面的に作り直した（4613d55）。出典のない数字を外し、メーカー公表値（条件つき）と窓リノベ2026 の事実にした。被リンク7記事の文言と remote-work の内窓の数字も直した
- 元の記事の「入居者は補助金を申請できない」は誤り（入居者も対象で、申請は事業者）。交付申請は遅くとも 2026-12-31、予約は 11/16 で終了
- 同じ日に、見積もりの送客枠 `LeadOfferBox`（リフォーム比較プロ・A8）を補助金の節に置いた（7fd3d03）。案件は `src/data/leadOffers.ts` の `leadSlots` で差し替える

## 使ったデータ・資料

- `.workspace/access-data/api/2026-11-30-t75-*`、knowledge `methods/window-sound-insulation.md`・`products/inner-window-makers.md`・`rules/window-renovation-2026.md`
- アウトラインと指示書は `.workspace/codex/` の T-75

## 結果

効果測定は T-99（基準: 8/27〜11/27 の GSC 表示4・0クリック・9.0位、Bing 0）。

## 次に使える知見

- 補助金の記事は、申請できる人（入居者か事業者か）を公式で確かめる。古い記事ほど誤りが残っている
- 見積もりの場面がある記事は `LeadOfferBox`（`scene` は window・room・general）を置ける
