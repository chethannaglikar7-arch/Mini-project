// src/App.jsx
import React, { useEffect, useState } from 'react';
import aacCardsData from './data/aacCardsData.json';
import routinesData from './data/routinesData.json';
import Navbar from './components/layout/Navbar';
import DisclaimerBanner from './components/layout/DisclaimerBanner';
import VolumeControl from './components/common/VolumeControl';
import CommunicationBoard from './pages/CommunicationBoard';
import RoutineScheduler from './pages/RoutineScheduler';
import ParentSetup from './pages/ParentSetup';
import AboutEthics from './pages/AboutEthics';
import { useSpeechTTS } from './hooks/useSpeechTTS';
import { loadState, saveState } from './utils/localStorageSync';

export default function App() {
  const [activeTab, setActiveTab] = useState('aac');
  const [showAbout, setShowAbout] = useState(false);

  const [cards, setCards] = useState(() => loadState('aac_cards', aacCardsData.cards));
  const [routines, setRoutines] = useState(() => loadState('routines', routinesData.routines));
  const [earnedBadges, setEarnedBadges] = useState(() => loadState('badges', []));
  const [volume, setVolume] = useState(() => loadState('volume', 0.8));
  const [muted, setMuted] = useState(() => loadState('muted', false));

  useEffect(() => saveState('aac_cards', cards), [cards]);
  useEffect(() => saveState('routines', routines), [routines]);
  useEffect(() => saveState('badges', earnedBadges), [earnedBadges]);
  useEffect(() => saveState('volume', volume), [volume]);
  useEffect(() => saveState('muted', muted), [muted]);

  const { speak } = useSpeechTTS({ volume, muted, rate: 0.92, pitch: 1.0 });

  const handleAddCard = (newCard) => {
    setCards((prev) => [...prev, newCard]);
  };

  const handleAddStep = (routineId, newStep) => {
    setRoutines((prev) =>
      prev.map((routine) => {
        if (routine.id !== routineId) return routine;
        const nextOrder = routine.steps.length + 1;
        return {
          ...routine,
          steps: [...routine.steps, { ...newStep, order: nextOrder }],
        };
      })
    );
  };

  const handleEarnBadge = (badgeId) => {
    setEarnedBadges((prev) => (prev.includes(badgeId) ? prev : [...prev, badgeId]));
  };

  const handleResetDefaults = () => {
    setCards(aacCardsData.cards);
    setRoutines(routinesData.routines);
    setEarnedBadges([]);
  };

  return (
    <div className="app-shell">
      <DisclaimerBanner
        onOpenAbout={() => {
          setShowAbout(true);
          setActiveTab('setup');
        }}
      />

      <Navbar activeTab={activeTab} onSelectTab={(tab) => { setShowAbout(false); setActiveTab(tab); }}>
        <VolumeControl
          volume={volume}
          muted={muted}
          onVolumeChange={setVolume}
          onToggleMute={() => setMuted((m) => !m)}
        />
      </Navbar>

      <main className="app-main">
        {showAbout ? (
          <div style={{ display: 'grid', gap: 14 }}>
            <div>
              <button type="button" className="btn-soft" onClick={() => setShowAbout(false)}>
                ← Back to Setup
              </button>
            </div>
            <AboutEthics />
          </div>
        ) : activeTab === 'aac' ? (
          <CommunicationBoard
            categories={aacCardsData.categories}
            cards={cards}
            onSpeak={speak}
          />
        ) : activeTab === 'routine' ? (
          <RoutineScheduler
            routines={routines}
            earnedBadges={earnedBadges}
            onEarnBadge={handleEarnBadge}
            onSpeak={speak}
          />
        ) : (
          <div style={{ display: 'grid', gap: 20 }}>
            <ParentSetup
              categories={aacCardsData.categories}
              onAddCard={handleAddCard}
              routines={routines}
              onAddStep={handleAddStep}
              onResetDefaults={handleResetDefaults}
            />
            <AboutEthics />
          </div>
        )}
      </main>
    </div>
  );
}