# 数字を出典にそろえる4本（2026-12-15、ユーザー指示「続けていい」）

- **T-121**（`soundproof-room/soundproof-room-budget-selection-guide`）: 数字を knowledge・相場の記事にそろえた。消したもの: 簡易ブースの D-15〜25（D値の公表なし）、中古の総額 90〜180万・移設 30〜80万（ヤマハ札幌の例に）、ISOVOX・GAMEBOX・VOICEBOX の価格（knowledge になし）、ドラムの工事 400〜800万（見積もりで確かめる）、補助の率（購入の補助は見つからない）、提携ローン 年2〜5%（島村楽器の公開条件に）
- **T-89**（`diy/soundproof-room-diy-cost`・`diy/three-tatami-booth-100k`）: カインズの表示価格で単価をそろえた。1.5畳は約18万→86,702円（ドア別）、3畳は1枚張り 88,506円・2枚張り 116,214円。fig-01 のグラフは作り直しを Codex に
- **T-96**（5本（daiso・home-theater・reform-cost-by-tatami・free-cardboard・spec-chart））: 日建連の垂直入射の式（−42.5）にそろえ、式と条件を本文に。−47 は出典なし。段ボールは約14〜28分の1・500Hzで約1〜7dB。spec-chart の目安4か所を出典つきに（ALC・ウレタン・有孔ボード・壁の Dr は目安のまま）
- **T-63**（`knowledge/neighborhood-noise-seasonal-pattern-statistics`）: 環境省の調査で令和元〜6年度の件数表（R6 19,886件、最多は建設作業 41.1%）。季節の主張と出典のない管理会社向けの助言を外した。登録の申請はユーザー

- 検収: admin-lint ERROR 0（WARN 7 は触っていない元の段落と一人称の数）、check:links OK、dataset check ずれ0、pnpm build 成功。T-89 の合計は検算で一致
- 残り: 段ボールの重さが2本で違う（300〜600g/㎡ と 0.5〜0.7kg）。カインズの価格は税込・税抜の表記が読めず「表示価格」と書いた
- 測定: HQ に公開日と URL を返す
