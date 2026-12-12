# 指示書の常設部（防音Lab）

作成: 2026-11-16（CC）。書き手は**指示書の次に、毎回これを開く**。書き手は CC のサブエージェントか Codex のどちらでもよく、指示書はどちらが受けても同じ形（指示書に書き手の名前を書かない。2026-12-10 ユーザー決定）。役割ごとの共通ルールは、CC のサブエージェントが `C:/Users/sasis/344blog/hq/.workspace/task/org/writer.md`、Codex が `C:/Users/sasis/344blog/hq/.workspace/task/org/codex-worker.md` と `AGENTS.md`。画像・図解などマルチメディアの制作は Codex が受け持ち、記事の書き手はマーカーとプロンプトまで

これまで指示書ごとに書いていた「読むルール」「書き方」「完了条件」「禁止事項」「検収で見る点」のうち、毎回同じ部分をここに集めた。指示書には、その回だけのこと（対象・材料・その回の指定）だけが書いてある。

- ここに書いたことは、指示書に書いていなくても**すべての指示書に当てはまる**
- 指示書の記述がここと食い違うときは**指示書に従い**、食い違いを報告書の「CC への申し送り」に書く
- この文書を書き換えるのは CC だけ。直したほうがよい点は、報告書と inbox に書く
- 規約（`CLAUDE.md`・`.claude/skills/`）の写しではない。規約と食い違っていたら規約に従い、報告書に書く

## 1. 種別ごとに読むルール

### 全種別で読む

- `.workspace/harness/site-pack.md`（全部。語り手・声の見本・言わないこと・記法の要約。2026-11-29 から書き手の入口はここ）
- `.claude/skills/bouon-writing/SKILL.md`（全部。規約の正本）
- Codex は加えて `C:/Users/sasis/344blog/hq/.workspace/task/org/codex-worker.md` と `AGENTS.md`。CC のサブエージェントは `hq/.workspace/task/org/writer.md`
- 筆者の経歴はサイトパック §2（正本はルート `CLAUDE.md`「サイトごとに出す経歴」の防音Lab の行）

### 種別ごとに足す

| 種別 | 足して読むもの |
|---|---|
| 新規記事（完成稿） | `bouon-writing/references/qfo-writing-template.md`（骨組み・親と子に分けた記事の書き方）、`bouon-writing/references/query-intent-match.md`（Step 1〜6）、`bouon-writing/references/article-elements.md`（§1・§3。商品の記事は §4）、`.workspace/.data-set/interlink-postlist.md`、`.workspace/codex/image-style.md` §5-2、指示書が指す担当のアウトライン（全部） |
| リライト（内容を直す） | `.claude/skills/bouon-rewrite-strategy/SKILL.md`、`query-intent-match.md`（Step 1〜6）、`article-elements.md` §2・§3、`.workspace/.data-set/interlink-postlist.md` |
| リライト（語り手の置き換え） | `.workspace/projects/persona-rewrite/plan.md` §4「B4 の書き方」「見本で決まったこと」、指示書が指す見本の記事 |
| タイトル・description の作り直し | `query-intent-match.md`（Step 1〜6） |
| 内部リンクの文言 | `.claude/skills/bouon-internal-link-ops/SKILL.md`、`.workspace/.data-set/interlink-postlist.md` |
| 画像・図解 | `.workspace/codex/image-style.md`、`.claude/skills/bouon-memo-image/SKILL.md` |

## 2. 共通の書き方（指示書に書いていなくても守る）

2026-11-29 からサイトパック §4「言わないこと」・§5「記法」と `bouon-writing` に一本化した（ここに写さない）。数字の4点セット・ぼかし語・図解・読者の体験は `article-elements.md` §1-4。

## 3. 共通の完了条件

- [ ] サイトパック §4・§5 を、足した行・直した行で満たした
- [ ] 改行コードを変えていない（元が CRLF の記事は CRLF のまま）
- [ ] `node C:/Users/sasis/344blog/.claude/skills/site-admin/scripts/admin-lint.mjs --site bouon-lab --files <対象のファイル…>` で ERROR が0（直せないものは報告書に行番号を書く）
- [ ] 新規記事と内容のリライトは、`article-elements.md` §3 の公開前チェックと `query-intent-match.md` Step 6 を自分で通した（「一次情報で確認した」の項目は、指示書の事実の材料にあるものだけを使ったかで判定する）
- [ ] 報告書を書いた（置き場とファイル名は指示書。書式は指示書にあればそれ、なければ `codex-worker.md` §4）

