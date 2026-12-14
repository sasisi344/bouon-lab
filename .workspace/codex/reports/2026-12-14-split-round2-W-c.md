# 報告書 2026-12-14 長文の分解 第2弾・第1波 W-c（door-window-weak-points と子 D1〜D4）

- 書き手: CC サブエージェント（Sonnet 5.5）
- 指示書: `.workspace/codex/orders/2026-12-14-split-round2-wave1.md`

## やったこと

| 種別 | slug（`src/content/ja/soundproof-room/`） | 字数（空白除く・記号と URL 込み） |
|---|---|---|
| 子 D1 | `door-type-swing-or-sliding` | 約3,970 |
| 子 D2 | `window-glass-selection` | 約4,170（本文のみなら約3,800） |
| 子 D3 | `windowless-or-window` | 約2,910 |
| 子 D4 | `glass-wall-transparent-panel` | 約2,570 |
| 親 | `door-window-weak-points` | 7,745 → 約5,770（lastmod 2026-12-14、title・description は変更なし、CRLF 維持） |

- 親: ドア・窓ガラス・窓なし・ガラス張りの各 H2 を要点の短い段落＋子へのリンクにした。FAQ の窓／引き戸／ドアノブは1〜2文の答え＋子への1行。まとめの3行に子へのリンクを足した。親にあった CtaBox（yamaha-avitex）は D2 へ移した
- 子から親・兄弟へ、親から全4子へのリンクを置いた（D1↔D2↔D3↔D4）。既存へのリンク（interior-soundproof-door-replacement、sliding-soundproof-door-replacement、soundproof-door-packing-replacement、diy/door-soundproof、shanon-vs-bouon-window、diy 内窓2本、home-private-booth-guide、streaming-room-layout-guide、building-fire-law ほか）は `pnpm run check:links` で実在を確認
- frontmatter: 子は date・lastmod 2026-12-14、image なし。D1 は `research: bl-data-unit-room-canon#U70`、D2 は `bl-methods-window-sound-insulation#F01,F04,F07,F08,F10,F11,F12,F13,F14,F15,F16`

## 確認

- admin-lint（5ファイル）: ERROR 0、WARN 1（親の「私」0箇所。既存記事で、指示書に語り手の置き換えがないため触っていない）
- `pnpm run check:links`: OK（記事275本）
- 親の改行: `git diff --shortstat` と `--ignore-cr-at-eol` が一致
- ビルド未実行

## 画像計画

- 子4本とも image なし（カバーは検収後に Codex）。記事内のマーカーは置いていない（表が中心で、場面の絵が要る箇所がなかった）

## 止めた箇所

1. D1: ヤマハの補修用部品「防音ドア用パッキンは5年」（`unit-room-canon#U92`）は、canon が「抜粋、ブラウザで公式を開いて確認」としているため本文に入れていない
2. （解消）D2 の F16 は CC の決定で D2 に入れた。親には入れない
3. 親の「パッキン・パテ・隙間処理」節: アウトラインは「既存へ送る」だが、`proofroom-soudmore-manual` に「ライトで光漏れを探す方法」がなく、削ると情報が減るので、**親に残した**（CC が判断）
4. D3・D4 は元の節が短く、子の事実は親の計算表と同じ範囲にとどめた（D4 は約2,570字で下限近い）。足りる事実（窓なしの需要、ガラス張りの遮音の実測など）は knowledge になく、書いていない

## 改善提案

- D4 を厚くするなら、透明パネル・ガラス張り個室ブースの遮音量の公表値（メーカー名・出典つき）を調べる係で集める
- 親の title「窓なし・二重窓・引き戸」の「二重窓」は、親の本文がほぼ D2 と内窓の記事へのリンクだけになったので、子の着地を見て title を見直す案（今回は変更なし）

## 差し戻し対応（校正 #10〜#14・#17・L2、照合の決定 #3・#4）

- #10: D1 の計算表を5行に絞り（窓・隙間の行と隙間の箇条書きを削除）、全体の表は親へのリンクに。親の表は残した
- #11: 親のガラス張りは結論1文＋D4 へのリンク（数字は D4 だけ）
- #12: 「窓は付けられますか」の答え（10dB・5％・1.6dB）は D3 の FAQ だけ。親は D3 へのリンク、D2 は別の問い（窓のT等級は何を見るか）に差し替え
- #13: 親の「個別の記事に分けています」、D1 の見出し「別の記事」を言い換え。#14: D1 のリンク文言を記事名に
- #17: D4 の見出し「透明な個室ブースの遮音の限界」をなくし、上の節にリンク1行で統合
- L2: 親に「私なら」を2か所足した（引き戸・窓なしの判断）
- 照合: D2 の T等級の判定を「各オクターブバンド」に、「5dB間隔」を削除。ガラス単体の相当値（メーカー表示）と、窓としての等級は枠を含めて決まることを分けて書いた。「Dr-40 は真空ガラス 9.7mm」を外した
- admin-lint 5ファイル ERROR 0・WARN 0、check:links OK、親の改行は CRLF のまま
