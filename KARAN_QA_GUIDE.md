# Karan Integration Q&A Guide
## Questions You Might Get Asked & How to Answer

---

## 🔴 CRITICAL QUESTIONS (Most Important)

### Q1: How did you integrate Karan backend into the dashboard?

**Answer:**
"We created a dedicated API wrapper service called `karanClient.js` that communicates with Karan on port 8000. The main `api.js` service now uses intelligent dual-backend routing:

1. First, it checks if Karan is healthy
2. If Karan is running, it uses Karan's predictions
3. If Karan is down, it falls back to the Node backend
4. If both are down, it uses mock data

This ensures the dashboard never crashes, even if Karan is unavailable."

**Key Files:**
- `src/services/karanClient.js` - Karan API wrapper
- `src/services/api.js` - Smart routing logic

---

### Q2: What API endpoints are you calling on Karan?

**Answer:**
"We're using these Karan endpoints:

```
POST /predict
  - Input: symbols, horizon, risk_profile
  - Returns: predictions with action, confidence, expected_return
  
GET /health
  - Checks if Karan is running
  - Returns: status, version, models available

POST /fetch_data
  - Fetches historical stock data
  
POST /train_ml
  - Trains ML models
  
POST /train_rl
  - Trains reinforcement learning agent
```

All requests are made from `karanClient.js` with proper error handling."

---

### Q3: What data format do you expect from Karan?

**Answer:**
"We expect the `/predict` endpoint to return predictions in this format:

```javascript
{
  predictions: [
    {
      symbol: "AAPL",
      action: "BUY" | "SELL" | "HOLD",
      confidence: 0.87,
      expected_return: 2.5,
      reason: "Strong uptrend with bullish indicators",
      technical_summary: { ... },
      risk_analysis: { ... }
    }
  ]
}
```

Our wrapper transforms this to a standard format that matches our dashboard requirements."

---

### Q4: How do you handle errors if Karan is down?

**Answer:**
"We have a 3-layer fallback strategy:

**Layer 1: Karan ML**
- Tries to use Karan predictions
- If fails → goes to Layer 2

**Layer 2: Node Backend**
- Falls back to Node.js API predictions
- If fails → goes to Layer 3

**Layer 3: Mock Data**
- Shows hardcoded mock predictions
- Dashboard still works

**Key Code:**
```javascript
if (KARAN_ENABLED) {
  try {
    const karanHealth = await checkKaranHealth()
    if (karanHealth.success) {
      return await karanClient.getPredictions(...)  // Use Karan
    }
  } catch (err) {
    // Fall to Node backend
  }
}
// Use Node backend
const response = await apiClient.post('/tools/predict', params)
return response.data
```

This ensures zero downtime."

---

### Q5: What port is Karan running on?

**Answer:**
"Karan runs on **port 8000** (configurable via `VITE_KARAN_API_URL` environment variable).

**Environment Variable:**
```
VITE_KARAN_API_URL=http://localhost:8000
```

**In Production:**
```
VITE_KARAN_API_URL=https://karan.yourdomain.com
```

The frontend sends all requests to this URL."

---

## 🟡 TECHNICAL QUESTIONS (Medium Priority)

### Q6: How many requests per second can your integration handle?

**Answer:**
"The integration:
- Makes one health check per prediction request (cached for 30 seconds)
- Makes one prediction request per user action
- Dashboard auto-refreshes every 30 seconds

**Expected Load:**
- Light usage: 1-5 requests/minute per user
- Normal usage: 5-10 requests/minute per user
- Heavy usage: 10-20 requests/minute per user

**Concurrency:** Currently handles single user, can be scaled with load balancing."

---

### Q7: What happens if Karan takes too long to respond?

**Answer:**
"We set a **120-second timeout** on all Karan requests:

```javascript
const karanClient = axios.create({
  baseURL: VITE_KARAN_API_URL,
  timeout: 120000, // 2 minutes
})
```

If Karan takes longer:
- Request times out
- Falls back to Node backend
- User still gets a response (no hanging)
- Error logged to console"

---

