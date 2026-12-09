# 報告書 T-111 分解3本目（外の音・インターホン／火災報知器）

- 日付: 2026-12-10
- 書き手: CC サブエージェント（Sonnet 5.5）
- ビルド未実行（指示どおり）

## やったこと

| ファイル | 内容 |
|---|---|
| `soundproof-room/notice-outside-sounds-in-booth`（A） | description から警報・地震を外し外の音・インターホン・赤ちゃんに寄せた。lastmod 2026-12-10。警報の H2＋H3 5本を B へ移し、H2「地震・火災の警報は別の仕組みで守る」（3文）に置換。赤ちゃんの H2 は H3 をなくして縮め、夜泣きは `diy/parenting-generation-quiet-corner-diy`、寝かせたい場合は B と換気扇の記事へ。FAQ サイレンは2文＋B。本文 約8,970字（全体、frontmatter 含む） |
| `soundproof-room/soundproof-room-fire-alarm`（B・新規、`draft: true`） | アウトラインの流れどおり。本文 約7,210字（frontmatter 含む）。カードなし |
| `knowledge/building-fire-law-soundproof-room` | 表の「防音室で寝る」を「メーカー・消防署に確認する（ヤマハは戸建てで設置をすすめている）」に。表下の文を B へのリンクに変え、A はインターホン・外の音の1文に。lastmod 2026-12-10 |
| `soundproof-rental/rental-unit-soundproof-room` | 理由①の終わりに B へのリンク1文（CRLF のまま） |

- 移した節: A の警報 H3 5本（サイレン・緊急地震速報・火災警報器・無線連動・やってはいけないこと）。数字（90〜120dB、約0.5〜10秒、気象庁の2条件）はそのまま
- 使った F 番号: F01〜F18（frontmatter `research:` に写した）。F17 の旧型価格は「旧型・税抜・2019年2月発売時」と明記、現行価格は未確認と本文に書いた

## 確認

- admin-lint 4本: ERROR 1（`rental-unit-soundproof-room` の title 行2「完全ガイド」。今回の変更前からある。指示書は title を変えないので未変更）。B の WARN は直した。残る WARN は「私」の数（A 0、building-fire-law 0、rental 1。指示書の範囲では増やさない）と、rental の既存の長い段落
- 内部リンクの実在: `interlink-postlist.md` と content フォルダで確認（parenting-generation-quiet-corner-diy、soundproof-room-ventilation-fan、earplugs-for-sleep、rental-unit-soundproof-room、bouon-setti-checkpoint、building-fire-law）。B へのリンクは下書きのため、build のリンク検査は CC が公開時に見る
- B の一人称「私」は3か所。`**` なし。段落の長さは lint で確認

## 画像計画

- B の本文に `fig-01`（svg-diagram。部屋の天井の警報器と防音室の中の警報器の断面）のマーカーを1つ置いた（完成稿の前に差し替え）
- B のカバー: `image:` 行は未記載（`cover.png` がまだない）。検収のあと Codex が `cover.png` を作ったら CC が `image: ./cover.png` を足す。プロンプト案（主題のみ）: a small soundproof booth inside a Japanese living room, a smoke alarm on the ceiling of the room and another small alarm inside the booth, calm evening light
- A のカバーは据え置き

## 止めた箇所（3件）

1. F10・F11（ヤマハのサポートページ・音レント）は、knowledge に「抜粋（検索ツールの要約）で、ページ本文は未読」とある。本文はそのまま使い、読者向けには「公式…2026年12月に確認」と書いた。ブラウザでの再確認が要る
2. F06（東京消防庁の「すべての部屋・台所・階段」）は要約で逐語が未確認。本文は要約の言い方で書いた
3. マンションの自動火災報知設備がある建物で防音室を置くときの届け出の要否は公的な案内なし（knowledge メモ3）。本文は「公的な案内が見つからず、建物と自治体で決まる」と書いた。`building-fire-law` の「入居者が自分で移設・増設できない」は出典なしの既存記述で、B も rental も同じ記述を使っている

## 改善提案

- B→A のリンクを3回書いた（冒頭・地震の節・次のステップ）。サイトパック §4「同じ記事へのリンクを繰り返さない」とアウトライン・指示書が食い違う。CC が1つ減らすか判断
- A の FAQ から「雷」の言及を外した（答えは1〜2文の指示のため）
- A のタイトルに「赤ちゃんや警報に気づく仕組み」が残るが、警報は B に移った。タイトルの見直しは子の着地を見てから（テンプレートの方針どおり、今回は変えていない）
- rental の title「完全ガイド」は ERROR。別の指示で直す必要あり
