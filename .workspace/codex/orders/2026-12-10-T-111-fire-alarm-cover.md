# 指示書 T-111 防音室の火災報知器の記事のカバー（2026-12-10、CC）

- 種類: 画像だけ（サムネイルの段階）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-10 ユーザー決定）
- 今回の範囲: **カバー（cover.png）1枚だけ**
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`

## 作り方

1. 組み込みの `image_gen` で作る。プロンプトは下の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける（image-style.md §5）
2. 既存のカバーと寸法をそろえる: **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/soundproof-room/soundproof-room-fire-alarm/cover.png`
4. `index.mdx` の frontmatter に `image: ./cover.png` を1行足す（`description` の近く。ほかの行は変えない）。改行コードは変えない
5. `view_image` で確かめる（文字・数字・ロゴ・顔が写っていない、炎や煙で怖がらせる絵にしない）。外れたら直す点を1つに絞って作り直す（最大2回）

## 主題

同じ回に公開した `soundproof-room-oxygen-co2`・`soundproof-room-ventilation-fan` のカバーと同じ、小さなユニット防音室の室内の雰囲気にそろえる（吸音パネルの壁・やわらかい照明）。

- 主題（英語）: the ceiling of a small prefabricated soundproof booth with a round white residential smoke alarm mounted in the center, acoustic panels on the walls, a microphone stand and headphones partly visible below, calm soft lighting, no smoke, no fire, no text

## 報告

- 報告書: `.workspace/codex/reports/2026-12-10-T-111-fire-alarm-cover.md`。codex-imagegen.md §8 の表と最終のプロンプト（英語）
- ルール・タスクのファイルは変えない。コミットしない
- 止める条件は codex-imagegen.md §7
