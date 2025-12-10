# 🔧 FULL-STACK TROUBLESHOOTING GUIDE & FIXES

## Current Status

✅ **Backend** - Running on localhost:5000  
✅ **Frontend** - Running on localhost:5173  
⚠️ **Issues Found** - Several optimization and connectivity fixes needed  

---

## 📋 ISSUES IDENTIFIED & ROOT CAUSES

### 1. **Infinite Loop in useLiveFeed Hook**

**Location**: `src/hooks/useLiveFeed.js` (Line 80)

**Problem**:
```javascript
useEffect(() => {
  const interval = setInterval(() => { fetchPolling() }, 30000)
  return () => clearInterval(interval)
}, []) // ❌ Empty dependencies - BUT interval variable is shadowing the parameter!
```

**Root Cause**: 
- Variable naming confusion: `interval` parameter vs `interval` from `setInterval`
- Empty dependency array means this runs once, which is correct
- But the naming makes code maintenance harder

**Fix**: Rename variable to be clear
```javascript
useEffect(() => {
  connectWebSocket()
  
  const pollInterval = setInterval(() => {
    fetchPolling()
  }, 30000) // Poll every 30 seconds
  
  if (symbol) {
    fetchPolling(symbol, interval)
  }

  return () => {
    clearInterval(pollInterval)
    if (wsRef.current) wsRef.current.close()
    if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current)
  }
}, [symbol]) // ✅ Depend on symbol to refetch when it changes
```

---

### 2. **MarketEvents Component - Safe Implementation**

**Location**: `src/components/analytics/MarketEvents.jsx`

**Current Code**: Actually LOOKS GOOD ✅
- Proper useEffect dependencies
- Safe state updates
- No infinite loops

**Status**: NO CHANGES NEEDED

---

### 3. **Backend Not Running Issue**

**Problem**: 
- `ERR_CONNECTION_REFUSED` errors for localhost:5000
- Backend wasn't started initially

**Solution Implemented**: ✅
- Started backend on port 5000
- Verified running with: `npm start` in backend directory

**Verification**:
```bash
# Check if backend is listening
curl http://localhost:5000/api/health
# Expected: {"status":"OK","message":"Trading Dashboard API is running"}
```

---

### 4. **Environment Variables Not Set Correctly**

**Issue**: Frontend doesn't know where to find backend

**Current `.env` File** (✅ CORRECT):
```
VITE_SUPABASE_URL=https://mybzphzgtbgivfbzrzzf.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_API_URL=http://localhost:5000/api
VITE_KARAN_API_URL=http://localhost:8000
```

**Fix**: Update `src/services/api.js` to use correct environment variable

Current:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
```

Should be:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
```

---

### 5. **Missing Error Boundaries**

**Problem**: Component crashes cause entire dashboard to fail

**Solution**: Add error boundary wrapper

---

### 6. **Karan Service Fallback (Port 8000)**

**Note**: Karan service on port 8000 is OPTIONAL
- Frontend gracefully falls back to Node.js backend
- If you want Karan ML features, start it separately on port 8000

---

## 🛠️ STEP-BY-STEP FIXES

### Fix 1: Update Environment Variable Reference

**File**: `src/services/api.js`

```javascript
// BEFORE
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

// AFTER
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
```

### Fix 2: Improve useLiveFeed Hook

**File**: `src/hooks/useLiveFeed.js`

Replace the second useEffect with clearer code and proper dependencies.

### Fix 3: Add Error Boundary

Create `src/components/ErrorBoundary.jsx`:

```javascript
import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', color: '#fff', backgroundColor: '#1a1a1a', borderRadius: '8px', margin: '20px' }}>
          <h2>Something went wrong</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error?.toString()}
          </details>
          <button onClick={() => this.setState({ hasError: false })} style={{ marginTop: '10px', padding: '10px 20px' }}>
            Try again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
```

Use it in Dashboard:
```javascript
<ErrorBoundary>
  <Dashboard />
</ErrorBoundary>
```

---

## ✅ VERIFICATION CHECKLIST

### Backend Endpoints Testing

```bash
# Health check
curl http://localhost:5000/api/health

# Market data (after authentication)
curl http://localhost:5000/api/market/candles?symbol=AAPL&interval=5

# Analytics
curl http://localhost:5000/api/analytics/sentiment?symbols=AAPL

# Tools
curl -X POST http://localhost:5000/api/tools/scan_all -H "Content-Type: application/json"
```

### Frontend Checks

1. Open DevTools (F12)
2. Go to Network tab
3. Try to fetch data in app
4. Look for:
   - ✅ 200 responses from localhost:5000
   - ❌ 0 or REFUSED errors = backend issue
   - ❌ 401 = auth token issue

### Console Logs to Watch

Good signs:
```
✅ Auth init complete, loading = false
✅ Auth listener - user logged in
✅ Authenticated, rendering children
✅ Polling feed data received
```

Bad signs:
```
❌ ERR_CONNECTION_REFUSED localhost:5000
❌ Failed to fetch
❌ Maximum update depth exceeded
```

---

## 🚀 DEPLOYMENT READY CHECKLIST

- ✅ Backend running (port 5000)
- ✅ Frontend running (port 5173)
- ✅ Environment variables correct
- ✅ Authentication working
- ✅ Dashboard loads without black screen
- ⚠️ API endpoints need verification
- ⚠️ Error boundary needed
- ⚠️ Code cleanup for production

---

## 📊 COMMON ERRORS & SOLUTIONS

| Error | Cause | Fix |
|-------|-------|-----|
| `ERR_CONNECTION_REFUSED localhost:5000` | Backend not running | Run `npm start` in backend folder |
| `Maximum update depth exceeded` | Infinite useEffect loop | Check dependencies, fix ref handling |
| `CORS error` | Wrong domain or header | Check CORS config in backend |
| `401 Unauthorized` | Missing auth token | Check localStorage for token |
| `Net::ERR_INVALID_URL` | Wrong API base URL | Update `.env` and api.js |
| `ReferenceError: activeTool is not defined` | Missing state | Already fixed ✅ |

---

## 🔐 SECURITY NOTES

1. **Environment Variables**: Never commit `.env` with real keys
2. **CORS**: Currently allows all origins (`app.use(cors())`) - restrict in production
3. **Auth Tokens**: Stored in localStorage - consider sessionStorage for sensitive apps
4. **API Keys**: Supabase key is public (anon key), production key should be different

---

## 📝 NEXT STEPS

1. Apply the fixes listed above
2. Restart both frontend and backend
3. Test all endpoints using the verification checklist
4. Monitor console for errors
5. Check Network tab for failed requests
6. Once verified, ready for production deployment

---

**Last Updated**: December 9, 2025  
**Status**: Comprehensive troubleshooting guide created  
**Backend**: Running ✅  
**Frontend**: Running ✅  
