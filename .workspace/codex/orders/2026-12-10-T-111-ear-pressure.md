# 指示書: T-111 分解2本目 防音室の耳鳴り・耳詰まり → 親（症状の地図）＋子B 酸欠・CO2＋子C 換気扇・換気口

- サイト: 防音Lab ／ タスク: `.task-management/task.md` の T-111
- 種別: リライト（親）＋新規2本＋既存4本の数字の直し
- 発行: 2026-12-10（CC）。検収: CC。差し戻しは最大2回
- 画像: マーカーとプロンプトまで（カバーは検収のあと Codex）

## 読むもの

1. 常設部 `.workspace/codex/order-base.md`（リライトと新規の行）
2. アウトライン `.workspace/codex/outlines/2026-12-10-T-111-ear-pressure-split.md`（§1 役割、§3 相互リンク表）
3. 書き方 `.claude/skills/bouon-writing/references/qfo-writing-template.md`（共通の骨組み・記事の粒度）
4. **数字の正本 `.workspace/.data-set/knowledge/data/soundproof-room-co2-canon.md`**。CO2・換気量・試算の数字はこの表の値だけを使う（呼気は 0.022㎥/h。今の記事の表は 0.02 で約1割低いので、すべて正本の値に直す）。「使わない値」の表の値は書かない
5. 事実: `knowledge/rules/co2-oxygen-standards.md`・`methods/co2-ventilation-calculation.md`・`products/unit-soundproof-room-ventilation.md`・`products/soundproof-vent-hood-silencer-lossnay.md`・`products/danbocchi-otodasu-size-ventilation.md`。ここにない事実は書かない

## 1. A（親）`src/content/ja/soundproof-room/ear-pressure-tinnitus-dizziness/index.mdx`

- title は変えない。description は「酸欠の計算・換気の工夫」を言わない形に。`lastmod: "2026-12-10"`、`research:` を足す
- 残す: 冒頭の答え、切り分け表、耳が詰まる、耳鳴り、めまい・頭痛（熱・姿勢・閉所）、今日からできる対処、受診の目安、HSP、FAQ（耳鳴り・耳が痛い・頭痛）、まとめ
- 「防音室は酸欠になる？」「換気」「自作・寝るとき」の H2 は消し、**1つの H2「酸欠・換気が気になるとき」に2〜4文**: 酸欠より先にCO2が上がる・換気扇を止めると小さな部屋ほど早い（C15 の1つの数字まで）→ B へ／換気扇・換気口の選び方 → C へ
- 切り分け表の「頭痛・眠気」の行から B へ。FAQ「防音室は酸欠になりますか？」「防音室で寝ても大丈夫ですか？」は答え1〜2文＋B へ
- 冒頭の「本記事は一般的な情報で、診断の代わりにはなりません」は残す

## 2. B（新規）`src/content/ja/soundproof-room/soundproof-room-oxygen-co2/index.mdx`（`draft: true`）

- title: 「防音室は酸欠になる？CO2の上がり方と、寝るとき・自作のときの換気の注意」
- 問い: 防音室は酸欠になる？ 先に答え: 酸素が足りなくなるより先に CO2 が上がる。換気扇を止めると小さな部屋ほど早く、0.8畳1人で約4分で1,000ppm（C15）。換気扇を回していても1,000ppm は超える（C14）
- 見出しの順: 先に答え → CO2の目安の表（C01〜C06。症状は正本の言い方まで）→ 容積・人数・時間の試算（式と前提をこの記事に1回だけ書く。C10〜C13、表 C17）→ 換気扇を回すと（C14、換気扇・換気口の選び方は C へ）→ 一酸化炭素は火を使わない（C04）→ 自作防音室は換気口を必ず作る（簡易防音室の換気扇の能力は公表されていない）→ 防音室で寝るとき（C18 は保留なので、睡眠中の試算は書かない。「換気扇を止めて寝ない」「CO2モニターで確かめる」まで）→ CO2モニターで確かめる → FAQ → まとめ
- A の該当節の文は移して使ってよい（数字は正本に直す）。冒頭で「耳鳴り・耳詰まりなど酸欠以外の症状は A」
- カード: CO2モニターのカードは今ない。足さない
- 冒頭に「一般的な情報で、診断の代わりにはならない」の1文

## 3. C（新規）`src/content/ja/soundproof-room/soundproof-room-ventilation-fan/index.mdx`（`draft: true`）

- title: 「防音室の換気扇・換気口｜音漏れさせない吸気と排気、ロスナイは使える？」
- 問い: 防音室の換気扇・換気口はどうする？音漏れしない？ 先に答え: 吸気と排気をセットで考える。音は曲げた経路・消音ダクト・防音フードで減らす。ユニット防音室は換気扇が付いている（ヤマハ セフィーネNS は有効換気量 23㎥/h の公表値。カワイは換気扇ありまで、換気量は書かない）
- 見出しの順: 先に答え → 吸気と排気をセットで → 音を漏らさない工夫（消音ダクト・防音フード・曲げた経路。公表値は条件つきで、「約30dB」は条件が未確認なので書かない）→ ロスナイ（熱交換換気）は使える？（三菱電機の説明まで。防音のための機器ではない）→ ユニット防音室の換気扇（ヤマハ・カワイ、常時運転の案内）→ 換気量はどれくらい要る？（C14・C16。計算は B へ）→ 簡易防音室・自作の換気 → FAQ（換気しても耳が詰まる・耳鳴り → A）→ まとめ
- 冷房・エアコンのダクトは `proofroom-aircondition-select` へ1文

## 4. 既存4本の数字を正本に合わせる（公開中の記事。数字の文だけ直す）

正本の「今の記事のほかの数字で、正本と合わないもの」の表のとおり。

| 記事 | 直すこと |
|---|---|
| `soundproof-room/compact-booth-under-1-5-tatami` | H3「酸欠より先にCO2が上がる」を正本の値（換気扇ありで1人 約1,400ppm、63%の時間 約6・9・12分）にし、3〜5文に縮めて B へリンク。ドアを開ける間隔は「当サイトの目安」とする |
| `soundproof-room/soundproof-room-pollen-protection` | 「15分で1畳〜1.5畳が2,000ppm超」を C15 の値に。出典のない「眠気を感じるレベル」は消す。B へリンク |
| `soundproof-room/proofroom-aircondition-select` | 「30〜60分で1,000ppm」を C15 に（小型は数分、6畳級で約38分）。出典のない「400〜700ppm」「2,000ppm以上は頭痛」は消すか、正本の言い方に。C へリンク |
| `creator/collab-streaming-soundproof-space` | 外気 420、1.5畳 4.60㎥、2人で1,000ppm まで約4分、必要換気量 約76㎥/h（1人 約38）に。B へリンク |

各記事の `lastmod: "2026-12-10"`。ほかの文は変えない。

## この回だけの完了条件

- [ ] 6本の CO2 の数字が正本と一致（報告書に、記事ごとに使った正本の ID を書く）
- [ ] §3 の相互リンク表のリンクがすべてある
- [ ] admin-lint ERROR 0（6本）、`pnpm run check:links`（B・C は draft なのでリンク先が無い警告は報告書に書く）
- [ ] 報告書 `.workspace/codex/reports/2026-12-10-T-111-ear-pressure.md`

## CC が検収で見る点

A が「症状の地図」として読めるか。B・C が1つの問いに先に答えているか。正本と食い違う数字、使わない値が残っていないか。
