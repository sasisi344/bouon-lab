# マイク用フィルターのカード2か所 監査記録

- 日付: 2027-01-02 ／ 監査: CC（hq のセッション。執筆も CC）
- 対象: `diy/gamer-acoustic-placement`・`diy/diy-vocal-soundproof-mask`（2本）
- 指示書: なし（CC 本体が執筆。案は `hq/.workspace/affiliate/2027-01-02-bl-card-4pages.md`）
- 読み方: 全文 2本

## 判定

**公開可**（足した行に矛盾・未確認の事実なし）

| 記事 | 判定 | ひとこと |
|---|---|---|
| `gamer-acoustic-placement` | 公開可 | 「賃貸で壁を傷つけずに設置する方法」の末尾に、貼らない選択肢として3文とカード |
| `diy-vocal-soundproof-mask` | 公開可 | 「組み立てる順番」の図の後に、既製品として4文とカード。密閉の注意より後ろ |

## 機械チェック

- admin-lint: ERROR 0・WARN 2（lastmod。title・見出し・事実の更新がないので変えない）。全文の検査で、既存の段落の長さの WARN 1（174行。今回は触らない）
- change-summary: 実行なし（差分は追加だけ。frontmatter・H2 の変更なしを git diff で確認）
- ビルド: 成功。内部リンクのチェック OK

## ファクトチェック

| 記事 | 主張 | 出典 | 確認日 | 結果 |
|---|---|---|---|---|
| mask | 5枚のパネルで囲う形 | `src/data/affiliates.ts` の `reflection-filter` | 登録時 | 一致 |
| 両方 | 減らすのは録音に入る反響で、声漏れは変わらない | 同記事の sE Electronics の説明、`creator/mic-soundproof-cover` | 2026-11-08 | 一致 |
| 両方 | 在庫あり（7,980円・星4.3・377件）。記事には書いていない | ユーザーが Amazon で確認 | 2027-01-02 | 確認済み |

## 守られなかった決まり

なし

## 直したこと（CC）

1. 2本とも、カードで節が終わっていたので、次の節へつなぐ1文を足した
