# 報告書 2026-12-15 長文の分解 第2弾・第2波 W-g（compact-booth の子 K1）

- 書き手: CC サブエージェント（Sonnet 5.5）

## やったこと

| 記事 | 内容 | 字数（空白除く・URL含む概算） |
|---|---|---|
| 新規 `soundproof-room/streaming-gaming-booth-size`（K1。title「配信・ゲーム用の防音室は何畳？机とPCを入れる内寸の測り方」） | 親の H2「配信・ゲーム・ボイスチャットに必要な広さ」を移し、冒頭2文で「声だけ0.8畳／机とPCは1.2畳から」に答える形に組み直し。親の内寸・机の足し算・CO2・熱・扉開口・価格差の事実を持ち込んだ。FAQ 3問。frontmatter は date/lastmod 2026-12-15、image なし、research は親と同じ C12,C14 | 約4,500（本文の地の文だけなら約3,500） |
| 親 `compact-booth-under-1-5-tatami` | lastmod 2026-12-15（title は変えない）。配信の H2 を4文＋子へのリンクに縮小。早見表の「後述」を子へのリンクに。CO2 の H3 を2文＋oxygen-co2 へのリンクに。新品・中古・レンタルの H2 を段落＋既存へのリンクに縮小 | 実測 5,073字 → 約4,000字台（計測方法が違うため実測値は CC が再計測） |

## 送った節と送り先

| 親の節 | 送り先 | 送り先に同じ答えがあるか |
|---|---|---|
| CO2（0.8・1.2・1.5畳の約63%到達 6・9・12分、約1,400ppm） | `soundproof-room-oxygen-co2` | ある（L127-135）。親は2文＋リンク |
| 新品・中古・レンタル | `money/soundproof-room-rental-cost`・`used-soundproof-room-buying-guide`・`soundproof-room-buy-rent-sell-guide` | レンタル月額・15か月総額・「お試しではない」はある。**新品の販売店合計（868,500円・860,530円）はどこにもない**ので、親に1文で残した |

## 送らず親に残した節（止めた箇所）

1. **熱・搬入と重量・圧迫感は送らず親に残した（3節）**。送り先に同じ答えがなかったため。
   - 熱: `budget-soundproof-booth-comparison` に「音レントのエアコン付きは1.2・1.5・2.0畳、0.8畳なし」がない
   - 搬入・重量: `apartment-weight-limit-500kg` に 1.2・1.5畳の面圧、ドア開口564×1,758mm、65cm、4.5畳・天井2m20・60cm がない。`bouon-setti-checkpoint` も同様
   - 圧迫感: `cramped-booth-gaming-chair-health` に内高・閉所の記述がない。送り先への加筆は指示書の対象外なので、CC が加筆するか親に残すかを決める
2. 親の `lastmod` の変更と、子の title の「何畳？」の言い方は、指示書の表の仮 title どおり。
3. K1 は親の約600字から組み直したため、足りない分は同サイトの記事（OTODASU の内寸・デスク幅80〜100cm・134cm、配信者の事例の「机は組立途中で入れた」）の記述を、出典のリンクつきで使った。knowledge の新しい ID は足していない。この使い方でよいか CC が確かめる。
4. 台帳に「小型防音室」「配信 防音室 広さ」の行がない（計画どおり CC が足す）。

## 確認

- admin-lint: 子 ERROR 0・WARN 0。親 ERROR 0・WARN 1（一人称「私」0箇所。元から0で、親に私を足していない）
- `pnpm run check:links`: OK（記事 286 本）
- ビルド未実行。リンク先の実在は check:links で確認。親・子のリンクは相互に張った（親→子は早見表と配信の節、子→親は導入とまとめ）
- 改行コード: 親は元 LF のまま

## 画像計画

- 子 `fig-01`（svg-diagram、内寸の表の後）: 0.8畳・1.2畳の内寸に机（1,200×600mm）を置いた平面図。数値は本文の足し算（884−600＝284mm、1,325−600＝725mm）と一致。マーカーは本文に置いてある
- カバー（image）は未設定。検収後に Codex

## 改善提案

- 熱・搬入・圧迫感を送るなら、`budget-soundproof-booth-comparison`・`apartment-weight-limit-500kg`・`cramped-booth-gaming-chair-health` に、親の該当の数字を足してから親を縮める
- 子の兄弟として `creator/yamaha-kawai-soundproof-room-streamer` から子へのリンクを足す（CC の作業）
