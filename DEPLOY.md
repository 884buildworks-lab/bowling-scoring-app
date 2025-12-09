# 🚀 Netlifyデプロイ手順

ボウリングスコア計算アプリをNetlifyにデプロイする方法

## 📋 前提条件

- [x] Gitリポジトリが作成されている
- [x] Netlifyアカウントを持っている（無料）
- [x] アプリがローカルでビルド可能

## 🔧 デプロイ準備

### 1. Gitリポジトリの初期化（未作成の場合）

```bash
# プロジェクトディレクトリで実行
git init
git add .
git commit -m "Initial commit: Bowling Score Tracker"
```

### 2. GitHubにリポジトリを作成してプッシュ

#### GitHub上での操作:
1. https://github.com にアクセス
2. 右上の「+」→「New repository」をクリック
3. リポジトリ名: `bowling-score-tracker`
4. Public または Private を選択
5. 「Create repository」をクリック

#### ローカルでの操作:
```bash
# GitHubのリモートリポジトリを追加
git remote add origin https://github.com/YOUR_USERNAME/bowling-score-tracker.git

# ブランチ名をmainに変更（必要な場合）
git branch -M main

# プッシュ
git push -u origin main
```

## 🌐 Netlifyへのデプロイ

### 方法1: Netlify UI（推奨・簡単）

#### Step 1: Netlifyにログイン
1. https://app.netlify.com にアクセス
2. GitHubアカウントでログイン

#### Step 2: 新しいサイトを作成
1. 「Add new site」→「Import an existing project」をクリック
2. 「Deploy with GitHub」を選択
3. リポジトリの一覧から `bowling-score-tracker` を選択

#### Step 3: ビルド設定を確認
以下の設定が自動で入力されているか確認：

```
Build command: npm run build
Publish directory: out
```

もし入力されていない場合は手動で入力してください。

#### Step 4: デプロイ
1. 「Deploy site」ボタンをクリック
2. 数分待つとデプロイ完了！

### 方法2: Netlify CLI

```bash
# Netlify CLIをグローバルインストール
npm install -g netlify-cli

# Netlifyにログイン
netlify login

# 初回デプロイ
netlify init

# プロンプトに従って選択:
# - Create & configure a new site
# - チーム選択
# - サイト名入力（例: bowling-score-tracker）
# - Build command: npm run build
# - Publish directory: out

# デプロイ実行
netlify deploy --prod
```

## ⚙️ ビルド設定の詳細

プロジェクトルートに `netlify.toml` が既に用意されています：

```toml
[build]
  command = "npm run build"
  publish = "out"

# SPAの場合、すべてのルートをindex.htmlにリダイレクト
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# セキュリティヘッダー設定
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"

# 静的アセットのキャッシュ設定
[[headers]]
  for = "/_next/static/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

## 🔄 自動デプロイの設定

Netlifyでは、GitHubにプッシュすると自動でデプロイされます：

```bash
# コードを修正
git add .
git commit -m "Update: 新機能を追加"
git push origin main

# 自動的にNetlifyがデプロイを開始！
```

## 🌍 カスタムドメインの設定

### Step 1: Netlifyダッシュボードで設定
1. サイトの「Domain settings」を開く
2. 「Add custom domain」をクリック
3. ドメイン名を入力（例: `bowling-score.app`）

### Step 2: DNSレコードを設定
ドメインレジストラ（お名前.com、ムームードメインなど）で以下を設定：

#### Aレコード（ルートドメイン用）
```
Type: A
Name: @
Value: 75.2.60.5
```

#### CNAMEレコード（wwwサブドメイン用）
```
Type: CNAME
Name: www
Value: YOUR-SITE.netlify.app
```

### Step 3: SSL証明書を有効化
1. Netlifyダッシュボードの「Domain settings」
2. 「HTTPS」セクション
3. 「Verify DNS configuration」をクリック
4. DNS設定が確認されたら「Provision certificate」をクリック
5. 数分でSSL証明書が発行される

## 🐛 トラブルシューティング

### ビルドエラーが出る場合

#### エラー: "Command failed with exit code 1"
```bash
# ローカルでビルドテストを実行
npm run build

# エラーが出た場合は修正してからプッシュ
```

#### エラー: "Out of memory"
Netlifyダッシュボード → Site settings → Build & deploy → Environment variables

以下を追加：
```
NODE_OPTIONS = --max_old_space_size=4096
```

### デプロイは成功するが404エラーが出る場合

`netlify.toml` のリダイレクト設定を確認：
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### ビルド時間を短縮したい場合

Netlifyダッシュボード → Site settings → Build & deploy → Build settings

「Cache node_modules」を有効化

## 📊 デプロイ後の確認事項

- [ ] サイトが正常に表示される
- [ ] ダークモードが動作する
- [ ] データの保存・読み込みが動作する
- [ ] スマホでも正常に表示される
- [ ] 統計計算が正常に動作する
- [ ] チーム機能が動作する

## 🔗 便利なコマンド

```bash
# デプロイステータスを確認
netlify status

# サイトをブラウザで開く
netlify open

# ビルドログを確認
netlify watch

# 環境変数を設定
netlify env:set KEY VALUE

# ローカルプレビュー（Netlify環境で）
netlify dev
```

## 📈 パフォーマンス最適化

### Netlifyの機能を活用

1. **Asset Optimization**
   - Site settings → Build & deploy → Post processing
   - CSS/JSの圧縮を有効化

2. **画像最適化**
   - Netlify Imagesを使用（有料プランのみ）

3. **プレレンダリング**
   - 既に静的エクスポートされているため最適化済み

## 🎉 完了！

デプロイが完了したら以下のURLでアクセスできます：

```
https://YOUR-SITE-NAME.netlify.app
```

カスタムドメインを設定した場合：
```
https://your-domain.com
```

---

## 📚 参考リンク

- [Netlify公式ドキュメント](https://docs.netlify.com/)
- [Next.js Netlifyデプロイガイド](https://nextjs.org/docs/deployment#netlify)
- [Netlifyサポート](https://answers.netlify.com/)

## 💡 Tips

- **無料プラン**: 月300ビルド分、100GB帯域まで無料
- **ビルド時間**: 通常1-3分程度
- **自動SSL**: Let's Encryptで無料SSL証明書が自動発行
- **プレビューデプロイ**: プルリクエストごとにプレビューURLが生成される

問題が発生した場合は、Netlifyのビルドログを確認してください！
