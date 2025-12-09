# 007: チーム統計計算機能

## 概要
チーム全体の統計（チーム平均、チーム合計、チーム最高・最低）を計算・表示する機能を実装する。

## 対応フェーズ
フェーズ2

## 機能要件

### チーム統計
- **チーム平均**: チームメンバー全員の平均スコアの平均
- **チーム合計**: チームメンバー全員のスコア合計
- **チーム最高**: チーム内の最高スコア
- **チーム最低**: チーム内の最低スコア

## タスク

### Todo
- [ ] チーム統計計算ロジックの実装（utils/calculations.ts）
- [ ] TeamStatisticsコンポーネントの作成
- [ ] チーム平均計算の実装
- [ ] チーム合計計算の実装
- [ ] チーム最高・最低計算の実装
- [ ] チーム統計表示UIの実装
- [ ] チーム比較表示UIの実装
- [ ] 単体テストの作成
- [ ] 動作確認

## 計算ロジック設計
```typescript
// src/utils/calculations.ts

export interface TeamStatistics {
  teamAverage: number;      // メンバー平均の平均
  teamTotal: number;         // 全メンバーの全スコア合計
  teamHighest: number;       // チーム内最高スコア
  teamLowest: number;        // チーム内最低スコア
  memberCount: number;       // メンバー数
}

/**
 * チーム統計を計算
 */
export function calculateTeamStats(
  team: Team,
  players: Player[]
): TeamStatistics {
  const teamPlayers = players.filter(p => p.teamId === team.id);

  if (teamPlayers.length === 0) {
    return {
      teamAverage: 0,
      teamTotal: 0,
      teamHighest: 0,
      teamLowest: 0,
      memberCount: 0,
    };
  }

  // 各プレイヤーの統計を計算
  const playerStats = teamPlayers.map(p => calculatePlayerStats(p.scores));

  // チーム平均: 各メンバーの平均の平均
  const avgSum = playerStats.reduce((sum, stat) => sum + stat.average, 0);
  const teamAverage = avgSum / playerStats.length;

  // チーム合計: 全メンバーの全スコア合計
  const teamTotal = playerStats.reduce((sum, stat) => sum + stat.total, 0);

  // チーム最高・最低
  const allScores = teamPlayers.flatMap(p => p.scores);
  const teamHighest = Math.max(...allScores);
  const teamLowest = Math.min(...allScores);

  return {
    teamAverage: Math.round(teamAverage * 10) / 10,
    teamTotal,
    teamHighest,
    teamLowest,
    memberCount: teamPlayers.length,
  };
}
```

## コンポーネント設計
```
components/
├── TeamStatistics.tsx      // チーム統計表示
├── TeamStatsCard.tsx       // チーム統計カード
└── TeamComparison.tsx      // チーム比較表示
```

## UI設計
```
┌─────────────────────────────┐
│  チームA の統計              │
├─────────────────────────────┤
│  メンバー数: 3人            │
│  チーム平均: 138.9          │
│  チーム合計: 1250           │
│  チーム最高: 170            │
│  チーム最低: 110            │
└─────────────────────────────┘

┌─────────────────────────────┐
│  チーム比較                  │
├─────────────────────────────┤
│  1位: チームA (平均 138.9)  │
│  2位: チームB (平均 132.5)  │
└─────────────────────────────┘
```

## テストケース
```typescript
describe('calculateTeamStats', () => {
  test('複数メンバーのチーム統計', () => {
    const team: Team = { id: '1', name: 'TeamA', playerIds: ['p1', 'p2'] };
    const players: Player[] = [
      { id: 'p1', name: 'Player1', teamId: '1', scores: [100, 120] },
      { id: 'p2', name: 'Player2', teamId: '1', scores: [130, 150] },
    ];

    const stats = calculateTeamStats(team, players);
    expect(stats.teamAverage).toBe(125); // (110 + 140) / 2
    expect(stats.teamTotal).toBe(500);
    expect(stats.teamHighest).toBe(150);
    expect(stats.teamLowest).toBe(100);
    expect(stats.memberCount).toBe(2);
  });

  test('メンバーが0人のチーム', () => {
    const team: Team = { id: '1', name: 'TeamA', playerIds: [] };
    const stats = calculateTeamStats(team, []);
    expect(stats.teamAverage).toBe(0);
    expect(stats.memberCount).toBe(0);
  });
});
```

## 計算仕様
- チーム平均: 各メンバーの平均スコアの平均値（小数点1桁）
- チーム合計: 全メンバーの全ゲームスコアの合計
- メンバーが0人の場合: 全て0を表示

## 受け入れ基準
- [ ] チーム平均が正しく計算される
- [ ] チーム合計が正しく計算される
- [ ] チーム最高・最低が正しく計算される
- [ ] メンバー数が正しく表示される
- [ ] メンバーが0人の場合も正しく処理される
- [ ] 複数チームの比較が表示される
- [ ] スコア更新時にチーム統計が自動更新される
- [ ] 単体テストが全て通る

## 関連チケット
- 前: #006 チーム管理機能
- 次: #008 ルール設定機能

## 備考
- この段階ではルール設定（最高・最低除外）は未適用
- ルール適用はチケット#008で実装
