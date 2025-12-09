import { Player, PlayerStatistics, Team, TeamStatistics, RuleSettings } from "@/types";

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

/**
 * ルールを適用したスコア配列を取得
 */
export function applyRules(scores: number[], rules: RuleSettings): number[] {
  if (scores.length === 0) return [];

  let filtered = [...scores];

  // 最高スコア除外（1個）
  if (rules.excludeHighest && filtered.length > 0) {
    const maxScore = Math.max(...filtered);
    const index = filtered.indexOf(maxScore);
    if (index > -1) {
      filtered.splice(index, 1);
    }
  }

  // 最低スコア除外（1個）
  if (rules.excludeLowest && filtered.length > 0) {
    const minScore = Math.min(...filtered);
    const index = filtered.indexOf(minScore);
    if (index > -1) {
      filtered.splice(index, 1);
    }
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
 * チーム統計を計算
 */
export function calculateTeamStats(
  team: Team,
  players: Player[]
): TeamStatistics {
  const teamPlayers = players.filter((p) => p.teamId === team.id);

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
  const playerStats = teamPlayers.map((p) => calculatePlayerStats(p.scores));

  // チーム平均: 各メンバーの平均の平均
  const avgSum = playerStats.reduce((sum, stat) => sum + stat.average, 0);
  const teamAverage = avgSum / playerStats.length;

  // チーム合計: 全メンバーの全スコア合計
  const teamTotal = playerStats.reduce((sum, stat) => sum + stat.total, 0);

  // チーム最高・最低
  const allScores = teamPlayers.flatMap((p) => p.scores);
  const teamHighest = allScores.length > 0 ? Math.max(...allScores) : 0;
  const teamLowest = allScores.length > 0 ? Math.min(...allScores) : 0;

  return {
    teamAverage: Math.round(teamAverage * 10) / 10,
    teamTotal,
    teamHighest,
    teamLowest,
    memberCount: teamPlayers.length,
  };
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
  const processedPlayers = players.map((player) => ({
    ...player,
    scores: applyRules(player.scores, rules),
  }));

  return calculateTeamStats(team, processedPlayers);
}
