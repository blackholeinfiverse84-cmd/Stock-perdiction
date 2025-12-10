# Karan Integration Guide

This document outlines the complete setup and integration process for connecting the Karan ML backend to the Trading Dashboard frontend.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    Trading Dashboard (Frontend)                 │
│                      React 19.2 + Vite 7.2                      │
│  ┌──────────────────┐              ┌──────────────────┐         │
│  │  Components      │              │  Services        │         │
│  │  - Dashboard     │ ──requests──→ │  - api.js        │         │
│  │  - ActionPanel   │              │  - karanClient.js│         │
│  │  - Scorecards    │ ←─responses── │                  │         │
│  └──────────────────┘              └──────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
              │                                  │
              │ HTTP/Axios                      │ HTTP/Axios
              │ Port 5173 (frontend)            │ Port 5000 (Node backend)
              └──────────────┬───────────────────┘
                             │
              ┌──────────────────────────────────┐
              │   Node.js Backend (Express)      │
              │   Port 5000                      │
              │  - Auth endpoints                │
              │  - Fallback predictions          │
              │  - Chat API                      │
              └──────────────────────────────────┘
                             │
                             │ HTTP/Axios
                             │ Port 8000
                             ↓
              ┌──────────────────────────────────┐
              │  Karan ML Backend (Python)       │
              │  Port 8000 (FastAPI)             │
              │  - /predict (main endpoint)      │
              │  - /fetch_data (data loading)    │
              │  - /train_ml (ML training)       │
              │  - /train_rl (RL training)       │
              │  - /health (status check)        │
              └──────────────────────────────────┘
```

## Setup Steps

### Step 1: Frontend Environment Configuration

The frontend is already configured to use Karan. Verify `.env.local`:

```dotenv
# .env.local
VITE_KARAN_API_URL=http://localhost:8000
VITE_KARAN_ENABLED=true
VITE_API_BASE_URL=http://localhost:5000/api
```

**Features:**
- ✅ `src/services/karanClient.js` - Karan API wrapper with 8 functions
- ✅ `src/services/api.js` - Updated to use Karan with Node fallback
- ✅ `api.predict()` - Intelligently routes to Karan or Node backend

### Step 2: Install Frontend Dependencies

```bash
cd trading-dashboard
npm install
npm run dev
```

This starts the Vite frontend on `http://localhost:5173`

### Step 3: Setup Node Backend

The Node backend serves as fallback and auth provider:

```bash
cd trading-dashboard/backend
npm install
```

Create `backend/.env`:
```dotenv
PORT=5000
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/trading_dashboard
JWT_SECRET=your_jwt_secret_key_here
KARAN_API_URL=http://localhost:8000
```

Then start:
```bash
npm start
```

This starts the Node backend on `http://localhost:5000`

### Step 4: Setup Karan ML Backend

Clone and setup Karan:

```bash
# Clone the Karan repository
git clone https://github.com/KaranGiri/Karan.git
cd Karan

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the Karan server
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

The Karan backend will be running on `http://localhost:8000`

### Step 5: Verify Integration

#### Check Karan Health:
```bash
# Test Karan health endpoint
curl http://localhost:8000/health

# Expected response:
# {"status": "ok", "version": "1.0.0"}
```

#### Check Frontend Integration:
Open `http://localhost:5173` in browser and:
1. Open Developer Tools (F12)
2. Go to Console tab
3. You should see logs like:
   ```
   [Karan Client] Health check: {"status":"ok",...}
   [API] Using Karan ML predictions
   ```

#### Test Prediction Endpoint:
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "symbols": ["AAPL", "MSFT"],
    "horizon": "intraday",
    "risk_profile": "moderate"
  }'
```

## API Integration Points

### 1. Dashboard Predictions (Main Feature)

**File:** `src/components/trading/Dashboard.jsx`

The predict API automatically routes to Karan:

```javascript
import { predict, checkKaranStatus } from '../../services/api'

