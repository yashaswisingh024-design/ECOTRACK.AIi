# <p align="center">🌍 EcoTrack AI</p>

<p align="center">
  <strong>Intelligent • Actionable • Scientific</strong><br />
  A next-generation Carbon Accounting, Gamified Climate Action, and Scope 1-3 Sustainability Suite.<br />
  <em>Powered by React 19, Tailwind CSS v4, Node.js + Express, and Google Gemini 3.5-Flash.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Development-Active-emerald?style=for-the-badge&logo=vite&logoColor=white" alt="Development Active" />
  <img src="https://img.shields.io/badge/Gemini_3.5_Flash-🤖_Integrated-indigo?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini Platform" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_v4.0-💎_Modern_UI-teal?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind Style" />
  <img src="https://img.shields.io/badge/TypeScript%205-🔒%20Type%20Safe-blue?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Code" />
</p>

---

## 📖 Introduction

**EcoTrack AI** bridges the gap between micro-habit awareness and major planetary milestones. Equipped with sophisticated transport, dietary, utility, and lifecycle emission calculators, it transforms raw inputs into **interactive SVG trend charts** and a **live sustainability score dial**. 

Through contextual queries made to **Google Gemini**, EcoTrack AI generates personalized mitigation reports dynamically. For enterprises and active staff teams, a **Workforce Business Solutions Portal** allows managers to simulate transit policies, audit scope averages, and export a print-ready **ESG Corporate Carbon Audit Report** instantly.

---

## ✨ Primary Workspaces

### 📊 1. Personal Analytical & Carbon Dashboard
- **Interactive SVG Visualization**: Beautiful custom responsive charts summarizing transport, utility, diet, and procurement habits.
- **Sustainability Dial (0-100)**: Real-time scoring classifies profiles (e.g., *Eco Guardian*, *Eco Transitioner*, *High Risk*) with direct micro-feedback on their primary planetary impacts.
- **Interactive Reductions Feed**: Recommends customized offsets based on the single deepest carbon sink detected in the logs.

### 👣 2. Scope 1-3 Footprint Engine
- **Transportation Profiles**: Computes distances mapped across heavy SUV fuels, trains, daily EV battery profiles, hybrid fleets, and flights.
- **Living & Utilities**: Tracks municipal power rates, gas combustion, solar offsets, heating pumps, and composting rates.
- **Diet & Consumer Choices**: Audits meat-heavy versus plant-based cycles, plastic waste sorting percentages, and procurement lifecycles.

### 💬 3. EcoCoach – Conversational AI Sustainability Coach
- **Generative Climate Dialogues**: Integrates `@google/genai` to proxy queries securely to **Gemini 3.5-Flash** server-side.
- **Smart Quick Starters**: Direct panels to compute immediate checklists (e.g., *“Generate a 3-day vegan reduction plan”*, *“Simplify heat pump efficiencies”*).
- **Graceful Off-Grid Defaulting**: Features complete context fallback engines to answer inquiries conversationally if API secrets aren't bound.

### 🏆 4. Gamified Eco-Challenges & Reward Arena
- **Real-Time Drives**: Take on active carbon reduction targets (e.g., *"The Phantom Hunter"* to kill standby energy, *"Zero-Waste Chef"* to compost organic discards).
- **Eco-Points & Achievements**: Redeem active points to sponsor and plant Virtual Trees, leveling up digital certificates like **Carbon Scholar** and **Climate Literate**.

### 🎓 5. Climate Science Quiz & Learning Center
- **Interactive Gamified Quiz**: Test climate literacy with detailed feedback on multiple-choice questions.
- **Illustrated Articles**: Dive into deep, scrollable carbon education units on methane mitigation, scope categories, and home insulation schemas.

### 🏢 6. Workforce Business Solutions & ESG Audits
- **Enterprise Operations Simulation**: Toggle staff commuting profiles (e.g. active transit percentage, EV drive metrics) to forecast emissions.
- **ESG Audit Exporting**: Generate official ESG Corporate Carbon Audit summaries in real time with quick-copy actions ready for boardroom or compliance reviews.

---

## 🛠️ Unified Full-Stack Architecture

EcoTrack AI is built as a complete, robust full-stack solution. To safeguard API keys, **Google Gemini commands are executed exclusively server-side** on an Express proxy.

```text
               ┌────────────────────────────────────────────────────────┐
               │                   React 19 Client SPA                  │
               │        (Tailwind v4 UI, Custom SVG Charts, Cards)      │
               └───────────────────────────┬────────────────────────────┘
                                           │
                                  REST Requests to API
                                           │
                                           ▼
               ┌────────────────────────────────────────────────────────┐
               │                  Express.js Web Server                 │
               │                   (Port 3000 Router)                   │
               └───────────────────────────┬────────────────────────────┘
                                           │
                    Server-Side Request Proxies with API Authorization
                                           │
                                           ▼
               ┌────────────────────────────────────────────────────────┐
               │           Google Gemini 3.5-Flash Ecosystem            │
               │             (Generative Climate Models)                │
               └────────────────────────────────────────────────────────┘
---

├── server.ts              # Express.js Server (Hosts API proxy routes & serves React dist)
├── package.json           # Scripts & NPM package declarations
├── tsconfig.json          # TypeScript compilation choices
├── vite.config.ts         # Vite build configuration (Tailwind & HMR parameters)
├── src/
│   ├── main.tsx           # Client entry React boot loader
│   ├── App.tsx            # Main state manager, theme handlers & route page selectors
│   ├── index.css          # Tailwind CSS directives & custom micro-animations
│   ├── types.ts           # Shared TypeScript models (UserProfile, EmissionLog, Badges)
│   ├── utils.ts           # Carbon formulas, default challenge databases & seed states
│   └── components/
│       ├── Navigation.tsx    # Sticky top glassmorphic responsive header controls
│       ├── LandingPage.tsx   # Visual landing with carbon offset pine tree sponsors
│       ├── Dashboard.tsx     # Custom SVG graphs, sustainability scoring & advice lists
│       ├── CarbonCalculator.tsx # Stepwise interactive habit mapping form 
│       ├── AICoach.tsx       # Auto-scroll chat interface talking to Gemini API 
│       ├── EcoChallenges.tsx # Interactive challenge check-in milestones
│       ├── LearningCenter.tsx# Carbon science articles & playable multiple-choice quiz
│       ├── BusinessSolutions.tsx# Team carbon accounting & ESG PDF print statements
│       └── ContactSupport.tsx# Community suggestions comment and issue tracker
<p align="center">
Made with 💚 to protect our environment, powered by modern full-stack web computing.
</p>
---
