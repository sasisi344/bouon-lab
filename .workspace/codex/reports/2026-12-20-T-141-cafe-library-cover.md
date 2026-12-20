# T-141 カフェ・図書館の音の記事カバー 作業報告

- 指示書: `.workspace/codex/orders/2026-12-20-T-141-cafe-library-cover.md`
- 状態: 完了

## やったこと

- 窓際の無人の閲覧席に、フォーム耳栓、開いた本、ノートを置いた記事カバーを1枚作成した。
- 保存先と生成に使ったプロンプトを本報告書に記録した。

## 確認

- 保存したPNGを `view_image` で開き、ページ・表紙・背表紙に文字や記号がなく、人物・顔・ロゴ・透かしの写り込みがないことを目視で確認した。耳栓の形、本の開き方、机の形状と遠近にも不自然な箇所は見当たらなかった。
- PillowでPNGの読み取りと1536 × 1024 px（6:4）を確認した。プリセットの縦横比を満たす生成結果をそのまま保存した。
- 記事の既存の `image: ./cover.png` が保存先を参照していることを確認した。
- 今回の作業は画像と報告書の追加。記事向けのlintは対象外。ビルド未実行。コミット未実施。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | サムネイル | 記事カバー | 窓際の閲覧席に置いた耳栓と本で記事の場面を示す | `src/content/ja/knowledge/cafe-library-noise/cover.png` | 1536 × 1024 px、PNG | 組み込みの `image_gen` | 0回 | 生成・目視確認済み |

## 最終プロンプト

```text
Use case: photorealistic-natural
Asset type: BouonLab article cover
Primary request: foam earplugs beside an open book and a notebook on a quiet library reading desk by a window, wooden bookshelves softly blurred behind
Subject: A pair of small tapered foam earplugs with rounded tips, visibly resting on the desk and readable at thumbnail size. The open book and notebook have completely blank pages and plain covers.
Composition/framing: Empty reading station with a center-focused tabletop still life. Blank unmarked spines on the softly blurred bookshelves. Natural proportions and coherent perspective.
Text (verbatim): none
Constraints: The library is unoccupied. No markings or symbols on paper, spines, or fixtures. No posted signs, people, faces, or library or manufacturer branding.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
