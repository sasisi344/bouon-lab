# T-106 ホワイトノイズ記事の画像制作報告

- 指示書は `.workspace/codex/orders/2026-12-23-T-106-white-noise-images.md`
- 状態は完了

## やったこと

- `src/content/ja/knowledge/white-noise-sleep/cover.png` に、夜の寝室で布張りのホワイトノイズ機器と小皿に入った耳栓を見せるカバーを保存した。
- `.workspace/projects/kw-commit/images-src/white-noise-sleep/fig-01.svg` に、眠れない原因と最初に試す対策を結ぶ3分岐の流れ図を作成した。
- `src/content/ja/knowledge/white-noise-sleep/fig-01.png` に、SVG原本を sharp で描画したPNGを保存した。
- この報告書に制作手段、寸法、確認結果と最終プロンプトを記録した。

## 確認

- `view_image` でカバーの機器、耳栓2個、布団の形状を確認した。人物・顔・文字・数字・ロゴ・音波の絵の写り込みはなかった。
- `view_image` で図解の原寸と横幅330pxの縮小版を確認した。文字の切れや重なりはなく、矢印で3つの分岐を追えた。330px表示時の文字サイズは約14〜20px。
- SVGの9ラベルを、記事の `IMAGE: fig-01` マーカーの `labels` と照合し、全件一致した。図の文言と分岐は記事マーカーと指示書に基づく。
- sharp で2枚の形式と寸法を確認した。記事 `index.mdx` は作業前後の SHA-256 が一致し、`image: ./cover.png` と図解マーカーは既存の記述のまま。
- `admin-lint --site bouon-lab --root <作業ツリー> --files <SVG原本> <報告書>` は ERROR 0、WARN 2（記事用の一人称チェック）。PNGを含む試行では記事用のテキスト検査がカバーのバイナリ列を作業マーカーと判定した。PNGは sharp と目視で検査した。
- ビルド未実行。コミット未実行。

## 画像

| ID | 種類 | 位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|---|
| cover | カバー | 記事冒頭 | 就寝時のホワイトノイズ機器と耳栓を見せる | `src/content/ja/knowledge/white-noise-sleep/cover.png` | 1536×1024 px、6:4、PNG | 組み込み `image_gen` | 1回（機器上面の操作記号を避けるため） | 保存・確認済み |
| fig-01 | 流れ図 | 「ホワイトノイズを睡眠に使うか、耳栓にするか」の表の後 | 困りごとに応じた最初の一手を選べるようにする | `src/content/ja/knowledge/white-noise-sleep/fig-01.png` | 1080×1312 px、PNG | 手書きSVGを `sharp` で描画 | 0回 | 保存・確認済み |

## CC への申し送り

- 図解は指示書の指定に従い、SVG原本を sharp で描画した。記事の図解マーカーの差し替えはCCの検収工程。
- 図解は横幅330pxで文言を追えるよう、3つの分岐を縦に積む構成とした。長いホワイトノイズのラベルは、マーカーの文字を保って2行に分けた。

## 最終プロンプト

### cover

```text
Use case: photorealistic-natural
Asset type: BouonLab editorial article cover
Subject: small round fabric-covered white noise machine on a wooden shelf across a quiet Japanese bedroom at night, neatly made futon bed in the background, a pair of foam earplugs in a small dish beside the machine
Composition: Keep the machine and dish clear in the foreground near the center, with the futon farther back and all essential objects inside a central 3:2 crop.
Constraints: Unoccupied room, no people or faces, no sound-wave illustrations or symbols. Show a completely unmarked speaker housing. The visible top is a plain circular perforated grille with no visible controls, buttons, icons, or markings. Target a 1536 × 1024 landscape PNG.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### fig-01

記事の `IMAGE: fig-01` を仕様としてSVGを手書きしたため、生成プロンプトの使用なし。
