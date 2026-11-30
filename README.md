# Disease Detector — AI Crop Disease Detection

Full web application and cross-platform downloadable app (PWA, Windows `.exe`, Android, iOS `.mobileconfig`, Linux `.sh`, plus Tauri desktop & Capacitor mobile wrappers).

## Features

- **Exact Multi-Language UI**: Instant switching between **English**, **हिन्दी (Hindi)**, and **తెలుగు (Telugu)** across all pages.
- **Authentication**: **Continue with Google**, Email & Password sign-in / account creation, and **Logout**.
- **Leaf Photo Scanning & Detection**: Capture with device camera or upload leaf photos; displays crop name, disease/healthy status, scientific name, confidence bar, cause, symptoms, suitable pesticide, dosage, organic remedies, prevention tips, and **Read Aloud** voice synthesis in English, Hindi, or Telugu.
- **Scan History**: Expandable per-user scan history with image thumbnails and saved diagnosis cards.
- **Download App on Any Device**: Built-in **Download** modal and PWA support (`manifest.webmanifest`, `sw.js`, Windows `.exe`, iOS `.mobileconfig`, Linux `.sh`).

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Optional Live Gemini Vision AI

Copy `.env.example` to `.env` and set `VITE_GEMINI_API_KEY` to enable live Gemini 2.5 Flash leaf diagnosis. Without an API key, the built-in offline leaf pathology analyzer runs automatically.
