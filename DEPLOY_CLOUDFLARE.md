# ☁️ Cloudflare Pagesデプロイ手順

ボウリングスコア計算アプリをCloudflare Pagesにデプロイする方法

## 🌟 Cloudflare Pagesの特徴

- ✅ **完全無料** - 無制限のリクエスト、帯域無制限
- ✅ **超高速CDN** - 世界中に275+のエッジロケーション
- ✅ **自動SSL** - 無料SSL証明書
- ✅ **Git連携** - GitHubと自動同期
- ✅ **プレビューデプロイ** - PR/ブランチごとにプレビューURL
- ✅ **エッジコンピューティング** - Cloudflare Workers統合可能

## 📋 前提条件

- [x] Gitリポジトリが作成されている
- [x] Cloudflareアカウントを持っている（無料）
- [x] アプリがローカルでビルド可能

## 🚀 デプロイ手順

### Step 1: Cloudflareアカウントにログイン

1. https://dash.cloudflare.com にアクセス
2. アカウント作成 or ログイン（無料）

### Step 2: Cloudflare Pagesを開く

1. ダッシュボード左メニューから「Workers & Pages」を選択
2. 「Create application」をクリック
3. 「Pages」タブを選択
4. 「Connect to Git」をクリック

### Step 3: GitHubリポジトリを接続

1. 「Connect GitHub」をクリック
2. Cloudflareにリポジトリアクセスを許可
3. リポジトリ一覧から `bowling-score-tracker` を選択
4. 「Begin setup」をクリック

### Step 4: ビルド設定

以下の設定を入力：

```
Project name: bowling-score-tracker
Production branch: main
```

**Build settings:**
```
Framework preset: Next.js
Build command: npm run build
Build output directory: out
```

**環境変数（必要な場合）:**
```
NODE_VERSION = 18
```

### Step 5: デプロイ実行

1. 「Save and Deploy」をクリック
2. 初回ビルド開始（2-3分程度）
3. デプロイ完了！🎉

---

## 🔧 Cloudflare専用設定ファイル

プロジェクトルートに `_headers` ファイルを作成（既に作成済み）：

### public/_headers

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/favicon.ico
  Cache-Control: public, max-age=86400
