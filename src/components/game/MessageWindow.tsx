"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";

interface MessageWindowProps {
  text: string;
  speaker?: string;
  location?: string;
  onComplete?: () => void;
}

export function MessageWindow({ text, speaker, location, onComplete }: MessageWindowProps) {
  const { displayedText, isDone, skip } = useTypewriter(text, { speed: 35 });
  const [showCursor, setShowCursor] = useState(true);

  // タイプ完了時にコールバック
  useEffect(() => {
    if (isDone && onComplete) {
      onComplete();
    }
  }, [isDone, onComplete]);

  // カーソル点滅
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {/* 現在地ラベル */}
      <AnimatePresence>
        {location && (
          <motion.div
            key={location}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm font-mono text-yellow-400 tracking-widest uppercase border-l-2 border-yellow-400 pl-3"
          >
            📍 {location}
          </motion.div>
        )}
      </AnimatePresence>

      {/* メッセージボックス */}
      <div
        className="relative border-2 border-white/70 bg-black/90 p-6 rounded-sm cursor-pointer select-none min-h-[180px]"
        onClick={skip}
        title="クリックでスキップ"
      >
        {/* 話者名 */}
        {speaker && (
          <div className="absolute -top-4 left-4 bg-black px-3 py-0.5 text-white font-bold text-base tracking-wide border border-white/60">
            {speaker}
          </div>
        )}

        {/* テキスト本文 */}
        <p className="text-white text-xl leading-relaxed font-mono whitespace-pre-wrap">
          {displayedText}
          {!isDone && (
            <span className={`inline-block w-0.5 h-5 bg-white ml-0.5 align-middle ${showCursor ? "opacity-100" : "opacity-0"}`} />
          )}
        </p>

        {/* 完了インジケーター */}
        {isDone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="absolute bottom-3 right-5 text-white/80 text-sm"
          >
            ▼
          </motion.div>
        )}
      </div>

      {!isDone && (
        <p className="text-white/40 text-xs text-right font-mono">クリックでスキップ</p>
      )}
    </div>
  );
}
