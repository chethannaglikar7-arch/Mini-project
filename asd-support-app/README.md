# CalmSteps — Sensory-Friendly ASD Communication & Daily Routine Support App

CalmSteps is a web-based assistive prototype designed to support daily communication, predictable routines, and sensory regulation for children and individuals with **Autism Spectrum Disorder (ASD)**.

> **Disclaimer:** CalmSteps is an educational and daily-support prototype only. It is not a medical or clinical diagnostic tool and does not replace professional speech, occupational, or behavioral therapy. No sensitive personal or medical data is transmitted or stored externally.

---

## Key Features

- **AAC Communication Board:** Large, low-stimulation picture cards organized by communication intent (*Immediate Needs, Food & Drink, Feelings, Actions, People & Places*) with a live sentence strip and browser-based Text-to-Speech (Web Speech API).
- **Gentle Audio Controls:** Adjustable volume slider and calm speech pacing to prevent auditory overstimulation.
- **Visual Routine & Countdown Timer:** Step-by-step daily schedules with a visual circular timer, predictable transitions, and positive completion badges.
- **Caregiver Setup & Offline Persistence:** Allows parents, caregivers, or educators to add custom AAC cards and routine steps saved locally in browser `localStorage`.
- **Privacy-First Architecture:** Runs 100% client-side with zero external tracking, logins, or cloud databases.

---

## Technology Stack

- **Frontend Framework:** React 19
- **Build Tool & Dev Server:** Vite
- **Styling:** Custom CSS Design Tokens (`tokens.css` & `global.css`) with muted pastel color palettes
- **Browser APIs:** Web Speech API (`speechSynthesis`) & Web Storage API (`localStorage`)
- **Runtime & Package Manager:** Node.js (managed via `fnm`) & `npm`

---

## How to Run Locally

1. Open **Command Prompt (`cmd.exe`)** and navigate to the project directory:
   ```cmd
   D:
   cd "D:\MIni project\asd-support-app"