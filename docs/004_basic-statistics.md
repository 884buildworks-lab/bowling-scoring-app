# 004: 基本統計計算機能

## 概要
個人プレイヤーの基本統計（平均、最高、最低、合計、ゲーム数）を計算・表示する機能を実装する。

## 対応フェーズ
フェーズ1（MVP）

## 機能要件

### 個人統計
- **平均スコア**: 全ゲームの平均
- **最高スコア**: ゲーム中の最高点
- **最低スコア**: ゲーム中の最低点
- **総ゲーム数**: プレイしたゲーム数
- **合計スコア**: 全ゲームの合計

## タスク

### Todo
- [ ] 統計計算ユーティリティ関数の作成（utils/calculations.ts）
- [ ] Statisticsコンポーネントの作成
- [ ] 平均スコア計算ロジックの実装
- [ ] 最高スコア計算ロジックの実装
- [ ] 最低スコア計算ロジックの実装
- [ ] 合計スコア計算ロジックの実装
- [ ] ゲーム数カウントの実装
- [ ] 統計表示UIの実装
- [ ] 単体テストの作成（計算ロジック）
- [ ] 動作確認

## ユーティリティ関数設計
```typescript
// src/utils/calculations.ts

export interface PlayerStatistics {
  average: number;
  highest: number;
  lowest: number;
  total: number;
  gameCount: number;
}

/**
 * プレイヤーの基本統計を計算
 */
export function calculatePlayerStats(scores: number[]): PlayerStatistics {
  if (scores.length === 0) {
    return {
      average: 0,
      highest: 0,
      lowest: 0,
      total: 0,
      gameCount: 0,
    };
  }

  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = total / scores.length;
  const highest = Math.max(...scores);
  const lowest = Math.min(...scores);

  return {
    average: Math.round(average * 10) / 10, // 小数点1桁
    highest,
    lowest,
    total,
    gameCount: scores.length,
  };
}
```

## コンポーネント設計
```
components/
├── Statistics.tsx          // 統計表示メインコンポーネント
├── PlayerStats.tsx         // 個別プレイヤー統計
└── StatsCard.tsx          // 統計カード（共通UI）
```

## UI設計
```
┌─────────────────────────────┐
│  田中の統計                  │
├─────────────────────────────┤
│  平均: 136.7                │
│  最高: 150                  │
│  最低: 120                  │
│  合計: 410                  │
│  ゲーム数: 3                │
└─────────────────────────────┘
```

## テストケース
```typescript
describe('calculatePlayerStats', () => {
  test('正常なスコア配列', () => {
    const scores = [120, 150, 140];
    const stats = calculatePlayerStats(scores);
    expect(stats.average).toBe(136.7);
    expect(stats.highest).toBe(150);
    expect(stats.lowest).toBe(120);
    expect(stats.total).toBe(410);
    expect(stats.gameCount).toBe(3);
  });

  test('空のスコア配列', () => {
    const stats = calculatePlayerStats([]);
    expect(stats.average).toBe(0);
    expect(stats.highest).toBe(0);
    expect(stats.lowest).toBe(0);
    expect(stats.total).toBe(0);
    expect(stats.gameCount).toBe(0);
  });

  test('1つのスコア', () => {
    const stats = calculatePlayerStats([100]);
    expect(stats.average).toBe(100);
    expect(stats.highest).toBe(100);
    expect(stats.lowest).toBe(100);
  });
});
```

## 計算仕様
- 平均スコア: 小数点1桁まで表示（四捨五入）
- スコアが0件の場合: 全て0を表示
- リアルタイム更新: スコア入力時に自動再計算

## 受け入れ基準
- [ ] 平均スコアが正しく計算される
- [ ] 最高スコアが正しく計算される
- [ ] 最低スコアが正しく計算される
- [ ] 合計スコアが正しく計算される
- [ ] ゲーム数が正しく表示される
- [ ] スコアが0件の場合も正しく処理される
- [ ] スコア更新時に統計が自動更新される
- [ ] 単体テストが全て通る

## 関連チケット
- 前: #003 スコア入力機能
- 次: #005 セッションストレージとデータ永続化

## 備考
- この段階ではルール設定（最高・最低除外）は未実装
- チーム統計はフェーズ2で実装
