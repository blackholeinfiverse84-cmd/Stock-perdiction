# Quick Reference - Karan Integration

## 🚀 Start Here (Choose Your Setup)

### Option 1: Docker Compose (Recommended - 1 command)
```bash
docker-compose up
```
✅ Starts: Frontend (5173) + Backend (5000) + Karan (8000) + MongoDB + Redis

### Option 2: Automated Setup + Manual Start
```bash
# Windows:
.\setup.ps1

# macOS/Linux:
bash setup.sh
```
Then start 3 terminals:
- `npm run dev` (trading-dashboard/)
- `npm start` (backend/)
- Karan setup (see below)

### Option 3: Manual Setup
```bash
# Terminal 1: Frontend
cd trading-dashboard
npm install
npm run dev

# Terminal 2: Backend
cd trading-dashboard/backend
npm install
npm start

# Terminal 3: Karan
cd ../Karan
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

---

## 📋 Service Status

| Service | Port | Status | Command |
|---------|------|--------|---------|
| Frontend | 5173 | ✅ Ready | `npm run dev` |
| Backend | 5000 | ✅ Ready | `npm start` |
| Karan | 8000 | ✅ Ready | `python -m uvicorn app:app --reload` |
| MongoDB | 27017 | ✅ Ready | `mongod` or Docker |
| Redis | 6379 | ✅ Optional | Docker (for caching) |

---

## 🔍 Verify Integration

```bash
# Check Frontend
curl http://localhost:5173
# Should return HTML page

# Check Backend
curl http://localhost:5000/api
# Should return API response

# Check Karan
curl http://localhost:8000/health
# Should return: {"status": "ok"}

# Test Prediction
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"symbols": ["AAPL"], "horizon": "intraday"}'
```

---

## 💻 Browser Console Test

Open http://localhost:5173, press F12 (DevTools), then Console tab:

```javascript
// Test health check
const response = await fetch('http://localhost:8000/health')
const data = await response.json()
console.log(data)  // {"status": "ok"}
```

---

## 📂 Key Files

| File | Purpose |
|------|---------|
| `src/services/karanClient.js` | Karan API wrapper (8 functions) |
| `src/services/api.js` | Smart routing to Karan or Node |
| `.env.local` | Frontend environment config |
| `backend/.env` | Backend config (create from .env.example) |
| `docker-compose.yml` | Multi-service Docker orchestration |
| `KARAN_INTEGRATION.md` | Full integration guide (100+ lines) |
| `INTEGRATION_CHECKLIST.md` | Validation checklist (200+ lines) |

---

## 🎯 Supported Symbols

### Indian Markets (NSE)
`RELIANCE.NS`, `TCS.NS`, `RPOWER.NS`, `HDFCBANK.NS`, `INFY.NS`, `WIPRO.NS`

### US Markets
`AAPL`, `MSFT`, `GOOGL`, `TSLA`, `AMZN`, `META`

### Other
`0700.HK` (Tencent), `BTC-USD` (Bitcoin)

---

## 🎲 Prediction Horizons

| Horizon | Duration | Best For | Accuracy |
|---------|----------|----------|----------|
| `intraday` | 1 day | Day traders | High ✅ |
| `short` | 5 days | Swing traders | Medium 🟡 |
| `long` | 30 days | Positional | Lower 🔴 |

---

## ⚖️ Risk Profiles

| Profile | Filter | Target Investors |
|---------|--------|------------------|
| `conservative` | Confidence > 0.8 | Risk-averse |
| `moderate` | Confidence > 0.6 | Balanced (Default) |
| `aggressive` | Confidence > 0.4 | Risk-tolerant |

---

## 📊 API Response Format

```javascript
{
  success: true,
  data: [
    {
      symbol: "AAPL",
      action: "BUY",          // BUY | SELL | HOLD
      confidence: 0.87,       // 0-1
      expectedReturn: 2.5,    // percentage
      reason: "Strong uptrend...",
      technicalSummary: {...},
      riskAnalysis: {...},
      timestamp: "2024-01-15T10:30:00Z"
    }
  ],
  source: "karan-ml",         // or "node-backend"
  timestamp: "2024-01-15T10:30:00Z"
}
```

---

## 🛠️ Troubleshooting

### Karan not responding
```bash
# Check if running
curl http://localhost:8000/health

# If not, restart:
# Kill terminal window and rerun:
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

### CORS errors
- ✅ Check `.env.local` has `VITE_KARAN_API_URL=http://localhost:8000`
- ✅ Verify Karan is on port 8000
- ✅ Restart services

### Predictions not showing
- Open DevTools (F12) → Console
- Look for logs: `[API]`, `[Karan Client]`
- Check Network tab for API calls
- Verify Karan is responding

### Database connection error
- Ensure MongoDB running: `mongod`
- Or use Docker: `docker-compose up`

---

## 📚 Documentation

| Document | Length | Purpose |
|----------|--------|---------|
| `README.md` | Updated | Project overview |
| `QUICK_START.md` | Short | 5-minute setup |
| `KARAN_SETUP.md` | Long | Detailed Karan setup |
| `KARAN_INTEGRATION.md` | Long | Full integration guide |
| `INTEGRATION_CHECKLIST.md` | Very Long | 8-phase validation |
| `COMPLETION_SUMMARY.md` | Long | What was completed |

---

## ⚡ Common Commands

```bash
# Install all dependencies
npm install  # frontend
cd backend && npm install  # backend

# Run frontend
npm run dev

# Build frontend
npm run build

# Start backend
npm start

# Setup Karan
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app:app --reload

# Docker
docker-compose up          # Start all
docker-compose down        # Stop all
docker-compose logs karan  # View Karan logs
docker-compose ps          # Service status
```

---

## 🔗 URLs (Local Development)

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:5173 | Trading Dashboard |
| Backend API | http://localhost:5000/api | REST API |
| Karan | http://localhost:8000 | ML Predictions |
| Karan Docs | http://localhost:8000/docs | FastAPI Swagger |
| MongoDB | localhost:27017 | Database |
| Redis | localhost:6379 | Cache (optional) |

---

## ✅ Integration Checklist (Quick Version)

- [ ] All services started
- [ ] No errors in console
- [ ] `http://localhost:5173` loads
- [ ] Karan health check passes
- [ ] Dashboard shows data
- [ ] Predictions working
- [ ] No CORS errors
- [ ] Console shows integration logs

---

## 🚀 Next Steps

1. **Start Services:** Use Docker or Option 2/3 above
2. **Verify:** Run `http://localhost:5173` and check console (F12)
3. **Test:** Click Dashboard, select stock, request prediction
4. **Read:** Check console logs for integration status
5. **Troubleshoot:** See troubleshooting section or detailed docs

---

## 📞 Support

- **Setup Issues:** Check `INTEGRATION_CHECKLIST.md`
- **Integration Issues:** Check `KARAN_INTEGRATION.md`
- **Karan Setup:** Check `KARAN_SETUP.md`
- **What Was Done:** Check `COMPLETION_SUMMARY.md`
- **General Help:** Check `README.md`

---

**Status:** ✅ Ready to Run
**Last Updated:** January 2024
**Version:** 1.0.0 - Integration Complete
