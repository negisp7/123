/**
 * Ember - Finished Overlay
 * Design: Dark Luxury - elegant completion screen
 */

import { RotateCcw, Check } from 'lucide-react';

interface FinishedOverlayProps {
  onRestart: () => void;
  onDone: () => void;
  totalMinutes: number;
}

export default function FinishedOverlay({ onRestart, onDone, totalMinutes }: FinishedOverlayProps) {
  return (
    <div
      className="absolute inset-0 z-40 flex flex-col items-center justify-center animate-fade-in"
      style={{ background: 'rgba(10,10,10,0.92)' }}
    >
      {/* Ember glow decoration */}
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
        style={{
          background: 'radial-gradient(circle, rgba(255,100,20,0.2) 0%, rgba(255,60,0,0.05) 60%, transparent 100%)',
          boxShadow: '0 0 60px rgba(255,80,10,0.15), 0 0 120px rgba(200,50,0,0.08)',
        }}
      >
        {/* Ash icon - cigarette stub */}
        <div className="flex flex-col items-center gap-0">
          <div
            className="w-2 rounded-sm"
            style={{
              height: '28px',
              background: 'linear-gradient(180deg, #4a4a4a 0%, #5e5e5e 100%)',
            }}
          />
          <div
            className="w-2 rounded-b-sm"
            style={{
              height: '10px',
              background: 'linear-gradient(180deg, #D4AF37 0%, #B8960C 100%)',
            }}
          />
        </div>
      </div>

      {/* Title */}
      <h1
        className="font-playfair text-4xl mb-2 animate-fade-in-up"
        style={{
          color: '#D4AF37',
          animationDelay: '0.1s',
          opacity: 0,
          animationFillMode: 'forwards',
        }}
      >
        Time is Up
      </h1>

      {/* Subtitle */}
      <p
        className="font-cormorant text-lg italic mb-2 animate-fade-in-up"
        style={{
          color: 'rgba(240,230,211,0.6)',
          animationDelay: '0.2s',
          opacity: 0,
          animationFillMode: 'forwards',
        }}
      >
        {totalMinutes} {totalMinutes === 1 ? 'minute' : 'minutes'} beautifully burned
      </p>

      <p
        className="font-cormorant text-base italic mb-12 animate-fade-in-up"
        style={{
          color: 'rgba(212,175,55,0.4)',
          animationDelay: '0.3s',
          opacity: 0,
          animationFillMode: 'forwards',
        }}
      >
        "Time, beautifully burned."
      </p>

      {/* Divider */}
      <div
        className="w-16 mb-10 animate-fade-in-up"
        style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)',
          animationDelay: '0.35s',
          opacity: 0,
          animationFillMode: 'forwards',
        }}
      />

      {/* Buttons */}
      <div
        className="flex gap-4 animate-fade-in-up"
        style={{
          animationDelay: '0.4s',
          opacity: 0,
          animationFillMode: 'forwards',
        }}
      >
        <button
          onTouchEnd={(e) => { e.preventDefault(); e.stopPropagation(); onRestart(); }}
          onClick={onRestart}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '12px 24px', borderRadius: '999px',
            fontFamily: "'DM Sans', sans-serif", fontSize: '14px',
            background: 'rgba(212,175,55,0.15)',
            border: '1px solid rgba(212,175,55,0.4)',
            color: '#D4AF37',
            touchAction: 'manipulation',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <RotateCcw size={15} />
          再来一根
        </button>

        <button
          onTouchEnd={(e) => { e.preventDefault(); e.stopPropagation(); onDone(); }}
          onClick={onDone}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '12px 24px', borderRadius: '999px',
            fontFamily: "'DM Sans', sans-serif", fontSize: '14px',
            background: 'linear-gradient(135deg, #D4AF37, #FF8C00)',
            color: '#0a0a0a',
            fontWeight: 500,
            touchAction: 'manipulation',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <Check size={15} />
          完成
        </button>
      </div>
    </div>
  );
}
