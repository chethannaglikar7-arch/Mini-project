// src/hooks/useVisualTimer.js
import { useCallback, useEffect, useState } from 'react';

export function useVisualTimer(initialSeconds = 120, onComplete) {
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setTotalSeconds(initialSeconds);
    setRemainingSeconds(initialSeconds);
    setIsRunning(false);
  }, [initialSeconds]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setIsRunning(false);
          if (typeof onComplete === 'function') {
            onComplete();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, onComplete]);

  const start = useCallback(() => {
    setRemainingSeconds((prev) => (prev > 0 ? prev : totalSeconds));
    setIsRunning(true);
  }, [totalSeconds]);

  const pause = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setRemainingSeconds(totalSeconds);
  }, [totalSeconds]);

  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;

  return {
    totalSeconds,
    remainingSeconds,
    isRunning,
    progress,
    start,
    pause,
    reset,
  };
}