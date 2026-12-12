// src/components/layout/DisclaimerBanner.jsx
import React from 'react';

export default function DisclaimerBanner({ onOpenAbout }) {
  return (
    <div
      role="note"
      style={{
        background: 'var(--bg-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '8px 18px',
        fontSize: '0.88rem',
        color: 'var(--text-secondary)',
      }}
    >
      <div
        style={{
          maxWidth: 1040,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <span>
          Educational & daily-support prototype only—not a medical diagnosis. No sensitive personal
          data is stored.
        </span>
        {onOpenAbout && (
          <button
            type="button"
            onClick={onOpenAbout}
            style={{
              minHeight: 'auto',
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-calm)',
              fontWeight: 600,
              textDecoration: 'underline',
              padding: '2px 4px',
            }}
          >
            Ethics & Privacy
          </button>
        )}
      </div>
    </div>
  );
}