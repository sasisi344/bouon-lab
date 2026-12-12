# 指示書 T-120 VR の入口の記事4本の画像（2026-12-13、CC）

- 種類: 画像だけ（サムネイルと図解の段階）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-12 ユーザー決定）。この回のサムネイルは 2026-12-13 ユーザー指示
- 今回の範囲: **カバー（cover.png）4枚と、各記事の fig-01 を4枚**。本文の文章は変えない
- 作業場所: このリポジトリの作業ツリー `C:\Users\sasis\344blog\bouon-lab\.wt\bl-reapply`（ブランチ bl-vr-entry-articles の内容）
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5・§5-2 と「SVG 図解の作り方」）→ `.workspace/scripts/prompts/bouon-presets.json` → `.claude/skills/bouon-memo-image/SKILL.md`（fig-01 が memo-flow の1本だけ）

## カバー（4枚）

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける
2. **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/creator/<slug>/cover.png`
4. 各記事の frontmatter の `description` の次の行に `image: ./cover.png` を1行足す（ほかの行は変えない）
5. 既存の `src/content/ja/creator/vrchat-voice-soundproof/cover.png` を参照画像にして、VR の記事の雰囲気にそろえる
6. `view_image` で確かめる（文字・数字・ロゴ・顔が写っていない。**Meta・Quest・VRChat のロゴや製品名は描かない**。ヘッドセットは特定の製品に見えない形にする）。外れたら直す点を1つに絞って作り直す（最大2回）

| slug | 記事の問い | 主題（英語） |
|---|---|---|
| quest-3-sound-leak | VR ゴーグルの音漏れは家族に聞こえる？ | a generic standalone VR headset resting on a desk in a dim bedroom at night, faint sound waves spreading from its side speakers toward a closed door with light under it, no logos, no text |
| quest-3-earphones | VR ゴーグルにつなぐイヤホンの選び方 | a generic standalone VR headset on a desk with three kinds of earphones laid beside it, wired earphones with a round plug, wired earphones with a flat USB-C plug, and small wireless earbuds in an open case, no logos, no text |
| vrchat-mic-volume | VR のボイスチャットのマイク音量の目安 | a person seen from behind wearing a generic VR headset, sitting on a bed at night and speaking softly, a small glowing volume slider floating in the air beside them without numbers, no face, no logos, no text |
| vrchat-quest-3-external-mic | VR ゴーグルの外付けマイクは USB-C でつなぐ | a generic standalone VR headset on a desk with a small clip-on microphone and wired earphones with a built-in mic plugged into its side port, a short cable, soft desk lamp light, no logos, no text |

## 図（fig-01、4枚）

- 各記事に `{/* IMAGE: fig-01 | 種類=... */}` のマーカーが1つずつある。マーカーの `labels`（図に入れる文言はそのまま）・`numbers`・`alt` に従って描く
- `svg-diagram`・`svg-chart` は SVG を書いて PNG に描画する（image-style.md §5-2「SVG 図解の作り方」）。`memo-flow` は `bouon-memo-image` の HTML テンプレートで PNG にする。**AI の画像生成は使わない**
- 図に入れる数値は、マーカーの `numbers` にあるものだけ（新しい数値を作らない）
- 保存先: `src/content/ja/creator/<slug>/fig-01.png`
- マーカーを画像の埋め込みに置き換える: `![<マーカーの alt>](./fig-01.png)`。マーカーのコメントは消す

| slug | 種類 | 中身（マーカーの目的） |
|---|---|---|
| quest-3-sound-leak | svg-diagram | 内蔵スピーカーとイヤホンで、音の広がり方が違うことを左右に並べる |
| quest-3-earphones | memo-flow | 遊び方（遅れ・充電・マイク）からイヤホンのつなぎ方を選ぶ流れ |
| vrchat-mic-volume | svg-chart | しきい値の位置（5〜10%、30%）で小声が拾われるかが変わる |
| vrchat-quest-3-external-mic | svg-diagram | 3.5mm 端子（音だけ）と USB-C 端子（マイクをつなげる）を並べる |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-13-T-120-vr-entry-images.md`。codex-imagegen.md §8 の表（8行）と、カバーの最終のプロンプト（英語）
- 確かめ: `pnpm run check:links` が通ること。ビルドは CC がやる
- ルール・タスクのファイルは変えない。コミットしない
- 止める条件は codex-imagegen.md §7
