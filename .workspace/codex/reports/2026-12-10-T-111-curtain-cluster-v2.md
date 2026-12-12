# T-111 防音カーテンの記事群の組み直し v2 報告

- 指示書: `.workspace/codex/orders/2026-12-10-T-111-curtain-cluster-v2.md`
- 状態: 完了（CC 検収待ち）
- 作業日: 2026-12-10

## 変更ファイル・本文字数

字数は frontmatter・MDX コメント・タグ・リンク先 URL・空白・見出しと表の区切り記号を除いて集計。出典とリンクの表示文言、画像の alt は含む。既存5本と新規2本の `lastmod` は 2026-12-10。

| 記事 | ファイル | 前 → 後 | 変更 |
| --- | --- | ---: | --- |
| A | `src/content/ja/diy/soundproof-curtain-effect/index.mdx` | 6,832 → 6,458 | title・description を効く音と付け方に合わせ、冒頭に D・E、FAQ に各記事への導線を追加 |
| B | `src/content/ja/diy/soundproof-curtain-not-working/index.mdx` | 3,290 → 3,304 | 次の一手を2文と A への誘導に短縮。毛布で試す節から D に誘導し、recommend から商品ページの Q&A 数値を移した |
| C | `src/content/ja/diy/nitori-soundproof-curtain/index.mdx` | 2,511 → 2,647 | E へのリンクを冒頭とまとめに追加。遮光率の説明から D に誘導 |
| recommend | `src/content/ja/diy/soundproof-curtain-recommend/index.mdx` | 5,498 → 5,043 | 通販の比較に絞り、店頭・表示・ニトリ・仕組みの説明を短縮。商品表は着手前と一致。着手前の本文に AffiliateCard・CtaBox の実体は0件 |
| hsp | `src/content/ja/soundproof-room/hsp-soundproof-curtain-guide/index.mdx` | 1,817 → 1,856 | 重さの説明の直後に D へのリンクを1文追加 |
| D | `src/content/ja/diy/what-is-soundproof-curtain/index.mdx` | 0 → 2,891 | 用語の定義、構造、種類、遮光・遮音との違いを新規執筆。draft |
| E | `src/content/ja/diy/soundproof-curtain-store/index.mdx` | 0 → 2,758 | 公式通販で確認した店と価格、店舗でのチェック項目、見本・返品の確認方法を新規執筆。draft |

## 重なりを片づけた箇所

| 話題 | 受け持ち | 処理 |
| --- | --- | --- |
| 効く音と効かない音 | A | B の音の種類の説明と A への導入リンクを残した |
| 「○％」「dB」表示・試験値の読み方 | B（読み方）、recommend（商品比較） | recommend の H3 は読み方の要点と B へのリンクに短縮。Otonagi の Q&A の7〜14dBは B に移し、条件つきの2.5〜3.3dBは recommend の測定表に残した |
| 採寸・丈・すき間 | A | B は採寸と次の手を A への1リンクに集約。C の付け方は A への誘導を残した |
| 効果がない原因 | B | A の短い説明と B へのリンクを残した |
| 毛布で試す方法 | B | recommend の Amazon FAQ の宛先を A から具体的な手順のある B に修正 |
| 足りないときの次の手 | A | B はすき間テープ・内窓の2文と A への案内まで。recommend は比較した窓用ボードの数値を残した |
| 遮光との違い・遮音／吸音／防音の言葉 | D | A の連続する FAQ から D へ共通リンクを1本置いた。recommend の遮光 FAQ は D へ、試験の0.6／1.3dBと1.9／2.0dBの内訳は D の測定比較へ |
| ニトリの商品の効果 | C | A と recommend は数値の記載がない点までに絞り、C と E に誘導。重さ・価格・作り・返品は C と既存の商品表で確認できる |
| 屋外用 | outdoor | A の FAQ は用途を示す1文とリンクに短縮。元の約2.4〜2.5倍の面密度比較は D に移した |
| 重さと遮音の関係 | D | recommend の FAQ から D へ誘導。各商品の重さとdBは recommend の比較表に残した。hsp の重さの箇所に D を追加 |
| 店での比較・返品 | E、C（ニトリ）、recommend（通販） | E は店頭で聞く項目とカインズ・コーナンの通販条件、C はニトリの商品別の条件。recommend の既存返品節は公式通販・楽天での注文条件を扱っていたため維持 |

## 使った事実

