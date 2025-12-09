"use client";

import { useApp } from "@/contexts/AppContext";
import TeamStats from "./TeamStats";
import { calculateTeamStatsWithRules } from "@/utils/calculations";

export default function TeamStatistics() {
  const { teams, players, rules } = useApp();

  // スコアがあるチームのみ表示
  const teamsWithScores = teams.filter((team) => {
    const teamPlayers = players.filter((p) => p.teamId === team.id);
    return teamPlayers.some((p) => p.scores.length > 0);
  });

  if (teamsWithScores.length === 0) {
    return null;
  }

  // チーム比較：平均スコアでソート
  const teamComparison = teamsWithScores
    .map((team) => ({
      team,
      stats: calculateTeamStatsWithRules(team, players, rules),
    }))
    .sort((a, b) => b.stats.teamAverage - a.stats.teamAverage);

  return (
    <div className="space-y-6">
      {/* チーム統計 */}
      <div className="card-clay">
        <h2 className="text-xl font-semibold mb-4 text-text-primary">
          チーム統計
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teamsWithScores.map((team) => (
            <TeamStats key={team.id} team={team} players={players} />
          ))}
        </div>
      </div>

      {/* チーム比較 */}
      {teamComparison.length > 1 && (
        <div className="card-clay">
          <h2 className="text-xl font-semibold mb-4 text-text-primary">
            チーム比較（平均スコア順）
          </h2>
          <div className="space-y-2">
            {teamComparison.map((item, index) => (
              <div
                key={item.team.id}
                className="card-clay-sm flex items-center gap-4"
              >
                <div
                  className={`text-3xl font-bold ${
                    index === 0
                      ? "text-accent-secondary"
                      : "text-text-secondary"
                  }`}
                >
                  {index + 1}位
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {item.team.name}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {item.stats.memberCount}人
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-text-secondary text-sm">チーム平均</p>
                  <p className="text-text-primary text-3xl font-bold">
                    {item.stats.teamAverage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
