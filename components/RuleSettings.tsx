"use client";

import { useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { RuleSettings as RuleSettingsType } from "@/types";

export default function RuleSettings() {
  const { rules, updateRules } = useApp();
  const [localRules, setLocalRules] = useState<RuleSettingsType>(rules);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    updateRules(localRules);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    const defaultRules: RuleSettingsType = {
      excludeHighest: false,
      excludeLowest: false,
      applyToIndividual: false,
      applyToTeam: false,
    };
    setLocalRules(defaultRules);
    updateRules(defaultRules);
  };

  return (
    <div className="card-clay p-6">
      <h2 className="text-xl font-bold mb-5 text-text-primary">
        スコア計算ルール設定
      </h2>

      <div className="space-y-6">
        {/* 除外設定 */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">
            スコア除外設定
          </h3>

          <div className="card-clay-inset p-4 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={localRules.excludeHighest}
                onChange={(e) =>
                  setLocalRules({
                    ...localRules,
                    excludeHighest: e.target.checked,
                  })
                }
                className="w-6 h-6 rounded border-accent-primary bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary cursor-pointer"
              />
              <div>
                <span className="text-text-primary font-semibold text-lg">
                  最高スコアを除外
                </span>
                <p className="text-text-secondary text-sm">
                  最高スコアを1つ除外して平均を計算
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={localRules.excludeLowest}
                onChange={(e) =>
                  setLocalRules({
                    ...localRules,
                    excludeLowest: e.target.checked,
                  })
                }
                className="w-6 h-6 rounded border-accent-primary bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary cursor-pointer"
              />
              <div>
                <span className="text-text-primary font-semibold text-lg">
                  最低スコアを除外
                </span>
                <p className="text-text-secondary text-sm">
                  最低スコアを1つ除外して平均を計算
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* 適用範囲 */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">適用範囲</h3>

          <div className="card-clay-inset p-4 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={localRules.applyToIndividual}
                onChange={(e) =>
                  setLocalRules({
                    ...localRules,
                    applyToIndividual: e.target.checked,
                  })
                }
                className="w-6 h-6 rounded border-accent-primary bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary cursor-pointer"
              />
              <div>
                <span className="text-text-primary font-semibold text-lg">
                  個人統計に適用
                </span>
                <p className="text-text-secondary text-sm">
                  各プレイヤーの統計計算時にルールを適用
                </p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={localRules.applyToTeam}
                onChange={(e) =>
                  setLocalRules({
                    ...localRules,
                    applyToTeam: e.target.checked,
                  })
                }
                className="w-6 h-6 rounded border-accent-primary bg-bg-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary cursor-pointer"
              />
              <div>
                <span className="text-text-primary font-semibold text-lg">
                  チーム統計に適用
                </span>
                <p className="text-text-secondary text-sm">
                  チーム統計計算時にルールを適用
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* 説明 */}
        <div className="card-clay-inset p-4">
          <h4 className="text-text-primary font-semibold mb-2">
            ルールの説明
          </h4>
          <ul className="text-text-secondary text-sm space-y-1 list-disc list-inside">
            <li>
              最高・最低スコアを1つずつ除外して平均を計算することができます
            </li>
            <li>調子が悪かった日のスコアを除外したい時などに便利です</li>
            <li>個人統計とチーム統計で別々に適用/非適用を選択できます</li>
          </ul>
        </div>

        {/* ボタン */}
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 btn-clay-primary py-3 font-semibold text-lg"
          >
            {isSaved ? "✓ 保存しました" : "設定を保存"}
          </button>
          <button
            onClick={handleReset}
            className="btn-clay px-6 py-3 font-semibold text-text-primary"
          >
            リセット
          </button>
        </div>
      </div>
    </div>
  );
}
