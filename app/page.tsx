"use client";

import { useState } from "react";
import PlayerList from "@/components/PlayerList";
import ScoreInput from "@/components/ScoreInput";
import Statistics from "@/components/Statistics";
import TeamManager from "@/components/TeamManager";
import DataReset from "@/components/DataReset";
import RuleSettings from "@/components/RuleSettings";
import AdSense from "@/components/AdSense";

export default function Home() {
  const [view, setView] = useState<"individual" | "team" | "settings">(
    "individual"
  );

  return (
    <div className="space-y-6">
      {/* タブ切り替え */}
      <div className="card-clay p-2" role="tablist" aria-label="メインナビゲーション">
        <div className="flex gap-2">
          <button
            role="tab"
            aria-selected={view === "individual"}
            aria-controls="individual-panel"
            onClick={() => setView("individual")}
            className={`flex-1 py-3 px-4 text-base font-semibold rounded-xl transition-all ${
              view === "individual"
                ? "shadow-lg"
                : "text-text-secondary hover:text-text-primary"
            }`}
            style={view === "individual" ? {
              background: 'linear-gradient(145deg, #bee3f8, #90cdf4)',
              boxShadow: '4px 4px 8px rgba(144, 205, 244, 0.3), -2px -2px 6px rgba(255, 255, 255, 0.5)',
              color: '#2d3748'
            } : {}}
          >
            個人
          </button>
          <button
            role="tab"
            aria-selected={view === "team"}
            aria-controls="team-panel"
            onClick={() => setView("team")}
            className={`flex-1 py-3 px-4 text-base font-semibold rounded-xl transition-all ${
              view === "team"
                ? "shadow-lg"
                : "text-text-secondary hover:text-text-primary"
            }`}
            style={view === "team" ? {
              background: 'linear-gradient(145deg, #fbb6ce, #f687b3)',
              boxShadow: '4px 4px 8px rgba(246, 135, 179, 0.3), -2px -2px 6px rgba(255, 255, 255, 0.5)',
              color: '#2d3748'
            } : {}}
          >
            チーム
          </button>
          <button
            role="tab"
            aria-selected={view === "settings"}
            aria-controls="settings-panel"
            onClick={() => setView("settings")}
            className={`flex-1 py-3 px-4 text-base font-semibold rounded-xl transition-all ${
              view === "settings"
                ? "shadow-lg"
                : "text-text-secondary hover:text-text-primary"
            }`}
            style={view === "settings" ? {
              background: 'linear-gradient(145deg, #c4f1f9, #b2f5ea)',
              boxShadow: '4px 4px 8px rgba(178, 245, 234, 0.3), -2px -2px 6px rgba(255, 255, 255, 0.5)',
              color: '#2d3748'
            } : {}}
          >
            設定
          </button>
        </div>
      </div>

      <div role="tabpanel" id="individual-panel" aria-labelledby="individual-tab" hidden={view !== "individual"}>
        {view === "individual" && (
          <>
            <PlayerList />
            <ScoreInput />
            <Statistics />

            {/* 個人タブ内広告 */}
            <div className="w-full flex justify-center mt-6" style={{ minWidth: "300px", maxWidth: "100%" }}>
              <AdSense
                adSlot="5694054032"
                adFormat="auto"
                fullWidthResponsive={true}
                style={{ display: "block", width: "100%", minHeight: "250px" }}
              />
            </div>
          </>
        )}
      </div>

      <div role="tabpanel" id="team-panel" aria-labelledby="team-tab" hidden={view !== "team"}>
        {view === "team" && (
          <>
            <TeamManager />

            {/* チームタブ内広告 */}
            <div className="w-full flex justify-center mt-6" style={{ minWidth: "300px", maxWidth: "100%" }}>
              <AdSense
                adSlot="2845489877"
                adFormat="auto"
                fullWidthResponsive={true}
                style={{ display: "block", width: "100%", minHeight: "250px" }}
              />
            </div>
          </>
        )}
      </div>

      <div role="tabpanel" id="settings-panel" aria-labelledby="settings-tab" hidden={view !== "settings"}>
        {view === "settings" && (
          <div className="space-y-6">
            <RuleSettings />
            <DataReset />

            {/* 設定タブ内広告 */}
            <div className="w-full flex justify-center" style={{ minWidth: "300px", maxWidth: "100%" }}>
              <AdSense
                adSlot="6623992326"
                adFormat="auto"
                fullWidthResponsive={true}
                style={{ display: "block", width: "100%", minHeight: "250px" }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
