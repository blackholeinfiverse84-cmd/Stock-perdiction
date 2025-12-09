# Trading Dashboard - Integration Checklist

## Phase 1: Environment & Dependency Setup ✅

### Frontend Setup
- [x] Node.js 18+ installed
- [x] Frontend dependencies in `trading-dashboard/package.json`
- [x] `.env.local` configured with Karan URL
- [x] KaranClient service created at `src/services/karanClient.js`
- [x] API service updated with Karan integration at `src/services/api.js`

### Backend Setup
- [x] Backend dependencies in `trading-dashboard/backend/package.json`
- [x] `backend/.env.example` template created
- [x] Backend Dockerfile created
- [x] Backend ready for MongoDB integration

### Configuration Files
- [x] `.env.local` - Frontend environment variables
- [x] `backend/.env.example` - Backend configuration template
- [x] `docker-compose.yml` - Multi-service Docker setup
- [x] Setup scripts - `setup.sh` and `setup.ps1`

---

## Phase 2: Karan Backend Setup 🔄

### Prerequisites
- [ ] Python 3.8+ installed
- [ ] Git installed
- [ ] Virtual environment support available

### Clone & Setup Karan
```bash
# Clone Karan repository
git clone https://github.com/KaranGiri/Karan.git
cd Karan

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start Karan server
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

### Validation Checklist
- [ ] Karan repository cloned successfully
- [ ] Virtual environment created and activated
- [ ] All dependencies installed (requirements.txt)
- [ ] Karan server starting on port 8000
- [ ] Health endpoint responding: `GET http://localhost:8000/health`

### Test Endpoints
- [ ] `/health` - Returns status ✅
- [ ] `/predict` - POST with symbols returns predictions ✅
- [ ] `/fetch_data` - Data loading works ✅
- [ ] `/train_ml` - Model training endpoint ✅
- [ ] `/train_rl` - RL training endpoint ✅

---

## Phase 3: Running Local Services 🚀

### Terminal 1: Frontend (Vite Dev Server)
```bash
cd trading-dashboard
npm run dev
```
Checklist:
- [ ] Frontend compiles without errors
- [ ] Vite dev server starts on port 5173
- [ ] Hot module reloading works
- [ ] Browser opens to `http://localhost:5173`

### Terminal 2: Node Backend (Express API)
```bash
cd trading-dashboard/backend
npm start
```
Checklist:
- [ ] Backend starts on port 5000
- [ ] MongoDB connection configured
- [ ] Express server listening
- [ ] API endpoints available at `http://localhost:5000/api`

### Terminal 3: Karan ML Backend (Python FastAPI)
```bash
cd ../Karan
source venv/bin/activate  # Windows: venv\Scripts\activate
python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```
Checklist:
- [ ] Karan server starts on port 8000
- [ ] FastAPI documentation available at `http://localhost:8000/docs`
- [ ] All models loaded successfully
- [ ] Ready to accept prediction requests

---

## Phase 4: Verify Integration 📊

### Frontend Integration Tests
- [ ] Open browser: `http://localhost:5173`
- [ ] Check console (F12) for integration logs:
  - [ ] `[Karan Client] Health check:...`
  - [ ] `[API] Using Karan ML predictions` OR fallback message
- [ ] Dashboard components load without errors
- [ ] No CORS errors in console

### API Integration Tests
```javascript
// Test in browser console
const result = await fetch('http://localhost:8000/health')
const data = await result.json()
console.log(data)  // Should show status: ok
```

### Prediction Flow Test
- [ ] Click on Dashboard component
- [ ] Select a stock symbol (e.g., AAPL)
- [ ] Request predictions
- [ ] Verify Karan response in network tab
- [ ] Check prediction data displayed:
  - [ ] Action (BUY/SELL/HOLD)
  - [ ] Confidence score
  - [ ] Expected return
  - [ ] Risk analysis

---

## Phase 5: Docker Setup (Optional) 🐳

### Prerequisites
- [ ] Docker Desktop installed
- [ ] Docker Compose installed
- [ ] Karan repository accessible (for volume mounting)

### Build & Deploy
```bash
# Build all services
docker-compose build

# Start all services
docker-compose up

# Check service status
docker-compose ps
```

### Service Status Checklist
- [ ] `trading-dashboard-frontend` - Running on port 5173
- [ ] `trading-dashboard-backend` - Running on port 5000
- [ ] `trading-dashboard-karan` - Running on port 8000
- [ ] `trading-dashboard-mongo` - Running on port 27017
- [ ] `trading-dashboard-redis` - Running on port 6379

