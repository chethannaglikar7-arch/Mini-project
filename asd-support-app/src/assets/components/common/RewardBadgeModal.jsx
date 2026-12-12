// src/components/common/RewardBadgeModal.jsx
import React from 'react';

export default function RewardBadgeModal({ badge, onClose, onNextRoutine }) {
  if (!badge) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reward-badge-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(45, 55, 72, 0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        zIndex: 50,
      }}
    >
      <div
        className="panel"
        style={{
          maxWidth: 400,
          width: '100%',
          textAlign: 'center',
          background: 'var(--bg-primary)',
        }}
      >
        <div style={{ fontSize: '3rem', lineHeight: 1.2 }} aria-hidden="true">
          {badge.icon}
        </div>
        <h2 id="reward-badge-title" style={{ margin: '10px 0 6px', fontSize: '1.4rem' }}>
          {badge.name}
        </h2>
        <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)' }}>{badge.message}</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {onNextRoutine && (
            <button type="button" className="btn-calm" onClick={onNextRoutine}>
              Next Routine
            </button>
          )}
          <button type="button" className="btn-soft" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}