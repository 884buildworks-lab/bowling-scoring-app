"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import TeamCard from "./TeamCard";
import TeamStatistics from "./TeamStatistics";
import ConfirmDialog from "./ConfirmDialog";

export default function TeamManager() {
  const { players, teams, addTeam, updateTeam, deleteTeam, assignPlayerToTeam } =
    useApp();
  const [teamName, setTeamName] = useState("");
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");

  const unassignedPlayers = players.filter((p) => p.teamId === null);

  const handleAddTeam = (e: React.FormEvent) => {
    e.preventDefault();

    if (!teamName.trim()) {
      setError("チーム名を入力してください");
      return;
    }

    if (teams.some((t) => t.name === teamName.trim())) {
      setError("同じ名前のチームが既に存在します");
      return;
    }

    addTeam(teamName.trim());
    setTeamName("");
    setError("");
  };

  const handleDeleteTeam = (id: string) => {
    setDeleteTarget(id);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteTeam(deleteTarget);
      setDeleteTarget(null);
    }
  };

  const cancelDelete = () => {
    setDeleteTarget(null);
  };

  const handleAssignPlayer = () => {
    if (selectedPlayer && selectedTeam) {
      assignPlayerToTeam(selectedPlayer, selectedTeam);
      setSelectedPlayer("");
      setSelectedTeam("");
    }
  };

  const handleRemovePlayer = (playerId: string) => {
    assignPlayerToTeam(playerId, null);
  };

  const targetTeam = teams.find((t) => t.id === deleteTarget);

  return (
    <div className="space-y-6">
      {/* プレイヤーがいない場合の注意 */}
      {players.length === 0 && (
        <div className="card-clay-inset p-4 border-l-4 border-warning">
          <p className="text-text-secondary text-sm">
            💡 チームにメンバーを割り当てるには、まず「個人戦」タブでプレイヤーを追加してください
          </p>
        </div>
      )}

      {/* チーム追加フォーム */}
      <div className="card-clay p-6">
        <h2 className="text-xl font-semibold mb-4 text-text-primary">
          チーム作成
        </h2>
        <form onSubmit={handleAddTeam} className="space-y-3">
          <div>
            <input
              type="text"
              value={teamName}
              onChange={(e) => {
                setTeamName(e.target.value);
                setError("");
              }}
              placeholder="チーム名を入力"
              className="w-full input-clay text-lg"
            />
            {error && (
              <p className="text-error text-sm mt-2 font-semibold">{error}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full btn-clay-primary py-3 font-semibold text-lg"
          >
            チームを作成
          </button>
        </form>
      </div>

      {/* プレイヤー割り当て */}
      {teams.length > 0 && unassignedPlayers.length === 0 && players.length === 0 && (
        <div className="card-clay-inset p-4 border-l-4 border-warning">
          <p className="text-text-secondary text-sm">
            💡 メンバーを割り当てるには、まず「個人戦」タブでプレイヤーを追加してください
          </p>
        </div>
      )}

      {teams.length > 0 && unassignedPlayers.length > 0 && (
        <div className="card-clay p-6">
          <h2 className="text-xl font-semibold mb-4 text-text-primary">
            プレイヤーをチームに割り当て
          </h2>
          <div className="flex gap-3">
            <select
              value={selectedPlayer}
              onChange={(e) => setSelectedPlayer(e.target.value)}
              className="flex-1 input-clay"
            >
              <option value="">プレイヤーを選択</option>
              {unassignedPlayers.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="flex-1 input-clay"
            >
              <option value="">チームを選択</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name}
                </option>
              ))}
            </select>
            <button
              onClick={handleAssignPlayer}
              disabled={!selectedPlayer || !selectedTeam}
              className="btn-clay-secondary px-6 py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              割り当て
            </button>
          </div>
        </div>
      )}

      {/* チーム一覧 */}
      {teams.length > 0 && (
        <div className="card-clay p-6">
          <h2 className="text-xl font-semibold mb-4 text-text-primary">
            チーム一覧 ({teams.length}チーム)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {teams.map((team) => (
              <TeamCard
                key={team.id}
                team={team}
                players={players}
                onUpdate={updateTeam}
                onDelete={handleDeleteTeam}
                onRemovePlayer={handleRemovePlayer}
              />
            ))}
          </div>
        </div>
      )}

      {/* 個人プレイヤー */}
      {unassignedPlayers.length > 0 && (
        <div className="card-clay p-6">
          <h2 className="text-xl font-semibold mb-4 text-text-primary">
            個人プレイヤー ({unassignedPlayers.length}人)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {unassignedPlayers.map((player) => (
              <div
                key={player.id}
                className="card-clay-sm px-3 py-2 text-text-primary text-center font-semibold"
              >
                {player.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* チーム統計 */}
      <TeamStatistics />

      <ConfirmDialog
        isOpen={deleteTarget !== null}
        title="チームを削除"
        message={`「${targetTeam?.name}」を削除しますか?\n所属プレイヤーは個人プレイヤーになります。`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}
