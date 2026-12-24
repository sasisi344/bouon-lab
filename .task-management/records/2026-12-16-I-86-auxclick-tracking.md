# I-86 商品カードの中クリックを計測に入れる

- 完了日: 2026-12-16（記録は 2026-12-25 に inbox から移した）
- 種別: 施策
- テーマ: 計測, GA4, affiliate_click, 商品カード
- 対象: `src/components/starlight/Head.astro`
- 起票元: inbox I-86（2026-12-16 ユーザー承認）

## 何をしたか

中クリック（新しいタブで開く）は `click` ではなく `auxclick` になり、`affiliate_click` に入っていなかった。`auxclick` も送るようにした（`14faca32`）。

## きっかけの数字

11/16〜12/15 の Amazon への遷移は、GA4 の `click` で9件、`affiliate_click` で5件。中クリックが差の原因のすべてかは確かめていない。

## 次に使える知見

- `affiliate_click` は、12/17 以降の数字とそれより前の数字を混ぜない・比べない
- 前の期間も含めて物販を見るときは、`click` の linkUrl（amazon.co.jp）を使う
