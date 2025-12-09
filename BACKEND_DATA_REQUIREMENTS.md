# Backend Data Requirements
## What Each Component Expects

---

## 1. LiveFeed (Candlestick Chart)

**Endpoint:** `GET /api/candles` or via `karanClient.fetchStockData()`

**Expected Format:**
```javascript
{
  symbol: "AAPL",
  candles: [
    {
      time: 1702000000,      // Unix timestamp (seconds)
      open: 175.50,
      high: 176.25,
      low: 175.30,
      close: 176.00
    },
    {
      time: 1702003600,
      open: 176.00,
      high: 176.80,
      low: 175.90,
      close: 176.50
    }
    // ... more candles
  ]
}
```

**Minimum:** 1 candle  
**Ideal:** 40+ candles for good chart display  
**Frequency:** Real-time or every 30 seconds  

---

## 2. Scorecards (Predictions)

**Endpoint:** `POST /api/tools/predict`

**Expected Format:**
```javascript
{
  data: [
    {
      symbol: "AAPL",
      action: "BUY",           // BUY | SELL | HOLD
      confidence: 0.87,        // 0-1 or 0-100
      expectedReturn: 2.5,     // Percentage
      reason: "Bullish breakout with volume",
      technicalSummary: {
        trend: "uptrend",
        support: 175.00,
        resistance: 177.50
      },
      riskAnalysis: {
        volatility: "medium",
        stopLoss: 5,
        targetReturn: 10
      }
    }
  ]
}
```

**Minimum:** 3 predictions  
**Ideal:** 8-10 predictions  
**Updates:** Every 1-5 minutes  

---

## 3. PortfolioOverview

**Endpoint:** `GET /api/portfolio`

**Expected Format:**
```javascript
{
  totalEquity: 2450000,      // Total portfolio value (₹)
  dailyPnL: 18500,           // Daily profit/loss
  exposure: 0.68,            // 0-1 (percentage of capital deployed)
  cashBuffer: 0.22,          // 0-1 (percentage in cash)
  leverage: 0.35,            // 0-1 (leverage used)
  winners: 12,               // Number of winning trades
  losers: 5                  // Number of losing trades
}
```

**Updates:** Every 1 minute or on trades  

---

## 4. MarketEvents

**Endpoint:** `GET /api/events`

**Expected Format:**
```javascript
{
  events: [
    {
      time: "10:00 AM",
      title: "Fed Chair speech",
      detail: "Monitor USDINR & PSU banks",
      type: "macro"            // macro | earnings | model | news
    },
    {
      time: "02:00 PM",
      title: "Karan model refresh",
      detail: "New predictions update",
      type: "model"
    }
  ]
}
```

**Format:** 3-5 events per day  
**Updates:** Daily or as events occur  

---

## 5. InsightsPanel (Sentiment)

**Endpoint:** `GET /api/sentiment`

**Expected Format:**
```javascript
{
  sentimentScore: 68,                    // 0-100
  sentimentLabel: "Bullish",             // Bullish | Neutral | Bearish
  sentimentContext: "Options buying",    // Description
  action: "BUY",                         // BUY | HOLD | SELL
  confidence: 82,                        // 0-100
  timeframe: "Next 3 sessions",
  commentary: "Momentum supports buying",
  latestTrade: {
    symbol: "AAPL",
    action: "BUY",
    timestamp: "2024-12-08T14:30:00Z",
    reason: "Breakout with volume"
  }
}
```

**Updates:** Every 5-15 minutes  

---

## 6. ActionPanel (Order Confirmation)

**Endpoint:** `POST /api/orders/confirm`

**Send:**
```javascript
{
  symbol: "AAPL",
  action: "BUY",
  quantity: 100,
  price: 176.50,
  orderType: "market",
  riskProfile: "moderate"
}
```

**Expected Response:**
```javascript
{
  id: "ORDER-123456",
  status: "confirmed",
  symbol: "AAPL",
  action: "BUY",
  quantity: 100,
  filledPrice: 176.48,
  timestamp: "2024-12-08T14:35:00Z"
}
```

