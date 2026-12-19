# T-140 新幹線・飛行機の周りの音の記事カバー制作報告

- 指示書: `.workspace/codex/orders/2026-12-20-T-140-travel-noise-cover.md`
- 状態: 完了

## やったこと

- 指定の記事フォルダにカバー画像を1枚保存した。
- この報告書に生成条件と確認結果を記録した。

## 確認

- 保存先の画像を `view_image` で開き、窓の外も含めて文字・記号・顔・ロゴ・透かしがなく、耳栓・イヤホン・座席の形に不自然なところがないことを確認した。
- Pillow で PNG と寸法を確認した。カバープリセット指定の横長 6:4 に合うため、切り抜き・拡大縮小は不要だった。
- 記事の既存の参照 `image: ./cover.png` が保存先と一致することを確認した。
- ビルド未実行。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | 記事カバー | 記事冒頭 | 夕方の新幹線の空席と、肘掛けに置いた耳栓・イヤホンで移動中の騒音対策を示す | `src/content/ja/knowledge/train-plane-noise-around-seat/cover.png` | 1536 × 1024 px、6:4、PNG | 組み込みの `image_gen` | 0回 | 生成済み |

### 最終プロンプト

```text
Use case: photorealistic-natural
Asset type: BouonLab article cover
Primary request: foam earplugs and noise-cancelling wireless earbuds on the armrest of an empty bullet train window seat, soft evening light through the window
Composition/framing: Keep the earplugs and earbuds together near the center on the top of the armrest, with the empty seat and window identifiable around them. Show plausible shapes, scale, and contact with the armrest. Frame for a 1536 by 1024 landscape image.
Text (verbatim): none
Constraints: The seat and carriage are unoccupied. Keep the view outside, seat and accessories free of text, symbols and logos.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```
