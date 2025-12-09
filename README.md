# 🎳 ボウリングスコア計算アプリ

無料で使えるオンラインボウリングスコア管理ツール | 個人・チーム戦対応

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)](https://tailwindcss.com/)

## 🚀 特徴

- **プレイヤー管理**: 最大20人のプレイヤーを管理
- **スコア入力**: 直感的なテーブル形式でのスコア入力
- **統計計算**: 平均、最高、最低、合計を自動計算
- **チーム機能**: チーム作成、統計、ランキング表示
- **ルール設定**: 最高・最低スコア除外機能
- **データ永続化**: ブラウザをリロードしてもデータ維持
- **レスポンシブ**: スマホからデスクトップまで対応
- **アクセシビリティ**: ARIA属性、キーボードナビゲーション対応

## 📦 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS v4 (Claymorphism Design)
- **状態管理**: React Context API
- **データ永続化**: sessionStorage
- **デプロイ**: Netlify / Vercel対応

## 🌟 新機能

- 🌙 **ダークモード完全対応** - 目に優しいダークテーマ
- 🎨 **クレイモーフィズムデザイン** - 柔らかく立体的なUI
- 📊 **統計分析機能** - 平均・最高・最低スコアを自動計算
- 🔄 **自動保存** - データ消失の心配なし
- 📱 **完全レスポンシブ** - スマホ・タブレット・PC対応

## 🔍 SEO対策

- ✅ メタタグ最適化（title, description, keywords）
- ✅ OGP（Open Graph Protocol）完全対応
- ✅ Twitter Card対応
- ✅ 構造化データ（JSON-LD Schema.org）実装
- ✅ robots.txt / sitemap.xml完備
- ✅ セマンティックHTML使用
- ✅ モバイルフレンドリー設計

## 🛠️ セットアップ

### 前提条件

- Node.js 18以上
- npm または yarn

### インストール

```bash
# リポジトリをクローン
git clone <repository-url>
cd bowling-score

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで http://localhost:3000 を開く

### ビルド

```bash
# 本番用ビルド（静的エクスポート）
npm run build

# ビルド結果は out/ ディレクトリに出力される
```

## 📱 使い方

### 1. 個人タブ

**プレイヤー管理**
- プレイヤーを追加（最大20人）
- 名前の編集・削除が可能

**スコア入力**
- 「ゲーム追加」で新しいゲームを開始
- 各セルをクリックしてスコアを入力（0-300）
- Enter キーで保存、Escape キーでキャンセル

**統計表示**
- 各プレイヤーの統計を自動計算
- 平均、最高、最低、合計、ゲーム数を表示

### 2. チームタブ

**チーム作成**
- チーム名を入力して作成
- チーム名の編集・削除が可能

**プレイヤー割り当て**
- 個人プレイヤーをチームに割り当て
- チームから外すことも可能

**チーム統計**
- チーム平均、合計、最高、最低を表示
- チーム間のランキング比較

### 3. 設定タブ

**ルール設定**
- 最高スコアを除外: 調子が良すぎた日を除外
- 最低スコアを除外: 調子が悪かった日を除外
- 個人統計/チーム統計への適用を個別に設定

**データリセット**
- スコアのみリセット（プレイヤー・チーム維持）
- チームのみリセット（プレイヤー・スコア維持）
- ルール設定リセット
- 全データリセット

## 🎨 デザイン

- **カラースキーム**: ボーリング場の暗い環境でも見やすい高コントラスト
- **タッチ操作**: 最小タップサイズ 44x44px
- **アニメーション**: スムーズなフェードイン、スライドアップ
- **レスポンシブ**: 320px〜1920pxまで対応

## 📁 プロジェクト構造

```
bowling-score/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # ルートレイアウト
│   ├── page.tsx           # メインページ
│   └── globals.css        # グローバルスタイル
├── components/            # Reactコンポーネント
│   ├── PlayerList.tsx     # プレイヤー管理
│   ├── ScoreInput.tsx     # スコア入力
│   ├── Statistics.tsx     # 統計表示
│   ├── TeamManager.tsx    # チーム管理
│   └── RuleSettings.tsx   # ルール設定
├── contexts/              # Context API
│   └── AppContext.tsx     # グローバル状態管理
├── types/                 # TypeScript型定義
│   └── index.ts
├── utils/                 # ユーティリティ関数
│   └── calculations.ts    # 統計計算ロジック
└── docs/                  # 開発ドキュメント
```

## 🚢 デプロイ

このプロジェクトは **Netlify** と **Cloudflare Pages** の両方に対応しています。

### 📋 デプロイ方法を選ぶ

- **🟢 初めてデプロイする**: [QUICKSTART.md](./QUICKSTART.md) - 5分で完了
- **🔵 Netlify**: [DEPLOY.md](./DEPLOY.md) - 詳細な手順
- **🟦 Cloudflare Pages**: [DEPLOY_CLOUDFLARE.md](./DEPLOY_CLOUDFLARE.md) - 無制限の帯域
- **🆚 どちらを選ぶ？**: [DEPLOY_COMPARISON.md](./DEPLOY_COMPARISON.md) - 比較表

### クイックスタート

#### Netlify（推奨・簡単）
```bash
# GitHubにプッシュ
git push origin main

# Netlifyでデプロイ
# 1. https://app.netlify.com
# 2. "Import from Git" → リポジトリ選択
# 3. Build: npm run build, Output: out
# 4. Deploy!
```

#### Cloudflare Pages（無制限・高速）
```bash
# GitHubにプッシュ
git push origin main

# Cloudflare Pagesでデプロイ
# 1. https://dash.cloudflare.com
# 2. Workers & Pages → Create
# 3. Connect GitHub → リポジトリ選択
# 4. Build: npm run build, Output: out
# 5. Deploy!
```

### ビルド設定

両プラットフォームで以下の設定を使用：
- **Build command**: `npm run build`
- **Publish directory**: `out`
- **Node version**: 18以上

## 📝 開発ドキュメント

- [要件定義書](./要件定義.md) - プロジェクト全体の要件
- [CLAUDE.md](./CLAUDE.md) - Claude Codeへの開発ガイド
- [開発チケット](./docs/README.md) - 機能別の実装チケット

## 🐛 既知の制約

- ログイン機能なし（誰でもアクセス可能）
- データはブラウザを閉じると消える（sessionStorage使用）
- 複数デバイス間でのデータ同期なし
- オフライン対応なし（初期版）

## 🔮 今後の拡張予定

- PWA対応（オフライン利用）
- データエクスポート（CSV, JSON）
- 過去セッションの閲覧（localStorage保存）
- スコアのグラフ表示
- ストライク・スペア率の分析
- フレームごとのスコア入力機能

## 🏷️ キーワード

ボウリング, スコア, 計算, 記録, 管理, アプリ, 無料, オンライン, チーム, 統計, bowling, score, tracker, calculator, sports, team, game, statistics

## 📄 ライセンス

MIT License

## 🤝 貢献

プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。

---

**開発完了**: 全10チケット実装完了 🎉
