# 防音Lab inbox

問題点・気づき・hq からの修正依頼を1行で書く。誰でも雑に書いてよい。作業を始めたセッションは「未処置」から処理する。未処置のまま2週間たった行は、必ず起票か見送りにする。処置済みの行は消す（起票したものは task.md、経緯は records と git に残る）。最終整理: 2026-11-26（I-30・H-55・T-70 の公開に合わせて I-29〜I-43・I-46 を records T-70・T-93 と T-77・T-85・T-88・T-89・T-95〜T-97 へ）。

処置: `→ T-NN`／`→ hq:H-NN`／`見送り: 理由`／`未処置`

| ID | 日付 | 書いた人 | 内容（1〜2行） | 処置 |
|---|---|---|---|---|
| I-21 | 11/11 | Claude | site-admin の admin-lint が、図解マーカー（MDX コメント）内の `alt:` 行を段落90字超の WARN に数える（T-62 で8件すべて誤検知。11/25 の T-82 でも1件）。`{/* IMAGE: ... */}` の中を除外する。ツールは hq のものなので、サイトでは直せない | → hq（起票の判断待ち） |
| I-47 | 11/26 | Codex | `assembly-type-comparison` の簡易型の製品に外部の出典がない（T-93 の B11 で採用できなかった）。公式の出典と測定条件を補う | 未処置 |
| I-48 | 11/26 | hq | 修正依頼: deploy の短縮（hq:H-56）の確認だけ。何も変えずに2回ビルドして `diff -rq dist` の件数を見る（直近の deploy は184件、追加・削除とも 1.27MB でハッシュ付きアセットの差し替えが中心か）。0件なら完了、差分があれば原因の部品と改修案を hq に返す（改修は承認が要る）。手順はレファレンス `namagomi-techo/.workspace/projects/build-speedup/reference.md` §2 | 未処置 |
| I-49 | 11/27 | hq | 修正依頼: data-set の調べものを `.workspace/.data-set/knowledge/<カテゴリ>/` へ移した（main `eb52a3d`、決まりは `knowledge/CLAUDE.md`）。作業中のブランチ `t65-new-articles-3` の未コミットの変更（`05_商品/research-2026-10-07-private-booth.md` の編集、`01_防音室/`・`02_防音賃貸/` の 11/27 の research 3本、`.data-set/CLAUDE.md`）は、main を取り込むときに knowledge 側へ置き直す（private-booth は `knowledge/products/`、事例は `knowledge/places/`、索引は `knowledge/index.md`） | 未処置 |
| I-54 | 12/05 | hq | 修正依頼: T-39（m11）の結果を task.md と records に写して閉じる。T-44・T-45 は **継続**（判定済み）、T-46 は基準を満たす（6本で1件）。T-53・T-59・T-67・T-84・T-94 は途中経過で m12 へ（予定日を 2027-01-05 に）。旧 W 項目と10月施策の判定は分析の §5。分析は `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md`（§3〜§5） | 未処置 |
| I-55 | 12/05 | hq | 修正依頼: T-45 の判定どおり、`soundproof-room/sound-reduction-simulation` の H2「結論」直後に足した1文を結論の後ろへ動かす（m11 で 9.5→30.0位、表示 10→2）。文の中身は変えない。根拠は `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §3 | 未処置 |
| I-56 | 12/05 | hq | 連絡: T-44・T-45 の判定が済んだ（継続）ので、T-43 バッチ4と、T-57 のうち T-44・T-45 を待っていた統合（`telework-soundproof-loan-strategy` ほか）は再開してよい。T-87（ハウスメーカー比較）も判定の待ちは解けた | 未処置 |
| I-57 | 12/05 | hq | 修正依頼: 10月施策の見直し候補4本を1本のタスクにまとめて起票する（タイトルの語順と記事の約束だけ見る。件数が小さいので急がない）: `home-private-booth-guide`（T-22、表示 3→4）、`electronic-piano-key-noise-vibration`（T-25 枝B、1→2）、`rental-caution-cello`（T-27、11→0）、`piano-room-guide`（T-24、79位）。あわせて T-16: 先進的窓リノベは 2026-12-31 締め切り、2027年度の発表が出たら `soundproof-subsidy-news-2025` を更新。根拠は `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §5 | 未処置 |
| I-58 | 12/05 | hq | 修正依頼: `soundproof-rental/musision-comprehensive-guide` が 11/01 から Google の登録から外れた（URL 検査 12/05: クロール済み - インデックス未登録、前回クロール 11/27）。10/19 公開の `soundproof-rental-brand-comparison`（ミュージション18回・登録済み）と重なったのが有力。ミュージションの記事を「家賃・審査」の個別の答えに寄せ、ブランド比較のミュージションの節は要点と個別記事へのリンクに絞って役割を分ける。`creator/streamer-rental-selection-guide`（同じく未登録、ミュージションの家賃表あり）の表は個別記事へのリンクにできるかも見る。直したら hq が登録のリクエストをユーザーに頼む。根拠は `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §6.1 | 未処置 |
| I-59 | 12/05 | hq | 連絡: T-59 の URL 検査（12/05）で `knowledge/noise-regulation-update-2025` は申請後の 11/25 に読まれて未登録のまま。T-76（「騒音規制法」に答える構成に直す）の待ちは解けたので始めてよい。Bing では 89表示・`affiliate_click` 2件（騒音計）があるので、カードの位置は変えない。根拠は `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §6.1 | 未処置 |
| I-60 | 12/05 | hq | 訂正（I-56）: サイトマップ213本の URL 検査（12/05）で登録は165本。`money/soundproof-room-loan-guide` が未登録なので、T-57 の `telework-soundproof-loan-strategy` → loan-guide の統合は止める（統合先を選び直すか両方を作り直すかを先に決める）。T-45 バッチ1の4本（loan-guide・`sound-reduction-simulation`・`wooden-apartment-soundproof-guide`・`soundproof-sheet-heavy-diy-tips`）も未登録なので、T-43 バッチ4は公開1か月後に対象の登録を確かめる条件を付ける。未登録46本の一覧は `hq/.local/access-data/bouon-lab/api/2026-12-05-t39-sitemap-inspect/inspect.csv`、要点は `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §6.2 | 未処置 |
