# 外した規約・コマンド（2026-11-29）

2026-11-29 のユーザー決定で、使われていない仕組みをここへ移した。戻すときは元の場所へ `git mv` する。

| 移したもの | 元の場所 | 外した理由 |
|---|---|---|
| `/draft-plan`・`/publish-draft`・`/write-article`・`/power-up-article` と `bouon-draft-publish-pipeline` | `.claude/commands/`・`.claude/skills/` | 最後に使ったのは 2026-09 末。記事は hq の係（`hb-workflow`: hb-research → hb-write → hb-proof）で作る |
| `/weekly-ppdca` | `.claude/commands/` | 2026-10-16 に月次（`/monthly-ppdca`）へ移って廃止 |
| `bouon-persona-thinking`（本音と建前）と `01_Consumer-Personas.md` | `.claude/skills/`・`.agents/persona/` | 旧パイプラインから呼ばれていた。今の流れでは、読者の問いはアウトライン（クエリ契約）で決める |

パイプラインにしかなかった frontmatter の決まり（`lastmod` は当日、非標準フィールドを入れない、slug はメインKW の英訳）は `bouon-writing` の「frontmatter運用」へ移した。
