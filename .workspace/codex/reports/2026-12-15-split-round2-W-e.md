# 報告書 2026-12-15 長文の分解 第2弾・第2波 W-e

- 書き手: CC サブエージェント（Sonnet 5.5）
- 担当: `diy/sound-insulation-sheet-compare`（子なし）、`diy/sound-insulation-sheet-effect`（子 E1）

## やったこと

| 記事 | 内容 | 字数（wc -m、記号・表・出典を含む） |
|---|---|---|
| 新規 `diy/sound-insulation-sheet-partial-coverage`（E1） | 壁の一部だけ貼る問いに冒頭2文で答え、面積別の表、1本ごとの面積、貼らない部分が決める上限、貼る場所、賃貸、FAQ4問。画像マーカー1（svg-chart）。カード・CtaBox なし。research は `bl-products-sound-insulation-sheet#F11,F12,F13,F15,F16,F18` | 5,850（親の実測比 0.66 で本文は約3,900字） |
| `effect`（親） | lastmod 2026-12-15。H3「壁の一部だけ」を結論＋E1へのリンクに。「床に敷く」は1段落＋リンク。「前後にやること」は要点＋wall-install・renter-parent-house-soundproofing へ。「剥がす前提」H3 は削除（wall-install に同じ答えあり） | 10,412 → 8,713 |
| `compare`（親） | lastmod 2026-12-15。6畳の試算は結果の1表を残し、式の説明・費用表を effect へのリンクと2文に縮小 | 実測6,895字 → wc 10,412（変更前に比べ約-800） |

## 送った節と送り先（確かめたこと）

- effect「剥がす前提」→ `wall-install`「賃貸の壁に跡を残さず…」にアクリル系テープ・試験貼りの答えあり。確認済み
- effect「床」→ wall-install「遮音シートを床に敷くときの貼り方の違い」と `floor-soundproof-underlay`（質量則では足音を出せない旨）にあり。確認済み
- effect「前後にやること」の表 → wall-install 冒頭の3点の表（約1.9dB・約7.0dB）にあり。K-PROX・吸音材の行は親の1段落に要約して残した
- compare の6畳試算の式 → effect にあり。品ごとの6行の結果表は親に残した

## 確認

- admin-lint: 3ファイルとも ERROR 0。WARN は compare の92・104行、effect の57・123・145行（どれも既存の段落。今回の変更前からある）
- `pnpm run check:links` OK（286本）。ビルド未実行
- 改行コード: 3ファイルとも LF のまま

## 画像計画

- E1 `fig-01`（svg-chart）: 貼る範囲ごとの改善量の棒グラフ（全面1.9／3/4 1.3／半分0.8／1/4 0.4 dB）。マーカーは本文の表の後に置いた。生成は Codex。

## 止めた箇所（3件）

1. compare の FAQ「床に敷いて足音は減りますか」は、床の送り先 `floor-soundproof-mat` に遮音シートを床に敷く答えがなかったため、送らず親に残した（`floor-soundproof-underlay`・wall-install にはあるが、CZ-12 の口コミ件数は親にしかない）。
2. compare の FAQ「どう貼りますか」（大建 940SS のステープル縦張り・10mm重ね）は、wall-install に10mm重ねの記載はあるが「縦張り」の同じ答えがないため親に残した。
3. 大建・ゼオン化成の遮音シートを「半分の長さで売るか」は確かめていないので、E1 に「確かめていない」と書いた。

## 改善提案

- E1 の数字（75%・1本ごと・上限・K-PROX・石膏ボード）は、親の質量則の式と平均の考え方を同じ手順で当てはめた算術です。新しい出典の事実はありません。検収で検算をお願いします。
- E2（音の来る面の確かめ方）は親に残したので、E1 の「貼る場所」の節から親の同節へリンクしています。
- 内部リンク追加（既存記事から E1 へ）と `interlink-postlist.md` の更新は CC の作業。
- compare の口コミ節・FAQ は S1 を作らないので親に残したまま。親の字数は6,000字を切っていない（実測6,895字から約800字減）。
