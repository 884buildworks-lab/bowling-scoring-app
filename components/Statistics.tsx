"use client";

import { useApp } from "@/contexts/AppContext";
import PlayerStats from "./PlayerStats";

export default function Statistics() {
  const { players } = useApp();

  const playersWithScores = players.filter((p) => p.scores.length > 0);

  if (playersWithScores.length === 0) {
    return null;
  }

  return (
    <div className="card-clay p-6">
      <h2 className="text-xl font-bold mb-5 text-text-primary">統計</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {playersWithScores.map((player) => (
          <PlayerStats key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}
