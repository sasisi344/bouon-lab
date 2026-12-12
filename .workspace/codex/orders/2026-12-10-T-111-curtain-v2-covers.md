# 指示書 T-111 防音カーテンの記事群 v2 の新規2本のカバー（2026-12-10、CC）

- 種類: 画像だけ（サムネイルの段階）
- 画像: 許可（ユーザー指示 2026-11-06）。マルチメディアの制作は Codex（2026-12-10 ユーザー決定）
- 今回の範囲: **カバー（cover.png）2枚だけ**
- 読むもの: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`（手順・確認・報告の正本）→ `.workspace/codex/image-style.md`（§2・§4・§5）→ `.workspace/scripts/prompts/bouon-presets.json`

## 作り方

1. 組み込みの `image_gen` で1枚ずつ作る。プロンプトは下の表の「主題」に、`bouon-presets.json` の `systemContext` と `presets.cover.suffix` を英語のまま付ける（image-style.md §5）
2. **1264×848 の PNG（6:4）**。生成後に中央を切り抜いて合わせ、引き伸ばさない
3. 保存先: `src/content/ja/diy/<slug>/cover.png`
4. 各記事の frontmatter に `image: ./cover.png` を1行足す（`description` の近く。ほかの行は変えない）。改行コードは変えない
5. `view_image` で確かめる（文字・数字・ロゴ・顔が写っていない。**店名・看板・値札・ロゴは描かない**）。外れたら直す点を1つに絞って作り直す（最大2回）

## 2枚の主題

親の記事 `diy/soundproof-curtain-effect` の cover.png を参照画像にして、同じ部屋・窓・カーテンの雰囲気にそろえる。

| slug | 記事の問い | 主題（英語） |
|---|---|---|
| what-is-soundproof-curtain | 防音カーテンとは？仕組みと種類 | heavy soundproof curtains hanging beside an apartment window, one folded edge turned to reveal the coated backing and layered fabric, soft daylight |
| soundproof-curtain-store | 店で見て買える防音カーテン | several thick curtain fabric samples hanging on a rack in a bright home center curtain section, one sample hem lifted to show its backing, no signs, no price tags, no people |

## 報告

- 報告書: `.workspace/codex/reports/2026-12-10-T-111-curtain-v2-covers.md`。codex-imagegen.md §8 の表と各枚の最終のプロンプト（英語）
- ルール・タスクのファイルは変えない。コミットしない
- 止める条件は codex-imagegen.md §7
