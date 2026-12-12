# 指示書 T-111 防音室の酸欠・換気の記事2本のカバー（2026-12-10、CC）

- 種類: 画像だけ（サムネイルの段階）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-10 ユーザー決定）
- 今回の範囲: **カバー（cover.png）2枚だけ**
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`

## 作り方

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける（image-style.md §5）
2. 既存のカバーと寸法をそろえる: **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/soundproof-room/<slug>/cover.png`（2本とも、いまはない）
4. 各記事の frontmatter に `image: ./cover.png` を1行足す（`description` の近く。ほかの行は変えない）。改行コードは変えない
5. `view_image` で1枚ずつ確かめる（文字・数字・ロゴ・顔が写っていない、記事の物と違う物になっていない）。外れたら直す点を1つに絞って作り直す（最大2回）

## 2枚の主題

2本は「防音室で耳鳴り・耳が詰まる」から分かれた記事。同じ小さなユニット防音室の室内でそろえ、場面で描き分ける。

| slug | 記事の問い | 主題（英語、これに systemContext と cover の suffix を付ける） |
|---|---|---|
| soundproof-room-oxygen-co2 | 防音室は酸欠になる？ | inside a small prefabricated soundproof booth, a compact CO2 monitor on a small desk next to a microphone and headphones, the booth door slightly open for fresh air, calm soft lighting, no readable digits on the monitor |
| soundproof-room-ventilation-fan | 防音室の換気扇・換気口 | the ceiling corner of a small prefabricated soundproof booth with a round ventilation fan grille and a short bent silencer duct, acoustic foam panels on the walls, soft lighting |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-10-T-111-ear-pressure-covers.md`。codex-imagegen.md §8 の表（ID・保存先・寸法と形式・手段・作り直し・状態）と、各枚の最終のプロンプト（英語）
- ルール・タスクのファイルは変えない。コミットしない
- 止める条件は codex-imagegen.md §7。組み込みの `image_gen` が使えないときは、報告書にそう書いて止める（CC が API スクリプトで作る）
