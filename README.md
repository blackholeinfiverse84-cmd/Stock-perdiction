# Trading Dashboard

Production-ready multi-asset trading UI that streams Krishna’s live feed, executes Karan’s decisions, embeds the Uniguru chatbot, and ships with a finance education dataset.

---

## 1. Features
- **Live Predictions Feed** – candlestick view with WebSocket-ready fallback + mock support
- **Execution Console** – confirm trades, see reasons/confidence
- **Input Panel + Predict Preview** – stop-loss/target/amount/risk mode + “Predict + Action Preview” mock
- **Portfolio Overview** – totals, P&L, exposure, cash buffer snapshot
- **Market Events** – mock catalysts (Fed speech, earnings, model refresh) to prime traders
- **Chat Panel** – Uniguru AI assistant with prebuilt prompts and rich responses
- **Multi-asset Board** – Stocks/Crypto/Commodities tabs with unified schema
- **Finance Dataset** – ~200 QA pairs across education/jargon
- **Risk-aware UI** – stop-loss/target/horizon controls persist in `localStorage` and feed every module
- **Feedback capture** – trade confirmations can be rated; submissions and risk snapshots are stored locally for future RL/MCP training data

---

## 2. Getting Started

### Clone & Install
```bash
git clone <repo>
cd trading-dashboard
npm install
```

### Environment
Copy `.env.local` template. Key variables:
```env
# Karan ML Backend
VITE_KARAN_API_URL=http://localhost:8000
VITE_KARAN_ENABLED=true

# Node Backend
VITE_API_BASE_URL=http://localhost:5000/api
VITE_AUTH_API_BASE_URL=http://localhost:5000/api

# Supabase (Auth)
VITE_SUPABASE_URL=https://your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

| Path | Description |
|------|-------------|
| `/feed/live` | Krishna’s real-time predictions (REST) |
| `/tools/confirm` | Karan’s decision confirmation endpoint |
| `/chat/query` | Uniguru chatbot proxy |
| `/analytics/sentiment` | Sentiment/model insights for InsightsPanel |

### Scripts
```bash
npm run dev    # local development (Vite + HMR)
npm run build  # production build (tsc + Vite)
npm run preview # preview production bundle
```

---

## 3. Karan ML Integration

The dashboard now integrates with **Karan**, a powerful ML prediction engine that provides:
- 50+ technical indicators
- 3 ML models (Random Forest, LightGBM, XGBoost)
- DQN reinforcement learning for optimal decisions
- Support for multiple markets (India NSE, US, crypto, etc.)

### Quick Start with Karan
```bash
# Terminal 1: Frontend
cd trading-dashboard && npm run dev

# Terminal 2: Backend (fallback)
cd trading-dashboard/backend && npm start

# Terminal 3: Karan ML (main predictions)
cd ../Karan
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

Or use **Docker Compose** (recommended):
```bash
docker-compose up  # Starts all 3 services + MongoDB + Redis
```

**See `KARAN_INTEGRATION.md` for full setup and `INTEGRATION_CHECKLIST.md` for validation.**

---

## 4. Project Structure
```
src/
├── components/
│   ├── trading/       # LiveFeed, InputPanel, ActionPanel, Scorecards, etc.
│   ├── portfolio/     # PortfolioOverview
│   ├── analytics/     # MarketEvents, FeedbackInsights, RecentDecisions
│   ├── chat/          # ChatPanel, FloatingAIAssistant
│   ├── layout/        # LangGraphReport, LangGraphSyncBar, InsightsPanel
│   ├── auth/          # Login, Register, ProtectedRoute
│   ├── public/        # Landing pages
│   ├── pages/         # HomePage, TradingPage, etc.
│   └── common/        # Button, Card, Input primitives (20+ components)
├── services/
│   ├── api.js         # Axios instance + Karan integration
│   ├── karanClient.js # Karan ML API wrapper (8 functions)
│   ├── langGraphClient.js
│   └── supabaseClient.js
├── hooks/
│   ├── useLiveFeed.js
│   ├── useKeyboardShortcuts.js
│   ├── useChartDrawing.js
│   └── useIsMobile.js
├── contexts/
│   ├── AuthContext.jsx
│   ├── ThemeContext.jsx
│   └── ToastContext.jsx
├── styles/
│   ├── global.css
│   └── theme.js
├── App.jsx
└── main.jsx

backend/
├── server.js          # Express API server
├── controllers/       # Route controllers
├── models/            # MongoDB models
├── routes/            # API routes
└── package.json

dataset/
├── finance_edu/
│   ├── education/education_dataset.json
│   └── trading_jargon/trading_jargon_dataset.json
└── learning_kit/
    ├── uiux_finance.md
    └── dataset_guide.md
```

