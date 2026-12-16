# T-134・T-133 状況から考える記事の第1回（2026-12-16、hq:H-95）

ユーザー指示: 「読者が検索する状況を考えることからはじめる」「進め方のプランはそのままやってみていい」「効果測定を待っていると何も進まないのが難点」。

| 記事 | 変えたこと |
|---|---|
| `soundproof-rental/accused-of-noisy-living-sounds`（新規） | 生活音がうるさいと言われた側。聞くこと・測り方・騒音計の貸し出し・数字の限界・返事の文例。騒音計のカード1枚。事実は knowledge `rules/living-noise-accused`、カバーは Codex |
| `knowledge/soundproof-material-spec-chart` | 表3つにコピーボタン（`SpecTableTools`）、重ねた材料の計算欄（`MassLawCalculator`）。title と既存の表は変えていない |
| `creator/streamer-noise-complaint-response` | 配信のアーカイブで音を探す方法、新規記事へのリンク |
| `noise-complaint-received-anonymous-letter`・`noise-complaint-ignore-risks`・`soundproof-app-review-2026` | 新規記事へのリンク |
| `diy/nitori-soundproof-curtain`・`diy/closet-diy-soundproof-room`（T-133） | 用意した追記を、測定を待たずに公開 |

- GA4 のイベント: `table_copy`（label 付き）、`calc_use`（計算欄を最初に触ったとき1回）
- 確認: ローカルのブラウザーで計算欄（石膏ボード1枚・2枚・0枚）とコピーの中身。admin-lint ERROR 0、check:links 284本 OK、build OK
