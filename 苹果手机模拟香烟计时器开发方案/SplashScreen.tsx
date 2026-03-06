/**
 * Ember - Splash Screen
 * Design: Dark Luxury - cinematic intro
 */

import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'show' | 'exit'>('enter');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('show'), 100);
    const t2 = setTimeout(() => setPhase('exit'), 2200);
    const t3 = setTimeout(() => onComplete(), 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: '#0a0a0a',
        transition: 'opacity 0.6s ease',
        opacity: phase === 'exit' ? 0 : 1,
      }}
    >
      {/* Animated ember glow */}
      <div
        className="relative flex flex-col items-center"
        style={{
          transition: 'opacity 0.8s ease, transform 0.8s ease',
          opacity: phase === 'enter' ? 0 : 1,
          transform: phase === 'enter' ? 'translateY(12px)' : 'translateY(0)',
        }}
      >
        {/* Cigarette illustration */}
        <div className="relative mb-8">
          {/* Glow */}
          <div
            className="absolute rounded-full"
            style={{
              width: '60px',
              height: '60px',
              top: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'radial-gradient(circle, rgba(255,100,20,0.3) 0%, transparent 70%)',
              animation: 'ember-pulse 2s ease-in-out infinite',
            }}
          />

          {/* Cigarette body */}
          <div className="flex flex-col items-center">
            {/* Ember tip */}
            <div
              className="rounded-full"
              style={{
                width: '10px',
                height: '10px',
                background: 'radial-gradient(circle, #fff8e0 0%, #ff8c00 40%, #cc4400 100%)',
                boxShadow: '0 0 12px rgba(255,120,20,0.8), 0 0 24px rgba(255,80,0,0.4)',
                animation: 'ember-pulse 1.8s ease-in-out infinite',
              }}
            />
            {/* White paper */}
            <div
              style={{
                width: '10px',
                height: '80px',
                background: 'linear-gradient(90deg, #c8c4c0, #faf8f5, #e8e4e0)',
                borderRadius: '0 0 1px 1px',
              }}
            />
            {/* Filter */}
            <div
              style={{
                width: '10px',
                height: '22px',
                background: 'linear-gradient(90deg, #8B6914, #D4AF37, #B8960C)',
                borderRadius: '0 0 2px 2px',
              }}
            />
          </div>

          {/* Smoke particles */}
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${6 + i * 3}px`,
                height: `${6 + i * 3}px`,
                top: `${-20 - i * 18}px`,
                left: '50%',
                transform: `translateX(calc(-50% + ${(i - 1) * 5}px))`,
                background: 'rgba(200,195,190,0.15)',
                animation: `smoke-rise ${1.5 + i * 0.4}s ease-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        {/* App name */}
        <h1
          className="font-playfair text-5xl mb-2"
          style={{
            color: '#D4AF37',
            letterSpacing: '0.15em',
            textShadow: '0 0 30px rgba(212,175,55,0.3)',
          }}
        >
          Ember
        </h1>

        {/* Tagline */}
        <p
          className="font-cormorant text-base italic"
          style={{
            color: 'rgba(240,230,211,0.5)',
            letterSpacing: '0.05em',
          }}
        >
          Time, beautifully burned.
        </p>
      </div>
    </div>
  );
}
