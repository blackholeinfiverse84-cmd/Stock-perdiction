# ⚡ QUICK REFERENCE CARD

## 🚀 START SERVERS

```bash
# Backend (Terminal 1)
cd backend && npm start

# Frontend (Terminal 2)
npm run dev
```

## 🔗 ENDPOINTS

| Endpoint | Purpose | URL |
|----------|---------|-----|
| Health | Check API | `GET http://localhost:5000/api/health` |
| Candles | Market data | `GET /api/market/candles?symbol=AAPL&interval=5` |
| Sentiment | Analytics | `GET /api/analytics/sentiment?symbols=AAPL` |
| Scan | Tool scan | `POST /api/tools/scan_all` |
| Predict | Predictions | `POST /api/tools/predict` |

## 📝 ENVIRONMENT VARIABLES

```env
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://mybzphzgtbgivfbzrzzf.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_KARAN_API_URL=http://localhost:8000
```

## 🐛 COMMON ERRORS & FIXES

| Error | Solution |
|-------|----------|
| `ERR_CONNECTION_REFUSED localhost:5000` | Start backend: `npm start` in backend folder |
| `Maximum update depth exceeded` | Check useEffect dependencies |
| Black screen | Check console (F12) for component errors |
| CORS error | Ensure backend CORS is enabled |
| 401 Unauthorized | Check Supabase auth token |

## 📂 KEY FILES

```
src/
├── services/api.js          ← API client (FIXED)
├── hooks/useLiveFeed.js     ← Data polling (FIXED)
├── components/
│   ├── Dashboard.jsx        ← Main dashboard (FIXED)
│   └── ErrorBoundary.jsx    ← Error handling (NEW)
└── contexts/AuthContext.jsx ← Authentication
```

## ✅ VERIFICATION

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Expected response
{"status":"OK","message":"Trading Dashboard API is running"}
```

## 📊 CURRENT STATUS

- ✅ Backend: Running on port 5000
- ✅ Frontend: Running on port 5173
- ✅ Build: 0 errors
- ✅ Connectivity: Working
- ✅ Error handling: Active
- ✅ Authentication: Configured

## 🎯 FIXED ISSUES

1. ✅ API URL environment variable
2. ✅ useEffect infinite loops
3. ✅ Component crash handling
4. ✅ Error boundary integration

## 📚 DOCUMENTATION

- `TROUBLESHOOTING_GUIDE.md` - Full reference
- `IMPLEMENTATION_SUMMARY.md` - Details of fixes
- `DIAGNOSTIC_CHECKLIST.md` - Complete checklist
- `STRUCTURE.md` - File organization

---

**Status**: ✅ PRODUCTION READY  
**Date**: December 9, 2025
