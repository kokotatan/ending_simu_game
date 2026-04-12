"use client";

import { useEffect, useState, useCallback } from "react";
import { useGameStore } from "@/store/useGameStore";
import { useRouter } from "next/navigation";
import { MessageWindow } from "@/components/game/MessageWindow";
import { ChoiceMenu } from "@/components/game/ChoiceMenu";
import { CharacterView } from "@/components/game/CharacterView";

export default function PlayScreen() {
  const { 
    selectedScenario, 
    currentNode, 
    makeChoice, 
  } = useGameStore();

  const router = useRouter();

  const [textIndex, setTextIndex] = useState(0);
  const [isTextDone, setIsTextDone] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedScenario) {
      router.push("/");
    }
  }, [selectedScenario, router]);

  useEffect(() => {
    setTextIndex(0);
    setIsTextDone(false);
    // Clear history on node change or append? 
    // Usually, we want to see the progress.
  }, [currentNode?.id]);

  const textArray = currentNode?.text || [];
  const currentText = textArray[textIndex] || "";
  const isLastPage = textIndex === textArray.length - 1;

  const handleNext = useCallback(() => {
    if (!isTextDone) return;
    
    // Add current text to history before moving to next
    setHistory(prev => [...prev, currentText]);

    if (!isLastPage) {
      setTextIndex(p => p + 1);
      setIsTextDone(false);
    }
  }, [isTextDone, isLastPage, currentText]);

  if (!selectedScenario || !currentNode) return null;

  // Character ID to Portrait Mapping
  const charPortraits: Record<string, string> = {
    grandpa_hacker: "/portraits/yoshiaki.png",
    tired_daughter: "/portraits/mariko.png",
    old_mother: "/portraits/sumiko.png",
    elderly_woman: "/portraits/yoko.png",
    angry_clerk: "/portraits/clerk.png",
    bored_clerk: "/portraits/clerk.png",
    kazuko: "/portraits/kazuko.png",
    sumiko: "/portraits/sumiko.png",
  };

  const activePortrait = charPortraits[currentNode.character] || selectedScenario.portraitPath;

  const showChoices = isLastPage && isTextDone && currentNode.choices.length > 0;
  const isEnd = isLastPage && isTextDone && currentNode.choices.length === 0;

  return (
    <div className="flex flex-col min-h-screen max-w-5xl mx-auto w-full p-6 bg-black font-dot text-white relative">
      
      {/* 画面最上部：ステータスバー */}
      <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-2">
        <div className="text-xs md:text-xl tracking-widest opacity-80 whitespace-nowrap overflow-hidden text-ellipsis flex-1 pr-4">
          {selectedScenario.title}
        </div>
        <div className="flex gap-2 flex-shrink-0">
          {selectedScenario.stats.map(stat => (
            <div key={stat.label} className="flex items-center gap-1 md:gap-2">
              <span className="text-[10px] md:text-sm opacity-90">{stat.label}</span>
              <div className="w-10 md:w-24 h-2 md:h-3 bg-zinc-900 border border-zinc-700 relative">
                <div 
                  className="h-full transition-all duration-500" 
                  style={{ width: `${stat.value}%`, backgroundColor: stat.color === 'orange' ? '#f97316' : stat.color === 'red' ? '#ef4444' : '#ffffff' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* メインコンテンツ：ヒストリーとナラティブ */}
      <div className="flex-grow flex flex-col items-center justify-center text-center space-y-6 mb-24 px-4 overflow-y-auto scrolling-text-container">
        {history.slice(-2).map((h, i) => (
          <p key={i} className="text-gray-500 text-xl opacity-30 animate-in fade-in duration-700 leading-relaxed">
            {h}
          </p>
        ))}
        
        {/* 現在のメッセージ（タイピング中、または完了） */}
        <div className="w-full max-w-3xl mt-4">
          {/* ポートレート表示 (中央) */}
          <div className="mb-8 flex justify-center">
             <div className="w-64 h-64 border-4 border-white/20 p-1 bg-zinc-900">
                <img 
                  key={activePortrait}
                  src={activePortrait} 
                  alt="portrait" 
                  className="w-full h-full object-cover grayscale brightness-90 animate-in fade-in slide-in-from-bottom-2 duration-500" 
                />
             </div>
          </div>

          <div onClick={handleNext} className={isTextDone && !isLastPage ? "cursor-pointer" : ""}>
            <MessageWindow 
              text={currentText}
              speakerName={currentNode.speakerName || selectedScenario.speakerName}
              onComplete={() => setIsTextDone(true)}
            />
          </div>
        </div>

        <div className="w-full max-w-2xl">
          {showChoices && (
            <div className="mt-8 space-y-6">
               <p className="text-xl text-orange-500 mb-4 tracking-tighter italic">ー どうする？</p>
               <ChoiceMenu 
                  choices={currentNode.choices}
                  onSelect={makeChoice}
               />
            </div>
          )}

          {isEnd && (
            <div className="flex flex-col items-center gap-10 mt-12 animate-in zoom-in duration-1000">
              <p className="text-white text-5xl tracking-[1em] opacity-80">終わり</p>
              <button 
                className="pixel-button-orange p-6 px-16 text-2xl"
                onClick={() => {
                  setHistory([]);
                  router.push("/");
                }}
              >
                タイトルへもどる
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
