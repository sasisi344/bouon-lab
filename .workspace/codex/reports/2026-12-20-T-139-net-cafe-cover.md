# T-139 ネットカフェの音の記事のカバー画像

- 指示書: `.workspace/codex/orders/2026-12-20-T-139-net-cafe-cover.md`
- 状態: 完了

## やったこと

- 夜の無人のネットカフェブースを背景に、机の上のフォーム耳栓を写した記事カバーを1枚作成した。

## 確認

- 保存先の PNG を `view_image` で開き、人物・顔・文字・記号・ロゴ・透かしが見えないこと、PC の画面が暗いこと、耳栓・間仕切り・リクライニングチェアの形が自然であることを目視で確認した。
- PNG のシグネチャとヘッダーを検査し、1536 × 1024 px（6:4）であることを確認した。プリセットは縦横比のみ指定しているため、生成時の寸法で保存した。
- 記事の既存の `image: ./cover.png` が保存したファイルを指すことを確認した。
- `admin-lint.mjs --site bouon-lab --root . --files src/content/ja/knowledge/net-cafe-noise-snoring/index.mdx` は ERROR 0、WARN 0。ビルド未実行。コミット未実施。

## 画像

| ID | 種類 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|
| cover | 記事カバー | `src/content/ja/knowledge/net-cafe-noise-snoring/cover.png` | 1536 × 1024 px、PNG | 組み込み `image_gen` | 0回 | 生成・確認済み |

## 最終プロンプト

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial blog cover
Primary request: foam earplugs on the desk of a small private internet cafe booth at night, reclining chair and dim desk lamp, partition walls.
Composition/framing: Keep a pair of correctly sized, rounded foam earplugs in sharp focus near the center foreground, with the chair, booth partitions, and monitor clearly recognizable behind the desk. Keep all key objects within the central landscape frame.
Constraints: The booth is empty. The PC monitor is switched off and completely dark. Keep the screen, partitions, furniture and accessories free of lettering, symbols and logos. Use plain, unmarked surfaces and believable furniture geometry.
Text (verbatim): none

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

