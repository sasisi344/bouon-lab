# 指示書 2026-12-15 長文の分解 第2弾・第2波の新規6本のカバー（CC）

- 種類: 画像だけ（サムネイル）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-12 ユーザー決定）。この回は 2026-12-15 ユーザー指示（「cover を作成して」）
- 今回の範囲: **カバー（cover.png）6枚**。本文の文章は変えない。図（本文の IMAGE マーカー）は作らない
- 作業場所: この作業ツリー `C:\Users\sasis\344blog\bouon-lab\.wt\bl-wave2-follow`
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`

## カバー（6枚）

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける
2. **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/<カテゴリ>/<slug>/cover.png`
4. 各記事の frontmatter の `description` の次の行に `image: ./cover.png` を1行足す（ほかの行は変えない）
5. 表の「親」の記事の cover.png を参照画像にして、雰囲気をそろえる
6. `view_image` で確かめる（文字・数字・ロゴ・顔が写っていない）。外れたら直す点を1つに絞って作り直す

| カテゴリ | slug | 記事の問い | 主題（英語） | 親 |
|---|---|---|---|---|
| diy | sound-insulation-sheet-partial-coverage | 遮音シートは壁の一部だけ貼っても効果ある？ | a plain apartment wall where dark gray sound insulation sheets cover only the left half, the right half still bare white plaster, a roll of sheet and a utility knife on the floor, soft daylight, no text, no numbers, no logos | sound-insulation-sheet-effect |
| diy | room-standing-wave-calculation | 6畳の定在波は何Hz？ | a small empty six-tatami-sized room seen from above at an angle, faint translucent low-frequency waves bouncing between two parallel walls, a single speaker in the corner and a tape measure on the floor, calm warm light, no text, no numbers | room-tuning-basics |
| diy | room-acoustic-diffuser-over-absorption | 吸音しすぎた部屋の直し方｜音響拡散体 | a home studio wall where some foam absorption panels have been replaced by a wooden block acoustic diffuser and a bookshelf with uneven books, a microphone on a stand in front, warm natural light, no text, no logos | room-tuning-basics |
| soundproof-room | streaming-gaming-booth-size | 配信・ゲーム用の防音室は何畳？ | inside a compact soundproof booth, a narrow desk with a monitor, keyboard and a streaming microphone on an arm, a gaming chair pushed in, the booth walls close on both sides to show the tight space, cool soft light, no readable screen text, no logos | compact-booth-under-1-5-tatami |
| creator | podcast-remote-recording-delay-echo | ポッドキャストを遠隔で2人収録するには？ | two separate home recording corners shown side by side as a split image, each with one person seen from behind wearing closed headphones and speaking into a microphone, a laptop showing an abstract call window, no faces, no readable text, no logos | collab-streaming-soundproof-space |
| creator | podcast-two-person-microphone-audio-interface | ポッドキャストの2人収録のマイクは1本か2本か？ | a small table with two dynamic microphones on short stands facing each other, both cables running into one compact two-input audio interface, two pairs of headphones resting beside them, warm studio light, no brand names, no readable text, no logos | collab-streaming-soundproof-space |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-15-split-round2-wave2-covers.md`。codex-imagegen.md §8 の表と最終のプロンプト（英語）
- 確かめ: `pnpm run check:links` が通ること。ビルドは CC
- ルール・タスクのファイルは変えない。コミットしない。止める条件は codex-imagegen.md §7
