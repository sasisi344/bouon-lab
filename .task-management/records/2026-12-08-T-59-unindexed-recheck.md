# T-59 未登録34本の再検査と判定

- 完了日: 2026-12-08
- 種別: 効果測定
- テーマ: インデックス, 未登録, 統合, 作り直し, noindex, URL検査
- 対象: T-47 の判定表の34本（待つ16・作り直し4・noindex 4・統合10）
- 起票元: 分析:2026-11（T-47 の再判定）、inbox:I-59・I-61〜I-63

## 何をしたか

- 12/05 の m11（HQ の分析 §4「T-59」・§6.1）で、11月の GSC 表示と URL 検査（API）から34本を再判定した。表示があれば登録済みと読む（m10 の知見）
- 表示も登録もなかった記事の決め直しは、12/05 にユーザーが Notion のメモで決め、12/07 に承認した（inbox I-61〜I-63）。`noise-regulation-update-2025` は T-76 で作り直す（I-59）
- 2026-12-08: 決定を task.md に起票した（T-111〜T-113）。統合先の候補を記事の中身で確かめ、I-63 の統合先を `knowledge/absorption-vs-soundproofing-materials` に決めた（下の理由）。T-76 の待ちを外した

## 判定（34本）

| 群 | 記事 | 12/05 時点 | 判定・次 |
|---|---|---|---|
| 待つ 13本 | `budget-soundproof-booth-comparison`・`proofroom-aircondition-select`・`chiba-soundproof-rental-guide`・`outdoor-soundproof-curtain-market-guide`・`future-ssi-silent-speech-interface-revolution`・`soundproof-performance-drum`・`soundproof-room-buyback-guide`・`one-room-streaming-soundproof`・`fukuoka-soundproof-rental-guide`・`nagoya-soundproof-rental-guide`・`hamamatsu-soundproof-rental-guide`・`soundproof-rental-cost-performance-guide`・`assembly-type-comparison` | 11月に表示あり（m11 は「16本中13本」と数だけ。記事名は表示なしの3本を除いて当てた） | 登録とみて終了 |
| 待つ | `knowledge/noise-regulation-update-2025` | クロール済み未登録（11/25） | 作り直し → T-76（I-59） |
| 待つ | `diy/diy-soundproof-room-failures-solutions` | クロール済み未登録（11/29） | 統合して301 → T-113（I-63） |
| 待つ | `creator/singer-instrumentalist-stream-soundproof` | クロール済み未登録（11/25） | noindex にせず作り直し（slug は変えない）→ T-112（I-62） |
| 作り直し | `soundproof-room/bouon-osusume-hikaku` | 11月 6表示・13.0位 | 登録とみて終了。T-111 の統合先 |
| 作り直し | `soundproof-room/kawai-nasal-soundproof-room-guide` | 11月 23表示・14.3位・1クリック | 登録とみて終了 |
| 作り直し | `soundproof-room/shimamura-music-soundproof-room-guide` | クロール済み未登録（11/26。T-58 の変更後に読まれた） | 統合して301 → T-111（I-61） |
| 作り直し | `money/streamer-tax-strategy` | クロール済み未登録（08/06。T-58 の変更をまだ読まれていない） | 12/05 にユーザーが登録をリクエスト（I-64）。登録の確認は m12（HQ） |
| noindex | `global-soundproof-market-trends`・`soundproof-market-esg-trend`・`child-rearing-soundproof-pillar` | noindex 済み・索引にない | 終了 |
| noindex | `neighborhood-noise-seasonal-pattern-statistics` | — | noindex にせずリライト → T-63（11/11 ユーザー判断） |
| 統合 | T-56 の3本（窓の補助金・ノイキャン・だんぼっちの床） | 301 済み・索引にない | 終了 |
| 統合 | T-57 の6本（だんぼっちの設計図・HSP カーテン・広島・札幌・神戸・テレワーク） | 12/07 に301 | 統合先の申請と効果測定は HQ（I-66） |
| 統合 | `noise-complaint-landlord-negotiation-guide` | 登録済み（11/25） | 統合しない（11/24 ユーザー決定）。終了 |

I-63 の統合先: 統合元の中心（遮音と吸音の違い・吸音材だけを重ねる失敗・音響短絡）は、`absorption-vs-soundproofing-materials` の H2「吸音率が高くても、音漏れが減るとは限らない」「遮音材は重さだけでなく、壁や隙間とセット」「施工の順番」がすでに答えている。統合先は登録済み（12/05 の URL 検査、canonical 一致）で、11月は Bing 259表示・9クリック。`diy/diy-wall-soundproofing-room-guide` は未登録なので外した。`diy-soundproofing-tips` は隙間の節が重なるが、題が「コツ」で統合元の検索語（遮音と吸音）から遠い。`sound-absorbing-material-recommend` は商品選びの記事で役割が違う

## 使ったデータ・資料

- HQ の分析 `hq/.workspace/seo/analysis/2026-11-bouon-lab-m11.md` §4「T-59」・§6.1・§7
- URL 検査: `hq/.local/access-data/bouon-lab/api/2026-12-05-t39-url-inspect/`（この記録を書いたセッションは読めていない。数値は分析の表から）
- 判定表: `.workspace/projects/rewrite-priority/2026-11-06-t47-unindexed-decisions.md`
- 統合先の事前照合: Notion「hq 毎朝のタスク」12/08 の行（本番 GET・GSC・Bing・GA4 の数値はその行から）

## 結果

- 34本のうち、登録とみて終了 15本（待つ13・作り直し2）、そのほか終了 7本（noindex 3・T-56 の統合元3・統合しないと決めた登録済み1）、施策が残る 12本（T-111〜T-113・T-76・T-63・streamer-tax の登録確認・T-57 の6本の確認）
- 判定のルール「m11 でも未登録で再クロールされて外れた記事は決め直す」に当たったのは4本（noise-regulation・diy-failures・singer・shimamura）。T-58 の作り直しは4本中2本が登録された

## 次に使える知見

- 「作り直し」でタイトルだけ変えた記事（shimamura）は、読み直されても登録されなかった。指名語で需要が小さい記事は、作り直しより比較の柱へ統合するほうが早い
- 表示がないことと未登録は同じではない。決め直しの前に URL 検査で前回クロールを見る（streamer-tax は 8/06 から読まれておらず、作り直しの評価がまだ出ていなかった）
- 統合元を指す旧URLの転送は、統合のときに統合先へ付け替える（二重301を作らない）
