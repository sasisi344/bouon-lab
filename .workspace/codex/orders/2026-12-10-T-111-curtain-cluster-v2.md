# 指示書: T-111 防音カーテンの記事群の組み直し v2（新規2本＋既存5本の直し）

- サイト: 防音Lab ／ タスク: `.task-management/task.md` の T-111
- 種別: 新規2本（D・E）＋リライト・手直し5本（A・B・C・recommend・hsp）
- 発行: 2026-12-10（CC）。検収: CC。差し戻しは最大2回
- 画像: マーカーとプロンプトまで（カバーは検収のあと、画像だけの指示書で渡す）

## 読むもの

1. 常設部 `.workspace/codex/order-base.md`（リライトと新規の行）
2. **設計 `.workspace/codex/outlines/2026-12-10-T-111-curtain-cluster-v2.md`**（問いと受け持ち・重なりの片づけ・D と E の骨組み・直し・相互リンク）。これが今回の中心
3. 材料 `.workspace/harness/check/2026-12-10-T-111-collect-6.md`（7本の見出し・重なり11件・サジェスト）
4. 書き方 `.claude/skills/bouon-writing/references/qfo-writing-template.md`（共通の骨組み・記事の粒度）
5. 事実: `knowledge/products/store-soundproof-curtains.md`（店ごとの商品。E の正）、`knowledge/products/nitori-soundproof-curtain.md`、`knowledge/methods/curtain-sound-terms-and-claims.md`、A・recommend・outdoor の記事の「出典」の節。ここにない事実は書かない。未確認の行の値は書かない

## 1. D（新規）`src/content/ja/diy/what-is-soundproof-curtain/index.mdx`（`draft: true`）

- 答える問い: 防音カーテンとは？仕組み・種類と、遮光カーテンとの違い
- 骨組みは設計の「D の骨組み」。title は「防音カーテンとは？」を前に置く（30〜40字）。category は `diy`、frontmatter は既存の B・C にそろえる
- 重さ・面密度の数字は、A と recommend にある出典つきの値だけ（窓ガラスとの比べ、ニトリの面密度 F12 など）
- カードは置かない

## 2. E（新規）`src/content/ja/diy/soundproof-curtain-store/index.mdx`（`draft: true`）

- 答える問い: 店で見て買える防音カーテンは？ニトリ・カインズなど量販店の遮音カーテンの選び方
- 骨組みは設計の「E の骨組み」。店の比較表は `store-soundproof-curtains.md` にある店と商品だけ。価格は確認日を本文に書く。公式に遮音・防音をうたう商品がない店は「見当たらなかった（確認日）」と書き、推測で商品を挙げない
- 店の書き分け（knowledge のメモの「未確認」に従う）:
  - 商品がある: ニトリ・カインズ・コーナン（価格はカインズ F01〜F04・コーナン F16〜F19。CC が 2026-12-10 に代表の価格を確認済み）
  - 公式の通販で「遮音」「防音」の検索が0件: 島忠（シマホネット）・DCM オンライン（Yahoo!ショッピング店）。「確認した範囲では見つからなかった（2026年12月）」と書く
  - 公式ページを確認できなかった: 無印良品・しまむら・ドン・キホーテ・DCM 公式。**「ない」と書かない**。表に入れず、本文で「店頭で確かめる」とだけ触れるか、触れない
  - IKEA は knowledge の行の範囲だけ（日本での取り扱いが未確認の商品は書かない）
- カインズ・コーナンは重さの記載がない（knowledge のとおり）。店で手に取って比べる理由として書く
- ニトリの詳細は C へ（E には3商品の名前と価格帯だけ）
- 特定の商品をすすめない。カードは置かない

## 3. 既存5本

設計の「A・B・C・recommend・hsp の直し」のとおり。どれも `lastmod: "2026-12-10"`。

- A `src/content/ja/diy/soundproof-curtain-effect/index.mdx`: **title と description を変える**（設計の案の趣旨）。FAQ の片づけと冒頭の地図に D・E
- B `src/content/ja/diy/soundproof-curtain-not-working/index.mdx`: 「次の一手」を短く
- C `src/content/ja/diy/nitori-soundproof-curtain/index.mdx`: E へのリンク2か所
- recommend `src/content/ja/diy/soundproof-curtain-recommend/index.mdx`: 冒頭1文・H3 と H2 と FAQ を短く。**商品の表・AffiliateCard・CtaBox の位置と中身は変えない**
- hsp `src/content/ja/soundproof-room/hsp-soundproof-curtain-guide/index.mdx`: D へのリンク1文

短くした節の内容は消してよい（正の記事に同じ内容がある）。ただし出典つきの数字が正の記事にない場合は、正の記事へ移してから消す。

## 4. 確かめること

- 7本の相互リンクが設計の表どおりか。同じ記事へのリンクは1記事で2回まで（冒頭の地図と本文の該当箇所）
- `node C:/Users/sasis/344blog/.claude/skills/site-admin/scripts/admin-lint.mjs --site bouon-lab --files <7本>` で ERROR 0（今回の変更より前からある ERROR は報告書に行番号を書いて残す）
- ビルドとコミットはしない（CC がする）

## 5. 報告

- 報告書: `.workspace/codex/reports/2026-12-10-T-111-curtain-cluster-v2.md`（変えたファイル、各記事の字数の前後、片づけた重なりの表、使った事実の行、止めた箇所、CC への申し送り）
- ルール・タスクのファイルは変えない。コミットしない
