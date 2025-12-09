"use client";

import { useState } from "react";
import { Player } from "@/types";

interface PlayerItemProps {
  player: Player;
  onUpdate: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export default function PlayerItem({
  player,
  onUpdate,
  onDelete,
}: PlayerItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(player.name);

  const handleSave = () => {
    if (editName.trim()) {
      onUpdate(player.id, editName.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(player.name);
    setIsEditing(false);
  };

  return (
    <div className="card-clay-sm p-4 flex items-center gap-3 animate-fadeIn hover-lift">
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
            className="flex-1 input-clay"
            autoFocus
          />
          <button
            onClick={handleSave}
            className="btn-clay px-5 py-2 font-semibold"
            style={{
              background: 'linear-gradient(145deg, #9ae6b4, #68d391)',
              boxShadow: '4px 4px 8px rgba(154, 230, 180, 0.3), -4px -4px 8px rgba(255, 255, 255, 0.5)',
              color: '#2d3748'
            }}
          >
            保存
          </button>
          <button
            onClick={handleCancel}
            className="btn-clay px-5 py-2 font-semibold text-text-primary"
          >
            キャンセル
          </button>
        </>
      ) : (
        <>
          <span className="flex-1 text-text-primary text-lg font-semibold">
            {player.name}
          </span>
          <button
            onClick={() => setIsEditing(true)}
            className="btn-clay-primary px-5 py-2 font-semibold"
          >
            編集
          </button>
          <button
            onClick={() => onDelete(player.id)}
            className="btn-clay-secondary px-5 py-2 font-semibold"
          >
            削除
          </button>
        </>
      )}
    </div>
  );
}
