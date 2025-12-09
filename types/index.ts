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
  excludeHighest: boolean; // 最高スコアを除外するか
  excludeLowest: boolean;  // 最低スコアを除外するか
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

// 個人統計
export interface PlayerStatistics {
  average: number;
  highest: number;
  lowest: number;
  total: number;
  gameCount: number;
}

// チーム統計
export interface TeamStatistics {
  teamAverage: number;
  teamTotal: number;
  teamHighest: number;
  teamLowest: number;
  memberCount: number;
}