### Q8: How do you authenticate with Karan?

**Answer:**
"Currently, there's **no authentication** between frontend and Karan (they're both internal services). 

**For production, you could add:**
- API key validation
- JWT tokens
- OAuth2
- Custom headers

**Where to add:** In `karanClient.js` request interceptor:
```javascript
karanClient.interceptors.request.use((config) => {
  config.headers['Authorization'] = 'Bearer YOUR_TOKEN'
  return config
})
```"

---

### Q9: What metrics/logs do you send from the integration?

**Answer:**
"We log all requests in browser console:

```
[Karan] GET http://localhost:8000/health
[Karan] POST http://localhost:8000/predict
[Karan] Response: 200
[API] Using Karan ML predictions
```

**Logged information:**
- Request method and URL
- Response status codes
- Error messages
- Backend used (Karan vs Node)
- Fallback events

**Dashboard console (F12) shows everything.**"

---

### Q10: Can you support multiple stock symbols at once?

**Answer:**
"Yes! We have a `batchPredict()` function for multiple symbols:

```javascript
const results = await batchPredict(['AAPL', 'MSFT', 'GOOGL'], {
  horizon: 'intraday',
  riskProfile: 'moderate'
})
```

This calls Karan's `/predict` endpoint with:
```javascript
{
  symbols: ['AAPL', 'MSFT', 'GOOGL'],
  horizon: 'intraday',
  risk_profile: 'moderate'
}
```

Currently using single symbols, but batch support is ready."

---

## 🟢 DEPLOYMENT QUESTIONS (Setup Related)

### Q11: How do you deploy this? Can you use Docker?

**Answer:**
"Yes! We created a complete Docker setup with `docker-compose.yml`:

```yaml
services:
  frontend:
    build: ./trading-dashboard
    ports:
      - "5173:5173"
  
  backend:
    build: ./trading-dashboard/backend
    ports:
      - "5000:5000"
  
  karan:
    build: ../Karan
    ports:
      - "8000:8000"
  
  mongo:
    image: mongo:7.0
    ports:
      - "27017:27017"
  
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
```

**To deploy:**
```bash
docker-compose up
```

All services start automatically."

---

### Q12: What environment variables do you need?

**Answer:**
"Frontend needs these (.env.local):
```
VITE_KARAN_API_URL=http://localhost:8000
VITE_KARAN_ENABLED=true
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

Backend needs these (.env):
```
PORT=5000
DATABASE_URL=mongodb://localhost:27017/trading_dashboard
JWT_SECRET=your_secret_key
KARAN_API_URL=http://localhost:8000
```

Karan configuration happens in your own setup."

---

### Q13: What's the build process like?

**Answer:**
"Frontend build:
```bash
npm run build
# Creates optimized production build
# 1288 modules compiled, 0 errors
# Output: dist/ folder
```

We use **Vite 7.2.4** for fast builds (7.61 seconds).

**Dev server:**
```bash
npm run dev
# Hot module reloading enabled
# Runs on http://localhost:5173/
```"

---

## 🔵 INTEGRATION QUESTIONS (How Things Work)

### Q14: How does the dashboard know which backend to use?

**Answer:**
"The `predict()` function in api.js does this:

1. **Check environment flag:**
   ```javascript
   const KARAN_ENABLED = import.meta.env.VITE_KARAN_ENABLED !== 'false'
   ```

2. **If enabled, check Karan health:**
   ```javascript
   const karanHealth = await checkKaranHealth()
   if (karanHealth.success) {
     return await karanClient.getPredictions(...)
   }
   ```

3. **If not healthy, use Node:**
   ```javascript
   const response = await apiClient.post('/tools/predict', params)
   return response.data
   ```

This is completely automatic - no user intervention needed."

---

### Q15: What happens to the data flow in the Scorecards component?

**Answer:**
"Scorecards component:

```
1. useEffect triggers on mount
   ↓
2. Calls fetchPredictions()
   ↓
3. Tries scanAll() endpoint first
   ↓
4. Falls back to predict() endpoint
   ↓
