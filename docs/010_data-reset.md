# 010: データリセット機能

## 概要
セッションデータを全体または部分的にリセットする機能を実装する。

## 対応フェーズ
フェーズ1（MVP）〜継続実装

## 機能要件

### 新しいセッション開始機能
- 確認ダイアログ付きデータクリア
- 全データの完全リセット

### 部分的なリセット
- スコアのみリセット（プレイヤー・チーム情報は維持）
- チームのみリセット（プレイヤー・スコアは維持）
- ルール設定のみリセット

## タスク

### Todo
- [ ] DataResetコンポーネントの作成
- [ ] 確認ダイアログの実装
- [ ] 全データリセット機能の実装
- [ ] スコアのみリセット機能の実装
- [ ] チームのみリセット機能の実装
- [ ] ルール設定リセット機能の実装
- [ ] リセット実行後の画面遷移
- [ ] リセット操作のログ記録（オプション）
- [ ] テストケースの作成
- [ ] 動作確認

## コンポーネント設計
```
components/
├── DataReset.tsx           // データリセットメインコンポーネント
├── ResetOptions.tsx        // リセットオプション選択
└── ConfirmDialog.tsx       // 確認ダイアログ（共通）
```

## UI設計
```
┌─────────────────────────────┐
│  データリセット              │
├─────────────────────────────┤
│  [ 全データをリセット ]      │
│    → 全てのデータが削除されます │
├─────────────────────────────┤
│  [ スコアのみリセット ]      │
│    → プレイヤー・チームは維持 │
├─────────────────────────────┤
│  [ チームのみリセット ]      │
│    → プレイヤー・スコアは維持 │
├─────────────────────────────┤
│  [ ルール設定をリセット ]    │
│    → デフォルトに戻します    │
└─────────────────────────────┘

確認ダイアログ:
┌─────────────────────────────┐
│  ⚠ 確認                     │
├─────────────────────────────┤
│  本当に全データをリセット    │
│  しますか?                  │
│  この操作は取り消せません。  │
├─────────────────────────────┤
│  [ キャンセル ] [ リセット ] │
└─────────────────────────────┘
```

## リセットロジック設計
```typescript
// src/utils/storage.ts

/**
 * 全データリセット
 */
export function resetAllData(): void {
  clearSessionData();
  window.location.reload(); // ページをリロードして初期状態に
}

/**
 * スコアのみリセット
 */
export function resetScoresOnly(): void {
  const data = loadSessionData();
  if (!data) return;

  const resetData: SessionData = {
    ...data,
    players: data.players.map(player => ({
      ...player,
      scores: [], // スコアを空配列に
    })),
  };

  saveSessionData(resetData);
}

/**
 * チームのみリセット
 */
export function resetTeamsOnly(): void {
  const data = loadSessionData();
  if (!data) return;

  const resetData: SessionData = {
    ...data,
    teams: [], // チームを空配列に
    players: data.players.map(player => ({
      ...player,
      teamId: null, // 全プレイヤーを個人に
    })),
  };

  saveSessionData(resetData);
}

/**
 * ルール設定をデフォルトにリセット
 */
export function resetRules(): void {
  const data = loadSessionData();
  if (!data) return;

  const resetData: SessionData = {
    ...data,
    rules: {
      excludeHighest: 0,
      excludeLowest: 0,
      applyToIndividual: false,
      applyToTeam: false,
    },
  };

  saveSessionData(resetData);
}
```

## 確認ダイアログの文言
```typescript
const confirmMessages = {
  all: '本当に全データをリセットしますか?\nこの操作は取り消せません。',
  scores: 'スコアデータをリセットしますか?\nプレイヤーとチーム情報は維持されます。',
  teams: 'チーム情報をリセットしますか?\nプレイヤーとスコアは維持されます。',
  rules: 'ルール設定をデフォルトに戻しますか?',
};
```

## エラーハンドリング
- リセット中のエラーをキャッチして適切にハンドリング
- リセット失敗時のフォールバック処理
- sessionStorageアクセスエラー時の処理

## 受け入れ基準
- [ ] 全データリセットが正常に動作する
- [ ] スコアのみリセットが正常に動作する
- [ ] チームのみリセットが正常に動作する
- [ ] ルール設定リセットが正常に動作する
- [ ] リセット前に必ず確認ダイアログが表示される
- [ ] リセット後に適切な画面状態になる
- [ ] リセット操作をキャンセルできる
- [ ] エラー発生時も適切にハンドリングされる

## テストケース
```typescript
describe('Reset functions', () => {
  beforeEach(() => {
    // テストデータのセットアップ
    const testData: SessionData = {
      players: [
        { id: '1', name: 'Player1', teamId: 'team1', scores: [100, 120] }
      ],
      teams: [{ id: 'team1', name: 'TeamA', playerIds: ['1'] }],
      rules: { excludeHighest: 1, excludeLowest: 0, applyToIndividual: true, applyToTeam: false },
      createdAt: new Date().toISOString(),
    };
    saveSessionData(testData);
  });

  test('スコアのみリセット', () => {
    resetScoresOnly();
    const data = loadSessionData();
    expect(data?.players[0].scores).toEqual([]);
    expect(data?.players[0].name).toBe('Player1');
    expect(data?.teams.length).toBe(1);
  });

  test('チームのみリセット', () => {
    resetTeamsOnly();
    const data = loadSessionData();
    expect(data?.teams).toEqual([]);
    expect(data?.players[0].teamId).toBeNull();
    expect(data?.players[0].scores).toEqual([100, 120]);
  });

  test('ルール設定リセット', () => {
    resetRules();
    const data = loadSessionData();
    expect(data?.rules.excludeHighest).toBe(0);
    expect(data?.rules.applyToIndividual).toBe(false);
  });
});
```

## 関連チケット
- 前: #009 UI/UX洗練とレスポンシブ対応
- 関連: #005 セッションストレージとデータ永続化

## 備考
- 全データリセットはヘッダーまたは設定画面からアクセス
- 誤操作防止のため、重要なリセットには2段階確認を検討
- リセット操作はアナリティクスに記録（オプション）
