"use client";

import { useState } from "react";
import { useGameStore } from "@/store/useGameStore";
import { useRouter } from "next/navigation";
import { scenarioPasswordLabyrinth } from "@/data/scenarios/scenario1_password_labyrinth";
import { scenarioJikkaDungeon } from "@/data/scenarios/scenario2_jikka_dungeon";
import { scenarioLegendOfHanko } from "@/data/scenarios/scenario3_legend_of_hanko";
import { scenarioInheritance } from "@/data/scenarios/scenario4_inheritance";
import { scenarioTaxOptimization } from "@/data/scenarios/scenario5_tax_optimization";
import { scenarioMountain } from "@/data/scenarios/scenario6_mountain";
import { scenarioGuardianship } from "@/data/scenarios/scenario7_guardianship";

const scenarios = [scenarioPasswordLabyrinth, scenarioJikkaDungeon, scenarioLegendOfHanko, scenarioInheritance, scenarioTaxOptimization, scenarioMountain, scenarioGuardianship];

export default function Home() {
  const startScenario = useGameStore((state) => state.startScenario);
  const router = useRouter();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const selectedSc = selectedIdx !== null ? scenarios[selectedIdx] : null;

  const handleStart = () => {
    if (selectedSc) {
      startScenario(selectedSc);
      router.push("/play");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white p-4 max-w-5xl mx-auto w-full font-dot bg-black">
      {/* キャラクター選択グリッド（未選択時のみ表示） */}
      {!selectedSc && (
        <>
          <div className="text-center mb-10 w-full">
            <h1 className="text-4xl md:text-5xl mb-2 tracking-widest text-white leading-tight">
              ー キャラクターを選ぶ ー
            </h1>
            <p className="text-xl text-gray-400">誰の終活を追体験しますか？</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
            {scenarios.map((sc, i) => (
              <div 
                key={sc.id}
                className="pixel-border cursor-pointer transition-all flex items-start gap-4 p-4 hover:bg-zinc-800"
                onClick={() => setSelectedIdx(i)}
              >
                <div className="w-24 h-24 flex-shrink-0 bg-black border-2 border-white overflow-hidden">
                  <img src={sc.portraitPath} alt={sc.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-2xl font-bold">{sc.speakerName}</h2>
                      <p className="text-xs text-gray-400 leading-tight mb-1">{sc.school}</p>
                    </div>
                    <div className="text-[10px] text-gray-500">{sc.subtitle}</div>
                  </div>
                  <p className="text-xs text-white leading-tight line-clamp-2 mt-2">
                    「{sc.theme}」
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 詳細プロファイル（選択時のみ表示） */}
      {selectedSc && (
        <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          <button 
            className="mb-4 text-gray-400 hover:text-white flex items-center gap-2"
            onClick={() => setSelectedIdx(null)}
          >
            <span>←</span> キャラクター選択に戻る
          </button>
          <div className="pixel-border-orange p-6 border-orange-900 border-2 bg-black relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl text-orange-500 font-bold mb-1">{selectedSc.speakerName}</h2>
                <p className="text-sm text-gray-400">{selectedSc.school}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">初期資金</p>
                <p className="text-xl text-white">¥{selectedSc.initialMoney.toLocaleString()}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed mb-6">
              {selectedSc.bio}
            </p>

            <div className="mb-8">
              <p className="text-xs text-orange-500 mb-2">テーマ</p>
              <p className="text-lg text-white border-b border-zinc-800 pb-2 mb-4">
                {selectedSc.theme}
              </p>
              <div className="flex gap-2">
                {selectedSc.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 border border-white text-[10px] text-white">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <button 
              className="w-full py-4 text-xl flex items-center justify-center gap-2 pixel-button-orange"
              onClick={handleStart}
            >
              <span className="text-orange-500 text-2xl">❤</span> {selectedSc.speakerName} の終活を始める
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
