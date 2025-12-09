# 005: セッションストレージとデータ永続化

## 概要
sessionStorageを使用してデータを永続化し、ブラウザリロード時もデータを維持する機能を実装する。

## 対応フェーズ
フェーズ1（MVP）

## 機能要件

### データ永続化
- sessionStorageを使用してデータ保存
- ブラウザをリロードしてもデータ維持
- スマホスリープ→復帰でもデータ維持
- ブラウザを閉じるとデータクリア

### 保存データ
- プレイヤー情報（名前、所属チーム）
- 全スコアデータ
- チーム編成情報
- ルール設定

## タスク

### Todo
- [ ] storage.tsユーティリティの作成
- [ ] useSessionStorageカスタムフックの作成
- [ ] sessionStorageへの保存ロジック実装
- [ ] sessionStorageからの読み込みロジック実装
- [ ] データシリアライズ/デシリアライズ処理
- [ ] アプリ起動時のデータ復元処理
- [ ] データ自動保存の実装（状態変更時）
- [ ] エラーハンドリング実装
- [ ] テストケースの作成
- [ ] 動作確認（リロード・スリープ復帰）

## ユーティリティ設計
```typescript
// src/utils/storage.ts

const STORAGE_KEY = 'bowling-score-session';

/**
 * セッションデータを保存
 */
export function saveSessionData(data: SessionData): void {
  try {
    const serialized = JSON.stringify(data);
    sessionStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error('Failed to save session data:', error);
  }
}

/**
 * セッションデータを読み込み
 */
export function loadSessionData(): SessionData | null {
  try {
    const serialized = sessionStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized) as SessionData;
  } catch (error) {
    console.error('Failed to load session data:', error);
    return null;
  }
}

/**
 * セッションデータをクリア
 */
export function clearSessionData(): void {
  sessionStorage.removeItem(STORAGE_KEY);
}
```

## カスタムフック設計
```typescript
// src/hooks/useSessionStorage.ts

export function useSessionStorage() {
  const [data, setData] = useState<SessionData | null>(null);

  // 初期読み込み
  useEffect(() => {
    const loaded = loadSessionData();
    if (loaded) {
      setData(loaded);
    }
  }, []);

  // データ変更時に自動保存
  useEffect(() => {
    if (data) {
      saveSessionData(data);
    }
  }, [data]);

  return { data, setData, clearData };
}
```

## データ構造
```typescript
interface SessionData {
  players: Player[];
  teams: Team[];
  rules: RuleSettings;
  createdAt: string;
}
```

## エラーハンドリング
- sessionStorage容量超過時のエラーハンドリング
- JSON parse失敗時のフォールバック
- プライベートブラウジングモードでの対応

## セキュリティ考慮事項
- XSS対策: ユーザー入力のサニタイズ
- sessionStorageのデータは同一タブ内のみ共有
- ブラウザを閉じると自動削除される

## 受け入れ基準
- [ ] ブラウザをリロードしてもデータが維持される
- [ ] スマホでスリープ→復帰してもデータが維持される
- [ ] ブラウザを閉じるとデータが消える
- [ ] sessionStorage容量超過時も適切にエラー処理される
- [ ] JSON parse失敗時も適切にエラー処理される
- [ ] データの読み込み・保存が正常に動作する

## テストケース
```typescript
describe('storage utilities', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  test('データの保存と読み込み', () => {
    const data: SessionData = {
      players: [{ id: '1', name: 'Test', teamId: null, scores: [100] }],
      teams: [],
      rules: { excludeHighest: 0, excludeLowest: 0, applyToIndividual: false, applyToTeam: false },
      createdAt: new Date().toISOString(),
    };

    saveSessionData(data);
    const loaded = loadSessionData();
    expect(loaded).toEqual(data);
  });

  test('データクリア', () => {
    const data = { /* ... */ };
    saveSessionData(data);
    clearSessionData();
    const loaded = loadSessionData();
    expect(loaded).toBeNull();
  });
});
```

## 関連チケット
- 前: #004 基本統計計算機能
- 次: #006 チーム管理機能

## 備考
- sessionStorageの容量制限: 約5-10MB（ブラウザによる）
- localStorageは使用しない（要件: ブラウザを閉じたらデータクリア）
