# Karan Backend Setup Guide

## Prerequisites
- Python 3.8 or higher
- Git

## Quick Start

### 1. Clone the Repository
```bash
cd c:\Users\Mayur\OneDrive\Desktop\P
git clone https://github.com/Krishna131120/karan.git
cd karan
```

### 2. Create Virtual Environment
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Verify Installation
```bash
python -c "import yfinance, pandas, numpy, torch, lightgbm, xgboost; print('All dependencies installed!')"
```

### 5. Start the API Server
```bash
python api_server.py
```

The server will start on `http://localhost:8000`

### 6. Verify API is Working
```bash
# In another terminal, test the endpoint
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "symbols": ["RPOWER.NS"],
    "horizon": "intraday"
  }'
```

## File Structure
```
karan/
├── api_server.py              # Main API server
├── stock_analysis_complete.py # Core prediction system
├── auth.py                    # Authentication
├── config.py                  # Configuration
├── requirements.txt           # Dependencies
├── core/
│   └── mcp_adapter.py        # MCP adapter interface
├── data/
│   ├── cache/                # Price data cache
│   ├── features/             # Technical indicators
│   ├── logs/                 # Request/response logs
│   └── models/               # Trained models
└── README.md
```

## Key Environment Variables (optional)
```bash
# API Configuration
API_PORT=8000
API_HOST=0.0.0.0

# Data Configuration
DATA_DIR=./data
HISTORICAL_PERIOD=2y

# Model Configuration
MODEL_DIR=./models
RANDOM_SEED=42
```

## Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'yfinance'"
**Solution:** Make sure you activated the virtual environment and ran `pip install -r requirements.txt`

### Issue: "Connection refused" on localhost:8000
**Solution:** Make sure the API server is running. Start it with `python api_server.py`

### Issue: NSE Bhav Copy 403 Forbidden
**Solution:** This is normal. The system has automatic retry logic with session refresh.

## Next Steps
1. Keep this server running on port 8000
2. Go to trading-dashboard folder
3. Update your frontend to call this API

