# K-87 エコキュートの騒音の記事画像 報告

- 指示書は `.workspace/codex/orders/2026-12-25-K-87-ecocute-images.md`。
- 状態は完了。

## 画像

| ID | 種類・位置 | 保存先 | 寸法・形式 | 手段 | 作り直し |
|---|---|---|---|---|---|
| cover | 記事カバー。夜の住宅でヒートポンプと貯湯タンクを見せる | `src/content/ja/knowledge/ecocute-noise/cover.png` | 1536×1024 px（6:4）、PNG | 組み込み `image_gen` | 0回 |
| fig-01 | 「エコキュートの騒音で、効いた対策と効かなかった対策」の表の後。調査19件における対策別の結果を示す | `src/content/ja/knowledge/ecocute-noise/fig-01.png` | 1080×1120 px、PNG | 手書きSVGを `sharp` で描画 | 0回 |

図解の原本は `.workspace/projects/kw-commit/images-src/ecocute-noise/fig-01.svg`。

見本のSVGと同じ配色とフォント指定を使った。

## 確認

- `view_image` でカバーを確認。縦長の貯湯タンク、ヒートポンプ、夜の住宅と窓の暖色の明かりを確認した。既存のエアコン室外機カバーと見分けられ、人物・人影・文字・数字・ロゴ・音波表現の写り込みはなかった。
- 図解は原寸と幅330pxで目視確認。文字に切れや重なりがなく、右ぞろえの件数、丸と横線、注記が読めた。文言と6項目の件数を指示書および記事の表と照合した。
- `sharp.metadata()` でPNG形式と寸法を確認。記事の既存参照2件は作成した画像に解決する。記事ファイルのSHA-256は作業前後で一致した。
- dmin-lint は ERROR 0、WARN 4。4件は画像・SVG・報告書への一人称チェック。
- ビルド未実行。コミット未実行。

## CC への申し送り

図解は今回の指示書に従い、共通規約にあるChrome描画の代わりに `sharp` で描画した。

## 最終プロンプト

### cover

```text
You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Quiet Japanese residential side yard at night between two houses, a white outdoor heat pump unit and a tall slim hot water storage tank standing beside the wall, a softly lit bedroom window of the neighboring house in the background, calm deep blue night with warm window light. Keep the full height and shape of the distinct upright rectangular storage tank clearly visible beside the shorter fan unit, together as the central subject. No people, silhouettes, text, numbers, logos, or sound-wave graphics.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### fig-01

手書きSVGのため生成プロンプトなし。見出し、対策名、件数、注記は指示書の指定を使用した。