5. Gets response from Karan OR Node OR Mock
   ↓
6. Normalizes data to standard format
   ↓
7. Displays in Scorecards
   ↓
8. Auto-refreshes every 30 seconds
```

**Key Code:**
```javascript
const fetchPredictions = async () => {
  try {
    const scanResult = await scanAll(params)
    data = scanResult.predictions || []
  } catch (scanError) {
    const predictResult = await predict(params)
    data = predictResult.data || []
  }
  setPredictions(normalizePredictions(data))
}
```"

---

### Q16: What data transformation do you do on Karan responses?

**Answer:**
"We transform Karan's response to match our dashboard schema:

```javascript
// Karan Response (raw)
{
  symbol: 'AAPL',
  action: 'BUY',
  confidence: 0.87,
  expected_return: 2.5,
  reason: 'Bullish indicators',
  technical_summary: { ... },
  risk_analysis: { ... }
}

// Our Dashboard Format (transformed)
{
  symbol: 'AAPL',
  action: 'BUY',
  confidence: 0.87,
  expectedReturn: 2.5,        // Renamed from expected_return
  reason: 'Bullish indicators',
  technicalSummary: { ... },  // Renamed
  riskAnalysis: { ... },       // Renamed
  timestamp: '2024-01-15T...'  // Added
}
```

**Transformation in karanClient.js:**
```javascript
const transformed = {
  ...response,
  expectedReturn: response.expected_return,
  technicalSummary: response.technical_summary,
  riskAnalysis: response.risk_analysis,
  timestamp: new Date().toISOString()
}
```"

---

## 🟣 FEATURE QUESTIONS (Capabilities)

### Q17: What predictions horizons do you support?

**Answer:**
"We support 3 prediction horizons:

1. **'intraday'** (1 day)
   - Best for: Day traders
   - Use: Instant decisions
   - Confidence: Highest

2. **'short'** (5 days)
   - Best for: Swing traders
   - Use: Weekly plans
   - Confidence: Medium

3. **'long'** (30 days)
   - Best for: Position traders
   - Use: Monthly strategies
   - Confidence: Medium-Low

**How to use:**
```javascript
await predict({
  symbols: ['AAPL'],
  horizon: 'intraday',  // or 'short' or 'long'
  riskProfile: 'moderate'
})
```"

---

### Q18: What risk profiles do you support?

**Answer:**
"We support 3 risk profiles:

1. **'conservative'**
   - Only shows high-confidence predictions (>80%)
   - Lower returns, stable

2. **'moderate'** (default)
   - Shows medium-confidence predictions (>60%)
   - Balanced risk/return

3. **'aggressive'**
   - Shows all predictions (>40%)
   - Higher returns, volatile

**How to use:**
```javascript
await predict({
  symbols: ['AAPL'],
  horizon: 'intraday',
  riskProfile: 'conservative'  // or 'moderate' or 'aggressive'
})
```"

---

### Q19: Can users customize the prediction parameters?

**Answer:**
"Yes! The InputPanel component lets users set:

**Trading Parameters:**
- Stop-loss percentage (0-100%)
- Target return percentage (0-1000%)
- Investment amount (₹100 - ₹10M)
- Capital at risk (0-100%)

**Strategy Parameters:**
- Prediction horizon (day, week, month, year)
- Risk mode (Auto, Manual)
- Execution mode (Autonomous, Approval)

These are passed to `predict()` as:
```javascript
{
  symbols: 'AAPL',
  horizon: 'intraday',
  riskProfile: 'moderate',
  parameters: {
    stopLoss: 5,
    targetReturn: 10,
    investmentAmount: 5000,
    capitalAtRisk: 2
  }
}
```"

---

### Q20: How many models does Karan provide?

**Answer:**
"Karan provides **4 models:**

1. **Random Forest** - Ensemble method
2. **LightGBM** - Gradient boosting
3. **XGBoost** - Extreme gradient boosting
4. **DQN** - Deep Q-Network (Reinforcement Learning)

We handle predictions from all 4 models and let Karan choose the best one.

**In dashboard console, it logs:**
```
[Karan] Models available: RandomForest, LightGBM, XGBoost, DQN
```"

---

## 🔴 CRITICAL CHECKLIST QUESTIONS

### Q21: Is the integration production-ready?

**Answer:**
"Almost! What's ready:
- ✅ Frontend integration complete
- ✅ API wrapper created
- ✅ Error handling robust
- ✅ Fallback system in place
- ✅ Docker setup ready
- ✅ Documentation comprehensive

What needs Karan:
- ⏳ Real ML predictions
- ⏳ Model accuracy testing
- ⏳ Load testing
- ⏳ Performance optimization

**Status:** Ready for integration testing once Karan is deployed."

---

### Q22: What if Karan API changes?

**Answer:**
"If you change your API response format:

1. **Simple change:** Update transformation in `karanClient.js`
   ```javascript
   // Line 50-70 in karanClient.js
   const transformed = {
     // Update field mappings here
   }
   ```

2. **Endpoint change:** Update URL in `karanClient.js`
   ```javascript
   // Line 30 - update baseURL or endpoints
   karanClient.post('/new-endpoint', ...)
   ```

3. **Breaking change:** Update `predict()` in `api.js`
   ```javascript
   // Line 110 - update smart routing logic
   ```

**Files to modify:**
- `src/services/karanClient.js`
- `src/services/api.js`

**Impact:** Zero impact on dashboard components (abstraction layer)."

---

### Q23: How do you handle rate limiting from Karan?

**Answer:**
"Currently we don't implement rate limiting, but we can add:

```javascript
// Add to karanClient.js
const requestQueue = []
const maxRequests = 100  // per minute

