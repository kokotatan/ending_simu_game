import { create } from "zustand";
import { Scenario, Node, Choice } from "@/data/types";

interface GameState {
  // --- シナリオ選択 ---
  selectedScenario: Scenario | null;

  // --- プレイ中の状態 ---
  currentNode: Node | null;
  playerParams: {
    energy: number;
    money: number;
  };

  // --- アクション ---
  startScenario: (scenario: Scenario) => void;
  makeChoice: (nextNodeId: string) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  selectedScenario: null,
  currentNode: null,
  playerParams: {
    energy: 100,
    money: 0,
  },

  startScenario: (scenario) => {
    const startNode = scenario.nodes[scenario.initialNodeId];
    set({
      selectedScenario: scenario,
      currentNode: startNode,
      playerParams: {
        energy: 100,
        money: 0,
      },
    });
  },

  makeChoice: (nextNodeId) => {
    const { selectedScenario } = get();
    if (!selectedScenario) return;

    const nextNode = selectedScenario.nodes[nextNodeId];
    
    set({
      currentNode: nextNode ?? null,
    });
  },

  resetGame: () =>
    set({
      selectedScenario: null,
      currentNode: null,
    }),
}));
