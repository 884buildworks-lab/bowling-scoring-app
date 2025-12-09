"use client";

import { useState } from "react";
import { Team, Player } from "@/types";

interface TeamCardProps {
  team: Team;
  players: Player[];
  onUpdate: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onRemovePlayer: (playerId: string) => void;
}

export default function TeamCard({
  team,
  players,
  onUpdate,
  onDelete,
  onRemovePlayer,
}: TeamCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(team.name);

  const teamPlayers = players.filter((p) => p.teamId === team.id);

  const handleSave = () => {
    if (editName.trim()) {
      onUpdate(team.id, editName.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(team.name);
    setIsEditing(false);
  };

  return (
    <div className="card-clay animate-fadeIn">
      <div className="flex items-center gap-3 mb-4">
        {isEditing ? (
          <>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
              }}
              className="flex-1 bg-bg-secondary text-text-primary px-3 py-2 rounded border border-accent-primary focus:outline-none focus:border-accent-secondary"
              autoFocus
            />
            <button
              onClick={handleSave}
              className="btn-clay btn-success"
            >
              保存
            </button>
            <button
              onClick={handleCancel}
              className="btn-clay btn-secondary"
            >
              キャンセル
            </button>
          </>
        ) : (
          <>
            <h3 className="flex-1 text-lg font-semibold text-text-primary">
              {team.name} ({teamPlayers.length}人)
            </h3>
            <button
              onClick={() => setIsEditing(true)}
              className="btn-clay btn-primary"
            >
              編集
            </button>
            <button
              onClick={() => onDelete(team.id)}
              className="btn-clay btn-danger"
            >
              削除
            </button>
          </>
        )}
      </div>

      <div className="space-y-2">
        {teamPlayers.length === 0 ? (
          <p className="text-text-secondary text-sm">メンバーがいません</p>
        ) : (
          teamPlayers.map((player) => (
            <div
              key={player.id}
              className="flex items-center justify-between card-clay-sm"
            >
              <span className="text-text-primary">{player.name}</span>
              <button
                onClick={() => onRemovePlayer(player.id)}
                className="btn-clay btn-sm btn-secondary"
              >
                外す
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
