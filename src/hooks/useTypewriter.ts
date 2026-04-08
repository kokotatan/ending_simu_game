import { useState, useEffect, useCallback, useRef } from "react";

interface UseTypewriterOptions {
  /** 1文字あたりの表示速度（ms） */
  speed?: number;
  /** テキストが変わったら自動でリセットして開始 */
  autoStart?: boolean;
}

interface UseTypewriterReturn {
  displayedText: string;
  isDone: boolean;
  /** アニメーションをスキップして全文表示 */
  skip: () => void;
  /** テキストを再生 */
  restart: () => void;
}

export function useTypewriter(
  text: string,
  options: UseTypewriterOptions = {}
): UseTypewriterReturn {
  const { speed = 40, autoStart = true } = options;

  const [displayedText, setDisplayedText] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fullTextRef = useRef(text);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const skip = useCallback(() => {
    clearTimer();
    setDisplayedText(fullTextRef.current);
    setIsDone(true);
  }, [clearTimer]);

  const restart = useCallback(() => {
    clearTimer();
    indexRef.current = 0;
    setDisplayedText("");
    setIsDone(false);
  }, [clearTimer]);

  // テキストが変わったらリスタート
  useEffect(() => {
    fullTextRef.current = text;
    if (autoStart) {
      restart();
    }
  }, [text, autoStart, restart]);

  // タイプライターループ
  useEffect(() => {
    if (isDone) return;

    const tick = () => {
      const current = indexRef.current;
      if (current >= fullTextRef.current.length) {
        setIsDone(true);
        return;
      }
      setDisplayedText(fullTextRef.current.slice(0, current + 1));
      indexRef.current = current + 1;
      timerRef.current = setTimeout(tick, speed);
    };

    timerRef.current = setTimeout(tick, speed);
    return clearTimer;
  }, [isDone, speed, clearTimer]);

  return { displayedText, isDone, skip, restart };
}
