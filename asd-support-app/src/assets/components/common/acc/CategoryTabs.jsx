// src/components/aac/CategoryTabs.jsx
import React from 'react';

export default function CategoryTabs({ categories, activeCategory, onSelectCategory }) {
  return (
    <div
      role="tablist"
      aria-label="Card Categories"
      style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeCategory === 'all'}
        onClick={() => onSelectCategory('all')}
        style={{
          padding: '8px 14px',
          borderRadius: 999,
          border:
            activeCategory === 'all'
              ? '2px solid var(--accent-calm)'
              : '1px solid var(--border-subtle)',
          background: activeCategory === 'all' ? 'var(--bg-subtle)' : 'var(--bg-card)',
          fontWeight: activeCategory === 'all' ? 700 : 500,
        }}
      >
        All Cards
      </button>

      {categories.map((cat) => {
        const selected = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelectCategory(cat.id)}
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              border: selected
                ? '2px solid var(--accent-calm)'
                : '1px solid var(--border-subtle)',
              background: cat.tint || 'var(--bg-card)',
              fontWeight: selected ? 700 : 500,
            }}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}