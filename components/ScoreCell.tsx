"use client";

import { useState, useEffect } from "react";

interface ScoreCellProps {
  score: number;
  playerName: string;
  gameIndex: number;
  onUpdate: (score: number) => void;
}

export default function ScoreCell({
  score,
  playerName,
  gameIndex,
  onUpdate,
}: ScoreCellProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(score.toString());
  const [error, setError] = useState("");

  useEffect(() => {
    setValue(score.toString());
  }, [score]);

  const validateScore = (val: string): boolean => {
    const num = parseInt(val, 10);
    if (isNaN(num)) {
      setError("数値を入力してください");
      return false;
    }
    if (num < 0) {
      setError("0以上の値を入力してください");
      return false;
    }
    if (num > 300) {
      setError("300以下の値を入力してください");
      return false;
    }
    setError("");
    return true;
  };

  const handleSave = () => {
    if (validateScore(value)) {
      onUpdate(parseInt(value, 10));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setValue(score.toString());
    setError("");
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  if (isEditing) {
    return (
      <div className="min-w-[100px]">
        <input
          type="number"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          className="w-full input-clay text-center text-lg font-bold py-2"
          autoFocus
        />
        {error && <p className="text-error text-xs mt-1">{error}</p>}
      </div>
    );
  }

  return (
    <button
      onClick={() => setIsEditing(true)}
      className="min-w-[100px] card-clay-sm px-4 py-2 hover-lift"
    >
      <span className="text-text-primary text-lg font-bold">{score}</span>
    </button>
  );
}
