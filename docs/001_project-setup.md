# 001: プロジェクトセットアップと基本構成

## 概要
Next.js + TypeScript + Tailwind CSS を使用したプロジェクトの初期セットアップを行う。

## 対応フェーズ
フェーズ1（MVP）

## 技術スタック
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- 状態管理: React Context API または Zustand
- デプロイ: Netlify

## タスク

### Todo
- [ ] Next.jsプロジェクトの初期化
- [ ] TypeScript設定
- [ ] Tailwind CSS設定
- [ ] 基本的なディレクトリ構造の作成
- [ ] 型定義ファイル（types/index.ts）の作成
- [ ] 基本的なレイアウトコンポーネント（layout.tsx）の実装
- [ ] グローバルスタイル（globals.css）の設定
- [ ] Netlifyデプロイ設定（netlify.toml）の作成
- [ ] package.jsonに必要なスクリプトを追加
- [ ] 開発環境の動作確認

## ディレクトリ構成
```
bowling-score/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   ├── hooks/
│   ├── types/
│   │   └── index.ts
│   └── utils/
├── public/
├── docs/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── netlify.toml
```

## 型定義
```typescript
// src/types/index.ts

// プレイヤー
export interface Player {
  id: string;
  name: string;
  teamId: string | null;
  scores: number[];
}

// チーム
export interface Team {
  id: string;
  name: string;
  playerIds: string[];
}

// ルール設定
export interface RuleSettings {
  excludeHighest: number; // 除外する最高スコア数
  excludeLowest: number;  // 除外する最低スコア数
  applyToIndividual: boolean;
  applyToTeam: boolean;
}

// セッションデータ
export interface SessionData {
  players: Player[];
  teams: Team[];
  rules: RuleSettings;
  createdAt: string;
}
```

## Netlifyデプロイ設定
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

## 受け入れ基準
- [ ] `npm run dev` でローカル開発サーバーが起動する
- [ ] `npm run build` でビルドが成功する
- [ ] TypeScriptの型チェックがエラーなく通る
- [ ] Tailwind CSSのスタイルが適用される
- [ ] 基本的なレイアウトが表示される

## 関連チケット
- 次: #002 プレイヤー管理機能

## 備考
- スマホファーストのレスポンシブデザインを意識する
- 最小タップサイズ: 44x44px
- ボーリング場の暗い照明でも見やすいコントラストを考慮
