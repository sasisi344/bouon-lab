# draft-custom-home-deploy 注文住宅の防音記事5本 公開報告

- 指示書はユーザー依頼「mainに統合してコミットpushまで。デプロイ完了を見届けて。」
- 状態は完了。コミット `07681a41ca0d570679bb94faec2d5876736449eb` を `main` にpushし、ローカルの `main` も同コミットに更新した。
- 作業ブランチの別件差分を保つため、`origin/main` を基点にした一時作業ツリーで、今回の5記事と画像・原本・報告書のみをコミットした。push後に一時作業ツリーを片付けた。公開する5記事は `draft: false` に切り替えた。

## 確認

- `admin-lint` は5件で ERROR 0、WARN 0。ローカルでのビルドは未実行。ユーザーによるdev確認済み。
- GitHub Actionsの [Deploy Bouon Lab](https://github.com/sasisi344/bouon-lab/actions/runs/45915473675) は成功。AstroのビルドとFTP転送が完了した。
- 本番では5記事すべてのタイトルと図解のaltを確認した。記事本文・カバー・図解の計15件がHTTP 200。

| 記事 | 本文 | カバー | 図解 |
| --- | --- | --- | --- |
| [一戸建てのカラオケルーム](https://bouon-lab.com/ja/soundproof-room/new-build-karaoke-room/) | 200 | 200 | 200 |
| [道路沿いの注文住宅の寝室](https://bouon-lab.com/ja/soundproof-room/roadside-custom-home-bedroom-noise/) | 200 | 200 | 200 |
| [注文住宅の書斎の防音](https://bouon-lab.com/ja/soundproof-room/custom-home-study-soundproofing/) | 200 | 200 | 200 |
| [新築のピアノ室の階選び](https://bouon-lab.com/ja/soundproof-room/new-build-piano-room-floor-selection/) | 200 | 200 | 200 |
| [注文住宅の防音室の見積もり比較](https://bouon-lab.com/ja/soundproof-room/custom-home-soundproof-room-quote-check/) | 200 | 200 | 200 |
