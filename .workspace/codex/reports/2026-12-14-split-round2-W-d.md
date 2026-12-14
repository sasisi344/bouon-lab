# 報告書 2026-12-14 長文の分解 第2弾・第1波 W-d（テレワークと家族の親と子）

- 書き手: CC サブエージェント（Sonnet 5.5）
- 対象: `soundproof-rental/remote-work-family-harmony-soundproof`（親）、子 W1〜W3

## やったこと

| 記事 | slug | 本文字数（空白除く） |
|---|---|---|
| W1 | `soundproof-rental/remote-work-partition-soundproof` | 約3,500 |
| W2 | `soundproof-rental/remote-work-bedroom-soundproof` | 約2,700 |
| W3 | `soundproof-rental/remote-work-family-voice-web-meeting` | 約3,000 |
| 親 | `remote-work-family-harmony-soundproof` | 約7,500（分解前は約9,300の見込み） |

- 親: 「家族の幸せ」節を半分に、「声が漏れる」節と「寝室で仕事」節を短い答え＋子へのリンクに。title は変えず lastmod 2026-12-14。「次に読む記事」に子3本を追加
- 子の事実（数字・出典）はすべて親の記述から移した。新しい事実は足していない
- 子 frontmatter は image なし（カバーは検収後）。W1 に svg-diagram、W2 に memo-checklist の画像マーカーを置いた
- 兄弟リンク: W1↔W2↔W3、各子→親、親→子。W1→S1 は未作成のため張っていない

## 確認

- admin-lint: ERROR 0。WARN 3 は親の既存分（129・215行の画像 alt、「私」0箇所）
- `pnpm run check:links`: 失敗するが、原因は別の書き手の `door-type-swing-or-sliding` の `/ja/soundproof-room/window-glass-selection/`（未作成の兄弟）。remote-work 系のリンクは指摘なし
- ビルド未実行

## 画像計画

- W1 fig-01 svg-diagram: パーティションの層と隙間の通り道の断面
- W2 fig-01 memo-checklist: レイアウト3項目

## 止めた箇所

- なし（W2・W3 の需要は仮説のまま。入口の語はサジェストで「語あり」を確認済み）

## 改善提案

- W3 は親の「手軽な対処」節と中身が重なる。公開後に GSC で着地が分かれるかを見て、親の節を縮めるか決める
- W2 の「ヤマハ公式の価格」は親の出典（0.8畳・1.5畳の仕様ページ）の写し。W2 に出典リンクは付けていない（親にある）。必要なら足す

## 差し戻し対応（校正 #1〜#3・#13・#16・L1・L2、照合 決定 #6）

- 親: 手軽な対処の5項目を1段落＋子へのリンクに、「音の境界」の節の3つの侵入経路を2文＋子へのリンクに縮めた。「家族の幸せ」節は前回に縮め済み
- 子 family-voice: 音の境界の段落を言い換えて短くし、3経路の番号リストを外した。「別の記事に分けています」を「別の記事で扱っています」に
- W1: 「私なら」の文をリストの後の独立段落に。「に分けました」を「にあります」に。D-15〜D-20 を外し、遮音シートを 2.0〜4.2kg/m²・2,350〜5,350円/m² に
- 親の画像 alt 2本を短くして WARN を解消。親に「私なら」を2か所に
- admin-lint: ERROR 0
- 申し送り: W1 の「1面の部材費1〜2万円」は親の値のまま。シート単価の変更後も、1.8×1.2m の面積と吸音パネルで概ね収まるが、CC が確かめてほしい

- 費用の決定対応: 「1〜2万円」を全て外し、遮音シートのみ約5,100〜11,600円（2.16m²×2,350〜5,350円/m²）に。title は数字を外した（slug 不変）。親・W2・W3 のリンク文言も新 title に合わせた。admin-lint ERROR 0・WARN 0
