"use client";

import { Player } from "@/types";
import { calculatePlayerStatsWithRules } from "@/utils/calculations";
import { useApp } from "@/contexts/AppContext";

interface PlayerStatsProps {
  player: Player;
}

export default function PlayerStats({ player }: PlayerStatsProps) {
  const { rules } = useApp();
  const stats = calculatePlayerStatsWithRules(player.scores, rules);

  return (
    <div className="card-clay p-5 animate-slideUp hover-lift">
      <h3 className="text-lg font-bold text-text-primary mb-4">
        {player.name}
      </h3>
      <div className="space-y-3">
        <div className="card-clay-inset p-3 rounded-xl">
          <p className="text-text-secondary text-xs mb-1">平均スコア</p>
          <p className="text-text-primary text-3xl font-bold" style={{
            background: 'linear-gradient(145deg, #90cdf4, #4299e1)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {stats.average}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="card-clay-inset p-3 rounded-xl">
            <p className="text-text-secondary text-xs mb-1">最高</p>
            <p className="text-2xl font-bold" style={{
              background: 'linear-gradient(145deg, #9ae6b4, #68d391)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {stats.highest}
            </p>
          </div>
          <div className="card-clay-inset p-3 rounded-xl">
            <p className="text-text-secondary text-xs mb-1">最低</p>
            <p className="text-text-primary text-2xl font-bold">
              {stats.lowest}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="card-clay-inset p-3 rounded-xl">
            <p className="text-text-secondary text-xs mb-1">合計</p>
            <p className="text-text-primary text-xl font-bold">
              {stats.total}
            </p>
          </div>
          <div className="card-clay-inset p-3 rounded-xl">
            <p className="text-text-secondary text-xs mb-1">ゲーム数</p>
            <p className="text-text-primary text-xl font-bold">
              {stats.gameCount}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
