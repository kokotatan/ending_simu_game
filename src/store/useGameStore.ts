import { create } from "zustand";
import { Scenario, SceneNode, Tip, PlayerParams, ParamDelta } from "@/data/types";

interface GameState {
  // --- シナリオ選択 ---
  selectedScenario: Scenario | null;

  // --- プレイ中の状態 ---
  currentNode: SceneNode | null;
  playerParams: PlayerParams;
  acquiredTips: Tip[];
  isTipsModalOpen: boolean;
  isGameOver: boolean;
  isEnding: boolean;

  // --- アクション ---
  startScenario: (scenario: Scenario) => void;
  makeChoice: (nextNodeId: string, tipIds?: string[], paramDelta?: ParamDelta) => void;
  acquireTips: (tipIds: string[]) => void;
  openTipsModal: () => void;
  closeTipsModal: () => void;
  resetGame: () => void;
}

const initialPlayerParams: PlayerParams = {
  energy: 100,
  money: 10000,
  stress: 0,
};

export const useGameStore = create<GameState>((set, get) => ({
  selectedScenario: null,
  currentNode: null,
  playerParams: initialPlayerParams,
  acquiredTips: [],
  isTipsModalOpen: false,
  isGameOver: false,
  isEnding: false,

  startScenario: (scenario) => {
    const startNode = scenario.nodes[scenario.startNodeId];
    const tips: Tip[] = [];

    // 開始ノードの自動TIPS取得
    if (startNode.autoTipIds) {
      startNode.autoTipIds.forEach((id) => {
        const tip = scenario.tips[id];
        if (tip) tips.push(tip);
      });
    }

    set({
      selectedScenario: scenario,
      currentNode: startNode,
      playerParams: { ...scenario.initialParams },
      acquiredTips: tips,
      isTipsModalOpen: false,
      isGameOver: false,
      isEnding: false,
    });
  },

  makeChoice: (nextNodeId, tipIds = [], paramDelta = {}) => {
    const { selectedScenario, playerParams } = get();
    if (!selectedScenario) return;

    // パラメーター更新
    const newParams: PlayerParams = {
      energy: Math.max(0, Math.min(100, playerParams.energy + (paramDelta.energy ?? 0))),
      money: Math.max(0, playerParams.money + (paramDelta.money ?? 0)),
      stress: Math.max(0, Math.min(100, playerParams.stress + (paramDelta.stress ?? 0))),
    };

    // TIPS取得
    const newTips: Tip[] = [];
    tipIds.forEach((id) => {
      const tip = selectedScenario.tips[id];
      const alreadyHas = get().acquiredTips.some((t) => t.id === id);
      if (tip && !alreadyHas) newTips.push(tip);
    });

    const nextNode = selectedScenario.nodes[nextNodeId];
    const isEnding = !nextNode || nextNode.choices.length === 0;

    // 次のノードの自動TIPS
    const autoTips: Tip[] = [];
    if (nextNode?.autoTipIds) {
      nextNode.autoTipIds.forEach((id) => {
        const tip = selectedScenario.tips[id];
        const alreadyHas = get().acquiredTips.some((t) => t.id === id);
        if (tip && !alreadyHas) autoTips.push(tip);
      });
    }

    set((state) => ({
      currentNode: nextNode ?? null,
      playerParams: newParams,
      acquiredTips: [...state.acquiredTips, ...newTips, ...autoTips],
      isGameOver: newParams.energy <= 0,
      isEnding,
    }));
  },

  acquireTips: (tipIds) => {
    const { selectedScenario } = get();
    if (!selectedScenario) return;

    const newTips: Tip[] = [];
    tipIds.forEach((id) => {
      const tip = selectedScenario.tips[id];
      const alreadyHas = get().acquiredTips.some((t) => t.id === id);
      if (tip && !alreadyHas) newTips.push(tip);
    });

    set((state) => ({ acquiredTips: [...state.acquiredTips, ...newTips] }));
  },

  openTipsModal: () => set({ isTipsModalOpen: true }),
  closeTipsModal: () => set({ isTipsModalOpen: false }),

  resetGame: () =>
    set({
      selectedScenario: null,
      currentNode: null,
      playerParams: initialPlayerParams,
      acquiredTips: [],
      isTipsModalOpen: false,
      isGameOver: false,
      isEnding: false,
    }),
}));