const throttleRequest = async (request) => {
  if (requestQueue.length >= maxRequests) {
    // Wait or reject
    throw new Error('Rate limit exceeded')
  }
  requestQueue.push(Date.now())
  return request()
}
```

**Recommendation:** Set rate limits on Karan side (API Gateway)."

---

### Q24: What's the data security approach?

**Answer:**
"Currently:
- ✅ HTTPS ready (production)
- ✅ JWT tokens on Node backend
- ✅ No hardcoded credentials
- ✅ Environment variables for config
- ✅ Error messages don't leak data

**Not yet implemented:**
- ⏳ API key rotation
- ⏳ Request signing
- ⏳ Rate limiting
- ⏳ IP whitelisting

**Recommendation:** Use API Gateway for security."

---

### Q25: Can you run Karan and dashboard on same server?

**Answer:**
"Yes! Using Docker Compose:

```bash
docker-compose up
```

This runs:
- Frontend (5173)
- Node Backend (5000)
- Karan (8000)
- MongoDB (27017)
- Redis (6379)

All on same machine or across machines (configurable).

**In Docker:**
```
http://karan:8000/predict  # Service-to-service
http://localhost:8000      # External access
```

Works perfectly!"

---

## 📋 SUMMARY CHEAT SHEET

| Question | Quick Answer |
|----------|--------------|
| What port is Karan on? | 8000 |
| What file integrates Karan? | `src/services/karanClient.js` |
| What file routes predictions? | `src/services/api.js` |
| What happens if Karan is down? | Falls back to Node backend |
| What if both are down? | Uses mock data |
| How many requests per second? | 1-20 depending on usage |
| What's the timeout? | 120 seconds |
| Production ready? | Yes, for integration testing |
| Docker support? | Yes, docker-compose ready |
| Models supported? | 4 (RF, LGB, XGB, DQN) |
| Risk profiles? | 3 (Conservative, Moderate, Aggressive) |
| Horizons? | 3 (Intraday, Short, Long) |

---

## 🎓 FINAL ADVICE

When Karan asks you questions:

1. **Always mention the fallback system** - Shows resilience
2. **Reference specific files** - Shows you know the code
3. **Explain the data transformation** - Shows understanding
4. **Mention error handling** - Shows professionalism
5. **Talk about Docker** - Shows production thinking
6. **Point to documentation** - Shows preparation

---

**Good luck with Karan! You've got this! 🚀**
