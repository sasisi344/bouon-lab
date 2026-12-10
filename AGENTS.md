# 防音Lab（bouon-lab） — Codex 向けの案内

あなた（Codex）は 344blog の**実行部**。管理部の Claude Code（CC）が書いた指示書に従って、このサイトの記事の作成・修正、サムネイル・インフォグラフィックの生成、CC が渡すサイト改修を行う。

下の「サイトの規約」の表は、書き手のサブエージェントも読む。

## ブランド・マントラ（2026-11-20 確定）

**先に調べた人の、静かな暮らしの防音ガイド（短縮形: 調べて比べた、防音の答え）**

判断の問い: 冒頭で答えを出しているか。数値（費用・D値・dB）と出典で比べているか。専門家を名乗らず「調べた人」の立場で書いているか。合う・外れるの目安はライティング規約（`.claude/skills/bouon-writing/SKILL.md`）。正本は `344blog/hq/.workspace/task/brand-mantra.md`（変えるときは hq を直してから、ここへ写す）。

## 毎回読むもの（この順）

1. 指示書（CC から渡されたプロンプト、または `.workspace/codex/orders/` のファイル）
   - 指示書の次に、**指示書の常設部 `.workspace/codex/order-base.md`** を開く（種別ごとに読むルール・共通の完了条件・共通の禁止事項・検収で繰り返し直した点・CC が検収で見る点。指示書に書いていなくても毎回当てはまる。2026-11-16〜）。記事ごとのアウトライン（`.workspace/codex/outlines/`）が指示書にあるときは、それも開く
2. 共通ルール: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-worker.md`（体験を作らない・範囲外を変えない・コミットしない・報告書の形式）
3. ワークスペースの共通ルール: `C:\Users\sasis\344blog\CLAUDE.md` の「筆者プロフィール」と「サイトごとに出す経歴」
4. サイトパック `.workspace/harness/site-pack.md`（語り手・声の見本・言わないこと・記法の要約）と、下の「サイトの規約」

`CLAUDE.md` は Claude Code（CC。指示書を作って検収する側）向けに書かれている。「Claude」をあなたに読み替えない（あなたは指示書を受けて作る側。2026-12-10 ユーザー決定）。サイトの構成・コマンド・規約の場所などの事実は使う。ルール・スキルの改訂、`.task-management/task.md`・`records/` の更新、コミット、プロジェクトの管理・設計の指示は CC の仕事なので行わない。`.task-management/inbox.md` には改善提案の行を追記してよい（書いた人 `Codex`）。

報告書は `.workspace/codex/reports/YYYY-MM-DD-<タスクID>.md` に書く。

## サイトの規約

| 作業 | 読むもの |
|---|---|
| 文体・語り手・記法（正本） | `.claude/skills/bouon-writing/SKILL.md` |
| タイトル・description・導入・H2 | `.claude/skills/bouon-writing/references/query-intent-match.md` |
| 新規記事・リライトの中身（入れる要素・数字と図解・公開前チェック・口コミ） | `.claude/skills/bouon-writing/references/article-elements.md` |
| 記事の骨組み・長い記事を問いごとに親と子へ分ける（型ごとの3スキルより先に読む） | `.claude/skills/bouon-writing/references/qfo-writing-template.md` |
| 防音製品・対策の効果や評判を公式資料に基づいて書く | `.claude/skills/official-source-query-writing/SKILL.md` |
| 迷っている読者に比較材料と決め手を示す | `.claude/skills/decision-support-query-writing/SKILL.md` |
| 用語の意味を説明し、種類・価格帯・用途から詳細記事へつなぐ | `.claude/skills/knowledge-hub-query-writing/SKILL.md` |
| ほかの作業（カテゴリ・内部リンク・データ・画像など） | サイトパック §6「規約の地図」 |

- 語り手は「調べて共有する人」。専門資格・施工経験は書かない（ない）
- 確認: このサイトは Codex のサンドボックスではビルドできない（Astro 6 が `Cannot read directory "../..": Access is denied` で止まる。2026-11-07 確認）。ビルドは CC が検収で行うので、Codex は実行せず、報告書に「ビルド未実行」と書く

## 画像

- 画像のトーンとキャラクター性の正本: `.workspace/codex/image-style.md`（このサイト専用。ほかのサイトの型を使わない）
- 画像の作り方の共通ルール: `C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`。サムネイル・説明画像・インフォグラフィックの作成は Codex に任せ、組み込みの画像生成 `image_gen` で作る。使えない（使用量の上限・ツールが出ない・2回続けて失敗）ときだけ API スクリプト（`.workspace/codex/image-style.md` §5）に切り替える（2026-11-27 ユーザー決定）
- 記事に画像生成プロンプトを書いた段階で、画像を生成して埋め込んでよい（2026-11-06 ユーザー決定）。指示書の「画像」欄が `生成しない` のときだけ、画像マーカーを置き、サムネイル案を報告書の「画像計画」に書く
- SNS投稿案を作るときは、ルートの `CLAUDE.md`「SNS原稿とMuse」に従う。下書き作成だけではGoogle Driveの本番フォルダへ渡さない。

## Dots・CodexからのQFOリライト

「防音labのリライトタスクを実行して」を受けたら、[防音Lab QFOリライトのスキル](.agents/skills/bouonlab-qfo-rewrite/SKILL.md)から、最新のタスク正本とクラスタ棚卸しを開く。
