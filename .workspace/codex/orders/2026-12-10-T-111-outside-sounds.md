# 指示書: T-111 分解3本目 防音室で外の音が聞こえない → 親（外の音・インターホンの地図）＋子B 火災報知器

- サイト: 防音Lab ／ タスク: `.task-management/task.md` の T-111
- 種別: リライト（親）＋新規1本＋既存2本のリンクと1文の直し
- 発行: 2026-12-10（CC）。検収: CC。差し戻しは最大2回
- 画像: マーカーとプロンプトまで（カバーは検収のあと Codex）

## 読むもの

1. 常設部 `.workspace/codex/order-base.md`（リライトと新規の行）
2. アウトライン `.workspace/codex/outlines/2026-12-10-T-111-outside-sounds-split.md`（判断・記事の表・相互リンク表）
3. 書き方 `.claude/skills/bouon-writing/references/qfo-writing-template.md`（共通の骨組み・記事の粒度）
4. 事実: `knowledge/rules/soundproof-room-fire-alarm.md`（F01〜F18 とメモの「未確認」）。今の記事の警報の節にある出典つきの数字（サイレン 90〜120dB、気象庁の受信条件）はそのまま使ってよい。ここにない事実は書かない

## 1. A（親）`src/content/ja/soundproof-room/notice-outside-sounds-in-booth/index.mdx`

- title は変えない。description から警報・地震の言及を外し、外の音とインターホンに寄せる。`lastmod: "2026-12-10"`
- 残す: 外の音の消え方（周波数・チャイムの試算・ヘッドホン・「気づく仕組みを足す」）、困る5場面、光で知らせる、振動とスマホ、防音性能を落とさずに通知を足す、暮らし別の構成、FAQ、まとめ、次のステップ
- 「地震・火災の警報で守ること」の H2 と H3 5本は B へ移し、A には **H2「地震・火災の警報は別の仕組みで守る」を2〜4文**（警報はインターホンと違い命に関わる／防音室の中に付けるか・連動型で中でも鳴らすか → B）
- 赤ちゃんの H2 は、見守りカメラ・モニターの要点と時間帯のルールだけに縮め（目安 400字）、「防音室の中で寝かせたい場合」は2文＋B（火災）と ventilation 系の既存記事へ。夜泣きの交代の話は `diy/parenting-generation-quiet-corner-diy` へリンク
- FAQ「救急車のサイレンや雷の音は聞こえますか？」は答え1〜2文＋B へ

## 2. B（新規）`src/content/ja/soundproof-room/soundproof-room-fire-alarm/index.mdx`（`draft: true`）

- 答える問い: 防音室に火災報知器（住宅用火災警報器）は要る？付け方・費用・連動型
- 冒頭の答え（3文以内）: 部屋の天井の警報器は防音室の中の煙を感知できず、中の警報音も外へ届きにくい／ヤマハは戸建ての防音室に煙式の設置をすすめ、マンションは管理会社に確認（F10・F11）／家の中の別の警報も中で鳴らすなら連動型
- 見出しの流れ: 先に答え → 義務の範囲（F01〜F08 の要点。**防音室の中に付ける義務を直接答えた公的な案内はない（F09）と正直に書く**。細部は `knowledge/building-fire-law-soundproof-room` へ）→ ヤマハ・カワイの防音室の場合（F10〜F14。カワイは公式に記載なし、と書く）→ 戸建て・賃貸・マンション（賃貸は F08 と `soundproof-rental/rental-unit-soundproof-room` へ、マンションの自動火災報知設備は自分で移設・増設しない、管理会社へ）→ 単独型と連動型（F15・F16）→ 費用の目安（**現行品の価格は未確認。F17・F18 の旧型の希望小売価格を「旧型・税抜」と明記して目安にとどめる**。取付工事費はヤマハが別途と案内、F12）→ 連動型が防音室の中で鳴るか試す（F15 の「壁・遮蔽物で縮む」まで。届くと断定しない）→ 地震の警報（A から移す緊急地震速報の節）→ やってはいけないこと（A から移す。換気は `soundproof-room/soundproof-room-ventilation-fan`、扉は `soundproof-room/bouon-setti-checkpoint` へ）→ FAQ（寝室として使うなら？／賃貸で付けていい？／ヤマハの防音室は標準で付いている？／寝ている間の警報は `soundproof-rental/earplugs-for-sleep` へ）→ まとめ
- カード: 置かない（affiliates.ts に火災警報器の ID がない）
- 収益の導線: 本文の最後の「次のステップ」で A（インターホン・家族の呼びかけに気づく）と `soundproof-room/bouon-setti-checkpoint` へ

## 3. 既存2本の直し

- `src/content/ja/knowledge/building-fire-law-soundproof-room/index.mdx`
  - §住宅用火災警報器の表「防音室で寝る｜寝室として使うなら、防音室内に警報器を設置する」は公的な出典がない（F09）。「寝室として使うなら、防音室内への設置をメーカー・消防署に確認する（ヤマハは戸建てで設置をすすめている）」の趣旨に直す
  - 表の下の A へのリンクの文は、B（付け方・連動型）へのリンクに変え、A へは「インターホンや外の音に気づく方法」として1文残す。`lastmod: "2026-12-10"`
- `src/content/ja/soundproof-rental/rental-unit-soundproof-room/index.mdx`: 「理由①：火災報知器が…」の節の終わりに B へのリンクを1文。ほかは変えない

## 4. 報告

- 報告書: `.workspace/codex/reports/2026-12-10-T-111-outside-sounds.md`（変えたファイル、A と B の字数、移した節、使った F 番号、止めた箇所）
- admin-lint を4本に通し ERROR 0 にする。下書きの B へのリンクがあるので build のリンク検査は CC が公開時に見る
- ルール・タスクのファイルは変えない。コミットしない
