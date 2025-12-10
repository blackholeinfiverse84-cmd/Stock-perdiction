# 📁 Project File Structure

## Clean Root Level
```
trading-dashboard/
├── src/                          # Source code
├── backend/                       # Backend server
├── public/                        # Static assets
├── docs/                          # Documentation (organized)
├── dataset/                       # Data files
├── learning_kit/                  # Learning materials
├── .config/                       # Configuration files
├── scripts/                       # Build & deployment scripts
│
├── index.html                     # Entry point
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
├── vite.config.js                 # Vite config
├── Dockerfile                     # Docker setup
└── README.md                      # Main documentation
```

## 📚 Documentation Structure

### docs/setup/
- `AUTHENTICATION_SETUP.md` - Auth configuration
- `AUTHENTICATION_INTEGRATION.md` - Auth integration guide
- `BACKEND_SETUP.md` - Backend setup instructions
- `SETUP_GUIDE.md` - Initial setup guide

### docs/guides/
- `LAYOUT.md` - UI layout documentation
- `USER_MANUAL.md` - User guide
- `QUICK_START.md` - Quick start guide
- `MCP_INTEGRATION.md` - MCP integration guide
- `KARAN_INTEGRATION.md` - Karan AI integration

### docs/implementation/
- `IMPLEMENTATION_SUMMARY.md` - Implementation overview
- `PHASE1_COMPLETE.md` - Phase 1 completion report
- `PHASE2_COMPLETE.md` - Phase 2 completion report
- `PROJECT_GAP_ANALYSIS.md` - Gap analysis
- `MOBILE_IMPLEMENTATION_GUIDE.md` - Mobile implementation

## 🔧 Source Code Structure

```
src/
├── components/
│   ├── auth/                    # Authentication
│   ├── analytics/               # Analytics components
│   ├── trading/                 # Trading features
│   ├── portfolio/               # Portfolio management
│   ├── chat/                    # Chat interface
│   ├── common/                  # Reusable components
│   ├── layout/                  # Layout components
│   ├── pages/                   # Page templates
│   ├── public/                  # Public components
│   └── Dashboard.jsx            # Main dashboard
│
├── contexts/
│   ├── AuthContext.jsx          # Auth state
│   ├── ThemeContext.jsx         # Theme state
│   └── ToastContext.jsx         # Toast notifications
│
├── hooks/
│   ├── useChartDrawing.js       # Chart drawing
│   ├── useLiveFeed.js           # Live data feed
│   └── useKeyboardShortcuts.js  # Keyboard shortcuts
│
├── services/
│   ├── api.js                   # API client
│   ├── langGraphClient.js       # LangGraph integration
│   └── supabaseClient.js        # Supabase client
│
├── styles/
│   ├── global.css               # Global styles
│   └── theme.js                 # Theme configuration
│
├── utils/
│   └── performance.js           # Performance utilities
│
├── assets/                       # Images, fonts
├── store/                        # State management
│
├── App.jsx                      # App component
├── main.jsx                     # React entry point
└── index.css                    # Global styles
```

## 🎯 Key Files

### Authentication
- `src/components/auth/Login.jsx` - Login page
- `src/components/auth/Register.jsx` - Sign up page
- `src/components/auth/ProtectedRoute.jsx` - Route protection
- `src/contexts/AuthContext.jsx` - Auth state management

### Dashboard
- `src/components/Dashboard.jsx` - Main dashboard
- `src/components/trading/LiveFeed.jsx` - Live data display

### Data
- `dataset/finance_edu/` - Finance education data
- `dataset/trading_jargon/` - Trading terminology
- `learning_kit/` - Learning materials

## 📝 Other Important Files

- `README.md` - Main project documentation
- `handoff.md` - Handoff notes
- `karan-krishna-roadmap.md` - Development roadmap
- `Reflection.md` - Project reflection
- `TEST_CHECKLIST.md` - Testing checklist
- `MOBILE_REDESIGN_IDEAS.md` - Mobile UX ideas
- `MOBILE_REDESIGN_PLAN.md` - Mobile redesign plan
- `NEW_STRUCTURE_PROPOSAL.md` - Structure proposals

---

## ✅ Organization Benefits

✅ **Cleaner root** - No scattered markdown files  
✅ **Better navigation** - Organized by purpose  
✅ **Easy to find** - Clear folder hierarchy  
✅ **Professional** - Standard project structure  
✅ **Scalable** - Room for growth  

---

**Last updated**: December 9, 2025
