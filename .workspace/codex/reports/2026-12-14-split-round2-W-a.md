# 報告書 長文の分解 第2弾・第1波 W-a（2026-12-14）

- 書き手: CC サブエージェント（Sonnet 5.5）
- 対象: ホームシアターの親と子 T1・T2

## やったこと
- 新規 T1 `soundproof-room/basement-soundproof-room-home-theater`（本文 約2,900字）。親の地下室の節の事実を移し、冒頭2文で「地下室は防音に向く／浸水に弱い」に答える形に組み直した
- 新規 T2 `soundproof-room/projector-speaker-soundproof-room-layout`（本文 約2,700字）。スクリーン表・5ch・天井スピーカー・配線・機材費・定在波と座る位置（親の事実のみ）
- 親 `soundproof-room/home-theater-soundproof-room`: プロジェクター・5ch の節と地下室の節を1段落＋子へのリンクに。FAQ の「プロジェクターは置けますか？」は子へ送る1行に。title・description は変えず、lastmod 2026-12-14。本文は約5,350字（旧 約8,300字の見込み）。CRLF 維持
- 子の frontmatter に image は付けていない（カバーは検収後に Codex）。research は付けていない（親の根拠は status: legacy の knowledge しかなく、「事実の表」の行がないため）

## 確認
- admin-lint: 3本とも ERROR 0。WARN 1 件は親の「私」が0箇所（元の記事も「筆者」表記で私は0。下の止めた箇所3参照）
- `pnpm run check:links`: 1件失敗。`door-type-swing-or-sliding` L179 の `/ja/soundproof-room/window-glass-selection/`（W-c の担当ファイル。私の3本のリンクは通っている）
- ビルド未実行。リンク先は interlink-postlist で実在を確認（outdoor-detached・building-fire-law・notice-outside・unit-soundproof-room-guide・soundproof-booth-cable-management・bass-trap・ventilation-fan・large-size・custom-home layout・reform-cost）

## 画像計画
- T2 に `fig-01`（svg-diagram）を1つ置いた（工事前後の内寸差とスクリーン・スピーカー余白。数値は本文の表と同じ）。ほか AI 画像なし
- カバー（T1・T2）は検収後に Codex

## 止めた箇所（3件）
1. T1: 「賃貸 地下室 防音」「地下室の湿気・換気・浸水の公的な確認先」「地階の遮音が有利な根拠の出典」（§D 未確認1〜3）は元の記事・材料にないため書いていない。地下の湿気は「この記事では確かめられていない」と1文で明記
2. T1: 地下室の坪単価（100万〜150万円）と防音工事の単価は、親の記述どおり（出典は「住宅情報サイト」「施工会社」のまま。具体名・確認日が親にない）。CC が確かめる
3. 親の地下室の節にあった筆者の語り（子どものころから地下室にあこがれ、台風・雷から逃げ込む場所がほしい）は、`author-experience.md` に記録がなく出どころが確かめられないため、子に移さず、親からも外した。記録があるなら、子に戻す箇所は導入の後

## 改善提案
- T1 は「賃貸 地下室 防音」に答える事実がない。需要が出たら調べる係で賃貸の地下の扱いを足す
- 親の description に「地下室シアターの浸水リスク」が残っている。title と同様に変えていないが、親の節が短くなったので、CC が description を見直すか判断
- 親の「私」が0になった。1〜2か所の「私なら」を足すなら CC が決める

## 差し戻し対応（校正・照合）
- 校正: 親の定在波・機材費の表・換気3項目を1段落＋子へのリンクに。子へのリンク文言を疑問の名前に（FAQ 含む）。作業の言葉は本文になし
- 照合: T1 の工事費・坪単価・Dr-65・京大の水深・52条3項・「125Hz〜4kHz」を外し、費用は money の2記事へのリンク、容積率・浸水の深さは「自治体と設計者に確かめる」に。T2 の残響時間・機材費・各辺15〜20cm を外し考え方だけ残した。CO2 のリンクを `soundproof-room-oxygen-co2` に（親も同じ）。親の坪単価・機材費表・まとめの数字・Dr-65 も同じ扱い
- 親に「私なら」を2か所足した（L2）。親は旧メモ由来の残響時間の表を外した
- admin-lint 3本 ERROR 0・WARN 0（T1 追記後に再実行）、check:links OK
