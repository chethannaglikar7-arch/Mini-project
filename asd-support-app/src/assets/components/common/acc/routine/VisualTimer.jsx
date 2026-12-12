// src/components/routine/VisualTimer.jsx
import React from 'react';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function VisualTimer({
  stepTitle,
  remainingSeconds,
  totalSeconds,
  isRunning,
  onStart,
  onPause,
  onReset,
}) {
  const pct = totalSeconds > 0 ? Math.max(0, Math.min(100, (remainingSeconds / totalSeconds) * 100)) : 0;

  return (
    <div className="panel" style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Current Step Timer</div>
          <h2 style={{ margin: '4px 0 8px', fontSize: '1.25rem' }}>{stepTitle || 'Select a step'}</h2>
        </div>
        <div style={{ fontSize: '1.6rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(remainingSeconds)}
        </div>
      </div>

      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          width: '100%',
          height: 16,
          borderRadius: 999,
          background: 'var(--bg-subtle)',
          overflow: 'hidden',
          marginBottom: 14,
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: pct > 25 ? 'var(--accent-calm)' : 'var(--success-soft)',
            transition: 'width 0.4s linear, background-color 0.3s ease',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {!isRunning ? (
          <button type="button" className="btn-calm" onClick={onStart}>
            Start Timer
          </button>
        ) : (
          <button type="button" className="btn-soft" onClick={onPause}>
            Pause
          </button>
        )}
        <button type="button" className="btn-soft" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  );
}