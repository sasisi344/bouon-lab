# T-111 防音室の酸欠・換気の記事2本のカバー 報告

- 指示書 `.workspace/codex/orders/2026-12-10-T-111-ear-pressure-covers.md`
- 状態 完了

## 画像

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| B cover | `src/content/ja/soundproof-room/soundproof-room-oxygen-co2/cover.png` | 1264×848 PNG | 組み込み `image_gen` | 0回 | 生成済み・参照追加済み |
| C cover | `src/content/ja/soundproof-room/soundproof-room-ventilation-fan/cover.png` | 1264×848 PNG | 組み込み `image_gen` | 1回（Bと壁の吸音パネルをそろえるため、Bを参照画像に使用） | 生成済み・参照追加済み |

## 確認

- 生成元の1536×1024 PNGを中央で切り抜いた。保存先の各画像を `view_image` で開き、文字・数字・ロゴ・透かし・人物の顔がないこと、BはCO₂モニターと半開きの扉、Cは丸い換気扇グリルと曲がった消音ダクトが写っていることを確認した。
- 各 `index.mdx` の `description` 直後に `image: ./cover.png` を追加した。既存のLFを維持し、追加した1行を除くと編集前とバイト単位で一致することを確認した。
- `admin-lint --site bouon-lab --files` を対象2本に実行し、ERROR 0、WARN 1。WARNは換気扇記事の148行目にある既存の一人称「私」が1箇所という指摘。
- ビルド未実行。

## 最終プロンプト

### B cover

```text
inside a small prefabricated soundproof booth, a compact CO2 monitor on a small desk next to a microphone and headphones, the booth door slightly open for fresh air, calm soft lighting, no readable digits on the monitor

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### C cover

```text
the ceiling corner of a small prefabricated soundproof booth with a round ventilation fan grille and a short bent silencer duct, acoustic foam panels on the walls, soft lighting. Match the booth wall finish to the reference cover: flat, dark-brown fabric-faced acoustic foam panels with straight rectangular seams, in the same small booth.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```