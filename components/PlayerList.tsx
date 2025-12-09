"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import PlayerItem from "./PlayerItem";
import PlayerAddForm from "./PlayerAddForm";
import ConfirmDialog from "./ConfirmDialog";

const MAX_PLAYERS = 20;

export default function PlayerList() {
  const { players, addPlayer, updatePlayer, deletePlayer } = useApp();
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    setDeleteTarget(id);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deletePlayer(deleteTarget);
      setDeleteTarget(null);
    }
  };

  const cancelDelete = () => {
    setDeleteTarget(null);
  };

  const targetPlayer = players.find((p) => p.id === deleteTarget);

  return (
    <div className="space-y-6">
      <div className="card-clay p-6">
        <h2 className="text-xl font-bold mb-5 text-text-primary">
          プレイヤー追加
        </h2>
        <PlayerAddForm
          onAdd={addPlayer}
          existingNames={players.map((p) => p.name)}
          maxPlayers={MAX_PLAYERS}
          currentCount={players.length}
        />
      </div>

      {players.length > 0 && (
        <div className="card-clay p-6">
          <h2 className="text-xl font-bold mb-5 text-text-primary">
            プレイヤー一覧 ({players.length}人)
          </h2>
          <div className="space-y-3">
            {players.map((player) => (
              <PlayerItem
                key={player.id}
                player={player}
                onUpdate={updatePlayer}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="プレイヤーを削除"
        message={`「${targetPlayer?.name}」を削除しますか?\nこの操作は取り消せません。\nスコアデータも削除されます。`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}
