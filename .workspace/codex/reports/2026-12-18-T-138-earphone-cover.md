# T-138 電車のイヤホンの音漏れの記事カバーの作成報告

- 指示書: `.workspace/codex/orders/2026-12-18-T-138-earphone-cover.md`
- 状態: 完了（CC が代わりの API で作成）
- Codex は `codex exec` で起動したが、使用量の上限に達していて動かなかった（「usage limit」、再開 15:48）。`hq/.workspace/task/org/codex-imagegen.md` §0 の2に従い、CC がサイトの API スクリプトで作った

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 空いた電車の座席に、耳をふさぐイヤホン・オープンイヤー・画面の暗いスマホ | `src/content/ja/knowledge/train-earphone-sound-leak/cover.png` | cover プリセット（6:4）PNG 684KB | API（Codex の使用量の上限に達した） | 0回 | 生成済み |

## 確認

- CC が画像を開き、文字・顔・ロゴがないこと（奥の掲示物はぼけて読めない）、イヤホン・スマホの形が自然なことを確かめた

## 生成プロンプト

```text
node .workspace/scripts/generate-image.js --preset cover "wireless earbuds and an open-ear earphone on a commuter train seat beside a dark smartphone, empty quiet train car" <保存先>
```
