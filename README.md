# EcoTrack AI – Carbon Footprint Awareness and Sustainability Platform

Welcome to **EcoTrack AI**, an interactive full-stack web application designed to compute, track, and systematically reduce individual and organization carbon footprints through local environmental diagnostics, collaborative eco-challenges, scientific learning quizzes, and real-time AI guidance.

---

## 🚀 Key Features

1. **Carbon Footprint Questionnaire**:
   - Comprehensive monthly audit for transportation methods (including EV, flights, grids, hybrids), utility metrics (gas, fuel, solar, electricity), diets, waste-bin recycling percentages, and shopping goods lifecycles.
   - Saves results dynamically, reporting precise monthly metrics in kilograms of CO₂ equivalent.

2. **Personal Analytical Dashboard**:
   - Features fully custom interactive SVG bar charts showing monthly carbon trends.
   - Live visual sustainability dial (0-100) that categorizes users into "Eco Guardian", "Eco Transitioner", or "High Risk" envelopes.
   - Automatically detects your largest single carbon outlet and generates localized mitigation guidelines.

3. **AI Sustainability Coach**:
   - Proxies server-side queries safely to Google's generative neural network (**Gemini 2.5-Flash**) using `@google/genai`.
   - Offers dynamic quick-trigger preset panels (e.g. "Generate a 3-day vegan reduction plan").
   - Safely defaults to contextual back-up responses if the environment secret variables are not configured.

4. **Green Challenges & Achievements Board**:
   - Take part in carbon reduction drives such as "The Phantom Hunter" or "Eco Commuter".
   - Collect eco-points and unlock digital badges ("Carbon Scholar", "Climate Literate") in a built-in gamified reward structure.

5. **Climate Education & Quiz Hub**:
   - Interactive, multiple-choice climate science quizzes with detailed explanatory notes.
   - Illustrated articles covering transport freight, anaerobic landfill methane, and home heat pumps.

6. **Workforce Business Solutions Portal**:
   - Enables enterprise mode to measure office carbon quotas and team averages.
   - Generates and copies print-ready fully formatted **ESG Corporate Carbon audits**.

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: React.js 19 + Tailwind CSS v4 + Lucide Icons
- **Backend Service**: Node.js + Express.js API proxying
- **Generative AI Model**: Google Gemini 2.5-Flash (`@google/genai`)
- **Persistence**: Durable local-storage profiling

---

## 📂 Project Structure

```text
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
```

---

## ⚙️ Setting Up Environment Variables

Create a `.env` file in the root directory (based on `.env.example` configurations):

```env
# Google Gemini Secret API Key (Required for AI Coach, retrieve from Google AI Studio)
GEMINI_API_KEY="YOUR_ACTUAL_GEMINI_API_KEY_HERE"

# Local Port Access
PORT=3000
```

---

## 🏃 Local Development Execution

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Boot the environment**:
   ```bash
   npm run dev
   ```
   *The platform binds to port `3000` (http://localhost:3000) using a unified server-side Vite middleware.*

3. **Production build compile step**:
   ```bash
   npm run build
   ```
   *Compiles front-end assets through Vite into `dist/` and compiles/bundles `/server.ts` into a CommonJS CJS execution target (`dist/server.cjs`) for low-overhead container startup.*

4. **Production Start**:
   ```bash
   npm run start
   ```

---

## 💚 Licensing & Authoring

The platform is designed to assist environmental, educational, and corporate advocates in auditing fossil intensities. Keep computing, keep offsetting!
