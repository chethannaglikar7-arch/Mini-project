// src/pages/AboutEthics.jsx
import React from 'react';

export default function AboutEthics() {
  return (
    <div className="panel" style={{ display: 'grid', gap: 14 }}>
      <h1 style={{ margin: 0, fontSize: '1.45rem' }}>Ethics, Privacy & Scope Note</h1>
      <p style={{ margin: 0 }}>
        <strong>Educational & Support Scope:</strong> This mini-project application provides visual
        communication support and structured daily routines. It is not a clinical medical device
        and does not diagnose Autism Spectrum Disorder (ASD). Families seeking clinical evaluation
        should consult certified pediatric or developmental specialists.
      </p>
      <p style={{ margin: 0 }}>
        <strong>Privacy & Data Handling:</strong> Starter presets and caregiver customizations are
        stored locally in browser storage without collecting names, clinical records, or sensitive
        personal identifiers.
      </p>
      <p style={{ margin: 0 }}>
        <strong>Mini-Project Roadmap Note:</strong> Additional tracks referenced in the proposal
        (such as ML screening using public datasets like UCI ASD Screening Data or interactive
        emotion-learning activities) are documented as future extensions rather than bundled into a
        single overloaded sprint.
      </p>
    </div>
  );
}