# ⚡ QUICK FIX REFERENCE

## 🚀 START SERVERS (DO THIS FIRST)

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
npm run dev

# Open browser
http://localhost:5174
```

---

## 🐛 FIX DUPLICATE KEY WARNING

**Wrong**:
```javascript
{list.map((item, index) => <div key={index}>{item}</div>)}
```

**Correct**:
```javascript
{list.map((item) => <div key={`item-${item.id}`}>{item}</div>)}
```

---

## 🔄 FIX INFINITE LOOP

**Wrong**:
```javascript
useEffect(() => {
  setState(value)  // ❌ No dependencies
})
```

**Correct**:
```javascript
useEffect(() => {
  setState(value)
}, [])  // ✅ Empty = run once
```

---

## 📡 FIX CONNECTION REFUSED

1. Start backend: `npm run dev` (in backend folder)
2. Verify running: `curl http://localhost:5000/api/health`
3. Check frontend config: `.env` has `VITE_API_URL=http://localhost:5000/api`

---

## 📊 FIX AG-GRID WARNING

```javascript
const gridOptions = {
  autoSize: false,  // ✅ Add this
  columnDefs: [
    { field: 'name', width: 200 }  // ✅ Set explicit width
  ]
}
```

---

## 🎯 TEST CHECKLIST

- [ ] Backend running on :5000
- [ ] Frontend running on :5174
- [ ] Can see login page
- [ ] No red errors in F12 console
- [ ] Can login
- [ ] Dashboard loads
- [ ] Data displays

---

**If stuck**: Check REACT_TROUBLESHOOTING.md or run diagnostics in your terminal.