// Get predictions from Karan (with Node fallback)
const predictions = await predict({
  symbols: ['AAPL', 'MSFT'],
  horizon: 'intraday',
  riskProfile: 'moderate'
})

// Response structure:
// {
//   success: true,
//   data: [
//     {
//       symbol: 'AAPL',
//       action: 'BUY',
//       confidence: 0.87,
//       expectedReturn: 2.5,
//       reason: 'Strong uptrend with bullish indicators',
//       technicalSummary: {...},
//       riskAnalysis: {...},
//       timestamp: '2024-01-15T10:30:00Z'
//     }
//   ],
//   source: 'karan-ml',
//   timestamp: '2024-01-15T10:30:00Z'
// }
```

### 2. Check Karan Status

**File:** `src/services/api.js`

```javascript
import { checkKaranStatus } from '../../services/api'

const status = await checkKaranStatus()
// {
//   available: true,
//   version: '1.0.0',
//   models: ['RandomForest', 'LightGBM', 'XGBoost', 'DQN'],
//   source: 'karan-ml'
// }
```

### 3. Batch Predictions

**File:** `src/services/karanClient.js`

For predicting multiple symbols at once:

```javascript
import { batchPredict } from '../../services/karanClient'

const results = await batchPredict(['AAPL', 'MSFT', 'GOOGL'], {
  horizon: 'short',
  riskProfile: 'aggressive'
})
```

## Supported Stock Symbols

### Indian Markets (NSE)
- `RELIANCE.NS` - Reliance Industries
- `TCS.NS` - Tata Consultancy Services
- `RPOWER.NS` - REC Power
- `HDFCBANK.NS` - HDFC Bank
- `INFY.NS` - Infosys
- `WIPRO.NS` - Wipro

### US Markets
- `AAPL` - Apple
- `MSFT` - Microsoft
- `GOOGL` - Google
- `TSLA` - Tesla
- `AMZN` - Amazon
- `META` - Meta Platforms

### Other Markets
- `0700.HK` - Tencent (Hong Kong)
- `BTC-USD` - Bitcoin

## Prediction Horizons

Karan supports three prediction horizons:

1. **`intraday`** (1 day)
   - Best for: Day traders, quick decisions
   - Timeframe: Next trading day
   - Confidence: High (shorter predictions more accurate)

2. **`short`** (5 days)
   - Best for: Swing traders, weekly plans
   - Timeframe: Next 5 trading days
   - Confidence: Medium

3. **`long`** (30 days)
   - Best for: Positional traders, monthly plans
   - Timeframe: Next 30 trading days
   - Confidence: Medium-Low

## Risk Profiles

Three risk-adjusted profiles:

1. **`conservative`**
   - For: Risk-averse investors
   - Filter: Only high-confidence predictions (>0.8)
   - Expected return: Stable, lower volatility

2. **`moderate`** (Default)
   - For: Balanced traders
   - Filter: Medium-confidence predictions (>0.6)
   - Expected return: Balanced risk/reward

3. **`aggressive`**
   - For: Risk-tolerant traders
   - Filter: Any prediction (>0.4)
   - Expected return: High volatility, high returns potential

## Component Updates for Karan Integration

### ActionPanel Component
```javascript
// src/components/trading/ActionPanel.jsx
import { predict, checkKaranStatus } from '../../services/api'

