// src/components/routine/StepChecklist.jsx
import React from 'react';
import LargeTileCard from '../common/LargeTileCard';

export default function StepChecklist({
  steps,
  completedIds,
  activeStepId,
  onSelectStep,
  onToggleComplete,
}) {
  return (
    <div className="card-grid">
      {steps.map((step) => {
        const isDone = completedIds.includes(step.id);
        const isActive = activeStepId === step.id;
        return (
          <div key={step.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <LargeTileCard
              icon={step.emoji || '⭐'}
              label={`${step.order}. ${step.title}`}
              subtitle={`${Math.max(1, Math.round(step.durationSec / 60))} min`}
              tint="var(--tint-actions)"
              selected={isActive}
              completed={isDone}
              onClick={() => onSelectStep(step)}
            />
            <button
              type="button"
              className="btn-soft"
              onClick={() => onToggleComplete(step.id)}
              style={{ minHeight: 44, fontSize: '0.9rem' }}
            >
              {isDone ? 'Mark Incomplete' : '✓ Done'}
            </button>
          </div>
        );
      })}
    </div>
  );
}