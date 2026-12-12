// src/pages/ParentSetup.jsx
import React, { useState } from 'react';

export default function ParentSetup({
  categories,
  onAddCard,
  routines,
  onAddStep,
  onResetDefaults,
}) {
  const [label, setLabel] = useState('');
  const [speech, setSpeech] = useState('');
  const [icon, setIcon] = useState('💬');
  const [category, setCategory] = useState(categories[0]?.id || 'needs');

  const [routineId, setRoutineId] = useState(routines[0]?.id || '');
  const [stepTitle, setStepTitle] = useState('');
  const [stepMinutes, setStepMinutes] = useState(2);

  const handleCardSubmit = (e) => {
    e.preventDefault();
    if (!label.trim()) return;
    onAddCard({
      id: `custom_${Date.now()}`,
      category,
      label: label.trim(),
      speech: speech.trim() || label.trim(),
      icon: icon.trim() || '💬',
    });
    setLabel('');
    setSpeech('');
  };

  const handleStepSubmit = (e) => {
    e.preventDefault();
    if (!stepTitle.trim() || !routineId) return;
    onAddStep(routineId, {
      id: `step_${Date.now()}`,
      title: stepTitle.trim(),
      durationSec: Math.max(30, Number(stepMinutes || 1) * 60),
      emoji: '⭐',
      hint: 'Custom caregiver step',
    });
    setStepTitle('');
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Caregiver & Parent Setup</h1>

      <form onSubmit={handleCardSubmit} className="panel" style={{ display: 'grid', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Add Custom AAC Card</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <input
            type="text"
            placeholder="Card label (e.g., Juice)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          />
          <input
            type="text"
            placeholder="Spoken phrase (optional)"
            value={speech}
            onChange={(e) => setSpeech(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          />
          <input
            type="text"
            placeholder="Emoji icon"
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <button type="submit" className="btn-calm">
            Add Card
          </button>
        </div>
      </form>

      <form onSubmit={handleStepSubmit} className="panel" style={{ display: 'grid', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: '1.15rem' }}>Add Routine Step</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <select
            value={routineId}
            onChange={(e) => setRoutineId(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          >
            {routines.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Step title (e.g., Pack Snack)"
            value={stepTitle}
            onChange={(e) => setStepTitle(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          />
          <input
            type="number"
            min="1"
            max="60"
            value={stepMinutes}
            onChange={(e) => setStepMinutes(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: '1px solid var(--border-subtle)' }}
          />
        </div>
        <div>
          <button type="submit" className="btn-calm">
            Add Step
          </button>
        </div>
      </form>

      <div className="panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span>Restore starter cards and routines from local JSON presets.</span>
        <button type="button" className="btn-soft" onClick={onResetDefaults}>
          Reset Starter Data
        </button>
      </div>
    </div>
  );
}