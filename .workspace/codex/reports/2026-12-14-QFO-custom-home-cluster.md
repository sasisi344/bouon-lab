# 報告書 2026-12-14 QFO 注文住宅のまとまり

- 書き手: CC サブエージェント（Claude Sonnet 5.5）
- 指示書: `.workspace/codex/orders/2026-12-14-QFO-custom-home-cluster.md`、アウトライン: `.workspace/codex/outlines/2026-12-14-QFO-custom-home-cluster.md`

## やったこと（字数は空白・URL を除いた本文。出典節を除く）

| 記事 | 内容 | 字数（前→後） |
|---|---|---|
| soundproof-room/housemaker-soundproof-performance（新規） | §1〜§8。6つの H2＋FAQ（H3 3問）。表は7社1枚と構造別1枚。LeadOfferBox 1枚（第5 H2、直後は文1つ）。メモ画像マーカー1つ。`image` なし。`research:` に F01〜F16 | 約4,640（上限3,800を超過） |
| custom-home-soundproof-builder-selection | title・description を決定1のとおり変更。第1 H2 を「違い」に。4社の表・数値の読み方・よくある失敗・大和3グレード表・3段階の表を削除し、H3 1つ＋子へのリンクに | 7,630→約3,900（4社の表なし） |
| custom-home-soundproof-room-layout | description 変更（title は不変）。冒頭に地図の5行リスト。「防音室を作らない部屋」の冒頭に3段階の表、D・H・書斎・道路沿い寝室のリンク。搬入の節にユニット型。H2「間取りのあとに決めること」を追加。「用途別」の表は箇条書き4行に置き換え | 4,820→約5,700（上限5,400を超過） |
| money/custom-home-soundproof-price-guide | L200 の文を B（依頼先）と H（ハウスメーカーの家の遮音）に分けた。「後付け」節の末尾に LeadOfferBox（直後は construction-types へのリンク1文）。3ステップの見積もりの段から Q へ | 小 |
| consultation-prep | 4社の文を B と H に分け、「相談したあとの進め方」に Q。次に読む記事の B の文言を更新 | 小 |
| quote-check | 数値の節の後に H への1文＋リンク | 小 |
| daiwa-house-jiyuku-soundproof-review | リード後に「家そのものの遮音／防音室・静音室」の1段落＋H。「4社」の文を H と B に分けた。title 不変 | 小 |
| piano-soundproof-mortgage-tax-guide・soundproof-rental-brand-comparison・maker-comparison-daiken-panasonic-others | リンク文言だけ。行き先を新規の子に替えた（いずれも 4社の仕様の文脈） | 各1行 |

## 移した節の行き先

- builder の4社の表・数値を横並びにできない理由 → 子の第1・第2 H2（7社に拡張。同じ数値・出典を子で確認）
- builder の「防音の要望3段階の表」→ layout の「防音室を作らない部屋の考え方」冒頭（同じ表を移した）
- builder の大和「やすらぐ家」・三井の2段落 → layout にすでに同じ段落があったため、builder 側を削除のみ
- builder の大和3グレード表の内容 → 子の表（大和の行）と大和ハウスの記事。builder には3文＋リンク
- 削除: よくある失敗と防ぎ方（指示どおり）、大和「私の自由区」の引用段落（リンクに）

## 確認

- admin-lint: 対象10本で ERROR 0。WARN は、既存の「施工実績」（builder・consultation-prep・piano-mortgage の既存文言）と、price-guide・quote-check・piano-mortgage・rental-brand-comparison の既存の長い段落（行番号は変えた行ではない）
- `pnpm run check:links` OK（264本）。ビルド未実行
- 数値の確認: ヘーベル（75mmで70→30dB(A)）とパナソニック ホームズ（Rr-50・Rr-35・Rr-30・約25dB・T-2相当・Lr(H)-60・QON-50Ⅲ）は、出典ページの本文テキストを取得して一致を確かめた（画像内の数値は読んでいない）。ほかの社は knowledge の行のまま
- 改行は LF のまま

## 画像計画

- 子のカバー: 未作成（`image` なし。アウトライン §8 の案どおり Codex）
- 子の説明画像: `fig-01 memo-checklist`（第4 H2 の末尾のマーカー。5つの質問）

## 止めた箇所（件数: 2）

1. 大和ハウスの建物の壁・床・窓の数値は未確認のまま、「公式で確かめられなかった」と書いた（子の第1 H2・FAQ、大和ハウスの記事のリード）
2. builder の事実（LIFULL HOME'S の3タイプ、アットホーム・三菱地所ホーム）は 2026-10-06 確認のまま。knowledge に行がないため `research:` は足していない

## 改善提案・CC への申し送り

- 字数超過: 子は約4,640字（上限3,800）、layout は約5,700字（上限5,400。「用途別」の表は削った）。表のセルが字数に効いている。削るなら、子の構造別の表（木造・鉄骨・RC）か、layout の地図の行
- 子の D値・L値の向き（D値は大きいほど、L値は小さいほど高い）は、パナソニック ホームズの Rr・Lr の注記にそろえた一般的な説明。knowledge の行にはないので、確かめてほしい
- layout 出典の Studio AIA の記事名から「を徹底解説」を外した（admin-lint の ERROR を0にするため。出典の記事名とは一部が違う）
- 同じ記事へのリンクの繰り返し: 子（大和の記事を第1 H2 と第5 H2）、大和の記事（H を冒頭と末尾）、layout（地図と本文の B・C・P）。アウトライン §6 の指定どおりに置いた
- 画像・interlink-postlist の再生成と、builder の旧 title を含む他記事の文言は CC が確認（本回で直したのは3本のリンク文言と子へのリンクのみ）
- `.workspace/.data-set/knowledge/index.md` の変更はこの作業ツリーに元からあったもので、触っていない

## 校正の反映（.workspace/harness/proof/2026-12-14-QFO-custom-home.md 20件＋事実照合6件）

- 必須13・軽微7をすべて反映。子: リード2文を「何で決まるか」と「順位は付けられない・数値の有無は高低を表さない」に、数値あり／なしの並べ方をやめて「公式のページで確かめられたこと」を同じ形で並べる表現に、新築の行・防音室の扱いを大和／三井で同じ形に、LeadOfferBox の直前を1文に、一人称の段落を縮め、旭化成 URL の末尾スラッシュを外し、FAQ の大和の答えを1文に
- layout: 「間取りのあとに決めること」の節・まとめの箇条書き・重複リンクを削除、体験に読める40行を削除し75行を「私なら〜確かめます」に、「作らない部屋」の公式の段落を子への1文に、箇条書きの内容は部屋の表へ統合、用途別を3行に。本文約5,700→約4,900字
- builder: ローン2段落・まとめの再掲・雨音の項目・132/134行を整理、H3 の前につなぎの1文。本文約3,350字（約3,800字前後を下回る。情報は子・price-guide・consultation-prep 側にある）
- price-guide: LeadOfferBox の前に1文。依頼先のリンク文言は新しい title に統一（layout・consultation-prep・price-guide）
- 事実照合: 一条の C 値、注文住宅の入居期間（6か月〜1年以上（出典により幅））、確認の書き分け、一条の約30dB の文、三井の2タイプの言い方を直した
- 残る ERROR 1件: layout の出典の題名「…注意点を徹底解説」（指示で元の題名に戻したため admin-lint が止める。CC の判断で lint の除外か題名の扱いを決めてほしい）
- WARN: 既存の「施工実績」、price-guide の既存の長い段落のみ
