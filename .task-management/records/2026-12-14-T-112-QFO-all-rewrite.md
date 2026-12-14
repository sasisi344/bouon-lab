# T-112 ほか 防音Lab の QFO リライトの一括公開（2026-12-14）

- 完了日: 2026-12-14
- 種別: 施策
- テーマ: QFO, リライト, 長文の分解, 内部リンク, 食い合い
- 対象: 記事52本（新規8本・書き換え44本）。公開 `82ad8ea`（作業ブランチ `bl-qfo-all-1214` を main へ。deploy は workflow_dispatch で起動）
- 起票元: T-112・T-111・T-116・T-119・T-72・T-117（一部）・T-120、入口の不足の点検（2026-12-14 ユーザー依頼）

## 何をしたか

- **QFO リライト15本**: 縮めた（畳数別のリフォーム費用、防音賃貸のコスパ）、答えを冒頭へ（ベーストラップ、親フラ対策、防音賃貸の選び方）、補助金の記事のデータセンターの節をデータセンターの記事へ移した、遮音シートの重さを自作ブースの骨組みに絞った、内窓に工事範囲の表と断面図、配信スタジオはリンクだけ（ユーザー決定）
- **T-112**: 防音カーテン・実家の防音・防音工事の種類から、窓・ドアの記事群へ1文ずつ案内
- **T-111 配信者向け賃貸の分解**: 親 `creator/streamer-rental-selection-guide` を地図に（約7,100→約4,960字）、新規 `streamer-need-soundproof-rental`（予算・収入）・`streamer-rental-privacy-building`（身元。ユーザーの仮説を「確かめられたこと／確かめられていないこと」で）・`streamer-rental-screening`（審査）
- **A1・C2 注文住宅のまとまり**: 新規 `soundproof-room/housemaker-soundproof-performance`、間取りを地図に、依頼先選びを絞って title 変更、坪単価・相談準備・見積もり・大和ハウスの直し
- **C1**: 「防音室 値段・相場」の正を `money/soundproof-room-price-market` に。上に出ている2本から案内
- 12/13 の未公開分（T-120 VR 新規4本、T-116・T-119・T-72 のリライト）を同じ公開に含めた
- 画像: 新規4本のカバー、図2枚（Codex）

## 使ったデータ・資料

- 点検: `.workspace/harness/audit/2026-12-14-QFO-all.md`、入口の不足 `.workspace/harness/check/2026-12-14-entry-gap.md`・`-entry-gap-proposals.md`
- アウトライン: `.workspace/codex/outlines/2026-12-14-T-111-streamer-rental-split.md`・`2026-12-14-QFO-custom-home-cluster.md`
- 照合・校正: `.workspace/harness/check/2026-12-14-*`、`.workspace/harness/proof/2026-12-14-*`

## 結果

admin-lint 52本 ERROR 0、ビルド 276ページ・内部リンクのチェック OK。効果測定は HQ の H-85（公開から14日後、2026-12-28）。

## 次に使える知見

- main の先頭が `[skip ci]` のコミットだと、まとめて push しても deploy が走らない。最後のコミットを `[skip ci]` にしないか、workflow_dispatch で起動する
- 出典の題名に NG 語（「徹底解説」など）が入っていると lint が止まる。題名から外して括弧で中身を書く
