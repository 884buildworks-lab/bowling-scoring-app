"use client";

import { useState } from "react";

interface PlayerAddFormProps {
  onAdd: (name: string) => void;
  existingNames: string[];
  maxPlayers: number;
  currentCount: number;
}

export default function PlayerAddForm({
  onAdd,
  existingNames,
  maxPlayers,
  currentCount,
}: PlayerAddFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // バリデーション
    if (!name.trim()) {
      setError("プレイヤー名を入力してください");
      return;
    }

    if (existingNames.includes(name.trim())) {
      setError("同じ名前のプレイヤーが既に存在します");
      return;
    }

    if (currentCount >= maxPlayers) {
      setError(`プレイヤーは最大${maxPlayers}人までです`);
      return;
    }

    onAdd(name.trim());
    setName("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder="プレイヤー名を入力"
          className="w-full input-clay text-lg"
        />
        {error && (
          <p className="text-error text-sm mt-2 font-semibold">{error}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={currentCount >= maxPlayers}
        className="w-full btn-clay-primary py-3 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        プレイヤーを追加 ({currentCount}/{maxPlayers})
      </button>
    </form>
  );
}
