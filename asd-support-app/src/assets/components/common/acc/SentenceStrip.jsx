// src/components/aac/SentenceStrip.jsx
import React from 'react';

export default function SentenceStrip({ selectedCards, onSpeakAll, onRemoveCard, onClear }) {
  const combinedPhrase = selectedCards.map((c) => c.speech || c.label).join(' ');

  return (
    <section
      aria-label="Selected Communication Strip"
      className="panel"
      style={{ marginBottom: 18, background: 'var(--bg-subtle)' }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <strong style={{ fontSize: '0.95rem' }}>
          {selectedCards.length > 0 ? combinedPhrase : 'Tap cards below to build a message'}
        </strong>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn-calm"
            disabled={selectedCards.length === 0}
            onClick={() => onSpeakAll(combinedPhrase)}
          >
            ▶ Speak
          </button>
          <button
            type="button"
            className="btn-soft"
            disabled={selectedCards.length === 0}
            onClick={onClear}
          >
            Clear
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, minHeight: 44 }}>
        {selectedCards.map((card, index) => (
          <button
            key={`${card.id}-${index}`}
            type="button"
            onClick={() => onRemoveCard(index)}
            title="Tap to remove"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '6px 12px',
              minHeight: 44,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontWeight: 600,
            }}
          >
            <span aria-hidden="true">{card.icon}</span>
            <span>{card.label}</span>
            <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>
              ×
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}