**ビルドは実行しない。** `pnpm build`・`pnpm dev` は、Codex のサンドボックスでは Astro 6 と Corepack の権限エラーで動かない（2026-11-07・11-14 確認）。ビルドは CC が検収で行う。報告書には「ビルド未実行」と、代わりに静的に確かめたこと（内部リンクの実在、マーカーの必須項目、段落の長さ、禁止記法）を書く。

## 4. 共通の禁止事項

- 指示書の「対象」にないファイル・行は変えない。既存記事からのリンクの追加、アウトライン・台帳の更新、`src/data/affiliates.ts` は CC が行う
- 筆者の体験・感想を作らない。使える体験は、指示書の材料にある `author-experience.md` の記録だけ（体験チェッカーは廃止）
- 指示書の「事実の材料」と元の記事にない数値・事実・制度・企業名を足さない。ウェブで調べて足さない（足りないものは報告書に書く）
- 既存の記事では、`slug`・`hub`・`tags`・`date`・`image`・カバー画像を変えない。title・description は、指示書に「変える」と書いた記事だけ変える
- リライトで情報を削らない。見出しの文言と順番、表、出典、`CtaBox`・`AffiliateCard` などのコンポーネントは、指示書にあるときだけ変える
- `CtaBox`・`AffiliateCard` を新しく置かない（指示書にあるときだけ）
- `USER_NOTE` を置かない
- コミットしない。ルール・タスクファイルを書き換えない

## 5. 検収で繰り返し直した点

2026-11-29 にサイトパック §3「直した前後」と §4「言わないこと」へ移した（旧 #1〜#7 はすべて §4 にある）。CC は検収で直した点を、これからはサイトパックに足す。

## 6. CC が検収で見る点（共通）

指示書の「CC の検収で見る点」は、この回だけのもの。下は毎回見る。

| 種別 | 見る点 |
|---|---|
| 全種別 | 体験の創作がないか（「実際に」「使ってみ」「見学」「内見」「問い合わせ」「施工」を検索する）／材料にない数値・制度・企業名が入っていないか／改行コード（`git diff --shortstat` と `--ignore-cr-at-eol` の一致）／指示書にない title・description・カテゴリの変更がないか |
| 新規記事 | 事実の材料の表と本文の値が一致しているか／数字の4点セット、ぼかし語の残り、dB の体感の独自表現／文字数の上限／図解マーカーがそのまま描けるか（文言と数値が本文と一致）／読者の体験の型（`article-elements.md` §1-4 ④）が2つ以上あるか／商品を紹介する記事は、口コミの良い点と悪い点が両方、出どころと確認日つきで入っているか（`article-elements.md` §4） |
| リライト（語り手） | 「私」の数（2〜4）と、動機・根拠・判断の文の位置と書き分け／「私なら」の判断が記事の結論・比較表と食い違っていないか／情報が減っていないか |
| タイトルの作り直し | 新しい title の先頭が検索語か、導入が答えているか（タイトルを変えた記事は、CC が旧タイトルを含む内部リンクの文言を直し、`interlink-postlist.md` を作り直す） |
| 内部リンクの文言 | 文言が前後の文とつながっているか、URL が変わっていないか |

## 7. 指示書に残るもの（参考）

- ゴール、種別、期限
- 対象のファイルと、ファイルごとにやること（担当のアウトライン、slug、カテゴリ、文字数の上限）
- 材料（事実の表と出典・確認日、使える筆者の体験、KW）
- この回だけの指定（frontmatter の値、リンクしない記事、記事ごとの申し送り、見本の記事）
- この回だけの完了条件・禁止事項・検収で見る点、報告書の書式

どれかが欠けていて作業できないときは、推測せず報告書に書いて止める。

## アウトラインと検収の4観点（2026-11-16〜）

- 記事ごとのアウトライン（`.workspace/codex/outlines/`。指示書の「対象」の表にパスがある）のとおりに書く。答え・見出しの構成・勧める商品と場面・内部リンクは CC が決めてある。足す・外す・組み替えるは、しないで報告書に提案を書く
- アウトラインのない指示書（2026-11-16 より前に作った計画のバッチ、語尾だけの変換など）は、指示書と元の記事に従う
- CC は検収で、上の点に加えて4つの観点を見る: 読み進めたくなるか／広告とカードの位置は合っているか／SEO と AEO（冒頭と H2 の直下で、主語・結論・条件・根拠の入った答えを1〜2文で書く）／内部リンク（次に知りたくなることへ、その気持ちになる位置で送る）。問いの一覧は `C:\Users\sasis\344blog\.claude\skills\site-admin\references\reader-revenue-review.md`
- 広告: 入る位置の決まりは `.claude/skills/bouon-writing/SKILL.md`「広告が入る位置」（2つ目・5つ目・8つ目の H2 の直前。カードの直後の H2 は避ける）。最初の H2 の節で答えを言い切る
