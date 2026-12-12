// src/pages/RoutineScheduler.jsx
import React, { useEffect, useState } from 'react';
import VisualTimer from '../components/routine/VisualTimer';
import StepChecklist from '../components/routine/StepChecklist';
import RewardBadgeModal from '../components/common/RewardBadgeModal';
import { useVisualTimer } from '../hooks/useVisualTimer';

export default function RoutineScheduler({ routines, earnedBadges, onEarnBadge, onSpeak }) {
  const [selectedRoutineId, setSelectedRoutineId] = useState(routines[0]?.id || '');
  const activeRoutine = routines.find((r) => r.id === selectedRoutineId) || routines[0];

  const [activeStepId, setActiveStepId] = useState(activeRoutine?.steps[0]?.id || '');
  const [completedByRoutine, setCompletedByRoutine] = useState({});
  const [modalBadge, setModalBadge] = useState(null);

  useEffect(() => {
    if (activeRoutine?.steps[0]) {
      setActiveStepId(activeRoutine.steps[0].id);
    }
  }, [activeRoutine]);

  const currentStep =
    activeRoutine?.steps.find((s) => s.id === activeStepId) || activeRoutine?.steps[0];
  const completedIds = completedByRoutine[activeRoutine?.id] || [];

  const timer = useVisualTimer(currentStep?.durationSec || 120, () => {
    onSpeak(`${currentStep?.title || 'Step'} timer complete.`);
  });

  const handleToggleComplete = (stepId) => {
    if (!activeRoutine) return;
    const exists = completedIds.includes(stepId);
    const updated = exists
      ? completedIds.filter((id) => id !== stepId)
      : [...completedIds, stepId];

    setCompletedByRoutine((prev) => ({
      ...prev,
      [activeRoutine.id]: updated,
    }));

    if (!exists && updated.length === activeRoutine.steps.length && activeRoutine.badge) {
      onEarnBadge(activeRoutine.badge.id);
      setModalBadge(activeRoutine.badge);
      onSpeak(activeRoutine.badge.message || 'Routine complete!');
    }
  };

  if (!activeRoutine) return null;

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Visual Routine Scheduler</h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {routines.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRoutineId(r.id)}
              style={{
                padding: '8px 14px',
                borderRadius: 'var(--radius-md)',
                border:
                  r.id === activeRoutine.id
                    ? '2px solid var(--accent-calm)'
                    : '1px solid var(--border-subtle)',
                background: r.id === activeRoutine.id ? 'var(--tint-needs)' : 'var(--bg-card)',
                fontWeight: r.id === activeRoutine.id ? 700 : 500,
              }}
            >
              {r.title}
            </button>
          ))}
        </div>
      </div>

      <VisualTimer
        stepTitle={currentStep ? `${currentStep.order}. ${currentStep.title}` : ''}
        remainingSeconds={timer.remainingSeconds}
        totalSeconds={timer.totalSeconds}
        isRunning={timer.isRunning}
        onStart={timer.start}
        onPause={timer.pause}
        onReset={timer.reset}
      />

      <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)' }}>
        Completed {completedIds.length} of {activeRoutine.steps.length} steps • Earned badges:{' '}
        {earnedBadges.length}
      </p>

      <StepChecklist
        steps={activeRoutine.steps}
        completedIds={completedIds}
        activeStepId={currentStep?.id}
        onSelectStep={(step) => {
          setActiveStepId(step.id);
          onSpeak(step.title);
        }}
        onToggleComplete={handleToggleComplete}
      />

      <RewardBadgeModal badge={modalBadge} onClose={() => setModalBadge(null)} />
    </div>
  );
}