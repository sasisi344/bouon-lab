# Koplus 個室ブースブランド登録報告

- 指示書: チャットで指定された「KOLO」から「Koplus」へのブランド更新の下書き
- 状態: 完了

## やったこと

- `.workspace/.data-set/05_商品/research-2026-10-07-private-booth.md` §2-5にKoplusの国内取扱、ブランド名の統一日、KOLOシリーズの位置づけ、防音性能の発表内容を登録。既存の比較表のKOLO行から参照できるようにした。
- `.workspace/.data-set/CLAUDE.md` §3と§4に参照先を掲載。

## 確認

- 指定の下書きにある関家具の発表と、Koplus国内公式サイト・KOLO製品ページを照合した。
- `dataset_tool.py find Koplus` で登録箇所を確認。`dataset_tool.py check` は作業前と同じ差分（未索引のCSV 8件と、`.task-management/task.md` の参照1件）。
- `admin-lint.mjs --site bouon-lab --files` で調査ファイルと索引を検査。変更前後ともERROR 34件、WARN 3件で、新規指摘0件。既存の太字記法に関するERRORは調査ファイルの7、20、28、45、52、53、64、70、104、109、111、112、116、117、118、123、138、142、143、145行と、索引の3、7、8、9、10、11、55、148、194〜199行。
- 改行形式を保持。`git -c core.whitespace=cr-at-eol diff --check` で差分を確認。ビルド未実行。

## 止めた箇所（CC の判断が要るもの）

- 国内の現行価格、購入・レンタル条件、配送・設置対応エリア、機種別のISO 23351-1測定値は未確認として記録した。
