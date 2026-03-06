/**
 * Ember - CigaretteCanvas Component
 * v1.2 - Complete rewrite for Android WebView compatibility
 *
 * Key fixes:
 * 1. Canvas sized via explicit pixel values (not CSS %), avoids 0x0 bug
 * 2. No DPR scaling on ctx (draw in raw pixels, scale canvas CSS size down)
 * 3. Canvas pointer-events:none so UI buttons above it always work
 * 4. Tap handled by a transparent overlay div (not canvas)
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createCigaretteState,
  renderBackground,
  renderCigarette,
} from '../game/cigaretteRenderer';
import type { CigaretteState, DrawConfig } from '../game/cigaretteRenderer';
import type { TimerStatus } from '../hooks/useTimer';
import type { CigaretteStyle } from '../contexts/SettingsContext';

interface CigaretteCanvasProps {
  progress: number;
  status: TimerStatus;
  cigaretteStyle: CigaretteStyle;
  smokeIntensity: number;
  onTap: () => void;
}

export default function CigaretteCanvas({
  progress,
  status,
  cigaretteStyle,
  smokeIntensity,
  onTap,
}: CigaretteCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<CigaretteState>(createCigaretteState());
  const animFrameRef = useRef<number>(0);
  const lastTapRef = useRef<number>(0);
  const [canvasSize, setCanvasSize] = useState({ w: 0, h: 0 });

  // Sync progress/status into state ref
  useEffect(() => {
    stateRef.current.progress = progress;
    stateRef.current.isLit = status === 'running';
  }, [progress, status]);

  useEffect(() => {
    if (status === 'idle') {
      stateRef.current = createCigaretteState();
    }
  }, [status]);

  // Measure real pixel size once on mount and on resize
  useEffect(() => {
    const measure = () => {
      // Use window dimensions as the authoritative source
      // (avoids getBoundingClientRect returning 0 in Android WebView)
      const w = window.innerWidth || document.documentElement.clientWidth || 375;
      const h = window.innerHeight || document.documentElement.clientHeight || 667;
      setCanvasSize({ w, h });
    };

    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', () => {
      // Small delay to let the browser update dimensions after rotation
      setTimeout(measure, 150);
    });
    return () => {
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Render loop — only starts once we have real dimensions
  useEffect(() => {
    const { w, h } = canvasSize;
    if (w < 10 || h < 10) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas buffer to exact pixel dimensions (no DPR scaling to keep it simple)
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loop = (time: number) => {
      const state = stateRef.current;

      // Render background
      const totalCigHeight = h * 0.60;
      const cigBottom = h * 0.82;
      const cigTop = cigBottom - totalCigHeight;
      const emberY = cigTop + totalCigHeight * state.progress;
      const emberX = w / 2;

      renderBackground(ctx, w, h, emberY, emberX, state.progress, state.isLit, state.emberIntensity);

      const config: DrawConfig = {
        canvasWidth: w,
        canvasHeight: h,
        style: cigaretteStyle,
      };

      // Cap particles by intensity setting
      const maxParticles = Math.max(1, Math.floor(25 * smokeIntensity));
      if (state.particles.length > maxParticles) {
        state.particles.splice(maxParticles);
      }

      renderCigarette(ctx, state, config, time);

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [canvasSize, cigaretteStyle, smokeIntensity]);

  const handleTap = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const now = Date.now();
    if (now - lastTapRef.current < 300) return;
    lastTapRef.current = now;
    onTap();
  }, [onTap]);

  const { w, h } = canvasSize;

  return (
    <>
      {/* Canvas — pointer-events:none so it never blocks UI elements above */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: w > 0 ? `${w}px` : '100%',
          height: h > 0 ? `${h}px` : '100%',
          display: 'block',
          pointerEvents: 'none',   // ← critical: never intercept touch events
          zIndex: 0,
        }}
      />

      {/* Transparent tap overlay — covers full screen but sits BELOW UI buttons */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,               // above canvas, below UI buttons (z-index 10+)
          WebkitTapHighlightColor: 'transparent',
        }}
        onTouchStart={handleTap}
        onClick={handleTap}
      />
    </>
  );
}
