---
name: bouon-growth-ops
description: 高単価記事の収益導線設計（QUEST/PASONA/BEAF選定）、ビジュアル設計方針が必要なときに使う。SNSのルールは HQ の `hq/.workspace/sns/posting-rules.md`。
---

# BouonLab Growth Ops

## 収益導線

- 高単価記事では QUEST / PASONA / BEAF を用途に応じて使い分ける
- 防音賃貸は PASONA 寄り、防音室は QUEST 寄りで構成する
- 誇大表現を避け、根拠値・注意点・代替案をセットで提示する

## ビジュアル設計

- 装飾画像より「理解を短縮する図」を優先する
- 比較は表だけに依存せず、図解（マトリクス/フロー）化を検討する
- 文量の多い記事では、比較・判断・確認項目を「ポケットに入れておくメモ画像」1枚にまとめる（作り方・デザイン仕様は `bouon-memo-image` skillを参照）
- 画像生成プロンプトは英語、画像内テキストは必要に応じて日本語を使う（詳細は `bouon-writing` skillの`references/cover-image-fallback.md`）
- 生成画像は原則 `.png`、`image: ./cover.png` を標準運用とする

## SNS運用

Threads は @sasisi344 から出す（旧 @bouonlab は削除済み。2026-12-17〜）。原稿の作成・受け渡しは HQ。ルールは `hq/.workspace/sns/posting-rules.md` が最優先。過去のネタは `.workspace/_sns-post/archive/topic-index.md` で重複を確かめる。
