// src/pages/CommunicationBoard.jsx
import React, { useMemo, useState } from 'react';
import CategoryTabs from '../components/aac/CategoryTabs';
import SentenceStrip from '../components/aac/SentenceStrip';
import LargeTileCard from '../components/common/LargeTileCard';

const CATEGORY_TINT_MAP = {
  needs: 'var(--tint-needs)',
  food: 'var(--tint-food)',
  emotions: 'var(--tint-emotions)',
  actions: 'var(--tint-actions)',
  people: 'var(--tint-people)',
};

export default function CommunicationBoard({ categories, cards, onSpeak }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCards, setSelectedCards] = useState([]);

  const visibleCards = useMemo(() => {
    if (activeCategory === 'all') return cards;
    return cards.filter((c) => c.category === activeCategory);
  }, [cards, activeCategory]);

  const handleCardTap = (card) => {
    onSpeak(card.speech || card.label);
    setSelectedCards((prev) => [...prev, card]);
  };

  const handleRemoveCard = (indexToRemove) => {
    setSelectedCards((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  return (
    <div>
      <h1 style={{ margin: '0 0 12px', fontSize: '1.5rem' }}>AAC Communication Board</h1>

      <SentenceStrip
        selectedCards={selectedCards}
        onSpeakAll={(phrase) => onSpeak(phrase)}
        onRemoveCard={handleRemoveCard}
        onClear={() => setSelectedCards([])}
      />

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <div className="card-grid">
        {visibleCards.map((card) => (
          <LargeTileCard
            key={card.id}
            icon={card.icon}
            label={card.label}
            tint={CATEGORY_TINT_MAP[card.category] || 'var(--bg-card)'}
            onClick={() => handleCardTap(card)}
          />
        ))}
      </div>
    </div>
  );
}