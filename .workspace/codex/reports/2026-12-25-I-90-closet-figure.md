# I-90 クローゼットの防音室の記事の図1枚 報告

- 指示書 — .workspace/codex/orders/2026-12-25-I-90-closet-figure.md
- 状態 — 完了

## やったこと

- `src/content/ja/diy/closet-diy-soundproof-room/fig-01.png` に平面図を配置。
- `.workspace/projects/i90-closet/images-src/closet-diy-soundproof-room/fig-01.svg` に原本を保存。
- `src/content/ja/diy/closet-diy-soundproof-room/index.mdx` の fig-01 マーカーを元の alt を使った画像参照に置換。

## 確認

- `view_image` で 1080 × 1000 px の納品画像と幅 350 px のプレビューを確認。文字の切れ・重なり・文字化けなし。太い矢印は扉の合わせ目と左右の端を通り、壁へ向かう矢印はパネルを横切る部分で細くなる。
- 作業直前の MDX とバイト単位で照合し、マーカー以外の本文と改行コードの一致を確認。
- 対象 MDX の `admin-lint` は ERROR 0、WARN 0。ビルド未実行。コミット未実施。

## 画像

| ID | 種類 | 位置 | 目的 | 状態・保存先 | 寸法 | 手段 | 作り直し |
|---|---|---|---|---|---|---|---|
| fig-01 | 平面図 | 「外への声漏れは、扉のすき間で頭打ちになる」の表の後 | 壁と扉のすき間で声の抜け方が異なることを示す | 作成済み、記事フォルダ直下の fig-01.png | 1080 × 1000 px | 手書き SVG を一時 HTML に包み、ヘッドレス Chrome で PNG 化 | 矢印の先端を調整 |

図中の文言は指示書の3つを使用。

- 服・吸音材：響きを減らす
- 重いパネル：壁へ抜ける声を減らす
- 扉のすき間：声が出ていく

## CC への申し送り

- 描画スクリプトのブラウザ呼び出しが応答しなかったため、一時プロファイルを指定して Chrome で直接描画。SVG 原本から HTML を組み立て、作業用 HTML は一時フォルダに置いた。
