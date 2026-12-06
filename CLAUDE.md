# CLAUDE.md

## アクセス解析・収益改善

アクセス解析・収益改善の取得、判断、効果測定は HQ が担当する。サイト側は HQ の指示書に沿ってリライト・改修を実行し、変更箇所・確認結果・公開日と URL を返す。アクセスや収益の元データ、分析レポート、施策の判断資料は HQ に保管する。

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. This file is a **router**: it holds only facts that must always be known, and points to Skills for everything else.

## Project Overview

**BouonLab（防音Lab）** は防音・遮音分野の Astro 6 製ブログ。`https://bouon-lab.com/` で公開。**記事は日本語（`ja`）だけ**。語り手は「静かな空間で寝たくて防音を調べてきた一般ユーザーのさしし」（専門家ではない。体験は `.workspace/.data-set/author-experience.md` の記録だけで、筆者に体験を聞かない。2026-11-28 体験チェッカー廃止）。記事は knowledge（調べた事実）から書く。

**届けたい読者（2026-11-30〜）**: 防音・騒音に悩む人と、配信・録音・VR の音質を良くしたい人。柱は 防音・騒音・音質・VR の4つ。記事の企画は KW 台帳（`.workspace/projects/kw-commit/ledger.md`）の行から起こす。

## Commands

```bash
pnpm dev              # 開発サーバー (localhost:4321)
pnpm build            # 本番ビルド → ./dist/
pnpm run check:links  # 内部リンクの行き先
npx astro check       # 型チェック
```

## コアアーキテクチャ

- **ルーティング**: 全コンテンツは `src/pages/[lang]/[category]/[...slug].astro` 1ファイルで処理。公開URL例: `https://bouon-lab.com/ja/soundproof-room/post-slug/`（末尾スラッシュ）。物理パスは**言語ファースト**: `src/content/ja/{category}/{slug}/index.mdx`。階層の全体像は `src/content/README-content.md` を正とする
- **多言語**: `en` は廃止済み（2026-09-05〜、`robots.txt` で全UA `Disallow: /en/`）。`en` に記事を作らない
- **Content Collections**: `src/content.config.ts` のローダー・スキーマ定義を参照
- カテゴリ・frontmatter・スラッグ・MDXコンポーネント・画像・記法は下の Skills（本ファイルには埋め込まない）

## 記事の作り方（2026-11-27〜）

| 誰が | 入口 |
| --- | --- |
| CC（司令） | 344blog の `hb-workflow` スキル（調べる係 → 書く係 → 校正係 → `site-admin` で検収）。アウトラインは `.workspace/codex/outlines/`、指示書の常設部は `.workspace/codex/order-base.md` |
| 係（`hb-*`）・書き手のサブエージェント | `.workspace/harness/site-pack.md`（語り手・声の見本・言わないこと・記法・規約の地図）を最初に全部読む |
| Codex | `AGENTS.md` |

- 規約の正本は `bouon-writing` スキル。新規記事・リライトの中身（入れる要素・数字と図解と読者の体験・公開前チェック・商品の記事の口コミ）は `bouon-writing/references/article-elements.md`
- 検収で直した点は、サイトパックの §3（直した前後）・§4（言わないこと）に戻す
- サジェストKW からリライトか新規かを決めるときは `.workspace/projects/daily-post-2026-11/README.md`（重複判定・台帳）
- 下書きの `> [!forAI]` ブロックは筆者の指示として最優先で読み、本番記事には載せない
- 旧パイプライン（`/draft-plan`・`/publish-draft`・`/write-article`・`/power-up-article`）と本音と建前の分析は 2026-11-29 に外した（`.workspace/archive/legacy-rules-2026-11-29/`）

## Skills一覧

タスクに応じて Skill tool で読み込む。`.claude/skills/<name>/SKILL.md`。

| Skill | いつ使うか |
| --- | --- |
| `bouon-writing` | 記事の新規執筆・リライト・frontmatter・MDXコンポーネント（必読）。title・description は `references/query-intent-match.md` |
| `bouon-category` | 配置カテゴリ・frontmatter のひな形・タグ |
| `bouon-research` | 価格・補助金・実在企業名などの事実確認、AI Overview 対策 |
| `bouon-dataset-lookup` | knowledge・旧データセットから既存の調べものを探すとき |
| `bouon-rewrite-strategy` | 既存記事の改善優先度と、リライトの必須制約 |
| `bouon-internal-link-ops` | 内部リンクの追加・変更、公開前チェック |
| `bouon-hub-cards` | トップの入口カード6枚（frontmatter `hub`）の掲載判断 |
| `bouon-growth-ops` | 収益導線（QUEST/PASONA/BEAF）・ビジュアル設計 |
| `bouon-memo-image` | 比較・判断フロー・チェックリストを1枚にまとめる「メモ画像」 |
| `bouon-weekly-report` | `.workspace/access-data/` の GSC/GA4 月次集計（`/monthly-ppdca`） |
| `bouon-threads-ops` | Threads 投稿の作成・記録（週間運用は `.workspace/_sns-post/CLAUDE.md`） |

執筆後の検閲は `.agents/persona/00_Persona-Omega.md` の4フィルター（編集長の視点で、語り手ではない）。

## タスク管理

タスクは `.task-management/` にある（344blog の hq からの統合司令の窓口）。タスクを読む・書く前に、必ず `.task-management/CLAUDE.md` を読む。

- 正本: `.task-management/task.md`（索引だけ読み、必要な ID の本文だけ開く）
- 問題点・気づき・hq からの修正依頼: `.task-management/inbox.md`（作業の開始時に未処置を処理する）
- 実行記録: `.task-management/records/index.md`（起票前・解析前に Grep する）
- 計画書・調査・データは `.workspace/` に置き、タスクからリンクする。記事の企画の正本は KW 台帳 `.workspace/projects/kw-commit/`（2026-11-30〜。旧 `article-ideas/` の候補も台帳に移した）
- `.task-management/` 以外にタスクの置き場を作らない。サイトをまたぐものは inbox に書けば hq が拾う

## 主要ファイル参照先

- `src/data/contentCategories.ts` — トップカテゴリ一覧とナビ・一覧用ラベル
- `src/data/affiliates.ts` — アフィリエイトリンク（物販は Amazon だけ。楽天は 2026-11-28 に廃止）
- `.workspace/.data-set/knowledge/` — 調べた事実（`index.md`・`CLAUDE.md`）。商品の口コミは `knowledge/reviews/`
- `.workspace/.data-set/CLAUDE.md` — ナレッジ置き場の索引・鮮度ラベル・取得先の早見表（内部リンクの正本 `interlink-postlist.md` を含む）
- `.workspace/access-data/CLAUDE.md` — GSC/GA4 エクスポートの索引・取り込みルール（CSV を開く前に読む）
- `.workspace/projects/` — コンテンツ計画・リライト計画

## SNS原稿とMuse（2026-12-06）

各ブログは記事の公開・アーカイブまで担当。公開後はタイトルと公開URLをHQの `hq/.workspace/sns/inbox/`（またはHQへの公開報告）に渡し、SNS原稿の作成・Driveへの投入・進捗管理はHQに任せる。各ブログから `sns-inbox` へは直接投入しない。詳細と通知テンプレートは [HQのSNS受け渡しルール](../hq/.workspace/task/org/muse-sns-handoff.md)。単体で開いて参照先がなければ [NotionのHQタスク](https://app.notion.com/p/42dabea8ee0781d383c1c61f40701ef1) を見る。