| 材料（knowledge は `.workspace/.data-set/knowledge/` 配下） | 使った行・箇所 |
| --- | --- |
| `methods/curtain-sound-terms-and-claims.md` | F01〜F04（販売店の用語説明、定義の調査範囲、遮光試験）、F06（B の Otonagi の表示）、F07（D の測定条件）、F11（面密度と音の高さの傾向。窓の試験） |
| `products/nitori-soundproof-curtain.md` | F01・F03・F04（E の3商品の価格と寸法）、F02・F12（D の面密度の計算根拠）、F05・F06（D の加工例）、F07（遮音の数値の記載）、F08（遮光率）、F11（すき間の作り） |
| `products/store-soundproof-curtains.md` | F01〜F03（カインズの代表価格）、F06〜F09・F11〜F12（カインズの遮音表示、店舗受取、重さの記載）、F13〜F14（通販の返品・オーダー品）、F16〜F20（コーナンの商品・価格・店舗受取・返品）、F22〜F24・F26（島忠・IKEA・DCM の確認範囲と島忠の相談） |
| A・recommend の本文と出典 | A の AGC の式と5mmガラスの面密度、recommend のピアリビングの面密度とレース・ドア用の構造、残響室での測定表 |
| outdoor の本文と出典表記 | 日建リース工業の工事用シートの例（約9kg、1.8×3.4m）。従来の A の屋外用 FAQ の比較を D に移した |

## 確認結果

- `node C:/Users/sasis/344blog/.claude/skills/site-admin/scripts/admin-lint.mjs --site bouon-lab --files <対象7本>` を実行。ERROR 3、WARN 9。着手前の5本と同じ指摘で、新規の ERROR・WARN は0。
- 既存 ERROR は recommend の2行目・48行目・50行目（「最強」、着手前は2・46・48行目）。今回の編集指定外なので残した。
- 既存 WARN は A の113・212行目、C の一人称、recommend の147行目、hsp の21・50・54・76行目と一人称。
- 7本のリンクを全件確認。設計表にあるリンクがすべて存在し、内部リンクのファイル実在、末尾スラッシュ、同一宛先2回以内を確認した。

| 記事 | 設計に関わるリンクの確認結果 |
| --- | --- |
| A | D 2、E 2、C 2、outdoor 1、B 1、recommend 1 |
| B | D 1、A 2、C 1 |
| C | E 2、D 1、A 2、B 1、recommend 1 |
| recommend | E 2、D 2、B 2、C 1、A 2 |
| hsp | D 1、outdoor 1 |
| D | A・B・E・recommend・outdoor 各1 |
| E | C・recommend・A・B・D 各1 |

- 既存の改行コードを維持（A・hsp は CRLF、B・C・recommend は LF）。`git -c core.whitespace=cr-at-eol diff --check` は指摘なし。既存5本の表と許可された項目以外の frontmatter は、着手時点の内容に一致。
- 新規2本は `draft: true`、カバーの参照行は省略。タイトルは A 31字、D 31字、E 32字。新規2本の導入と最初の H2 に答えがあり、図解マーカーの位置・項目・alt を本文と照合。
- ビルド未実行。コミットなし。

## 画像計画

| 記事・ID | 種類 | 位置 | 目的・状態 |
| --- | --- | --- | --- |
| D・cover | サムネイル | 記事カバー | 窓に掛けた布の表面と裏面を見せる。プロンプト案 |
| D・fig-01 | SVG 断面図 | 裏面のコーティング・多層構造・すき間 | 布を通る音と横から回り込む音を示す。マーカー設置 |
| E・cover | サムネイル | 記事カバー | 売り場で布の見本と裏面を比べる場面。プロンプト案 |
| E・fig-01 | チェックリスト | 開封前に返品条件を確かめる | 店頭で確かめる5項目を持ち歩ける形にする。マーカー設置 |

- D cover: Heavy soundproof curtains hanging beside an apartment window, one folded edge revealing the coated backing
- E cover: Soundproof curtain samples hanging in a home center showroom, one lifted hem revealing its backing

## 止めた箇所・CC への申し送り

- E では、未確認の無印良品・しまむら・ドン・キホーテ・DCM 自社公式の取り扱い、IKEA の未確認商品、店ごとの展示・在庫と生地見本の有無を記載していない。ニトリの確認日以降の価格も書いていない。口コミは材料になく、D は用語解説、E は取扱店と確認方法の案内として執筆した。
- D・E は検収中の draft。現在のルート設定は本番の draft を除外するため、既存5本の変更と D・E の公開を同じ反映にまとめる。公開時に A の旧タイトルを使う対象外記事のアンカーと内部リンク台帳を CC で更新する。
- 設計上 A は冒頭と用語の連続 FAQ が D への導線になる。1記事2回の上限を守るため、FAQ の D リンクは「遮音カーテンと防音カーテン」の回答末尾にまとめた。
- hsp の「SIAAなどの認定マーク」（38行目）などの既存記述は、今回の出典材料では裏付けを確認できず、編集指定外のためそのまま。recommend の比較表の直前には既存の「2026年11月」の確認表記があり、ニトリの12月10日の価格確認と区別する場合は CC の検収で対応する。
