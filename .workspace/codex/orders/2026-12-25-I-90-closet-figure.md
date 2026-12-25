# 指示書: I-90 クローゼットの防音室の記事の図1枚

- サイト: 防音Lab（作業場所 `C:\Users\sasis\344blog\.wt\bouon-lab-closet`）
- 種別: 画像だけ（図解）。画像: 許可（ユーザー指示 2026-11-06）

## ゴール

`src/content/ja/diy/closet-diy-soundproof-room/index.mdx` の `fig-01` マーカーの図を作り、`src/content/ja/diy/closet-diy-soundproof-room/fig-01.png` に置く。

## 読むルール

- `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`
- `.workspace/codex/image-style.md`（§5「SVG 図解の作り方」。配色・文字の大きさ）
- `.claude/skills/bouon-memo-image/SKILL.md`（描画の手順）

## 図の中身

- クローゼットを真上から見た図。横長の長方形で、奥・左・右の3面が壁、手前が2枚の扉
- 中に人（上から見た単純な丸と肩の形。顔は描かない）とマイク。人は奥の服・吸音材のほうを向く
- 奥・左・右の壁の内側に、重いパネルの層と、その内側に服・吸音材
- 声の矢印: 壁へ向かう矢印はパネルで細くなる。扉の合わせ目と左右の端のすき間から、手前の部屋へ太い矢印が抜ける
- 文言は次の3つだけ: 「服・吸音材：響きを減らす」「重いパネル：壁へ抜ける声を減らす」「扉のすき間：声が出ていく」。数字・ロゴ・見出しは入れない
- 幅1080px。スマホ幅（約350px）に縮めても読める文字の大きさ
- 手書きの SVG → HTML → PNG。`image_gen` は使わない。原本は `.workspace/projects/i90-closet/images-src/closet-diy-soundproof-room/fig-01.svg`

## 完了条件

- `view_image` で、文字の切れ・重なり・文字化けがなく、矢印が扉のすき間から出ていることを確かめた
- マーカーのコメントを `![<マーカーの alt>](./fig-01.png)` に置き換えた。本文のほかの文は変えない
- 報告書 `.workspace/codex/reports/2026-12-25-I-90-closet-figure.md`
- 図・原本・マーカー・報告書のほかは変えない。コミット・ビルドはしない
