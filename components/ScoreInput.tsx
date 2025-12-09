"use client";

import { useApp } from "@/contexts/AppContext";
import ScoreCell from "./ScoreCell";

export default function ScoreInput() {
  const { players, addGame, updateScore } = useApp();

  if (players.length === 0) {
    return (
      <div className="card-clay p-6">
        <p className="text-text-secondary text-center">
          プレイヤーを追加してください
        </p>
      </div>
    );
  }

  const maxGames = Math.max(
    ...players.map((p) => p.scores.length),
    0
  );

  return (
    <div className="space-y-4">
      <div className="card-clay p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-text-primary">
            スコア入力
          </h2>
          <button
            onClick={addGame}
            className="btn-clay-primary px-6 py-2 font-semibold"
          >
            + ゲーム追加
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="sticky left-0 text-left px-4 py-3 text-text-primary font-semibold min-w-[150px]" style={{ background: 'var(--card-bg)' }}>
                  プレイヤー
                </th>
                {Array.from({ length: maxGames }).map((_, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 text-center text-text-secondary font-semibold text-sm"
                  >
                    G{i + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.id}>
                  <td className="sticky left-0 px-4 py-3 text-text-primary font-semibold" style={{ background: 'var(--card-bg)' }}>
                    {player.name}
                  </td>
                  {Array.from({ length: maxGames }).map((_, gameIndex) => (
                    <td key={gameIndex} className="px-2 py-3 text-center">
                      <ScoreCell
                        score={player.scores[gameIndex] ?? 0}
                        playerName={player.name}
                        gameIndex={gameIndex}
                        onUpdate={(score) =>
                          updateScore(player.id, gameIndex, score)
                        }
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
