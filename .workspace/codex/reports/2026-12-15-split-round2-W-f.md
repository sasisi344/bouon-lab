# 報告書 2026-12-15 長文の分解 第2弾・第2波 W-f（room-tuning-basics）

- 書き手: CC サブエージェント（Sonnet 5.5）
- ビルド未実行。代わりに `check:links` OK（286本）、admin-lint ERROR 0

## やったこと

| 記事 | 内容 | 本文字数（概算。URL・記号除く） |
|---|---|---|
| `diy/room-standing-wave-calculation`（R1・新規） | 6畳の定在波の計算・早見表・反響との違い・聴く位置・対策3手順・スマホ前後の記録表・FAQ4問 | 約3,460 |
| `diy/room-acoustic-diffuser-over-absorption`（R2・新規） | 吸音しすぎのサイン・直す順番・音響拡散体と6畳・本棚など家にある物・FAQ3問 | 約2,550 |
| `diy/room-tuning-basics`（親） | 8,076字 → 約6,250字。定在波・天井と拡散・測定アプリの3節を1段落＋リンクに。title は変えず、lastmod 2026-12-15。出典から MAFF・Wikipedia・REW・Spectroid・AudioTools を外した（移した節でしか使わないため） | |
| `diy/bass-trap-installation-guide`（既存・送り先） | 測定アプリの節の「足りない行」だけ移した（下） | |

- 子の frontmatter は date・lastmod 2026-12-15、image なし（カバーは検収後に Codex）。CRLF の親は CRLF のまま（`git diff --shortstat` と `--ignore-cr-at-eol` が一致）。bass-trap は LF のまま
- 内部リンク: 親→R1・R2、R1→親・R2・bass-trap、R2→親・R1・bass-trap・sound-absorbing-material-recommend・gamer-acoustic-placement。リンク先の実在は check:links で確認

## 送った節と送り先

- 測定アプリの節 → `bass-trap-installation-guide` の「スマホとREWで確認できること」。突き合わせの結果、送り先にあったもの: スマホ録音・周波数表示の行、REW＋測定マイクの行、設置前後を比べる手順（REW前提）。足りなかった行: Spectroid・AudioTools の2行と出典 → 表に2行と出典リンクを追加（確認日 2026-11-10 を明記）。記録の表（47・63・71Hz）と「位置を決める」など4手順は定在波の数字に結びつくので R1 に置いた。親は1段落＋リンク
- 補足: 指示書の「担当」の対象は親と子だが、「足りない行だけ移す」の指示に従い bass-trap を編集した。`knowledge/soundproof-app-review-2026` には Spectroid・AudioTools の記述が見つからなかった（knowledge 検索で該当なし）

## 画像計画

- R1: fig-01（svg-diagram。定在波と反響の並置。元は親の fig-03 と同内容）。マーカー済み
- R2: fig-01（memo-flow。声が詰まったときの直す順）。マーカー済み
- 親: fig-03.png（定在波と反響）は親の本文から外れ、ファイルだけ残っている。使わないなら CC が削除を判断

## 止めた箇所（2件）

1. R2 は事実の材料が親の内容しかなく、下限2,500字ぎりぎり（約2,550字）。音響拡散体の種類・価格・自作方法・拡散係数などは knowledge にないため書いていない。書き足すなら調べる係の事実が要る
2. R1 の一人称「私」が1か所（admin-lint WARN。目安2〜4）。親の「私は次の条件で計算しました」は親側に残っているため R1 では足さなかった

## CC への申し送り・改善提案

- 内部リンクの追加（CC の担当）: `bass-trap-installation-guide`→R1（隅に置く前に周波数を知りたいとき）、`sound-absorbing-material-recommend`・`gamer-acoustic-placement`→R2。`interlink-postlist.md` の再生成も
- 親 FAQ には子と重なる問いがないため FAQ は変えていない
- R2 の「本棚」の行は、親の表の記述（性能の公表値なし）をそのまま使った。PHILE の「本棚を別室へ移す」の文脈は親の原文のまま引いている。出典の本文で意味を確かめてもらいたい
