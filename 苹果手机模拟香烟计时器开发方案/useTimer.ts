/**
 * Ember - Timer Hook
 * Manages countdown timer state and cigarette burn progress
 */

import { useCallback, useEffect, useRef, useState } from 'react';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished';

export interface TimerState {
  status: TimerStatus;
  totalSeconds: number;
  remainingSeconds: number;
  progress: number; // 0 = full cigarette, 1 = burned out
}

export interface UseTimerReturn {
  timerState: TimerState;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  setDuration: (seconds: number) => void;
}

export function useTimer(initialSeconds = 300): UseTimerReturn {
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const remainingAtPauseRef = useRef<number>(initialSeconds);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    if (status === 'running') return;
    setStatus('running');
    startTimeRef.current = Date.now();
    remainingAtPauseRef.current = totalSeconds;
    setRemainingSeconds(totalSeconds);

    intervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, remainingAtPauseRef.current - elapsed);
      setRemainingSeconds(remaining);

      if (remaining <= 0) {
        clearTimer();
        setStatus('finished');
      }
    }, 100);
  }, [status, totalSeconds, clearTimer]);

  const pause = useCallback(() => {
    if (status !== 'running') return;
    clearTimer();
    setStatus('paused');
    const elapsed = (Date.now() - startTimeRef.current) / 1000;
    remainingAtPauseRef.current = Math.max(0, remainingAtPauseRef.current - elapsed);
    setRemainingSeconds(remainingAtPauseRef.current);
  }, [status, clearTimer]);

  const resume = useCallback(() => {
    if (status !== 'paused') return;
    setStatus('running');
    startTimeRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, remainingAtPauseRef.current - elapsed);
      setRemainingSeconds(remaining);

      if (remaining <= 0) {
        clearTimer();
        setStatus('finished');
      }
    }, 100);
  }, [status, clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setStatus('idle');
    setRemainingSeconds(totalSeconds);
    remainingAtPauseRef.current = totalSeconds;
  }, [clearTimer, totalSeconds]);

  const setDuration = useCallback((seconds: number) => {
    clearTimer();
    setStatus('idle');
    setTotalSeconds(seconds);
    setRemainingSeconds(seconds);
    remainingAtPauseRef.current = seconds;
  }, [clearTimer]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const progress = totalSeconds > 0
    ? Math.min(1, 1 - remainingSeconds / totalSeconds)
    : 0;

  return {
    timerState: {
      status,
      totalSeconds,
      remainingSeconds,
      progress,
    },
    start,
    pause,
    resume,
    reset,
    setDuration,
  };
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
