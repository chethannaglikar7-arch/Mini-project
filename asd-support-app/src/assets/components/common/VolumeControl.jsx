// src/components/common/VolumeControl.jsx
import React from 'react';

export default function VolumeControl({ volume, muted, onVolumeChange, onToggleMute }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <button
        type="button"
        onClick={onToggleMute}
        className="btn-soft"
        style={{ padding: '8px 12px', minHeight: 44 }}
      >
        {muted ? '🔇 Muted' : '🔊 Gentle Audio'}
      </button>
      <label htmlFor="gentle-volume-slider" style={{ position: 'sr-only' }}>
        Audio volume
      </label>
      <input
        id="gentle-volume-slider"
        type="range"
        min="0.1"
        max="1"
        step="0.1"
        value={muted ? 0.1 : volume}
        disabled={muted}
        onChange={(e) => onVolumeChange(Number(e.target.value))}
        style={{ width: 84, accentColor: 'var(--accent-calm)' }}
      />
    </div>
  );
}