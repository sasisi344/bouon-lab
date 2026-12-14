# QFO-figures 図解2枚の制作報告

- 指示書はこのスレッドの「2026-12-14 未作成の図 2枚（CC）」。
- 状態は完了。

## 画像

| ID | 種類 | 位置（直前の見出し） | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| fig-01 | memo-checklist | 展示場・打ち合わせで聞く5つの質問 | 展示場で測定の対象と条件を確認できるようにする | `src/content/ja/soundproof-room/housemaker-soundproof-performance/fig-01.png` | 1080×724 PNG | HTMLテンプレートをChromeで描画 | 0回 | 生成済み・埋め込み済み |
| fig-01 | ai-content | 内窓が効く音・効きにくい音｜低い音・振動・窓以外の経路 | 外窓と内窓の間の空気層と、窓・壁・床を通る音の経路を示す | `src/content/ja/soundproof-room/shanon-vs-bouon-window/fig-01.png` | 1264×848 PNG | 組み込み `image_gen`・Pillowで寸法調整 | 1回（ロゴに見える細部を除去） | 生成済み・埋め込み済み |

## 変更

- 各記事の `index.mdx` で `fig-01` のマーカーコメントを、元のaltを使った `![…](./fig-01.png)` に置換。
- チェックリストの再描画用HTMLを `.workspace/projects/qfo-clusters/images-src/housemaker-soundproof-performance/fig-01.html` に保存。既存の `memo-common.css` を参照。

## 確認

- 両方のPNGを `view_image` で確認。チェックリストの見出しと5項目はマーカーの `labels` と一致し、文字化け・欠け・ロゴはなし。見出し内の「5」は指定文言の一部として維持し、項目番号や性能値は加えていない。
- 内窓の図では外窓と内窓の間の空気層と、窓・壁・床の経路を確認。文字・数字・ロゴはなし。元画像1531×1027を、縦横比を保って既存カバーと同じ1264×848に整えた。
- チェックリストはテンプレート付属の `render-memo.mjs` が高さを取得できなかったため、一時プロファイルを指定したChromeで同じHTMLの `.wrap` を計測し、PNGに描画した。
- `pnpm run check:links` 相当を一時キャッシュの Corepack 経由で実行し合格（`corepack pnpm@10.28.2 run check:links`、記事264本）。
- `admin-lint` は対象2ファイルで ERROR 0、WARN 0。`git -c core.whitespace=cr-at-eol diff --check` は合格。
- 両記事ともマーカーの置換箇所以外は元のバイト列と一致。ビルド未実行。

## 内窓の断面図の最終プロンプト

記事内用 `content` の suffix を原文のまま付け、指示書の6:4と1264×848を優先した。

```text
Use case: realistic explanatory illustration
Asset type: BouonLab in-article architectural section
Primary request: Show how sound entering through a window differs from sound bypassing the window.
Subject: cross-section view of a living room with an inner window installed inside an existing window, air gap between the two panes visible, road outside and floor and wall shown as other sound paths

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 16:9 (wide landscape). Style: realistic explanatory illustration of a real situation or physical object, so a reader can picture it in their own home. Show placement, scale and material clearly. No text, numbers, arrows with labels, or diagrams with captions.

Composition and final framing: The article requires 1264 × 848 output, approximately 6:4 landscape, overriding the default content aspect ratio. Keep the road, window frames, visible air gap, and both bypass paths within the middle 85 percent of the frame. Use one simple architectural cutaway, outdoors on the left and indoors on the right. Show two separate window assemblies mounted along the depth of the same opening in the same wall, with a visibly empty cavity between their glass panes. Include the wall-to-floor junction. Use a few thin, muted gold sound-wave traces with unlabeled direction indicators to distinguish the direct window route from the routes through the adjacent wall and along the floor or its junction gap. Keep wave traces spatially aligned with their routes. Use no text, numerals, logos, or watermark.
Revision priority: eliminate logo-like marks. Show the quiet road without vehicles, and use plain unbranded furnishings with uninterrupted surfaces and no tags, trim inscriptions, controls, dials, or markings. Retain all three clearly separated sound routes and the visibly empty cavity.
```
