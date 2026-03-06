/**
 * Ember - Home Page (Main Screen)
 * v1.2 - Fixed z-index layering and touch event handling
 *
 * Layer stack (bottom to top):
 *   z=0  Canvas (pointerEvents:none)
 *   z=1  Tap overlay div (covers screen, triggers start/pause)
 *   z=10 UI overlay (timer, progress bar — pointerEvents:none on container)
 *   z=20 Settings button (pointerEvents:auto, explicit high z-index)
 *   z=30 Settings panel / Finished overlay
 *   z=50 Splash screen
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Settings } from 'lucide-react';
import CigaretteCanvas from '../components/CigaretteCanvas';
import SettingsPanel from '../components/SettingsPanel';
import FinishedOverlay from '../components/FinishedOverlay';
import SplashScreen from '../components/SplashScreen';
import { useTimer, formatTime } from '../hooks/useTimer';
import { useSettings } from '../contexts/SettingsContext';
import {
  initAudio,
  playIgnition,
  playPause,
  playCompletion,
  startCrackling,
  stopCrackling,
  setMasterVolume,
} from '../game/audioEngine';

export default function Home() {
  const { settings } = useSettings();
  const [showSplash, setShowSplash] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const audioInitRef = useRef(false);
  const prevStatusRef = useRef<string>('idle');

  const { timerState, start, pause, resume, reset, setDuration } = useTimer(settings.durationSeconds);

  // Sync duration when settings change
  useEffect(() => {
    if (timerState.status === 'idle') {
      setDuration(settings.durationSeconds);
    }
  }, [settings.durationSeconds, timerState.status, setDuration]);

  // Sync audio volume
  useEffect(() => {
    setMasterVolume(settings.soundEnabled ? 0.6 : 0);
  }, [settings.soundEnabled]);

  // Handle status transitions for audio/haptics
  useEffect(() => {
    const prev = prevStatusRef.current;
    const curr = timerState.status;
    if (prev === curr) return;
    prevStatusRef.current = curr;

    if (curr === 'running') {
      if (prev === 'idle') {
        if (settings.soundEnabled) playIgnition();
        if (settings.hapticEnabled && navigator.vibrate) navigator.vibrate(50);
        setTimeout(() => { if (settings.soundEnabled) startCrackling(); }, 400);
      } else if (prev === 'paused') {
        if (settings.soundEnabled) startCrackling();
      }
    } else if (curr === 'paused') {
      stopCrackling();
      if (settings.soundEnabled) playPause();
    } else if (curr === 'finished') {
      stopCrackling();
      if (settings.soundEnabled) playCompletion();
      if (settings.hapticEnabled && navigator.vibrate) navigator.vibrate([100, 50, 100, 50, 200]);
    } else if (curr === 'idle') {
      stopCrackling();
    }
  }, [timerState.status, settings.soundEnabled, settings.hapticEnabled]);

  const handleTap = useCallback(() => {
    if (!audioInitRef.current) {
      audioInitRef.current = true;
      initAudio();
    }
    if (timerState.status === 'idle') {
      start();
    } else if (timerState.status === 'running') {
      pause();
    } else if (timerState.status === 'paused') {
      resume();
    }
  }, [timerState.status, start, pause, resume]);

  const handleRestart = useCallback(() => {
    reset();
    setDuration(settings.durationSeconds);
  }, [reset, setDuration, settings.durationSeconds]);

  const handleDone = useCallback(() => {
    reset();
  }, [reset]);

  // Settings button: use onTouchEnd to avoid conflict with tap overlay
  const handleSettingsOpen = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowSettings(true);
  }, []);

  const totalMinutes = Math.round(settings.durationSeconds / 60);
  const isIdle = timerState.status === 'idle';
  const isRunning = timerState.status === 'running';
  const isPaused = timerState.status === 'paused';
  const isFinished = timerState.status === 'finished';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: '#0a0a0a',
        overflow: 'hidden',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* ── Layer 0+1: Canvas + tap overlay ── */}
      <CigaretteCanvas
        progress={timerState.progress}
        status={timerState.status}
        cigaretteStyle={settings.cigaretteStyle}
        smokeIntensity={settings.smokeIntensity}
        onTap={handleTap}
      />

      {/* ── Layer 10: UI overlay (timer, progress, hints) ── */}
      {!showSplash && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top bar */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '48px 24px 16px' }}>
            <p
              className="font-cormorant"
              style={{ color: 'rgba(212,175,55,0.5)', fontSize: '14px', fontStyle: 'italic', letterSpacing: '0.1em' }}
            >
              Ember
            </p>

            {/* Settings button — must have pointerEvents:auto and high z-index */}
            <button
              style={{
                pointerEvents: 'auto',
                zIndex: 20,
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(212,175,55,0.1)',
                border: '1px solid rgba(212,175,55,0.25)',
                color: 'rgba(212,175,55,0.7)',
                cursor: 'pointer',
                WebkitTapHighlightColor: 'transparent',
                touchAction: 'manipulation',
              }}
              onTouchEnd={handleSettingsOpen}
              onClick={handleSettingsOpen}
            >
              <Settings size={18} />
            </button>
          </div>

          {/* Timer display */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 24px 8px' }}>
            <div
              className="font-playfair"
              style={{
                fontSize: '64px',
                color: isFinished ? 'rgba(212,175,55,0.5)' : '#D4AF37',
                textShadow: isRunning ? '0 0 20px rgba(212,175,55,0.3)' : 'none',
                letterSpacing: '0.05em',
                lineHeight: 1.1,
                fontVariantNumeric: 'tabular-nums',
                transition: 'color 0.3s ease',
              }}
            >
              {formatTime(timerState.remainingSeconds)}
            </div>

            <p style={{ color: 'rgba(240,230,211,0.3)', fontSize: '12px', marginBottom: '12px' }}>
              {totalMinutes} min
            </p>

            {/* Progress bar */}
            <div
              style={{
                width: '240px',
                height: '2px',
                background: 'rgba(255,255,255,0.06)',
                borderRadius: '1px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${(1 - timerState.progress) * 100}%`,
                  background: 'linear-gradient(90deg, #D4AF37, #FF8C00)',
                  boxShadow: '0 0 6px rgba(212,175,55,0.4)',
                  transition: 'width 0.3s linear',
                  borderRadius: '1px',
                }}
              />
            </div>
          </div>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Bottom hint */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: '64px' }}>
            {isIdle && (
              <div>
                <p className="font-cormorant" style={{ color: 'rgba(240,230,211,0.5)', fontSize: '18px', fontStyle: 'italic', textAlign: 'center' }}>
                  点击屏幕，点燃时间
                </p>
                <p style={{ color: 'rgba(240,230,211,0.25)', fontSize: '12px', textAlign: 'center', marginTop: '4px' }}>
                  Tap anywhere to begin
                </p>
              </div>
            )}
            {isRunning && (
              <p style={{ color: 'rgba(240,230,211,0.25)', fontSize: '12px', textAlign: 'center' }}>
                点击暂停 · Tap to pause
              </p>
            )}
            {isPaused && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ padding: '6px 16px', borderRadius: '20px', background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}>
                  <p style={{ color: 'rgba(212,175,55,0.7)', fontSize: '12px' }}>已暂停 · Paused</p>
                </div>
                <p style={{ color: 'rgba(240,230,211,0.2)', fontSize: '12px' }}>点击继续 · Tap to resume</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Layer 30: Finished overlay ── */}
      {isFinished && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
          <FinishedOverlay
            onRestart={handleRestart}
            onDone={handleDone}
            totalMinutes={totalMinutes}
          />
        </div>
      )}

      {/* ── Layer 30: Settings panel ── */}
      {showSettings && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
          <SettingsPanel onClose={() => setShowSettings(false)} />
        </div>
      )}

      {/* ── Layer 50: Splash screen ── */}
      {showSplash && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 50 }}>
          <SplashScreen onComplete={() => setShowSplash(false)} />
        </div>
      )}
    </div>
  );
}
