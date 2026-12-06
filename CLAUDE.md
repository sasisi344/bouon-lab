# CLAUDE.md

## アクセス解析・収益改善

アクセス解析・収益改善の取得、判断、効果測定は HQ が担当する。サイト側は HQ の指示書に沿ってリライト・改修を実行し、変更箇所・確認結果・公開日と URL を返す。アクセスや収益の元データ、分析レポート、施策の判断資料は HQ に保管する。

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. This file is a **router**: it holds only facts that must always be known, and points to Skills for everything else.

## Project Overview

**BouonLab（防音Lab）** は防音・遮音分野のE-E-A-T権威を目指すAstro 6製ブログ。`https://bouon-lab.com/` で公開。**記事の主軸は常に日本語（`ja`）**。語り手は「静かな空間で寝たくて防音を調べてきた一般ユーザーのさしし」（専門家ではない。詳細は `bouon-writing` skill「語り手」）。コンテンツ戦略・ライティング方針は `bouon-writing` skillを参照。

## Commands

```bash
pnpm dev        # 開発サーバー (localhost:4321)
pnpm build      # 本番ビルド → ./dist/
pnpm preview    # ビルド確認
npx astro check # 型チェック
```

## コアアーキテクチャ

- **ルーティング**: 全コンテンツは `src/pages/[lang]/[category]/[...slug].astro` 1ファイルで処理。公開URL例: `https://bouon-lab.com/ja/soundproof-room/post-slug/`（末尾スラッシュ）。物理パスは**言語ファースト**: `src/content/ja/{category}/{slug}/index.mdx`。階層の全体像は `src/content/README-content.md` を正とする
- **多言語**: 主軸は`ja`。`en`は廃止済み（2026-09-05〜、`src/content/en/`削除・`robots.txt`で全UA `Disallow: /en/`）。今後`en`に新規記事を作成しない
- **Content Collections**: `src/content.config.ts` のローダー・スキーマ定義を参照。エントリは共通の`baseSchema`（`lang`/`category`等）に従う
- **カテゴリ・frontmatter・スラッグルール・MDXコンポーネント・画像アセット・ライティング記法**の詳細は下記Skills一覧を参照（本ファイルには埋め込まない）

## Skills一覧

タスクに応じてSkill toolで該当スキルを読み込むこと。`.claude/skills/<name>/SKILL.md`。

| Skill | いつ使うか |
| --- | --- |
| `bouon-category` | 記事の配置カテゴリ判定、frontmatterのcategory決定時 |
| `bouon-writing` | 記事の新規執筆・リライト・frontmatter作成・MDXコンポーネント使用時（必読）。タイトル・descriptionの作成/修正とCTR改善は `references/query-intent-match.md`（クエリ契約） |
| `bouon-persona-thinking` | 検索意図の裏にある読者心理（本音と建前）を掘り下げるとき |
| `bouon-research` | 価格・補助金・実在企業名等の事実確認、AI Overview対策、Tier C記事の情報更新時 |
| `bouon-rewrite-strategy` | 既存記事の改善優先度判定・リライト実行時 |
| `bouon-internal-link-ops` | 内部リンクの追加・変更、公開前チェック時 |
| `bouon-hub-cards` | トップの入口カード6枚への掲載（frontmatter `hub`）の追加・変更、伸ばしたい記事のテコ入れ判断時 |
| `bouon-dataset-lookup` | 記事作成・リライトで防音スペック・市場データ・調査メモなどの既存ナレッジを探すとき |
| `bouon-weekly-report` | 旧データの集計用。新しい月次分析と効果測定は HQ に引き継ぐ |
| `bouon-growth-ops` | 収益導線設計（QUEST/PASONA/BEAF）・ビジュアル設計時 |
| `bouon-memo-image` | 文量の多い記事に「複数の説明を1枚にまとめた、ポケットに入れておくメモ画像」（比較・判断フロー・チェックリスト）を作るとき |
| `bouon-threads-ops` | Threads投稿の作成・記録時（週間運用は`.workspace/_sns-post/CLAUDE.md`） |
| `bouon-draft-publish-pipeline` | `/publish-draft`・`/write-article` の実処理（コマンドから自動的に参照される） |

