# 008: ルール設定機能

## 概要
最高・最低スコア除外ルールを設定し、個人・チーム統計に適用する機能を実装する。

## 対応フェーズ
フェーズ3

## 機能要件

### 計算ルール
以下のルールを個人・チーム計算の両方に適用可能:
- **最高スコア除外**: 最高スコアをN個除外して計算
- **最低スコア除外**: 最低スコアをN個除外して計算
- **両方除外**: 最高・最低を同時に除外

### ルール適用範囲
- 個人統計にのみ適用
- チーム統計にのみ適用
- 両方に適用
- ルールのオン/オフ切り替え

## タスク

### Todo
- [ ] RuleSettingsコンポーネントの作成
- [ ] ルール設定UIの実装
- [ ] ルール設定状態管理の実装
- [ ] 最高スコア除外ロジックの実装
- [ ] 最低スコア除外ロジックの実装
- [ ] ルール適用範囲の切り替え実装
- [ ] 個人統計へのルール適用
- [ ] チーム統計へのルール適用
- [ ] ルール設定の永続化（sessionStorage）
- [ ] 単体テストの作成
- [ ] 動作確認

## データ構造
```typescript
interface RuleSettings {
  excludeHighest: number;      // 除外する最高スコア数
  excludeLowest: number;       // 除外する最低スコア数
  applyToIndividual: boolean;  // 個人統計に適用
  applyToTeam: boolean;        // チーム統計に適用
}
```

## コンポーネント設計
```
components/
├── RuleSettings.tsx        // ルール設定メインコンポーネント
├── RuleForm.tsx            // ルール入力フォーム
└── RuleToggle.tsx          // 適用範囲切り替え
```

## UI設計
```
┌─────────────────────────────┐
│  ルール設定                  │
├─────────────────────────────┤
│  最高スコア除外: [1] 個     │
│  最低スコア除外: [1] 個     │
├─────────────────────────────┤
│  適用範囲:                   │
│  ☑ 個人統計に適用           │
│  ☑ チーム統計に適用         │
├─────────────────────────────┤
│  [ 適用 ] [ リセット ]      │
└─────────────────────────────┘
```

## 計算ロジック設計
```typescript
// src/utils/calculations.ts

/**
 * ルールを適用したスコア配列を取得
 */
export function applyRules(
  scores: number[],
  rules: RuleSettings
): number[] {
  if (scores.length === 0) return [];

  let filtered = [...scores];

  // 最高スコア除外
  if (rules.excludeHighest > 0) {
    const sorted = [...filtered].sort((a, b) => b - a);
    const toExclude = sorted.slice(0, rules.excludeHighest);
    toExclude.forEach(score => {
      const index = filtered.indexOf(score);
      if (index > -1) {
        filtered.splice(index, 1);
      }
    });
  }

  // 最低スコア除外
  if (rules.excludeLowest > 0) {
    const sorted = [...filtered].sort((a, b) => a - b);
    const toExclude = sorted.slice(0, rules.excludeLowest);
    toExclude.forEach(score => {
      const index = filtered.indexOf(score);
      if (index > -1) {
        filtered.splice(index, 1);
      }
    });
  }

  return filtered;
}

/**
 * ルール適用後の個人統計を計算
 */
export function calculatePlayerStatsWithRules(
  scores: number[],
  rules: RuleSettings
): PlayerStatistics {
  const filteredScores = rules.applyToIndividual
    ? applyRules(scores, rules)
    : scores;

  return calculatePlayerStats(filteredScores);
}

/**
 * ルール適用後のチーム統計を計算
 */
export function calculateTeamStatsWithRules(
  team: Team,
  players: Player[],
  rules: RuleSettings
): TeamStatistics {
  if (!rules.applyToTeam) {
    return calculateTeamStats(team, players);
  }

  // 各プレイヤーのスコアにルールを適用してからチーム統計を計算
  const processedPlayers = players.map(player => ({
    ...player,
    scores: applyRules(player.scores, rules),
  }));

  return calculateTeamStats(team, processedPlayers);
}
```

## バリデーション
- 除外数は0以上の整数
- 除外数がスコア数を超えないこと（警告表示）
- 最高・最低を同時除外する場合、合計除外数 < スコア数

## テストケース
```typescript
describe('applyRules', () => {
  test('最高スコア1個除外', () => {
    const scores = [100, 120, 150, 130];
    const rules = { excludeHighest: 1, excludeLowest: 0, applyToIndividual: true, applyToTeam: false };
    const result = applyRules(scores, rules);
    expect(result).toEqual([100, 120, 130]);
  });

  test('最低スコア1個除外', () => {
    const scores = [100, 120, 150, 130];
    const rules = { excludeHighest: 0, excludeLowest: 1, applyToIndividual: true, applyToTeam: false };
    const result = applyRules(scores, rules);
    expect(result).toEqual([120, 150, 130]);
  });

  test('最高・最低を同時除外', () => {
    const scores = [100, 120, 150, 130, 140];
    const rules = { excludeHighest: 1, excludeLowest: 1, applyToIndividual: true, applyToTeam: false };
    const result = applyRules(scores, rules);
    expect(result).toEqual([120, 130, 140]);
  });

  test('除外数がスコア数と同じ場合', () => {
    const scores = [100, 120];
    const rules = { excludeHighest: 1, excludeLowest: 1, applyToIndividual: true, applyToTeam: false };
    const result = applyRules(scores, rules);
    expect(result).toEqual([]);
  });
});
```

## エラーハンドリング
- 除外数 > スコア数の場合: 警告メッセージ表示
- 負の数入力: 入力を受け付けない
- 小数点入力: 整数のみ受け付け

## 受け入れ基準
- [ ] 最高スコアを指定個数除外できる
- [ ] 最低スコアを指定個数除外できる
- [ ] 最高・最低を同時に除外できる
- [ ] 個人統計へのルール適用のオン/オフができる
- [ ] チーム統計へのルール適用のオン/オフができる
- [ ] ルール設定が統計計算に正しく反映される
- [ ] ルール設定がsessionStorageに保存される
- [ ] 除外数の入力バリデーションが機能する
- [ ] 単体テストが全て通る

## 関連チケット
- 前: #007 チーム統計計算機能
- 次: #009 UI/UX洗練とレスポンシブ対応

## 備考
- ルール設定画面は設定ボタンから表示（モーダルまたは別ページ）
- デフォルト値: excludeHighest=0, excludeLowest=0, 両方false
