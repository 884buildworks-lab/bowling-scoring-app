# ⚡ クイックスタート - Netlifyデプロイ

最速でNetlifyにデプロイする方法（5分で完了）

## 🎯 3ステップでデプロイ

### Step 1: GitHubにプッシュ

```bash
# Gitリポジトリ初期化（初回のみ）
git init
git add .
git commit -m "Initial commit"

# GitHubリポジトリを作成後
git remote add origin https://github.com/YOUR_USERNAME/bowling-score-tracker.git
git branch -M main
git push -u origin main
```

### Step 2: Netlifyに接続

1. https://app.netlify.com にアクセス
2. 「Add new site」→「Import an existing project」
3. 「Deploy with GitHub」を選択
4. リポジトリ `bowling-score-tracker` を選択

### Step 3: ビルド設定

以下を確認（自動入力されているはず）：
- **Build command**: `npm run build`
- **Publish directory**: `out`

「Deploy site」をクリック → 完了！🎉

---

## 🌐 デプロイ後のURL

```
https://YOUR-SITE-NAME.netlify.app
```

## 🔄 更新方法

```bash
# コード修正後
git add .
git commit -m "Update: 説明"
git push

# 自動的にデプロイされます！
```

---

詳細な手順は [DEPLOY.md](./DEPLOY.md) を参照してください。
