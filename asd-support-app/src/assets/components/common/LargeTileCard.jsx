// src/components/common/LargeTileCard.jsx
import React from 'react';

export default function LargeTileCard({
  icon,
  label,
  subtitle,
  tint = 'var(--bg-card)',
  selected = false,
  completed = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      style={{
        width: '100%',
        minHeight: 'var(--card-min-height)',
        padding: '14px 12px',
        borderRadius: 'var(--radius-lg)',
        background: completed ? 'var(--success-bg)' : tint,
        border: selected
          ? '3px solid var(--accent-calm)'
          : completed
          ? '2px solid var(--success-soft)'
          : '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        textAlign: 'center',
        transition: 'border-color 0.15s ease, background-color 0.15s ease',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: '2rem', lineHeight: 1.1 }}>
        {icon}
      </span>
      <span style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.25 }}>
        {completed ? `✓ ${label}` : label}
      </span>
      {subtitle && (
        <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{subtitle}</span>
      )}
    </button>
  );
}