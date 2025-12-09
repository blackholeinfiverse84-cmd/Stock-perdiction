#!/usr/bin/env bash
# Trading Dashboard - Complete Setup Script
# This script sets up frontend, Node backend, and prepares for Karan integration

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}================================================${NC}"
echo -e "${BLUE}Trading Dashboard - Complete Setup${NC}"
echo -e "${BLUE}================================================${NC}\n"

# Step 1: Check Node.js
echo -e "${YELLOW}[1/5] Checking Node.js installation...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓ Node.js ${NODE_VERSION} found${NC}\n"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 18+${NC}"
    exit 1
fi

# Step 2: Setup Frontend
echo -e "${YELLOW}[2/5] Setting up Frontend...${NC}"
cd "$(dirname "$0")/trading-dashboard"
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}\n"
else
    echo -e "${GREEN}✓ Frontend dependencies already installed${NC}\n"
fi

# Step 3: Setup Backend
echo -e "${YELLOW}[3/5] Setting up Node Backend...${NC}"
cd backend
if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
    echo -e "${GREEN}✓ Backend dependencies installed${NC}\n"
else
    echo -e "${GREEN}✓ Backend dependencies already installed${NC}\n"
fi

# Step 4: Environment Configuration
echo -e "${YELLOW}[4/5] Configuring Environment Variables...${NC}"

# Frontend env
if [ ! -f "../.env.local" ]; then
    echo "Creating frontend .env.local..."
    cat > "../.env.local" << EOF
VITE_SUPABASE_URL=https://mybzphzgtbgivfbzrzzf.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15YnpwaHpndGJnaXZmYnpyenpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1Nzc3MDAsImV4cCI6MjA4MDE1MzcwMH0.Bn5ZLlDFzGK9TU5Q8qG5vQLRupQGVeP4q6ncSaoftLY
VITE_KARAN_API_URL=http://localhost:8000
VITE_KARAN_ENABLED=true
VITE_API_BASE_URL=http://localhost:5000/api
VITE_AUTH_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Trading Dashboard
VITE_ENV=development
VITE_LOG_LEVEL=debug
EOF
    echo -e "${GREEN}✓ Frontend .env.local created${NC}\n"
else
    echo -e "${GREEN}✓ Frontend .env.local already exists${NC}\n"
fi

# Backend env
if [ ! -f ".env" ]; then
    echo "Creating backend .env..."
    cat > ".env" << EOF
PORT=5000
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/trading_dashboard
JWT_SECRET=trading_dashboard_secret_key_2024
JWT_EXPIRY=24h
KARAN_API_URL=http://localhost:8000
YAHOO_FINANCE_API_ENABLED=true
BCRYPT_ROUNDS=10
LOG_LEVEL=debug
CORS_ORIGIN=http://localhost:5173,http://localhost:3000
EOF
    echo -e "${GREEN}✓ Backend .env created${NC}\n"
else
    echo -e "${GREEN}✓ Backend .env already exists${NC}\n"
fi

# Step 5: Display startup instructions
echo -e "${YELLOW}[5/5] Setup Complete!${NC}\n"
echo -e "${GREEN}================================================${NC}"
echo -e "${GREEN}Setup Summary${NC}"
echo -e "${GREEN}================================================${NC}\n"

echo -e "${BLUE}To start the application:${NC}\n"

echo -e "${YELLOW}Terminal 1 - Frontend (Vite dev server):${NC}"
echo -e "${GREEN}  cd trading-dashboard${NC}"
echo -e "${GREEN}  npm run dev${NC}"
echo -e "${BLUE}  → Frontend will be available at http://localhost:5173${NC}\n"

echo -e "${YELLOW}Terminal 2 - Node Backend (Express API):${NC}"
echo -e "${GREEN}  cd trading-dashboard/backend${NC}"
echo -e "${GREEN}  npm start${NC}"
echo -e "${BLUE}  → Backend will be available at http://localhost:5000${NC}\n"

echo -e "${YELLOW}Terminal 3 - Karan ML Backend (Python FastAPI):${NC}"
echo -e "${GREEN}  cd ../Karan${NC}"
echo -e "${GREEN}  python -m venv venv${NC}"
echo -e "${GREEN}  source venv/bin/activate  # On Windows: venv\\Scripts\\activate${NC}"
echo -e "${GREEN}  pip install -r requirements.txt${NC}"
echo -e "${GREEN}  python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload${NC}"
echo -e "${BLUE}  → Karan will be available at http://localhost:8000${NC}\n"

echo -e "${BLUE}Or use Docker Compose (recommended):${NC}"
echo -e "${GREEN}  docker-compose up${NC}\n"

echo -e "${GREEN}================================================${NC}"
echo -e "${GREEN}Files Created:${NC}"
echo -e "${GREEN}================================================${NC}"
echo "✓ .env.local (Frontend environment)"
echo "✓ backend/.env (Backend environment)"
echo "✓ KARAN_INTEGRATION.md (Integration guide)"
echo "✓ docker-compose.yml (Docker setup)"
echo "✓ src/services/karanClient.js (Karan API wrapper)"
echo "✓ src/services/api.js (Updated with Karan integration)"
echo -e "\n"

echo -e "${BLUE}Next Steps:${NC}"
echo "1. Start all three services in separate terminals"
echo "2. Open http://localhost:5173 in your browser"
echo "3. The dashboard will use Karan for predictions (fallback to Node if unavailable)"
echo "4. Check console logs for integration status"
echo -e "\n${GREEN}Setup complete! Happy trading! 🚀${NC}\n"
