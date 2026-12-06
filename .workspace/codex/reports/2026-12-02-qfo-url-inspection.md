# QFO完成稿とURL検査の引き継ぎ

2026-12-02。QFOの8記事を公開ページと照合した。先行5本に加え、今回の3本も改稿版を本番で確認した。[デプロイ実行結果](https://github.com/sasisi344/bouon-lab/actions/runs/46884403831)

| 記事 | 公開URL | 公開ページの更新日 | GSC保存一覧のクロール日 |
| --- | --- | --- | --- |
| 防音室とは？ | [公開URL](https://bouon-lab.com/ja/soundproof-room/bouon-osusume-hikaku/) | 2026-12-02 | 2026-11-08 |
| 防音室のWi-Fi | [公開URL](https://bouon-lab.com/ja/soundproof-room/wifi-connection-guide/) | 2026-12-02 | 2026-11-11 |
| 防音室の移設費用 | [公開URL](https://bouon-lab.com/ja/money/soundproof-room-moving/) | 2026-12-01 | 2026-11-11 |
| ワンタッチ防音壁 | [公開URL](https://bouon-lab.com/ja/soundproof-room/onetouch-soundproof-wall-review/) | 2026-12-01 | 2026-11-06 |
| マンションの楽器演奏時間 | [公開URL](https://bouon-lab.com/ja/knowledge/mansion-instrument-practice-time-rules/) | 2026-12-01 | 2026-11-08 |
| 防音工事の種類 | [公開URL](https://bouon-lab.com/ja/soundproof-room/construction-types-cost-comparison/) | 2026-12-02 | 2026-09-18 |
| 組み立て式防音室 | [公開URL](https://bouon-lab.com/ja/soundproof-room/assembly-type-comparison/) | 2026-12-02 | 2026-11-08 |
| 中古防音室の買い方 | [公開URL](https://bouon-lab.com/ja/money/used-soundproof-room-buying-guide/) | 2026-12-02 | 2026-10-27 |

8本はすべて、保存済みの `GSC登録済URL一覧.csv` に掲載されている。最新のURL検査は、読み取り用アカウントでHTTP 403。ブラウザー操作も起動時エラーで接続できなかった。再クロール依頼は未送信。

## 今回公開した3本の完成稿

- [防音工事の種類](../../../../.wt/bl-qfo-three-deploy-20261202/src/content/ja/soundproof-room/construction-types-cost-comparison/index.mdx)
- [組み立て式防音室](../../../../.wt/bl-qfo-three-deploy-20261202/src/content/ja/soundproof-room/assembly-type-comparison/index.mdx)
- [中古防音室の買い方](../../../../.wt/bl-qfo-three-deploy-20261202/src/content/ja/money/used-soundproof-room-buying-guide/index.mdx)

3本とも、本番で改稿本文と `dateModified`、カバー、OG画像を確認した。Search Consoleで現在のクロール日を確認し、改稿版の取得が必要なURLを選ぶ。[Google Search Centralの手順](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
