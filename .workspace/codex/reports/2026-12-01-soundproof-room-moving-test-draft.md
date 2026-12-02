# 防音室の引っ越し 売却と移設の試し書き

- 指示: ユーザーの方向づけに沿った候補記事の試し書き
- 状態: 下書き作成完了
- 対象は既存の soundproof-room-moving。下書きは .workspace/_draft/soundproof-room-moving-test-writing.md に保存した。
- 新居での必要性・設置可否、旧居の搬出期限、見積もりと売却手取りを最初の節までで比べられる形にした。金額は説明用の仮定で、相場は追加していない。
- 計算例、見出し順、内部リンクを確認済み。本番記事は未編集。
- ユーザー提案を受け、導入時の手間を読者が思い出し、搬出の負担と費用を比べるリードに変更した。新居での必要性と設置可否は最初のH2の冒頭に移した。本番記事は未編集。

## 完成稿への反映

- 既存記事 src/content/ja/money/soundproof-room-moving/index.mdx に合意済みのリードと比較表を反映した。既存の相場表、見積条件、日程、内部リンクは後半に配置した。タイトル・description・カバーは据え置き、lastmod を更新した。
- 試算の金額は仮定と明記した。既存のサイズ別相場と階段加算の金額は、確認したメーカー公開案内からは同条件で裏づけられなかったため、新しい数値に差し替えず、公開前の確認事項として残した。
- admin-lint は ERROR 0、WARN 0。差分、最初の H2 の比較表、カバー参照、内部リンク、試算を確認済み。ビルド・公開なし。
- ユーザーの指示に沿い、完成稿のまとめを4項目の番号付きリストに変更。共通執筆スキルにまとめの目安を追記。記事の admin-lint はエラー・警告とも0件で、スキル形式と差分も確認した。

## 締めの補足とサムネイル

- まとめのリスト直後に、費用差が小さいときは立ち会いの負担と新居での再開日を決め手にする一文を追加した。
- 新しいサムネイルを設定。旧カバーを保持した。生成画像の目視確認、ファイルの一致、PNG形式と寸法、MDX参照を確認した。admin-lint は ERROR 0、WARN 0。ビルド・公開なし。

| ID | 保存先 | 寸法・形式 | 手段 | 作り直し | 状態 |
|---|---|---|---|---|---|
| cover | src/content/ja/money/soundproof-room-moving/cover-v2.png | 1536×1024 PNG | image_gen | 0回 | 生成・設定済み |

> Text-free landscape 3:2 BouonLab editorial cover photograph. A recognizable full-size modular home soundproof booth in an ordinary Japanese apartment being packed for moving day: box-shaped freestanding booth with thick framed glazed door and a quiet glimpse of a small microphone stand inside, two sealed plain cardboard moving boxes and a folded moving blanket nearby. The booth is intact and is the dominant subject, boxes are clearly secondary. Calm, modern, professional, natural perspective, soft warm window light, warm charcoal shadows and restrained bronze highlights, enough contrast for a small thumbnail. Keep the door and boxes comfortably inside the central crop. No people, text, digits, labels, logos, or watermarks.
- 判断に迷うクエリ向けの decision-support-query-writing を防音Labの .claude/skills に登録し、AGENTS.md から同じスキルを参照するようにした。スキル形式と参照先を確認した。
- 要点リストの直後に補足の一文を置く形式を共通の bouon-writing に明記した。個別の執筆スキル2本は共通ルールへの参照にそろえ、draft-plan の見出し案も更新した。3スキルの形式と参照先を確認済み。
