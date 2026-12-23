# T-74 防音イヤーマフのカバー・図解 報告

- 指示書: `.workspace/codex/orders/2026-12-23-T-74-earmuff-images.md`
- 状態: 完了

## 画像

| ID | 種類・位置 | 目的 | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|---|---|
| cover | カバー | 木のテーブルに大人用・子供用の防音イヤーマフとケース入りの耳栓を並べる | `src/content/ja/knowledge/soundproof-earmuffs/cover.png` | 1536×1024 px（6:4）、PNG | 組み込み `image_gen` | 0回 | 保存・確認済み |
| fig-01 | 「防音イヤーマフの効果は？高い音は減り、低い音は残る」の表の後 | 4つの周波数で3製品が減らす音量を比べる | `src/content/ja/knowledge/soundproof-earmuffs/fig-01.png` | 1080×930 px、PNG | 手書きSVG → `sharp` | 1回（数値ラベルの字幅を調整） | 保存・確認済み |

- 図解原本を `.workspace/projects/kw-commit/images-src/soundproof-earmuffs/fig-01.svg` に保存。寸法は1080×930 px。

## 確認

- `view_image` でカバーを開き、イヤーマフ2つの形状とサイズ差、ケース入りの耳栓2個を確認。人物・顔・文字・数字・ロゴ・ケーブル・マイクの写り込みなし。
- `view_image` で図解を原寸と幅330px（330×284 px）で確認。見出し・目盛り・凡例・数値に切れや重なりなし。330px幅でも12個の数値を読めることを確認。
- 記事 `index.mdx` の `IMAGE: fig-01` と照合。12個の表示値と棒の高さが一致し、縦軸は0 dB始まり。凡例は各グループの棒と同じ順序。
- `sharp` のメタデータでPNG 2枚の形式・寸法を確認。画像とSVGに対する `admin-lint` は ERROR 0、WARN 3（各ファイルの一人称の件数）。同コマンド内のGit照会にはメイン作業ツリーの所有者警告が出た。
- ビルド未実行。コミット未実行。

## CCへの申し送り

- 図解の描画は画像規約 §5-2 のChrome手順に代わり、今回の指示書に指定された `sharp` を使用。記事のマーカー差し替えはCC担当。

## 最終プロンプト

### cover

```text
Use case: photorealistic-natural
Asset type: BouonLab blog cover
Subject: one adult-size and one small child-size passive hearing protection earmuffs side by side on a wooden table, thick padded ear cups, a pair of foam earplugs in a small case beside them, quiet Japanese living room
Composition: Show both complete earmuffs clearly, each with a single headband and two padded cups, with a little breathing room at the edges.
Constraints: No people, faces, writing, numbers, logos, cables, or microphones. Make them visibly passive hearing protectors.

You are creating images for 'BouonLab', a Japanese blog where an ordinary person who researched soundproofing to sleep in a quiet room shares what they found. Character of the images: a calm, organized note handed over by someone who researched carefully — never alarming, never exaggerated, never a construction-site or expert-craftsman look. Visual identity: modern, calm, quiet; Japanese homes, apartments, music rooms, quiet studios, acoustic panels, instruments. Palette: dark warm background close to #17120e with deep brown surfaces close to #241c15, soft warm lighting, and subtle gold accents close to #d4af37; low saturation; no neon. Composition: one clear subject, uncluttered, realistic proportions. Strict rules: absolutely no text, letters, numbers, labels, signs, captions or UI of any language; no human faces (hands or a figure seen from behind are allowed only if the prompt asks); no brand logos or recognizable products; no watermarks or signatures; no fear-inducing or dramatic noise imagery.

Aspect ratio: 6:4 (landscape, center-focused composition). Style: editorial blog cover photograph or refined 3D render. The subject must be the specific thing the article is about, recognizable at thumbnail size. No text of any kind.
```

### fig-01

記事の `IMAGE: fig-01` にある文言・数値を使ってSVGを作成。生成プロンプトなし。

