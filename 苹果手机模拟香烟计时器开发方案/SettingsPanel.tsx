/**
 * Ember - Settings Panel
 * Design: Dark Luxury - slide-up drawer with gold accents
 */

import { X } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import type { CigaretteStyle } from '../contexts/SettingsContext';

interface SettingsPanelProps {
  onClose: () => void;
}

const DURATION_PRESETS = [
  { label: '1 min', value: 60 },
  { label: '3 min', value: 180 },
  { label: '5 min', value: 300 },
  { label: '10 min', value: 600 },
  { label: '15 min', value: 900 },
  { label: '25 min', value: 1500 },
  { label: '30 min', value: 1800 },
  { label: '60 min', value: 3600 },
];

const CIGARETTE_STYLES: { value: CigaretteStyle; label: string; desc: string }[] = [
  { value: 'classic', label: '经典', desc: 'Classic' },
  { value: 'slim', label: '细支', desc: 'Slim' },
  { value: 'menthol', label: '薄荷', desc: 'Menthol' },
];

export default function SettingsPanel({ onClose }: SettingsPanelProps) {
  const { settings, updateSettings } = useSettings();

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    if (sec === 0) return `${m} 分钟`;
    return `${m}:${String(sec).padStart(2, '0')}`;
  };

  const handleBackdropTouch = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    onClose();
  };

  return (
    <div
      style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'rgba(0,0,0,0.7)', touchAction: 'none' }}
      onTouchEnd={handleBackdropTouch}
      onClick={onClose}
    >
      <div
        className="animate-scale-in"
        onClick={e => e.stopPropagation()}
        onTouchEnd={e => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #141210 0%, #0f0d0b 100%)',
          border: '1px solid rgba(212,175,55,0.15)',
          borderBottom: 'none',
          maxHeight: '85vh',
          overflowY: 'auto',
          borderRadius: '24px 24px 0 0',
          padding: '24px 24px 40px',
          touchAction: 'pan-y',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-playfair text-xl" style={{ color: '#D4AF37' }}>
              Settings
            </h2>
            <p className="font-dm-sans text-xs mt-0.5" style={{ color: 'rgba(240,230,211,0.4)' }}>
              自定义你的燃烧体验
            </p>
          </div>
          <button
            onTouchEnd={(e) => { e.stopPropagation(); onClose(); }}
            onClick={onClose}
            style={{ background: 'rgba(212,175,55,0.1)', color: '#D4AF37', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Duration */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <label className="font-dm-sans text-sm font-medium" style={{ color: '#f0e6d3' }}>
              计时时长
            </label>
            <span className="font-playfair text-sm" style={{ color: '#D4AF37' }}>
              {formatDuration(settings.durationSeconds)}
            </span>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={60}
            max={3600}
            step={60}
            value={settings.durationSeconds}
            onChange={e => updateSettings({ durationSeconds: Number(e.target.value) })}
            className="w-full mb-4"
          />

          {/* Presets */}
          <div className="grid grid-cols-4 gap-2">
            {DURATION_PRESETS.map(preset => (
              <button
                key={preset.value}
                onClick={() => updateSettings({ durationSeconds: preset.value })}
                className="py-2 rounded-lg text-xs font-dm-sans transition-all"
                style={{
                  background: settings.durationSeconds === preset.value
                    ? 'rgba(212,175,55,0.2)'
                    : 'rgba(255,255,255,0.04)',
                  color: settings.durationSeconds === preset.value
                    ? '#D4AF37'
                    : 'rgba(240,230,211,0.5)',
                  border: settings.durationSeconds === preset.value
                    ? '1px solid rgba(212,175,55,0.4)'
                    : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </section>

        {/* Cigarette Style */}
        <section className="mb-8">
          <label className="font-dm-sans text-sm font-medium block mb-3" style={{ color: '#f0e6d3' }}>
            香烟风格
          </label>
          <div className="grid grid-cols-3 gap-3">
            {CIGARETTE_STYLES.map(style => (
              <button
                key={style.value}
                onClick={() => updateSettings({ cigaretteStyle: style.value })}
                className="py-3 rounded-xl flex flex-col items-center gap-1 transition-all"
                style={{
                  background: settings.cigaretteStyle === style.value
                    ? 'rgba(212,175,55,0.15)'
                    : 'rgba(255,255,255,0.03)',
                  border: settings.cigaretteStyle === style.value
                    ? '1px solid rgba(212,175,55,0.5)'
                    : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <span className="text-lg">🚬</span>
                <span
                  className="font-dm-sans text-xs"
                  style={{
                    color: settings.cigaretteStyle === style.value
                      ? '#D4AF37'
                      : 'rgba(240,230,211,0.5)',
                  }}
                >
                  {style.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Smoke Intensity */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <label className="font-dm-sans text-sm font-medium" style={{ color: '#f0e6d3' }}>
              烟雾强度
            </label>
            <span className="font-playfair text-sm" style={{ color: '#D4AF37' }}>
              {Math.round(settings.smokeIntensity * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.smokeIntensity}
            onChange={e => updateSettings({ smokeIntensity: Number(e.target.value) })}
            className="w-full"
          />
        </section>

        {/* Toggles */}
        <section className="space-y-4">
          <ToggleRow
            label="音效"
            desc="香烟燃烧的噼啪声"
            enabled={settings.soundEnabled}
            onChange={v => updateSettings({ soundEnabled: v })}
          />
          <ToggleRow
            label="触感反馈"
            desc="计时开始与结束时震动"
            enabled={settings.hapticEnabled}
            onChange={v => updateSettings({ hapticEnabled: v })}
          />
        </section>

        {/* Divider */}
        <div className="mt-8 pt-6" style={{ borderTop: '1px solid rgba(212,175,55,0.1)' }}>
          <p className="font-cormorant text-center text-sm italic" style={{ color: 'rgba(212,175,55,0.4)' }}>
            "Time, beautifully burned."
          </p>
        </div>
      </div>
    </div>
  );
}

interface ToggleRowProps {
  label: string;
  desc: string;
  enabled: boolean;
  onChange: (v: boolean) => void;
}

function ToggleRow({ label, desc, enabled, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-dm-sans text-sm" style={{ color: '#f0e6d3' }}>{label}</p>
        <p className="font-dm-sans text-xs" style={{ color: 'rgba(240,230,211,0.4)' }}>{desc}</p>
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className="w-12 h-6 rounded-full relative transition-all duration-300"
        style={{
          background: enabled
            ? 'linear-gradient(90deg, #D4AF37, #FF8C00)'
            : 'rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300"
          style={{
            left: enabled ? '26px' : '2px',
            background: enabled ? '#0a0a0a' : 'rgba(255,255,255,0.4)',
            boxShadow: enabled ? '0 0 6px rgba(212,175,55,0.5)' : 'none',
          }}
        />
      </button>
    </div>
  );
}