const handleExecuteAction = async () => {
  // Get predictions from Karan
  const result = await predict({
    symbols: symbol,
    horizon: selectedHorizon,
    riskProfile: riskProfile
  })
  
  if (result.success) {
    const prediction = result.data[0]
    // Update UI with prediction
    setScorecard({
      action: prediction.action,
      confidence: prediction.confidence,
      expectedReturn: prediction.expectedReturn,
      reason: prediction.reason
    })
  }
}
```

### Scorecards Component
```javascript
// src/components/trading/Scorecards.jsx
// Automatically displays:
// - Predicted action (BUY/SELL/HOLD)
// - Confidence score
// - Expected return percentage
// - Risk analysis
// - Technical summary
// - Generated reason/rationale
```

### Dashboard Component
```javascript
// src/components/trading/Dashboard.jsx
// Integrates:
// - Live feed from Node backend
// - Karan predictions for action recommendations
// - Risk-adjusted decision scoring
// - Multi-asset analysis
```

## Troubleshooting

### Issue: Karan backend not responding

**Solution 1: Check if server is running**
```bash
# Test the health endpoint
curl http://localhost:8000/health
```

**Solution 2: Check ports**
- Frontend should be on `5173` (Vite default)
- Node backend should be on `5000`
- Karan should be on `8000`

**Solution 3: Check environment variables**
Verify `.env.local` has:
```dotenv
VITE_KARAN_API_URL=http://localhost:8000
VITE_KARAN_ENABLED=true
```

### Issue: CORS errors

**Solution: Karan CORS Configuration**

Add to Karan's FastAPI app (if needed):
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Issue: Predictions not updating

**Solution: Check console logs**
```javascript
// Open DevTools > Console
// Look for:
// [Karan Client] Health check: ...
// [API] Using Karan ML predictions
// Or fallback message
```

### Issue: Data format mismatch

The `karanClient.js` service transforms all Karan responses to a standard format:
```javascript
{
  success: true,
  data: [{
    symbol: string,
    action: 'BUY' | 'SELL' | 'HOLD',
    confidence: number (0-1),
    expectedReturn: number (percentage),
    reason: string,
    technicalSummary: object,
    riskAnalysis: object,
    timestamp: string (ISO 8601)
  }]
}
```

## Performance Optimization

### Enable Batch Processing
```javascript
import { batchPredict } from '../../services/karanClient'

// Process multiple symbols efficiently
const results = await batchPredict(
  ['AAPL', 'MSFT', 'GOOGL'],
  { horizon: 'intraday' }
)
```

### Caching Predictions
Add to Dashboard:
```javascript
const predictionCache = new Map()

const getCachedPrediction = async (symbol) => {
  if (predictionCache.has(symbol)) {
    return predictionCache.get(symbol)
  }
  
  const result = await predict({ symbols: symbol })
  predictionCache.set(symbol, result)
  return result
}
```

### Polling Interval
```javascript
// Update predictions every 5 minutes
useEffect(() => {
  const interval = setInterval(() => {
    fetchPredictions()
  }, 5 * 60 * 1000)
  
  return () => clearInterval(interval)
}, [])
```

## Docker Compose Setup (Optional)

Create `docker-compose.yml` in project root:

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "5173:5173"
    environment:
      VITE_KARAN_API_URL: http://karan:8000
      VITE_API_BASE_URL: http://backend:5000/api
    depends_on:
      - backend
    command: npm run dev

  backend:
    build:
      context: ./trading-dashboard/backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      PORT: 5000
      KARAN_API_URL: http://karan:8000
    depends_on:
      - karan
    command: npm start

  karan:
    build:
      context: ../Karan  # Adjust path to Karan repo
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - PYTHONUNBUFFERED=1
    command: python -m uvicorn app:app --host 0.0.0.0 --port 8000
```

Then run:
```bash
docker-compose up
```

## Next Steps

1. ✅ **Setup Complete** - Frontend, backend, and Karan integration configured
2. 🔄 **Run All Services** - Start frontend, Node backend, and Karan
3. 📊 **Test Integration** - Verify predictions in Dashboard
4. 🚀 **Deploy** - Use Docker Compose for production deployment

## Support & Documentation

- **Karan Docs:** See `/KARAN_SETUP.md`
- **API Docs:** See `src/services/karanClient.js` comments
- **Component Docs:** See individual component files in `src/components/trading/`

---

**Last Updated:** January 2024
**Status:** Integration Complete & Ready for Testing ✅
