"use client";

import { useEffect, useState } from "react";
import { useTypewriter } from "@/hooks/useTypewriter";

interface MessageWindowProps {
  text: string;
  speakerName?: string;
  onComplete?: () => void;
}

export function MessageWindow({ text, speakerName, onComplete }: MessageWindowProps) {
  const { displayedText, isDone, skip } = useTypewriter(text, { speed: 30 });
  const [showIndicator, setShowIndicator] = useState(true);

  useEffect(() => {
    if (isDone && onComplete) onComplete();
  }, [isDone, onComplete]);

  // Blink indicator
  useEffect(() => {
    if (!isDone) {
      setShowIndicator(false);
      return;
    }
    const interval = setInterval(() => setShowIndicator((prev) => !prev), 500);
    return () => clearInterval(interval);
  }, [isDone]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-0">
      {speakerName && (
        <div className="inline-block border-x-2 border-t-2 border-white/60 bg-black text-white px-5 py-2 text-xl tracking-tighter">
          {speakerName}
        </div>
      )}
      <div 
        className="border-2 border-white/60 min-h-[160px] relative w-full cursor-pointer select-none bg-black p-8"
        onClick={() => !isDone && skip()}
      >
        <div className="text-white text-2xl sm:text-3xl leading-relaxed whitespace-pre-wrap tracking-wide font-dot">
          {displayedText}
        </div>
        
        {isDone && (
          <div 
            className={`absolute bottom-3 right-5 text-xl ${showIndicator ? 'opacity-100' : 'opacity-0'}`}
          >
            ...
          </div>
        )}
      </div>
    </div>
  );
}