---

## 5. API Integration

### Karan Predictions
```javascript
import { predict, checkKaranStatus } from './services/api'

// Get predictions with automatic fallback
const result = await predict({
  symbols: ['AAPL', 'MSFT'],
  horizon: 'intraday',  // 'intraday' | 'short' | 'long'
  riskProfile: 'moderate'  // 'conservative' | 'moderate' | 'aggressive'
})

// Response: { success, data[], source, timestamp }
// - action: 'BUY' | 'SELL' | 'HOLD'
// - confidence: 0-1
// - expectedReturn: number
// - reason: string
// - technicalSummary: object
// - riskAnalysis: object
```

### Supported Stock Symbols
**Indian Markets (NSE):** RELIANCE.NS, TCS.NS, RPOWER.NS, HDFCBANK.NS, INFY.NS, WIPRO.NS
**US Markets:** AAPL, MSFT, GOOGL, TSLA, AMZN, META
**Other:** 0700.HK (Tencent), BTC-USD (Bitcoin)

---

## 6. Dataset Overview
- Two JSON files (~100 entries each) with schema:
  ```json
  {
    "question": "",
    "answer": "",
    "context": "risk_management",
    "difficulty": "basic|intermediate|advanced"
  }
  ```
- See `learning_kit/dataset_guide.md` for contribution rules, validation, and sourcing tips.

---

## 7. Documentation & Reflection
- `KARAN_INTEGRATION.md`: Full integration guide with architecture diagrams
- `INTEGRATION_CHECKLIST.md`: Setup validation and troubleshooting
- `KARAN_SETUP.md`: Detailed Karan backend setup instructions
- `learning_kit/uiux_finance.md`: Visual language, layout, motion, accessibility guidelines
- `learning_kit/dataset_guide.md`: How to extend QA pairs safely
- `Reflection.md`: Humility/gratitude/honesty note
- `QUICK_START.md`: Quick reference guide

---

## 8. Testing & Quality
```bash
npm run build  # ensures TypeScript + Vite bundle cleanly
```
- **Intelligent API Routing:** Automatically routes to Karan if available, falls back to Node backend
- **Error Handling:** Graceful degradation with detailed console logging
- **Responsive Design:**
  - ≥1200px: 2-column grid (feed + sidebar)
  - 1200px–768px: stacked columns
  - ≤768px: mobile optimized
- **Risk Preferences:** Persist between sessions via `localStorage`
- **Trade Feedback:** Captured through execution console for future analytics

---

## 9. Deployment
### Docker Compose (Recommended for All Environments)
```bash
# Development
docker-compose up

# Production
docker-compose -f docker-compose.yml up -d
```
Services automatically configured and health-checked.

### Vercel (Frontend Only)
```bash
npm run build
vercel deploy --prod
```
Set `VITE_KARAN_API_URL` and `VITE_API_BASE_URL` in environment.

### Local Development
Three separate terminals for hot reloading:
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Node Backend  
npm start  # in backend/

# Terminal 3: Karan ML
python -m uvicorn app:app --reload  # in Karan/
```

---

## 10. Key Files & Setup Scripts
- `setup.sh` - Automated Bash setup
- `setup.ps1` - Automated PowerShell setup (Windows)
- `.env.local` - Frontend environment (auto-configured)
- `backend/.env.example` - Backend template
- `docker-compose.yml` - Multi-service Docker setup
- `trading-dashboard/Dockerfile` - Frontend Docker image
- `trading-dashboard/backend/Dockerfile` - Backend Docker image

**Status:** ✅ Ready for production deployment


---

## 8. Credits
- UI cues from Apple HIG + Bloomberg Terminal UX.
- Motion inspired by Blackhole Infiverse & Framer Motion demos.
- Dataset sources: CFA texts, BIS notes, Zerodha Varsity, institutional desk slang.

This repo now covers UI, data, and learning resources so future contributors can iterate confidently.***