### Docker Health Checks
```bash
# Check individual service logs
docker-compose logs frontend
docker-compose logs backend
docker-compose logs karan
docker-compose logs mongo

# Access services
curl http://localhost:5173      # Frontend
curl http://localhost:5000/api  # Backend
curl http://localhost:8000/health  # Karan
```

---

## Phase 6: Feature Validation ✨

### Dashboard Features
- [ ] Live candlestick charts display
- [ ] Real-time price updates
- [ ] Asset search functionality
- [ ] Portfolio overview section

### Prediction Features
- [ ] Karan predictions generate successfully
- [ ] Predictions include:
  - [ ] Symbol
  - [ ] Recommended action (BUY/SELL/HOLD)
  - [ ] Confidence score (0-1)
  - [ ] Expected return percentage
  - [ ] Technical analysis summary
  - [ ] Risk analysis
  - [ ] Reasoning/explanation

### Trading Features
- [ ] Action Panel accepts stock inputs
- [ ] Multiple horizon options work:
  - [ ] Intraday (1 day)
  - [ ] Short (5 days)
  - [ ] Long (30 days)
- [ ] Risk profile selection works:
  - [ ] Conservative
  - [ ] Moderate (default)
  - [ ] Aggressive

### UI/UX
- [ ] Dark theme toggle works
- [ ] Responsive design on mobile/tablet
- [ ] No console errors
- [ ] Smooth animations
- [ ] Loading states display correctly

---

## Phase 7: Production Considerations 🏭

### Environment Variables
- [ ] Set appropriate JWT_SECRET in production
- [ ] Configure DATABASE_URL for production MongoDB
- [ ] Set NODE_ENV=production
- [ ] Configure CORS origins properly
- [ ] Set appropriate LOG_LEVEL

### Security
- [ ] API authentication enabled
- [ ] HTTPS configured for production
- [ ] API rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] CORS restrictions in place

### Monitoring
- [ ] Karan health checks configured
- [ ] Error logging enabled
- [ ] Performance metrics collected
- [ ] Database backups scheduled
- [ ] Uptime monitoring in place

---

## Phase 8: Troubleshooting 🔧

### Common Issues

#### Issue: Karan backend not responding
**Solution:**
```bash
# Check if running
curl http://localhost:8000/health

# Check logs
docker-compose logs karan

# Restart
docker-compose restart karan
```

#### Issue: CORS errors
**Solution:**
- Verify CORS_ORIGIN in backend/.env
- Check `docker-compose.yml` service names
- Restart backend service

#### Issue: Predictions not displaying
**Solution:**
```javascript
// Check in console:
// 1. Is Karan health check passing?
const health = await fetch('http://localhost:8000/health')

// 2. Try prediction endpoint directly
const pred = await fetch('http://localhost:8000/predict', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ symbols: ['AAPL'], horizon: 'intraday' })
})
```

#### Issue: Database connection errors
**Solution:**
- Ensure MongoDB running: `mongod`
- Check DATABASE_URL in backend/.env
- Verify connection string format

---

## Completion Checklist 🎯

- [ ] Phase 1: Environment & Setup - COMPLETE
- [ ] Phase 2: Karan Backend Setup - COMPLETE
- [ ] Phase 3: Local Services Running - COMPLETE
- [ ] Phase 4: Integration Verified - COMPLETE
- [ ] Phase 5: Docker Setup (Optional) - COMPLETE
- [ ] Phase 6: Features Validated - COMPLETE
- [ ] Phase 7: Production Ready - COMPLETE
- [ ] Phase 8: Troubleshooting - Reference Completed

---

## Documentation Files

- ✅ `KARAN_SETUP.md` - Karan backend setup guide
- ✅ `KARAN_INTEGRATION.md` - Full integration documentation
- ✅ `README.md` - Project overview
- ✅ `QUICK_START.md` - Quick start guide
- ✅ `setup.sh` - Automated setup (Bash)
- ✅ `setup.ps1` - Automated setup (PowerShell)

---

## Support & Contact

**Issues:**
- Check logs: `docker-compose logs [service]`
- Console errors: F12 → Console tab
- Network tab: F12 → Network tab → Check API calls

**Documentation:**
- Karan Docs: `KARAN_SETUP.md`
- Integration Guide: `KARAN_INTEGRATION.md`
- Component Code: `src/components/trading/`
- Services Code: `src/services/`

**Status:** ✅ READY FOR TESTING

---

**Last Updated:** January 2024
**Version:** 1.0.0
