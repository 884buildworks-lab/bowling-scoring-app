"use client";

import { Team, Player } from "@/types";
import { calculateTeamStatsWithRules } from "@/utils/calculations";
import { useApp } from "@/contexts/AppContext";

interface TeamStatsProps {
  team: Team;
  players: Player[];
}

export default function TeamStats({ team, players }: TeamStatsProps) {
  const { rules } = useApp();
  const stats = calculateTeamStatsWithRules(team, players, rules);

  if (stats.memberCount === 0) {
    return null;
  }

  return (
    <div className="card-clay-sm p-4">
      <h3 className="text-lg font-semibold text-text-primary mb-3">
        {team.name} の統計
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-text-secondary text-sm">メンバー数</p>
          <p className="text-text-primary text-2xl font-bold">
            {stats.memberCount}人
          </p>
        </div>
        <div>
          <p className="text-text-secondary text-sm">チーム平均</p>
          <p className="text-text-primary text-2xl font-bold">
            {stats.teamAverage}
          </p>
        </div>
        <div>
          <p className="text-text-secondary text-sm">チーム合計</p>
          <p className="text-text-primary text-2xl font-bold">
            {stats.teamTotal}
          </p>
        </div>
        <div>
          <p className="text-text-secondary text-sm">最高スコア</p>
          <p className="text-accent-secondary text-2xl font-bold">
            {stats.teamHighest}
          </p>
        </div>
        <div className="col-span-2">
          <p className="text-text-secondary text-sm">最低スコア</p>
          <p className="text-text-primary text-xl font-bold">
            {stats.teamLowest}
          </p>
        </div>
      </div>
    </div>
  );
}
