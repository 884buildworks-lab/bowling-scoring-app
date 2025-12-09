"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import ConfirmDialog from "./ConfirmDialog";

type ResetType = "all" | "scores" | "teams" | "rules" | null;

export default function DataReset() {
  const { resetAllData, resetScoresOnly, resetTeamsOnly, resetRules } =
    useApp();
  const [resetType, setResetType] = useState<ResetType>(null);

  const resetMessages = {
    all: "本当に全データをリセットしますか?\nこの操作は取り消せません。\n全てのプレイヤー、チーム、スコア、ルール設定が削除されます。",
    scores:
      "スコアデータをリセットしますか?\nプレイヤーとチーム情報は維持されます。",
    teams:
      "チーム情報をリセットしますか?\nプレイヤーとスコアは維持されます。\n全プレイヤーが個人プレイヤーになります。",
    rules: "ルール設定をデフォルトに戻しますか?",
  };

  const resetTitles = {
    all: "全データをリセット",
    scores: "スコアをリセット",
    teams: "チームをリセット",
    rules: "ルール設定をリセット",
  };

  const handleConfirm = () => {
    switch (resetType) {
      case "all":
        resetAllData();
        break;
      case "scores":
        resetScoresOnly();
        break;
      case "teams":
        resetTeamsOnly();
        break;
      case "rules":
        resetRules();
        break;
    }
    setResetType(null);
  };

  const handleCancel = () => {
    setResetType(null);
  };

  return (
    <div className="card-clay p-6">
      <h2 className="text-xl font-bold mb-5 text-text-primary">
        データリセット
      </h2>

      <div className="space-y-3">
        <button
          onClick={() => setResetType("scores")}
          className="w-full card-clay-sm py-4 px-6 text-left hover-lift transition-smooth"
        >
          <div className="font-semibold text-lg text-text-primary">スコアのみリセット</div>
          <div className="text-text-secondary text-sm mt-1">
            プレイヤー・チームは維持
          </div>
        </button>

        <button
          onClick={() => setResetType("teams")}
          className="w-full card-clay-sm py-4 px-6 text-left hover-lift transition-smooth"
        >
          <div className="font-semibold text-lg text-text-primary">チームのみリセット</div>
          <div className="text-text-secondary text-sm mt-1">
            プレイヤー・スコアは維持
          </div>
        </button>

        <button
          onClick={() => setResetType("rules")}
          className="w-full card-clay-sm py-4 px-6 text-left hover-lift transition-smooth"
        >
          <div className="font-semibold text-lg text-text-primary">ルール設定をリセット</div>
          <div className="text-text-secondary text-sm mt-1">
            デフォルトに戻します
          </div>
        </button>

        <div className="pt-3 border-t border-accent-primary mt-4">
          <button
            onClick={() => setResetType("all")}
            className="w-full btn-clay-secondary py-4 px-6 text-left"
          >
            <div className="font-semibold text-lg">⚠ 全データをリセット</div>
            <div className="text-white text-opacity-90 text-sm mt-1">
              全てのデータが削除されます
            </div>
          </button>
        </div>
      </div>

      {resetType && (
        <ConfirmDialog
          isOpen={true}
          title={resetTitles[resetType]}
          message={resetMessages[resetType]}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}
