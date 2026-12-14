# T-123 12/14 公開後の小さな直し（家賃・待機者・回線と電源の数字）

- 完了日: 2026-12-14
- 種別: 施策
- テーマ: 事実の修正, 出典, 家賃, 防音賃貸, 配信
- 対象: soundproof-rental/soundproof-rental-cost-performance-guide、local/tokyo-soundproof-rental-summary・saitama・kanagawa・chiba の防音賃貸ガイド、creator/streamer-rental-selection-guide、business/japan-bouonproof-marketnextasia（公開 `4bfc966`）
- 起票元: T-111・T-112 の照合（2026-12-14）

## 何をしたか

- 待機者 13,000人（出典なし）→ MUSISION の空き待ち登録 12,000名超（2026年1月、共同発表）
- コスパ記事: 中央値「10.3万円」は同じ26行から計算し直すと10.05万円 → title・description・本文を「約10万円」、平均を約10.73万円に。10.3万円は23区北部・西部の物件だけの値と明記。通勤の実質月額の例の数字を外し、計算の方法として残した。title の「通勤込みの実質コスト」→「通勤も含めて比べる方法」
- 上乗せ率の表は、同じ基準で比べられる2組（下北沢・世田谷赤堤）だけに。「郊外でも下がらない」「+17〜+100%」を消した。野方・西台の上限／下限の取り違え、笹塚 14.7→14.5万円を直した
- 埼玉・神奈川・千葉: 出典も時点もない相場の数字を外し、ミュージションの棟がある市は公式のレンジと確認日に。グレード別の家賃の行も外した。description の「完全ガイド」→「ガイド」
- 配信者向け賃貸: 15A はコンセント1つ（回路は一般に20A）、上りの目安を Elgato の案内に寄せるなど10行を出典つきに

## 使ったデータ・資料

- 照合: `.workspace/harness/check/2026-12-14-T-123-sources.md`、校正 `.workspace/harness/proof/2026-12-14-T-123.md`、報告 `.workspace/codex/reports/2026-12-14-T-123.md`
- knowledge: `data/musision-rent-props-2026-12.md`、`data/streamer-rental-line-power-basis.md`

## 結果

admin-lint 7本 ERROR 0、ビルド・内部リンクのチェック OK、deploy 成功。title の変わったコスパ記事は HQ H-88（12/28）の対象に含めて見る。

## 次に使える知見

- 地域ガイドの相場表は、出典も時点もない数字が残りやすい。表を作るときは公式の掲載ページか SUUMO の市区町村のページを出典にし、確認日を書く
- 「神奈川・千葉 9.8万円」は旧集計（6棟分）から再計算できず「—」にした。集計し直すなら 2026-12 の公式で取り直す
- 未確認（Twitch 公式ヘルプ、NITE・総務省の PDF、内線規程の原文、NTT西日本の VDSL 表記）は断定しない言い方にしてある
