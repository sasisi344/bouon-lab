# ワンタッチ防音壁 QFO 試し書きの本番記事反映

- 指示: ユーザーから直接依頼。チャットで合意した試し書きを対象記事に反映
- 状態: 編集完了

## やったこと

- 対象は src/content/ja/soundproof-room/onetouch-soundproof-wall-review/index.mdx。主クエリ「ワンタッチ防音壁 評判」にリードと最初の H2 で答え、次の H2 の冒頭から公式の比較動画へ案内した。
- 設置の節に外し方、一人で運ぶときに見る寸法・重さ、片づけ場所の試算を追加した。確認表にも片づけの項目を反映した。
- lastmod を 2026-12-01 に更新した。タイトルと description は試行時の方針どおり据え置き。作業前から本文にあった DIY 記事への内部リンクも保持した。

## 確認

- admin-lint bouon-lab は ERROR 0、WARN 0。git diff --check は問題なし。
- LF、frontmatter、H2 の順序、内部リンク5件の実在、カバー画像と既存マーカーを静的確認。2つ目の H2 は最初の記事中広告の直後に当たる。
- 口コミ、適する音、商品仕様は既存記事の材料を使用。比較動画の掲載、取り外し時の固定部材の違いはチャットで確認したピアリビング公式資料を使用。4枚分の厚さは5cm × 4枚で20cm。
- ビルド未実行。コミット・公開なし。

## CC への申し送り

- 比較動画のリンク先は公式商品ページの動画埋め込みから確認した。音声の再生と録音条件は未確認のため、効果の量は動画から読み取っていない。
- 既存の説明画像マーカーは今回の編集対象外。公式FAQと商品ページの低減量は測定条件をそろえて比較できていないため、FAQ側の数値は追加していない。

## 追記

- ユーザーの要望を受け、隣から壁越しに入る音と自室から漏れる音の両方をリードに明記した。最初の H2 に、会話が耳に入り集中しづらい場面と、音の通り道の確認を加えた。筆者体験としては書いていない。
- 再確認は admin-lint ERROR 0、WARN 0。git diff --check は問題なし。ビルド・公開なし。
- 記事末尾に「まとめ：気になる音は、まず通り道を確かめよう」を追加し、音の経路の確認から販売元への相談につなげた。追記後も admin-lint ERROR 0、WARN 0。git diff --check は問題なし。

## 完成稿とスキル登録

- 個人用 Codex skills に official-source-query-writing を登録した。quick_validate.py は登録前後とも成功。
- 音の経路を比べる表の直後に説明画像を挿入し、既存のマーカーを外した。防音Labの画像ルールに合わせ、画像内の文字ラベルに代えて本文と代替テキストで壁・窓・床を説明した。
- 画像は保存先のファイルを開き、構図、配色、文字・顔・ロゴの混入がないことを確認。admin-lint ERROR 0、WARN 0。git diff --check は問題なし。ビルド・公開なし。

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| fig-01 | src/content/ja/soundproof-room/onetouch-soundproof-wall-review/fig-01.png | 1600×900 PNG | image_gen | 0回 | 生成・挿入済み |

最終プロンプト

> Create a text-free in-article explanatory illustration for Japanese BouonLab blog about a floor-supported retrofit acoustic wall panel and alternative entry paths, landscape 16:9. Coherent architectural isometric cutaway, one simple Japanese apartment room, shared wall on left and exterior wall with a closed window at right. In the left foreground beside the shared wall show a slim full-height beige rectangular retrofit acoustic panel with its flat bottom resting on the room floor, never floating; subtly expose its thin profile. Show silhouettes of a compact speaker across the shared wall, a road car glimpsed beyond the window, and the slab beneath, using three subtle warm visual accents in their respective locations to guide the eye. No arrows, no lettering, no numbers, no graphic labels, no legends, no logos, no faces or people. Do not depict complete sound blocking or imply exact construction/specs, use simple coherent real-world interior geometry. Modern calm professional technical-editorial illustration; dark warm background #17120e, warm charcoal card surfaces #241c15, restrained muted gold highlights, warm off-white panel. Large uncluttered forms readable on mobile, center core diagram inside safe 16:9 framing, minimal background.

## スキルの共用化

- スキルの本文を防音Labの .claude/skills/official-source-query-writing/SKILL.md に移し、AGENTS.md の参照表に追加した。個人用 Codex skills の既存ファイルは共用版を開く入口に変更した。
- 共用版と入口はともに quick_validate.py で検証済み。