ペルソナ定義（消費者A〜H・サプライヤーS1〜S5・編集長フィルター）は `.agents/persona/` を参照。ペルソナΩは執筆後の検閲フィルターで、記事の語り手ではない。`bouon-persona-thinking` skillと併用する。

## タスク管理

タスクは `.task-management/` にある（344blog の hq からの統合司令の窓口）。タスクを読む・書く前に、必ず `.task-management/CLAUDE.md` を読む。

- 正本: `.task-management/task.md`（索引だけ読み、必要な ID の本文だけ開く）
- 問題点・気づき・hq からの修正依頼: `.task-management/inbox.md`（作業の開始時に未処置を処理する）
- 実行記録: `.task-management/records/index.md`（起票前・解析前に Grep する）
- 計画書・調査・データは `.workspace/` に置き、タスクからリンクする
- 記事ネタ・アウトラインの優先リストは `.workspace/projects/article-ideas/README.md`（タスクにする前の候補。着手するものだけ task.md に起票）
- `.task-management/` 以外にタスクの置き場を作らない（hq と共有するのはここだけ。旧 `.workspace/.task/` と `bouon-task-ops` skill は 2026-11-14 に統合して削除）
- HQ への効果測定の引き継ぎと旧 ID の対応は `.task-management/CLAUDE.md` の「サイト固有」節
- サイトをまたぐタスクは344blog の `hq/.workspace/task/backlog.md`（GitHub Project は2026-10-27に廃止）

## コンテンツ作業フロー

1. `_draft/` にメモ・素案を置く
2. `/draft-plan` でブレスト → 方向性を確定
3. `/publish-draft {ファイル名}` または `/write-article {ファイル名}` で本番記事を生成
4. 生成完了後、使用した `_draft/` ファイルを削除する

ドラフト内の `> [!forAI]` ブロックは清書時に最優先で参照し、本番記事には載せない（詳細は`bouon-draft-publish-pipeline` skill）。

既存記事の読者心理面の強化は `/power-up-article`、構造・データ面のリライトは `bouon-rewrite-strategy` skillを使う。

## Threads投稿フロー

`bouon-threads-ops` skill（投稿の作り方）と `.workspace/_sns-post/CLAUDE.md`（週間運用・ネタ台帳・重複防止）を参照。作業フォルダは `.workspace/_sns-post/`（`w{NN}-threads-post.md`・`archive/topic-index.md`）。

## 主要ファイル参照先

- `src/data/contentCategories.ts` — トップカテゴリ一覧とナビ・一覧用ラベル
- `src/data/affiliates.ts` — アフィリエイトリンクデータ
- `.workspace/projects/` — コンテンツ計画・リライト計画（`persona-rewrite/`・`rewrite-priority/`・`gsc-weak-query/` など）
- `.workspace/projects/daily-post-2026-11/README.md` — サジェストKW（ラッコ・Bing）から記事を作るときのルール。既存記事との重複判定（リライト優先）、新規記事の要素、数字・図解・読者の体験の書き方。サジェスト起点の新規・リライトの起票と指示書作成の前に読む
- `.workspace/.data-set/CLAUDE.md` — ナレッジ置き場の索引・鮮度ラベル・「記事作成時にどこから取るか」の早見表（内部リンク正本 `interlink-postlist.md` を含む。検索は`bouon-dataset-lookup` skill）
- `.workspace/access-data/CLAUDE.md` — GSC/GA4エクスポートのフォルダ索引・取り込みルール・解析の作業ログ（CSVを開く前に読む）

## SNS原稿とMuse（2026-12-06）

各ブログは記事の公開・アーカイブまで担当。公開後はタイトルと公開URLをHQの `hq/.workspace/sns/inbox/`（またはHQへの公開報告）に渡し、SNS原稿の作成・Driveへの投入・進捗管理はHQに任せる。各ブログから `sns-inbox` へは直接投入しない。詳細と通知テンプレートは [HQのSNS受け渡しルール](../hq/.workspace/task/org/muse-sns-handoff.md)。単体で開いて参照先がなければ [NotionのHQタスク](https://app.notion.com/p/42dabea8ee0781d383c1c61f40701ef1) を見る。