**Response Time:** < 2 seconds  

---

## 7. ChatPanel (AI Assistant)

**Endpoint:** `POST /api/chat`

**Send:**
```javascript
{
  message: "Should I buy AAPL?",
  conversation: [
    // Previous messages
  ]
}
```

**Expected Response:**
```javascript
{
  answer: "Based on technical analysis...",
  summary: "Strong buy signal",
  details: "High volume breakout...",
  confidence: 0.85
}
```

**Response Time:** < 5 seconds  

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────┐
│         Karan ML Backend (8000)             │
│   • Predictions • Sentiment • Models        │
└────────────────┬────────────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │  karanClient.js    │
        │  (Wrapper Service) │
        └────────┬───────────┘
                 │
     ┌───────────┼───────────┐
     │           │           │
     ▼           ▼           ▼
  Predictions  Candles   Sentiment
     │           │           │
     ▼           ▼           ▼
  Scorecards  LiveFeed   InsightsPanel
     │           │           │
     └───────────┴───────────┘
            │
            ▼
    ┌──────────────────┐
    │   Dashboard UI   │
    │  (User displays) │
    └──────────────────┘

┌─────────────────────────────────────────────┐
│      Node.js Backend (5000)                 │
│  • Portfolio • Orders • Events • Auth       │
└────────────────┬────────────────────────────┘
                 │
     ┌───────────┼───────────┐
     │           │           │
     ▼           ▼           ▼
  Portfolio  Events   Confirmations
     │           │           │
     ▼           ▼           ▼
 PortfolioO.  MarketE.  ActionPanel
     │           │           │
     └───────────┴───────────┘
```

---

## Priority Order (What to Connect First)

### 1️⃣ **High Priority** (Core Trading)
- ✅ Candles (LiveFeed)
- ✅ Predictions (Scorecards)
- ✅ Confirmations (ActionPanel)

### 2️⃣ **Medium Priority** (Context)
- ✅ Sentiment (InsightsPanel)
- ✅ Portfolio (PortfolioOverview)
- ✅ Events (MarketEvents)

### 3️⃣ **Low Priority** (Nice-to-have)
- ✅ Chat (AI assistant)
- ✅ Advanced analytics

---

## Error Handling

**When data is missing/late:**
- Component shows empty state
- Displays "Waiting for..." message
- Shows error in console
- Retries automatically
- No crash or hang

**Example Error Messages:**
- "Waiting for backend data..."
- "Unable to fetch sentiment"
- "Server is unavailable"

---

## Testing the Integration

### Step 1: Check Karan Health
```bash
curl http://localhost:8000/health
# Expected: { status: "healthy", ... }
```

### Step 2: Check Node Health
```bash
curl http://localhost:5000/api/health
# Expected: { status: "ok", ... }
```

### Step 3: Load Dashboard
```bash
npm run dev
# Open http://localhost:5174
```

### Step 4: Monitor Browser Console
```
[Karan] GET http://localhost:8000/health
[API] Using Karan ML predictions
[Karan] POST http://localhost:8000/predict
[API] Predictions received: 8 symbols
```

---

## Fallback Strategy

```
Data Request
    │
    ├─→ Try Karan (port 8000)
    │   ├─ Success? → Use it ✅
    │   └─ Failed? → Try next ↓
    │
    ├─→ Try Node Backend (port 5000)
    │   ├─ Success? → Use it ✅
    │   └─ Failed? → Try next ↓
    │
    └─→ Show empty state + error message
        └─ Wait for retry ⏳
```

---

## Notes for Backend Developers

1. **Timestamps**: Use Unix timestamps (seconds, not milliseconds)
2. **Numbers**: Return as numbers, not strings
3. **Errors**: Include error message in response
4. **CORS**: Enable CORS for port 5174
5. **Retry**: Dashboard automatically retries failed requests
6. **Frequency**: Update data every 30 seconds minimum

---

## Ready to Connect! 🚀

All components are now clean and ready to receive real data from your backends. Start Karan and Node.js, and the dashboard will automatically display live data!

