"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Player, Team, RuleSettings, SessionData } from "@/types";
import { v4 as uuidv4 } from "uuid";

interface AppContextType {
  players: Player[];
  teams: Team[];
  rules: RuleSettings;
  addPlayer: (name: string) => void;
  updatePlayer: (id: string, name: string) => void;
  deletePlayer: (id: string) => void;
  addTeam: (name: string) => void;
  updateTeam: (id: string, name: string) => void;
  deleteTeam: (id: string) => void;
  assignPlayerToTeam: (playerId: string, teamId: string | null) => void;
  updateScore: (playerId: string, gameIndex: number, score: number) => void;
  deleteScore: (playerId: string, gameIndex: number) => void;
  addGame: () => void;
  deleteGame: (gameIndex: number) => void;
  updateRules: (rules: RuleSettings) => void;
  resetAllData: () => void;
  resetScoresOnly: () => void;
  resetTeamsOnly: () => void;
  resetRules: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "bowling-score-session";

const defaultRules: RuleSettings = {
  excludeHighest: false,
  excludeLowest: false,
  applyToIndividual: false,
  applyToTeam: false,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [rules, setRules] = useState<RuleSettings>(defaultRules);

  // Load data from sessionStorage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data: SessionData = JSON.parse(stored);
        setPlayers(data.players);
        setTeams(data.teams);
        setRules(data.rules);
      }
    } catch (error) {
      console.error("Failed to load session data:", error);
    }
  }, []);

  // Save data to sessionStorage whenever state changes
  useEffect(() => {
    try {
      const data: SessionData = {
        players,
        teams,
        rules,
        createdAt: new Date().toISOString(),
      };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Failed to save session data:", error);
    }
  }, [players, teams, rules]);

  const addPlayer = (name: string) => {
    const newPlayer: Player = {
      id: uuidv4(),
      name,
      teamId: null,
      scores: [],
    };
    setPlayers((prev) => [...prev, newPlayer]);
  };

  const updatePlayer = (id: string, name: string) => {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { ...player, name } : player))
    );
  };

  const deletePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id));
    setTeams((prev) =>
      prev.map((team) => ({
        ...team,
        playerIds: team.playerIds.filter((pid) => pid !== id),
      }))
    );
  };

  const addTeam = (name: string) => {
    const newTeam: Team = {
      id: uuidv4(),
      name,
      playerIds: [],
    };
    setTeams((prev) => [...prev, newTeam]);
  };

  const updateTeam = (id: string, name: string) => {
    setTeams((prev) =>
      prev.map((team) => (team.id === id ? { ...team, name } : team))
    );
  };

  const deleteTeam = (id: string) => {
    setTeams((prev) => prev.filter((team) => team.id !== id));
    setPlayers((prev) =>
      prev.map((player) =>
        player.teamId === id ? { ...player, teamId: null } : player
      )
    );
  };

  const assignPlayerToTeam = (playerId: string, teamId: string | null) => {
    setPlayers((prev) =>
      prev.map((player) =>
        player.id === playerId ? { ...player, teamId } : player
      )
    );
  };

  const updateScore = (playerId: string, gameIndex: number, score: number) => {
    setPlayers((prev) =>
      prev.map((player) => {
        if (player.id === playerId) {
          const newScores = [...player.scores];
          newScores[gameIndex] = score;
          return { ...player, scores: newScores };
        }
        return player;
      })
    );
  };

  const deleteScore = (playerId: string, gameIndex: number) => {
    setPlayers((prev) =>
      prev.map((player) => {
        if (player.id === playerId) {
          const newScores = [...player.scores];
          newScores.splice(gameIndex, 1);
          return { ...player, scores: newScores };
        }
        return player;
      })
    );
  };

  const addGame = () => {
    setPlayers((prev) =>
      prev.map((player) => ({
        ...player,
        scores: [...player.scores, 0],
      }))
    );
  };

  const deleteGame = (gameIndex: number) => {
    setPlayers((prev) =>
      prev.map((player) => {
        const newScores = [...player.scores];
        newScores.splice(gameIndex, 1);
        return { ...player, scores: newScores };
      })
    );
  };

  const updateRules = (newRules: RuleSettings) => {
    setRules(newRules);
  };

  const resetAllData = () => {
    setPlayers([]);
    setTeams([]);
    setRules(defaultRules);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  const resetScoresOnly = () => {
    setPlayers((prev) =>
      prev.map((player) => ({
        ...player,
        scores: [],
      }))
    );
  };

  const resetTeamsOnly = () => {
    setTeams([]);
    setPlayers((prev) =>
      prev.map((player) => ({
        ...player,
        teamId: null,
      }))
    );
  };

  const resetRules = () => {
    setRules(defaultRules);
  };

  return (
    <AppContext.Provider
      value={{
        players,
        teams,
        rules,
        addPlayer,
        updatePlayer,
        deletePlayer,
        addTeam,
        updateTeam,
        deleteTeam,
        assignPlayerToTeam,
        updateScore,
        deleteScore,
        addGame,
        deleteGame,
        updateRules,
        resetAllData,
        resetScoresOnly,
        resetTeamsOnly,
        resetRules,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
