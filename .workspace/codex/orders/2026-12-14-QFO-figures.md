# 指示書 2026-12-14 未作成の図 2枚（CC）

- 種類: 画像だけ（図解）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-12 ユーザー決定）。この回は 2026-12-14 ユーザー指示（抜けている画像の確認と作成）
- 作業場所: この作業ツリー `C:\Users\sasis\344blog\.wt\bl-qfo-all-1214`
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md` → `.workspace/codex/image-style.md`（§2・§4・§5・§5-2）→ `.claude/skills/bouon-memo-image/SKILL.md`（memo-checklist）→ `.workspace/scripts/prompts/bouon-presets.json`
- 本文の文章は変えない

| 記事 | マーカー | 作り方 | 保存先 |
|---|---|---|---|
| `src/content/ja/soundproof-room/housemaker-soundproof-performance/index.mdx`（102行付近） | fig-01・memo-checklist | `bouon-memo-image` の HTML テンプレートで PNG。マーカーの `labels` の文言をそのまま使い、数字は入れない。AI の画像生成は使わない | 同じフォルダの `fig-01.png` |
| `src/content/ja/soundproof-room/shanon-vs-bouon-window/index.mdx`（84行付近） | fig-01・ai-content | 組み込みの `image_gen`。マーカーの `Prompt` に `bouon-presets.json` の `systemContext` と該当プリセットの suffix を付ける。文字・数字・ロゴを入れない。断面で、外窓と内窓の間の空気層と、壁・床から入る音の道筋が分かること | 同じフォルダの `fig-01.png`（既存のカバーと同じ 6:4 で 1264×848） |

- それぞれ、マーカーのコメントを `![<マーカーの alt>](./fig-01.png)` に置き換える（コメントは消す）
- `view_image` で確かめる（文言がマーカーの labels と一致／文字化けなし／ロゴなし）

## 報告

- 報告書 `.workspace/codex/reports/2026-12-14-QFO-figures.md`（codex-imagegen.md §8 の表と、ai-content の最終プロンプト）
- `pnpm run check:links` が通ること。ビルドは CC。ルール・タスクのファイルは変えない。コミットしない。止める条件は codex-imagegen.md §7
