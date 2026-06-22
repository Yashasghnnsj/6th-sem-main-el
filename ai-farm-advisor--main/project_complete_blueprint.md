# KrishiVigyan AI — Complete Project Blueprint

> **Project**: KrishiVigyan (Vani AI)  
> **Type**: Full-stack agricultural intelligence platform  
> **Platform**: Web (React + Vite) + Mobile (React Native/Expo) + Backend (Flask/Python)  
> **Status**: Running — Backend on port `5001`, Frontend dev server on `5173`

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Architecture Diagram](#2-architecture-diagram)
3. [Tech Stack Summary](#3-tech-stack-summary)
4. [Backend — Complete Deep-Dive](#4-backend--complete-deep-dive)
5. [Frontend Website — Complete Deep-Dive](#5-frontend-website--complete-deep-dive)
6. [Mobile App — Complete Deep-Dive](#6-mobile-app--complete-deep-dive)
7. [Data Flow & AI Pipeline](#7-data-flow--ai-pipeline)
8. [Database Schema](#8-database-schema)
9. [External Integrations](#9-external-integrations)
10. [File & Folder Reference](#10-file--folder-reference)

---

## 1. Project Overview

**KrishiVigyan** is an advanced agricultural intelligence platform built for Karnataka farmers. It delivers:

- 🌍 **Real-time geospatial diagnostics** — GPS + Open-Meteo weather + ISRIC SoilGrids
- 🤖 **Multi-agent RAG AI chat** — Vani AI powered by OpenRouter/Groq LLM with ChromaDB vector retrieval
- 🌾 **Crop intelligence** — Lifecycle management, disease detection, cultivation tracking
- 📈 **Market intelligence** — MSP data, APMC mandi prices, 90-day price forecasting
- 📱 **Mobile APK** — Standalone React Native app (`KrishiVigyanAI.apk` — 66MB built)
- 🔬 **Plant disease detection** — PyTorch Vision Transformer (ViT) with LLM explanation

---

## 2. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│                                                                 │
│   ┌─────────────────────┐    ┌───────────────────────────┐     │
│   │  React Web App      │    │  React Native Mobile App   │     │
│   │  (Vite, port 5173)  │    │  (Expo SDK 52, APK built) │     │
│   │  Tailwind CSS       │    │  Standalone (no backend)  │     │
│   │  Framer Motion      │    │  calls Open-Meteo, ISRIC  │     │
│   │  Lucide React       │    │  & OpenRouter directly    │     │
│   └──────────┬──────────┘    └───────────────────────────┘     │
│              │ /api/* proxy                                     │
└──────────────┼──────────────────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────────────────┐
│                     FLASK BACKEND (port 5001)                    │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  Auth Routes │  │ Crop Routes  │  │   Chat/Agent Routes  │  │
│  │  /api/auth/* │  │ /api/crops/* │  │   /api/chat          │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ Market Routes│  │  Soil/Env    │  │  Admin/Vendor Routes │  │
│  │/api/market/* │  │  /api/env/*  │  │  /api/admin/*        │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                   SERVICES LAYER                         │  │
│  │  LLMService  │  RAGService  │  LandAnalysisService       │  │
│  │  SoilService │  YieldSvc   │  MarketForecast            │  │
│  │  CalendarSvc │  EconomicsSvc│  WeatherDiseaseRisk        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────┐   ┌──────────────────────────────┐   │
│  │  MULTI-AGENT SYSTEM  │   │      MLOps Monitoring        │   │
│  │  SupervisorAgent     │   │   /api/health                │   │
│  │  SpecialistAgents    │   │   /api/metrics               │   │
│  │  SynthesisAgent      │   │   /api/metrics/prometheus    │   │
│  └──────────────────────┘   └──────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
               │                    │
   ┌───────────▼──────┐   ┌────────▼──────────────────────────┐
   │  SQLite DB        │   │         External APIs              │
   │  krishisync.db    │   │  Open-Meteo (weather + forecast)  │
   │  users, farms,    │   │  ISRIC SoilGrids (soil NPK/pH)    │
   │  daily_logs       │   │  OpenRouter API (LLM)             │
   └───────────────────┘   │  Groq API (LLM alternative)       │
                           │  ChromaDB (vector store)          │
                           └───────────────────────────────────┘
```

---

## 3. Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| **Web Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, Lucide React, Recharts, Axios |
| **Mobile App** | React Native 0.76, Expo SDK 52, React Navigation (stack + tabs), Ionicons |
| **Backend** | Python 3.x, Flask, Flask-CORS, SQLite (via `database.py`) |
| **LLM** | OpenRouter API (`openai/gpt-4o-mini` default) or Groq (`llama-3.1-8b-instant`) |
| **Vector DB** | ChromaDB (`persistent`) + `sentence-transformers` (`all-MiniLM-L6-v2`) |
| **Vision ML** | PyTorch + `timm` (Vision Transformers for plant disease detection) |
| **Weather** | Open-Meteo API (real-time + 7-day forecast, no key needed) |
| **Soil** | ISRIC SoilGrids REST API (nitrogen, phosphorus, potassium, pH, CEC) |
| **Geocoding** | Open-Meteo Geocoding API (forward + reverse) |
| **Monitoring** | Custom `MetricsCollector` singleton, Prometheus-compatible `/api/metrics/prometheus` |
| **Security** | bcrypt (password hashing), Fernet AES encryption (API key at rest), PBKDF2HMAC |

---

## 4. Backend — Complete Deep-Dive

### 4.1 Entry Point — `app.py` (1,253 lines)

The main Flask application file. It:
1. Initializes Flask with CORS for `localhost:5173`
2. Loads `LLMService` and `RAGService` singletons
3. Registers blueprints: `main_bp`, `prediction_bp`, `admin_bp`, `vendor_bp`
4. Sets up MLOps monitoring middleware
5. Defines all 40+ API routes directly (see Section 4.5)
6. Runs on port **5001** by default (`python app.py`)

**Key global objects created at startup:**
```python
llm = LLMService()    # Singleton LLM client (OpenRouter/Groq)
rag = RAGService()    # Singleton RAG vector DB (lazy-initialized)
```

---

### 4.2 Database Layer — `database.py`

**Database**: SQLite at `backend/data/krishisync.db`

**Three tables:**

| Table | Purpose | Key Columns |
|-------|---------|-------------|
| `users` | Farmer accounts | `id`, `email`, `password_hash`, `name`, `phone`, `language`, `state`, `district`, `village`, `lat`, `lon`, `land_size_acres`, `soil_type`, `farm_type`, `preferences (JSON)`, `is_admin` |
| `farms` | Tracked farm plots | `id`, `user_id`, `crop_name`, `variety`, `planting_date`, `soil_type`, `area_acres` |
| `daily_logs` | Daily farm activity | `id`, `farm_id`, `log_date`, `dap`, `actions_completed (JSON)`, `disease_notes (JSON)`, `weather_data (JSON)` |

**Auth implementation:**
- Passwords hashed with **bcrypt** (falls back to SHA-256+salt if bcrypt unavailable)
- Session tokens: `secrets.token_hex(32)` stored in `TOKENS` dict (in-memory, not persistent)
- API keys encrypted with **Fernet** (PBKDF2HMAC-derived from `SECRET_KEY` env var)

---

### 4.3 Services Layer — `backend/services/`

#### `llm_service.py` — LLM Client
- **Singleton** pattern (`__new__`)
- Supports **two providers**: OpenRouter (default) and Groq
- Key resolution priority: `user_settings.json` → `.env` (OPENROUTER_API_KEY) → `.env` (GROQ_API_KEY)
- Encrypted keys are decrypted on load with same Fernet cipher
- Method `call(prompt, system_prompt, json_mode, max_tokens)` dispatches to correct provider
- `refresh_key()` re-reads settings file (called after Settings save)

#### `rag_service.py` — Retrieval-Augmented Generation
- **Singleton** ChromaDB client at `backend/data/chromadb/`
- **4 collections** indexed on first query:
  - `crops` — lifecycle phases + disease protocols from `knowledge_core_*.json`
  - `icar` — ICAR cultivation data from `synthetic_icar_data.json`
  - `market` — MSP + economics from `crop_economics.json`
  - `schemes` — government schemes from `government_schemes.json`
- Embeddings: `sentence-transformers/all-MiniLM-L6-v2` (384-dim vectors)
- `augment_prompt(query)` → retrieves top-5 chunks → prepends as context to LLM prompt

#### `land_analysis_service.py` — Comprehensive Land Analysis (792 lines)
The most complex service. Called from `/api/diagnostics/location`. Performs:

1. **Climate Analysis** — season detection, aridity index, GDD, frost/heat stress risk
2. **Topography Analysis** — elevation class, slope, drainage classification
3. **Deep Soil Analysis** — texture inference from NPK+pH, organic carbon estimation, CEC, micronutrients (Zn, Fe, Mn, Cu, B), deficiency detection
4. **Water Analysis** — evapotranspiration (Hargreaves method), water balance, irrigation needs
5. **Crop Suitability Matrix** — evaluates **18+ crops** across **11 weighted dimensions** (temperature, rainfall, pH, water, season, elevation, nutrition, drought tolerance, frost, drainage, risk)
6. **LLM Suggestions** — uses LLM to suggest additional regional crops not in database
7. **Recommendations** — soil amendments, irrigation advice, crop rotation, conservation

**Crop profiles stored**: Paddy, Ragi, Coffee, Sugarcane, Tomato, Potato, Maize, Capsicum, Soybean, Grape, Orange, Apple, Coconut, Cotton, Groundnut, Banana, Mango, Onion, Chili, Jowar (Sorghum)

#### `soil_service.py` — ISRIC SoilGrids Integration
Fetches live soil data from ISRIC REST API at given lat/lon. Returns N, P, K, pH, CEC, organic carbon. Falls back to regional estimates.

#### `weather_disease_risk.py` — Weather + Disease Risk
Computes disease risk scores based on temperature/humidity combinations for each crop. Returns list of diseases with risk levels (Low/Medium/High/Very High).

#### `market_forecast.py` — Price Forecasting
Simulates 90-day price forecasts with seasonal multipliers. Uses MSP as baseline with trend algorithms.

#### `economics_service.py` — Farm Economics
Calculates costs (seed, fertilizer, pesticide, labor, irrigation), revenue (yield × MSP), net profit, ROI for any crop+area combination.

#### `calendar_service.py` — Cultivation Calendar
Generates phase-by-phase planting calendar with milestone dates for any crop.

#### `yield_service.py` — Yield Prediction
ML-based yield prediction considering crop, days after planting, disease history, and weather patterns.

---

### 4.4 Multi-Agent AI System — `backend/agents/`

#### `supervisor_agent.py` — Agent Orchestrator

**Pipeline flow:**
```
User Query → Supervisor → [Specialist Agents in parallel] → Synthesis Agent → Response
```

**Supervisor** — uses LLM to route query to relevant agents:
- `weather` → activates for location, sowing time, forecast queries
- `soil` → for NPK, pH, nutrient queries
- `price` → for MSP, market rate queries
- `pest` → for disease symptoms, insects, crop damage
- `scheme` → for government policies, PM-Kisan, insurance
- `market` → for mandi arrivals, price trends

**Synthesis Agent** — receives all agent reports + RAG context, generates structured response:
```
📊 CURRENT STATUS → ✅ ACTIONABLE STEPS → 🛡️ PROTECTIVE ADVICE → 💡 VANI'S WISDOM
```

**Optional LangGraph support** — if `langgraph` is installed, uses proper DAG; falls back to sequential execution.

#### `specialist_agents.py`
Contains 6 specialist agent classes, each with a `run(state)` method returning contextual summaries from live data.

---

### 4.5 Complete API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account (email, password, name, farm details) |
| POST | `/api/auth/login` | Login → returns JWT-style token + user object |
| GET/PUT | `/api/auth/profile` | Get/update authenticated user profile |
| GET | `/api/user/farms` | Get all farms for a user |
| POST | `/api/farms/create` | Create a new farm tracking record |
| GET | `/api/farms/<id>/daily-plan` | Get AI daily plan + yield prediction for a farm |
| GET | `/api/crops` | List all 12 crops with season/weather context |
| GET | `/api/crops/<id>` | Get crop detail + MSP + disease risk + cultivation stage |
| POST | `/api/chat` | Multi-agent RAG chat (main Vani AI endpoint) |
| GET | `/api/chat/history` | Get conversation history (last 50 messages) |
| POST | `/api/chat/clear` | Clear conversation history |
| POST | `/api/analyze-image` | Plant disease detection (PyTorch ViT + LLM explanation) |
| POST | `/api/cultivation/detect` | Disease detect + log to cultivation journal |
| POST | `/api/cultivation/start` | Start cultivation tracking session |
| POST | `/api/cultivation/update` | Advance cultivation phase |
| GET | `/api/cultivation/dashboard` | Get cultivation dashboard data |
| GET | `/api/knowledge/<crop>/lifecycle` | Get static crop lifecycle knowledge |
| POST | `/api/market-data` | Market analysis + price history + KPIs for a crop |
| GET | `/api/market/forecast` | 90-day price forecast for a crop |
| GET | `/api/market/forecast-all` | Forecasts for all crops |
| POST | `/api/diagnostics/location` | **Main geospatial endpoint** — full land analysis from GPS |
| GET | `/api/env/geocode` | Reverse geocode lat/lon → city name |
| GET | `/api/env/weather` | Weather data for lat/lon |
| GET | `/api/env/soilgrids` | Soil data from ISRIC for lat/lon |
| GET | `/api/env/forecast` | 7-day weather forecast for lat/lon |
| GET | `/api/settings` | Load user settings |
| POST | `/api/settings` | Update all settings |
| POST | `/api/settings/api-key` | Save/update LLM API key |
| POST | `/api/settings/language` | Change language (EN/KN/TE/TA/HI) |
| POST | `/api/settings/region` | Change crop cluster/region |
| POST | `/api/settings/notifications` | Toggle notifications/price alerts |
| POST | `/api/settings/favorites` | Add/remove crop favorites |
| POST | `/api/settings/reset` | Reset settings to defaults |
| POST | `/api/settings/test-llm` | Test LLM API key connectivity |
| GET | `/api/settings/llm-status` | Get LLM provider + key status |
| GET | `/api/soil` | Soil data for lat/lon |
| GET | `/api/calendar` | Cultivation calendar for crop+city |
| POST | `/api/economics` | Farm economics calculation |
| POST | `/api/crop-analyzer` | Full crop analysis (weather + soil + disease + calendar + economics) |
| GET | `/api/cities` | Search Karnataka cities (autocomplete) |
| POST | `/api/predict` | Crop yield/risk prediction from NPK+pH |
| POST | `/api/text-to-speech` | TTS helper |
| POST | `/api/voice/transcribe` | Voice transcription helper |
| GET | `/api/image/<filename>` | Serve crop images from `backend/images/` |
| GET | `/api/health` | Health check (DB + LLM + RAG + ML model status) |
| GET | `/api/metrics` | JSON metrics summary |
| GET | `/api/metrics/prometheus` | Prometheus-format metrics |
| GET | `/api/admin/*` | Admin dashboard routes (blueprint) |
| GET/POST | `/api/vendors/*` | Vendor management routes (blueprint) |

---

### 4.6 MLOps Monitoring — `monitoring.py`

`MetricsCollector` singleton tracks:
- **Request metrics**: count, error count, status codes, response time (avg + p95) per endpoint
- **LLM metrics**: total calls, errors, average latency
- **RAG metrics**: total queries, miss count, hit rate
- **ML model metrics**: inference counts, load times, versions
- **Error log**: last 100 errors with stack traces

Exposed via:
- `/api/metrics` — JSON summary
- `/api/metrics/prometheus` — Prometheus text format
- `/api/health` — deep health check of all subsystems

---

### 4.7 Settings & Security

**Settings file**: `backend/settings/user_settings.json`

```json
{
  "language": "EN",
  "crop_cluster": "All Karnataka",
  "notifications": true,
  "price_alerts": true,
  "theme": "light",
  "region": "Karnataka",
  "unit_preference": "metric",
  "crop_favorites": [],
  "api_key": "<Fernet-encrypted>",
  "provider": "openrouter",
  "llm_model": "openai/gpt-4o-mini"
}
```

Languages supported: `EN` (English), `KN` (Kannada), `TE` (Telugu), `TA` (Tamil), `HI` (Hindi)  
Regions: `All Karnataka`, `North Karnataka`, `South Karnataka`, `Coastal Karnataka`, `Malnad`

---

## 5. Frontend Website — Complete Deep-Dive

### 5.1 Setup & Configuration

| File | Purpose |
|------|---------|
| `vite.config.js` | Proxies `/api/*` → `http://localhost:5001` |
| `tailwind.config.js` | Tailwind CSS config |
| `index.html` | HTML entry point |
| `src/main.jsx` | React root mount |
| `src/App.jsx` | Router + auth state + route definitions |

**Tech**: React 18 + Vite + Tailwind CSS + Framer Motion + Lucide React + Axios + Recharts + React Router v6

---

### 5.2 Design System & Visual Identity

**Color palette** (Tailwind custom classes):
- Primary background: `#0c0a09` (near-black, used in cards/dark sections)
- Page background: `#fafaf9` (warm off-white)
- Accent green: `#84cc16` (lime-400 — primary brand color for buttons, highlights)
- Secondary gold: `#facc15` (yellow-400 — hover states)
- Text primary: `#0c0a09`

**Typography**: System font serif (`font-serif`) for headings, sans for body. Extra-bold tracking with `tracking-tight` / `tracking-[0.2em]` uppercase.

**Global effects**:
- `GrainOverlay` component — CSS grain texture overlay on every page (`opacity-20`)
- Glassmorphism: `backdrop-blur-md`, `bg-white/10`, `border border-white/20`
- Framer Motion for page transitions, animated nav indicators (`layoutId`)
- Fixed navbar with blur: `bg-white/90 backdrop-blur-[30px]`

---

### 5.3 Route Structure & Pages

```
/ (Landing)           → LandingPage.jsx     (marketing page, no auth required)
/login                → LoginPage.jsx        (email/password form)
/signup               → SignupPage.jsx       (registration with farm details)
/dashboard            → HomeTerminal.jsx     [PROTECTED]
/land-analyser        → LandAnalyser.jsx     [PROTECTED]
/scan                 → SmartEnvironmentScanner.jsx [PROTECTED]
/crops                → CropIntelligenceHub.jsx     [PROTECTED]
/market               → MarketHub.jsx        [PROTECTED]
/vaniai               → VaniAIChat.jsx       [PROTECTED]
/admin                → AdminDashboard.jsx   [PROTECTED, admin only]
/settings             → SettingsTerminal.jsx [PROTECTED]
/profile              → ProfilePage.jsx      [PROTECTED]
```

Auth state: stored in `localStorage` as `token` + `user` JSON. `ProtectedRoute` redirects to `/login` if no user.

---

### 5.4 Page-by-Page UI Design

#### `/` — `LandingPage.jsx`
Marketing landing page with its own internal navbar. Hero section, feature cards, CTA buttons.

#### `/dashboard` — `HomeTerminal.jsx` ⭐
The main post-login dashboard. Layout:

- **Hero section** (70vh, rounded-3xl, full bleed photo):
  - Dark gradient overlay with farm photo background
  - Headline: "Welcome, [Name] / Smart *Agriculture.*" (serif, 7xl, lime accent italic)
  - Live weather widgets from GPS (temperature, humidity, rainfall pills)
  - 3 CTA buttons: "Analyse Land", "Crop Advisor", "Market"
  
- **Stats bar**: 286 Cities | 12 Crops | 33 Districts | 224 RAG Knowledge
  
- **Quick Actions grid** (2×3 on desktop):
  - Land Analyser, Crop Intelligence, Market, Smart Scan, Vani AI, Profile/Sign In
  
- **Platform Guide** — 4 step cards: Analyze Land → Select Crop → Chat with Vani → Scan
  
- **Footer quote** — dark card with testimonial

#### `/land-analyser` — `LandAnalyser.jsx` ⭐⭐
Most complex frontend component (27KB). Multi-step land analysis tool:

1. **Location input** — city search (autocomplete from `/api/cities`) OR GPS button
2. **Soil input** — optional NPK + pH sliders/inputs
3. **Submit** → calls `/api/diagnostics/location` → full analysis
4. **Results tabs**: Climate | Soil | Water | Crop Suitability | Recommendations
   - Crop suitability shows scored cards with grade badges (Excellent/Good/Fair/Marginal/Poor)
   - Charts for 7-day forecast
   - Deficiency lists with advice cards

#### `/crops` — `CropIntelligenceHub.jsx` ⭐⭐⭐
Largest component (98KB, most feature-rich). A tabbed hub with sections:

- **Crop List** — 12 crop cards with image, scientific name, region, cycle, yield
- **Crop Detail** — per-crop view with:
  - Disease risk cards with weather-based risk levels
  - Cultivation stage + days remaining
  - Weather context panel
  - "Ask Vani AI" button (passes context to chat)
- **Farm Tracking** — start tracking a crop by planting date + area + soil type → creates farm via `/api/farms/create`
- **Disease Detection** — image upload → `/api/cultivation/detect` → PyTorch ViT detection + LLM protocol
- **Crop Lifecycle Calendar** — visual timeline of phases
- **Negotiation/Market** — price intelligence for selected crop

#### `/scan` — `SmartEnvironmentScanner.jsx` ⭐
Advanced environmental scanner (25KB):
- GPS location detection
- Auto-fetches weather, soil, and nearby mandi data
- Displays real-time environmental dashboard
- Disease risk alerts based on current weather
- Reverse geocodes GPS coordinates

#### `/market` — `MarketHub.jsx` ⭐⭐
Market intelligence hub (30KB):
- Crop selector with MSP display
- Price history chart (Recharts LineChart, 180 days)
- KPI pills: MSP | Supply Index | Trend | Forecast %
- 90-day price forecast chart
- LLM-generated market analysis paragraph
- All Karnataka APMC mandis reference data

#### `/vaniai` — `VaniAIChat.jsx` ⭐⭐
Multi-agent RAG chat interface:
- Dark terminal aesthetic (`#0c0a09` background)
- Message list with Framer Motion fade-in animations
- Agent thinking state: animated dots + "Agents Working" badge
- Loading state shows all 8 agent names animating
- Voice input via Web Speech API (`webkitSpeechRecognition`)
- Text-to-Speech playback per message (`SpeechSynthesisUtterance`)
- Suggested questions grid on empty state
- Markdown formatting: **bold**, • bullets, numbered lists, emoji headers
- Passes crop context from `LandAnalyser` → `VaniAI` via `useLocation().state`

#### `/settings` — `SettingsTerminal.jsx`
Full settings terminal (20KB):
- LLM provider selector (OpenRouter / Groq)
- API key input + Test Connection button
- Language selector (EN/KN/TE/TA/HI)
- Region selector (Karnataka zones)
- Notification toggles
- Reset to defaults

#### `/profile` — `ProfilePage.jsx`
User profile (12KB):
- Displays farmer details (name, email, state, district, land size, soil type, farm type)
- Edit mode with form fields
- Shows linked farms list
- Logout button

#### `/admin` — `AdminDashboard.jsx`
Admin-only panel (7KB):
- Shows system stats
- User management
- Farm tracking overview
- Only visible if `user.is_admin === true`

---

### 5.5 Navigation — `Navbar.jsx`

Fixed top navbar (height 64px):
- Logo: Black pill with lime Sprout icon + "Krishi*Vigyan*" serif wordmark
- Desktop: horizontal links (Dashboard | Land Analyser | Crop Intelligence | Market | Vani AI | Admin?)
- Right side: User avatar pill + Settings icon + Language toggle (EN ↔ KN)
- Mobile: hamburger → right-side slide drawer with spring animation
- Active link: lime text + animated dot indicator (Framer Motion `layoutId`)

---

## 6. Mobile App — Complete Deep-Dive

### 6.1 Technical Details

| Property | Value |
|----------|-------|
| Framework | React Native 0.76.9 + Expo SDK 52 |
| Bundle | `KrishiVigyanAI.apk` (66MB, production build) |
| EAS Project | `af687a5c-cdaf-4a01-b303-7072efe1c926` |
| Package ID | `com.krishivigyan.mobile` |
| Owner | `yashas_hd` (Expo account) |
| Navigation | React Navigation v7 (stack + bottom tabs) |
| State | React useState + AsyncStorage (persistent) |
| Icons | `@expo/vector-icons` (Ionicons) |

**Key permissions** (`android`):
- `CAMERA` — disease photo scanning
- `ACCESS_FINE_LOCATION` / `ACCESS_COARSE_LOCATION` — GPS for weather/soil
- `INTERNET` — all API calls
- `RECORD_AUDIO` — voice input

### 6.2 Architecture: STANDALONE (No Backend Required)

> **Critical difference from web**: The mobile app does NOT call the Flask backend. It is entirely standalone — all data is either embedded locally or fetched directly from external APIs.

**Data sources:**
- Weather: Open-Meteo API (direct from app)
- Soil: ISRIC SoilGrids API (direct from app)
- Geocoding: Open-Meteo Geocoding API (direct from app)
- AI Chat: OpenRouter API with **hardcoded key** (`sk-or-v1-...` in `standaloneApi.js`)
- Crop data: Embedded in `src/data/crops.js` (CROPS, MSP_DATA, DISEASE_KNOWLEDGE, GOVT_SCHEMES, ECONOMICS_DATA, SOIL_TYPES, KARNATAKA_CITIES)

### 6.3 Navigation Structure

```
Root Stack (no header)
├── Login → LoginScreen.js
├── Signup → SignupScreen.js
└── Home → Tab Navigator (5 tabs)
    ├── Dashboard → DashboardScreen.js  (tab: home icon)
    ├── Crops → CropStack
    │   ├── CropList → CropIntelligenceScreen.js  (tab: leaf icon)
    │   └── CropDetail → CropDetailScreen.js
    ├── Vani AI → VaniAIChatScreen.js  (tab: chatbubbles icon)
    ├── Market → MarketHubScreen.js  (tab: trending-up icon)
    └── More → MoreStack
        ├── MoreMenu (2×4 grid of features)  (tab: ellipsis icon)
        ├── LandAnalyzer → LandAnalyzerScreen.js
        ├── Scanner → ScannerScreen.js
        ├── Settings → SettingsScreen.js
        ├── Profile → ProfileScreen.js
        ├── Admin → AdminScreen.js
        ├── Economics → EconomicsScreen.js
        └── Forecast → ForecastScreen.js
```

### 6.4 Theme System — `src/services/theme.js`

**Primary brand colors:**
```js
primary:       '#1a4d2e'  // deep forest green (nav, headers, welcome cards)
primaryLight:  '#2d6a3f'  // medium green
secondary:     '#d4a017'  // golden yellow (highlights)
secondaryLight:'#f0c040'  // bright gold
accent:        '#e67e22'  // orange (CTAs)
background:    '#f5f5f0'  // warm off-white (page bg)
soil:          '#8B4513'  // brown (soil-related icons)
weather:       '#0284c7'  // blue (weather icons)
market:        '#7c3aed'  // purple (market icons)
disease:       '#dc2626'  // red (disease alerts)
chat:          '#0d9488'  // teal (Vani AI)
```

**Spacing scale**: xs(4), sm(8), md(16), lg(24), xl(32), xxl(48)  
**Font scale**: xs(10), sm(12), md(14), lg(16), xl(18), xxl(22), title(26), hero(32)

### 6.5 Screen-by-Screen Description

#### `DashboardScreen.js` — Main Home
- **Welcome card** (dark green, rounded-3xl): "Namaskara, [Name]!" + season emoji + season name
- **Weather card** (white, elevation-2): condition icon + temperature + humidity + rainfall
- **Quick Actions** (2×2 grid): Vani AI | Analyze Land | Scan Disease | Market
- **Available Crops list** (tap → CropDetail): leaf icon + crop name + scientific + region + yield
- Pull-to-refresh with `RefreshControl`

#### `CropIntelligenceScreen.js` — Crop Hub
- Grid/list of all 12 crops
- Search filter input
- Tap → navigates to `CropDetail` with crop ID

#### `CropDetailScreen.js` — Crop Detail
- Crop header with name, scientific name, region, cycle
- MSP price + data source
- Disease risk cards (color-coded: Low=green, Medium=orange, High=red)
- Weather context
- Navigate to Vani AI with crop context

#### `VaniAIChatScreen.js` — Vani AI Chat
- ScrollView message list (user right / AI left)
- Input bar at bottom with send button
- Calls `sendChatMessage()` → OpenRouter API directly
- Language-aware (reads language from AsyncStorage settings)
- Multi-language support (EN/KN/HI/TE/TA)

#### `MarketHubScreen.js` — Market Hub
- Crop dropdown selector
- MSP display + trend badge
- Price history (react-native-chart-kit LineChart)
- AI analysis paragraph (from OpenRouter)
- Nearby mandis list with distances

#### `LandAnalyzerScreen.js` — Land Analyzer
- City search input (searches embedded `KARNATAKA_CITIES` list)
- OR GPS button → `expo-location` → `fetchWeather` + `fetchSoilData`
- Optional NPK/pH inputs
- Results: crop recommendations scored list + soil + climate panels

#### `ScannerScreen.js` — Disease Scanner
- Camera button → `expo-image-picker` (camera or gallery)
- Image preview
- Calls `analyzeImage(base64)` → OpenRouter vision API (`gpt-4o-mini` with image)
- Results: disease name, confidence %, symptoms, chemical treatment, organic treatment, economic impact

#### `EconomicsScreen.js` — Farm Economics
- Crop selector + yield input + area input
- Calls `calculateEconomics()` (pure local computation)
- Shows: total cost, revenue, net profit, ROI, break-even yield

#### `ForecastScreen.js` — Price Forecast
- Crop selector
- Simulated 30-day price trend chart
- MSP reference line

#### `SettingsScreen.js` — Settings
- Language picker (EN/KN/TE/TA/HI)
- Notifications toggle
- LLM test connection button
- Persisted to `AsyncStorage`

#### `ProfileScreen.js` — Profile
- Displays user data from AsyncStorage
- Logout button → clears AsyncStorage + resets nav

#### `LoginScreen.js` / `SignupScreen.js`
- Simple form inputs (email, password)
- Signup also collects: name, phone, state, district
- On success: saves `token` + `user` to AsyncStorage → renders `HomeTabs`

#### `AdminScreen.js` — Admin Panel
- Shows system info and stats (simple read-only view)

---

### 6.6 Data Layer — `src/data/crops.js`

All reference data embedded locally:
- `CROPS` — 12 crop objects (id, name, scientific, region, cycle, water, yield, image, suitability)
- `MSP_DATA` — Government minimum support prices per crop
- `DISEASE_KNOWLEDGE` — diseases per crop with symptoms, treatment, organic alternatives
- `GOVT_SCHEMES` — Karnataka/India government agricultural schemes
- `ECONOMICS_DATA` — per-crop cost breakdown (seed, fertilizer, pesticide, labor, irrigation, MSP)
- `SOIL_TYPES` — soil classification reference
- `KARNATAKA_CITIES` — 286 Karnataka cities with lat/lon

---

## 7. Data Flow & AI Pipeline

### 7.1 Chat Request Flow (Web)

```
User types message → VaniAIChat.jsx
  → POST /api/chat {message, history, context}
      → supervisor_agent.py :: run_agent_pipeline()
          → supervisor() :: LLM classifies query → selects agents
          → run_agents() :: each agent fetches real data
              weather agent: Open-Meteo API
              soil agent: ISRIC SoilGrids
              price agent: MSPFetcher
              pest agent: WeatherDiseaseRiskCalculator
              scheme agent: Government schemes DB
              market agent: MarketForecast
          → synthesis() :: RAG augmentation + LLM synthesis
              rag.augment_prompt() → ChromaDB query
              llm.call() → OpenRouter/Groq → final response
  → {reply: "..."} → displayed with markdown formatting
```

### 7.2 Land Analysis Flow (Web)

```
User enters city/GPS → LandAnalyser.jsx
  → POST /api/diagnostics/location {city, lat, lon, N, P, K, ph}
      → get_coordinates() if city provided
      → get_soil_summary() from ISRIC if no NPK given
      → _fetch_open_meteo_raw() for weather
      → analyze_land() in land_analysis_service.py
          → _analyze_climate()
          → _analyze_topography()
          → _analyze_soil_deep()
          → _analyze_water_deep()
          → _analyze_crop_suitability()  ← scores 18+ crops
          → _suggest_crops_llm()         ← LLM for extra suggestions
          → _generate_recommendations()
  → {location, climate, soil, water, crop_suitability, recommendations}
  → rendered as tabs in UI
```

### 7.3 Disease Detection Flow (Web + Mobile)

```
Web: User uploads image → POST /api/analyze-image
  → LocalInferenceService.predict(image_path)
      → PyTorch ViT model (if available) OR mock inference
      → returns {disease, crop, confidence}
  → LLM call with disease + confidence → JSON treatment report
  → {disease_name, scientific_name, symptoms, remedial_chemical, remedial_organic, economic_impact_inr}

Mobile: User captures image → analyzeImage(base64)
  → OpenRouter vision API (gpt-4o-mini multimodal)
  → same JSON structure returned
```

### 7.4 Chat Flow (Mobile, Standalone)

```
User types message → VaniAIChatScreen
  → sendChatMessage(message, history, context)
      → callOpenRouter(messages)
          → fetch('https://openrouter.ai/api/v1/chat/completions')
          → system: "You are Vani AI, agricultural advisor..."
          → model: 'openai/gpt-4o-mini'
  → response displayed
```

---

## 8. Database Schema

```sql
CREATE TABLE users (
  id TEXT PRIMARY KEY,              -- "user_<12hex>"
  email TEXT UNIQUE,
  password_hash TEXT,               -- bcrypt or sha256+salt
  name TEXT,
  phone TEXT,
  language TEXT DEFAULT 'EN',       -- EN/KN/TE/TA/HI
  state TEXT,
  district TEXT,
  village TEXT,
  lat REAL,                         -- farm location
  lon REAL,
  land_size_acres REAL,
  soil_type TEXT,
  farm_type TEXT DEFAULT 'rainfed', -- rainfed/irrigated
  preferences TEXT DEFAULT '{"theme":"light","notifications":true}',
  is_admin BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

CREATE TABLE farms (
  id TEXT PRIMARY KEY,              -- "farm_<8hex>"
  user_id TEXT,
  crop_name TEXT,
  variety TEXT,
  planting_date TEXT,               -- YYYY-MM-DD
  soil_type TEXT,
  area_acres REAL,
  FOREIGN KEY(user_id) REFERENCES users(id)
);

CREATE TABLE daily_logs (
  id TEXT PRIMARY KEY,              -- "log_<8hex>"
  farm_id TEXT,
  log_date TEXT,
  dap INTEGER,                      -- days after planting
  actions_completed TEXT,           -- JSON array
  disease_notes TEXT,               -- JSON array
  weather_data TEXT,                -- JSON object
  FOREIGN KEY(farm_id) REFERENCES farms(id)
);
```

---

## 9. External Integrations

| Service | Purpose | Authentication | Endpoint |
|---------|---------|---------------|----------|
| **Open-Meteo** | Real-time weather + 7-day forecast | None (free) | `api.open-meteo.com/v1/forecast` |
| **Open-Meteo Geocoding** | City → lat/lon + reverse geocode | None (free) | `geocoding-api.open-meteo.com/v1/search` |
| **ISRIC SoilGrids** | Soil NPK, pH, CEC, organic carbon | None (free) | `rest.isric.org/soilgrids/v2.0/properties/query` |
| **OpenRouter** | LLM inference (default: gpt-4o-mini) | API key | `openrouter.ai/api/v1/chat/completions` |
| **Groq** | LLM inference (alt: llama-3.1-8b-instant) | API key | `api.groq.com/openai/v1/chat/completions` |
| **ChromaDB** | Local vector store for RAG | None (local) | `backend/data/chromadb/` |

---

## 10. File & Folder Reference

### Backend (`backend/`)
```
app.py                    ← Flask app + 40+ routes (1,253 lines)
database.py               ← SQLite CRUD + auth helpers
monitoring.py             ← MLOps metrics collector + Flask middleware
admin_routes.py           ← Admin blueprint
vendor_routes.py          ← Vendor/mandi blueprint
local_inference_service.py← PyTorch ViT disease detection
crop_recommender.py       ← Crop recommendation engine
cultivation_advisor.py    ← Weather-based cultivation advice
cultivation_manager.py    ← Phase tracking + disease protocol manager
icar_integration.py       ← ICAR data integration
msp_fetcher.py            ← MSP data + price history simulation
weather_disease_risk.py   ← Disease risk calculations
yield_prediction.py       ← ML yield predictor
soil_lookup.py            ← Soil data aggregation
real_weather.py           ← Weather data helpers
scraper.py                ← Data scraping utilities

agents/
  supervisor_agent.py     ← Agent orchestrator + LangGraph integration
  specialist_agents.py    ← 6 domain specialist agents

services/
  llm_service.py          ← OpenRouter/Groq LLM client (singleton)
  rag_service.py          ← ChromaDB RAG service (singleton)
  land_analysis_service.py← Comprehensive land analysis (792 lines)
  soil_service.py         ← ISRIC SoilGrids integration
  weather_disease_risk.py ← Disease risk service
  economics_service.py    ← Farm economics calculator
  calendar_service.py     ← Cultivation calendar generator
  market_forecast.py      ← Price forecast algorithms
  yield_service.py        ← Yield prediction service

data/
  krishisync.db           ← SQLite database
  chromadb/               ← ChromaDB vector index
  knowledge_core_*.json   ← Crop lifecycle knowledge bases
  synthetic_icar_data.json← ICAR cultivation data (RAG source)
  crop_economics.json     ← Economics reference data (RAG source)
  government_schemes.json ← Govt schemes data (RAG source)
  karnataka_cities.json   ← 286 Karnataka cities with coordinates

settings/
  user_settings.json      ← Encrypted LLM key + preferences
```

### Frontend (`frontend/src/`)
```
App.jsx                   ← Router + auth state (67 lines)
main.jsx                  ← React mount point

components/
  Navbar.jsx              ← Fixed top nav with mobile drawer (160 lines)
  LandingPage.jsx         ← Public marketing page
  LoginPage.jsx           ← Login form
  SignupPage.jsx          ← Registration form
  HomeTerminal.jsx        ← Dashboard (137 lines)
  LandAnalyser.jsx        ← Land analysis tool (27KB, ~700 lines)
  CropIntelligenceHub.jsx ← Crop hub (98KB — largest file)
  MarketHub.jsx           ← Market intelligence (30KB)
  SmartEnvironmentScanner.jsx ← GPS scanner (25KB)
  VaniAIChat.jsx          ← AI chat interface (268 lines)
  PredictionTerminal.jsx  ← Yield prediction terminal (31KB)
  SettingsTerminal.jsx    ← Settings UI (20KB)
  ProfilePage.jsx         ← User profile (12KB)
  AdminDashboard.jsx      ← Admin panel (7KB)
  CropTracker.jsx         ← Farm tracking component
  GrainOverlay.jsx        ← CSS grain texture overlay
  ProtectedRoute.jsx      ← Auth guard wrapper
```

### Mobile (`mobile/`)
```
App.js                    ← Root navigator + auth state (174 lines)
app.json                  ← Expo config (name, permissions, EAS project ID)
KrishiVigyanAI.apk        ← Built Android APK (66MB)

src/
  screens/
    LoginScreen.js         DashboardScreen.js    CropIntelligenceScreen.js
    SignupScreen.js         CropDetailScreen.js   VaniAIChatScreen.js
    MarketHubScreen.js      LandAnalyzerScreen.js ScannerScreen.js
    EconomicsScreen.js      ForecastScreen.js     SettingsScreen.js
    ProfileScreen.js        AdminScreen.js

  services/
    api.js                ← Re-exports standaloneApi
    standaloneApi.js      ← All API functions (no backend, 286 lines):
                            fetchWeather(), fetchSoilData(), geocode(),
                            getCrops(), getCropDetail(), calculateEconomics(),
                            getDiseaseRisk(), recommendCrops(), sendChatMessage(),
                            analyzeImage(), getMarketAnalysis()
    theme.js              ← Color palette + spacing + font scale

  data/
    crops.js              ← Embedded crop data, MSP, disease knowledge,
                            government schemes, economics, 286 Karnataka cities
```

---

## Key Implementation Notes

> [!IMPORTANT]
> The **mobile app is fully standalone** — it does NOT proxy to the Flask backend. All AI calls go directly from the app to OpenRouter using a hardcoded API key (`sk-or-v1-...` in `standaloneApi.js`). This is a security concern for production.

> [!NOTE]
> The **web frontend** proxies all `/api/*` calls to the Flask backend via Vite's dev server proxy (`vite.config.js`). In production, a reverse proxy (nginx) would be needed.

> [!TIP]
> The **RAG service** is lazy-initialized — ChromaDB and sentence-transformers are only loaded on the first chat query. This keeps startup time fast. If ChromaDB causes issues, delete `backend/data/chromadb/` and it will re-index.

> [!WARNING]
> Session tokens (`TOKENS` dict in `app.py`) are **in-memory only**. They are lost on server restart. All users must re-login after a backend restart.
