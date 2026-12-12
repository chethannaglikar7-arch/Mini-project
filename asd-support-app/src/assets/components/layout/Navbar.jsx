// src/components/layout/Navbar.jsx
import React from 'react';

const NAV_ITEMS = [
  { id: 'aac', label: 'Communication Board' },
  { id: 'routine', label: 'Routine & Timer' },
  { id: 'setup', label: 'Setup & Guide' },
];

export default function Navbar({ activeTab, onSelectTab, children }) {
  return (
    <header
      style={{
        background: 'var(--bg-card)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '12px 18px',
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
          gap: 12,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--accent-calm)' }}>
          CalmSteps ASD Support
        </div>

        <nav aria-label="Primary Navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={active ? 'page' : undefined}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: active ? '2px solid var(--accent-calm)' : '1px solid var(--border-subtle)',
                  background: active ? 'var(--tint-needs)' : 'var(--bg-primary)',
                  fontWeight: active ? 700 : 500,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {children}
      </div>
    </header>
  );
}