```

### public/_redirects

```
/*    /index.html   200
```

---

## 🌐 カスタムドメインの設定

### オプション1: Cloudflare管理のドメインを使う場合

1. Cloudflare Pagesダッシュボードを開く
2. プロジェクトを選択
3. 「Custom domains」タブ
4. 「Set up a custom domain」をクリック
5. ドメイン名を入力（例: `bowling-score.app`）
6. 自動的にDNSレコードが設定される

### オプション2: 外部ドメインを使う場合

#### Cloudflareにドメインを追加:
1. ダッシュボード → 「Websites」
2. 「Add a site」
3. ドメイン名を入力
4. 無料プランを選択
5. ネームサーバーを変更（ドメインレジストラで設定）

#### Pagesに接続:
1. Pagesプロジェクト → 「Custom domains」
2. 「Set up a custom domain」
3. ドメインを入力
4. CNAMEレコードが自動設定される

---

## 🔄 自動デプロイ

### 本番環境（Production）
```bash
# mainブランチにプッシュすると自動デプロイ
git add .
git commit -m "Update: 新機能"
git push origin main
```

### プレビュー環境（Preview）
```bash
# 別ブランチにプッシュするとプレビューURLが生成される
git checkout -b feature/new-feature
git add .
git commit -m "Add: 新機能のテスト"
git push origin feature/new-feature
```

→ 自動的に `https://feature-new-feature.bowling-score-tracker.pages.dev` が生成される

---

## ⚡ Cloudflare Workersとの統合（応用編）

### Workers で API を追加

プロジェクトルートに `functions` ディレクトリを作成すると、自動的にCloudflare Workersとして動作します。

#### functions/api/hello.ts
```typescript
export async function onRequest(context: any) {
  return new Response(JSON.stringify({ message: "Hello from Cloudflare Workers!" }), {
    headers: {
      "content-type": "application/json;charset=UTF-8",
    },
  });
}
```

アクセス: `https://your-site.pages.dev/api/hello`

### 認証機能の追加例

#### functions/api/auth.ts
```typescript
export async function onRequestPost(context: any) {
  const { request } = context;
  const body = await request.json();

  // 認証ロジック
  if (body.password === "secret") {
    return new Response(JSON.stringify({ success: true }), {
      headers: { "content-type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ success: false }), {
    status: 401,
    headers: { "content-type": "application/json" },
  });
}
```

---

## 📊 Cloudflare Analytics

### アクセス解析を有効化

1. Pagesプロジェクト → 「Analytics」タブ
2. Web Analyticsが自動的に有効
3. 以下の情報が確認可能：
   - ページビュー
   - 訪問者数
   - 国別アクセス
   - ブラウザ/OS統計
   - ページパフォーマンス

### プライバシー重視
- Cookieを使用しない
- 個人を特定しない
- GDPR準拠

---

## 🛡️ セキュリティ機能

### 1. DDoS保護
- 自動的に有効
- 無料プランでも無制限

### 2. Bot保護
- Cloudflare Bot Management（有料）
- Challenge Page設定（無料でも可能）

### 3. WAF（Web Application Firewall）
設定方法:
1. Cloudflare Dashboard → Security → WAF
2. ルールを追加
3. 特定の国をブロック、など

### 4. Rate Limiting
Cloudflare Workersで実装:

```typescript
// functions/_middleware.ts
export async function onRequest(context: any) {
  const clientIP = context.request.headers.get('CF-Connecting-IP');

  // Rate limitingロジック
  // KVストアを使って実装可能

  return await context.next();
}
```

---

## 🚀 パフォーマンス最適化

### 1. Auto Minify（自動圧縮）
Cloudflare Dashboard → Speed → Optimization
- HTML, CSS, JavaScript を自動圧縮

### 2. Brotli圧縮
- 自動的に有効
- gzipより高圧縮率

### 3. Rocket Loader
- JavaScriptの非同期読み込み
- ページ読み込み速度向上

### 4. Image Optimization
Cloudflare Imagesを使用（有料）：
```html
<img src="https://imagedelivery.net/ACCOUNT_HASH/IMAGE_ID/public" />
```

### 5. Argo Smart Routing（有料）
- さらに高速化
- 月$5～

---

## 💰 料金プラン比較

### Free Plan（無料）
- ✅ 無制限のリクエスト
- ✅ 無制限の帯域
- ✅ 500ビルド/月
- ✅ 同時ビルド: 1
- ✅ 無料SSL
- ✅ DDoS保護

### Pro Plan（$20/月）
- ✅ Freeの全機能
- ✅ 5000ビルド/月
- ✅ 同時ビルド: 5
- ✅ 優先サポート

### Business Plan（$200/月）
- ✅ Proの全機能
- ✅ 20000ビルド/月
- ✅ 同時ビルド: 20
- ✅ 専用SSL

---

## 🔍 トラブルシューティング

### ビルドエラー: "Command not found"

**解決策:**
環境変数を確認：
```
NODE_VERSION = 18
```

### 404エラーが出る

**解決策:**
`public/_redirects` ファイルを確認：
```
/*    /index.html   200
```

### ビルドが遅い

**解決策1:** node_modulesのキャッシュ
Cloudflare Pages設定 → Build configuration → Build caching

**解決策2:** ビルドコマンドを最適化
```bash
npm ci --prefer-offline
npm run build
```

### カスタムドメインのSSLエラー

**解決策:**
1. DNS設定が正しいか確認
2. Cloudflare Proxyが有効（オレンジ雲マーク）
3. SSL/TLS設定を「Full」に変更

---

## 📈 モニタリング

### Cloudflare Logs（有料）
- リアルタイムログ
- HTTP/HTTPSリクエスト詳細
- エラーログ

### Webhooks通知
デプロイ成功/失敗時に通知：
1. Pages設定 → Notifications
2. Webhook URLを追加（Slack, Discordなど）

---

## 🌍 グローバルCDN

### エッジロケーション
Cloudflareは275+のデータセンター：
- 日本: 東京、大阪
- アジア: シンガポール、香港、ソウル、台北、など
- 世界中で高速配信

### キャッシュ設定
```
# public/_headers
/static/*
  Cache-Control: public, max-age=31536000, immutable

/api/*
  Cache-Control: no-cache
```

---

## 🔄 ロールバック

### 以前のデプロイに戻す
1. Pagesダッシュボード → Deployments
2. 戻したいデプロイを選択
3. 「Rollback to this deployment」をクリック

---

## 🆚 Netlify vs Cloudflare Pages

| 機能 | Netlify | Cloudflare Pages |
|------|---------|------------------|
| 料金 | 月300ビルド | 月500ビルド |
| 帯域 | 100GB/月 | **無制限** |
| ビルド時間 | 300分/月 | **無制限** |
| CDN | 高速 | **超高速（275+拠点）** |
| DDoS保護 | 基本 | **企業レベル** |
| Functions | Netlify Functions | **Cloudflare Workers** |
| Analytics | 有料 | **無料** |
| SSL | 無料 | 無料 |

---

## 🎯 おすすめの使い分け

### Cloudflare Pagesを選ぶべき場合：
- ✅ トラフィックが多い
- ✅ グローバルなユーザー
- ✅ セキュリティ重視
- ✅ 無料で無制限に使いたい
- ✅ Workers（サーバーレス）を活用したい

### Netlifyを選ぶべき場合：
- ✅ 小規模プロジェクト
- ✅ 簡単に始めたい
- ✅ フォーム機能が欲しい（Netlify Forms）
- ✅ A/Bテストがしたい（有料プラン）

---

## 📝 まとめ

Cloudflare Pagesは：
- 🚀 **超高速** - 世界最速級のCDN
- 💰 **完全無料** - 無制限のリクエスト・帯域
- 🛡️ **セキュア** - 企業レベルのDDoS保護
- ⚡ **拡張可能** - Workers統合でサーバーレス実装

このアプリのような静的サイトには最適です！

---

## 🔗 参考リンク

- [Cloudflare Pages公式ドキュメント](https://developers.cloudflare.com/pages/)
- [Cloudflare Workers](https://workers.cloudflare.com/)
- [Cloudflare Analytics](https://www.cloudflare.com/web-analytics/)
- [コミュニティフォーラム](https://community.cloudflare.com/)

問題が発生した場合は、Cloudflareのビルドログを確認してください！
