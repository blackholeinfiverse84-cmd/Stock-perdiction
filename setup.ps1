# Trading Dashboard - Complete Setup Script (PowerShell)
# This script sets up frontend, Node backend, and prepares for Karan integration

$ErrorActionPreference = "Stop"

# Color helper function
function Write-ColorOutput($color, $text) {
    Write-Host $text -ForegroundColor $color
}

Write-ColorOutput "Cyan" "================================================"
Write-ColorOutput "Cyan" "Trading Dashboard - Complete Setup"
Write-ColorOutput "Cyan" "================================================`n"

# Step 1: Check Node.js
Write-ColorOutput "Yellow" "[1/5] Checking Node.js installation..."
try {
    $nodeVersion = node -v
    Write-ColorOutput "Green" "✓ Node.js $nodeVersion found`n"
} catch {
    Write-ColorOutput "Red" "✗ Node.js not found. Please install Node.js 18+"
    exit 1
}

# Step 2: Setup Frontend
Write-ColorOutput "Yellow" "[2/5] Setting up Frontend..."
Push-Location "trading-dashboard"

if (!(Test-Path "node_modules")) {
    Write-ColorOutput "White" "Installing frontend dependencies..."
    npm install
    Write-ColorOutput "Green" "✓ Frontend dependencies installed`n"
} else {
    Write-ColorOutput "Green" "✓ Frontend dependencies already installed`n"
}

# Step 3: Setup Backend
Write-ColorOutput "Yellow" "[3/5] Setting up Node Backend..."
Push-Location "backend"

if (!(Test-Path "node_modules")) {
    Write-ColorOutput "White" "Installing backend dependencies..."
    npm install
    Write-ColorOutput "Green" "✓ Backend dependencies installed`n"
} else {
    Write-ColorOutput "Green" "✓ Backend dependencies already installed`n"
}

# Step 4: Environment Configuration
Write-ColorOutput "Yellow" "[4/5] Configuring Environment Variables..."

# Frontend env
$frontendEnvPath = "..\.env.local"
if (!(Test-Path $frontendEnvPath)) {
    Write-ColorOutput "White" "Creating frontend .env.local..."
    $frontendEnvContent = @"
VITE_SUPABASE_URL=https://mybzphzgtbgivfbzrzzf.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im15YnpwaHpndGJnaXZmYnpyenpmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1Nzc3MDAsImV4cCI6MjA4MDE1MzcwMH0.Bn5ZLlDFzGK9TU5Q8qG5vQLRupQGVeP4q6ncSaoftLY
VITE_KARAN_API_URL=http://localhost:8000
VITE_KARAN_ENABLED=true
VITE_API_BASE_URL=http://localhost:5000/api
VITE_AUTH_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Trading Dashboard
VITE_ENV=development
VITE_LOG_LEVEL=debug
"@
    Set-Content -Path $frontendEnvPath -Value $frontendEnvContent
    Write-ColorOutput "Green" "✓ Frontend .env.local created`n"
} else {
    Write-ColorOutput "Green" "✓ Frontend .env.local already exists`n"
}

# Backend env
$backendEnvPath = ".env"
if (!(Test-Path $backendEnvPath)) {
    Write-ColorOutput "White" "Creating backend .env..."
    $backendEnvContent = @"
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
"@
    Set-Content -Path $backendEnvPath -Value $backendEnvContent
    Write-ColorOutput "Green" "✓ Backend .env created`n"
} else {
    Write-ColorOutput "Green" "✓ Backend .env already exists`n"
}

# Return to root
Pop-Location
Pop-Location

# Step 5: Display startup instructions
Write-ColorOutput "Yellow" "[5/5] Setup Complete!`n"
Write-ColorOutput "Green" "================================================"
Write-ColorOutput "Green" "Setup Summary"
Write-ColorOutput "Green" "================================================`n"

Write-ColorOutput "Cyan" "To start the application:`n"

Write-ColorOutput "Yellow" "Terminal 1 - Frontend (Vite dev server):"
Write-ColorOutput "Green" "  cd trading-dashboard"
Write-ColorOutput "Green" "  npm run dev"
Write-ColorOutput "Cyan" "  → Frontend will be available at http://localhost:5173`n"

Write-ColorOutput "Yellow" "Terminal 2 - Node Backend (Express API):"
Write-ColorOutput "Green" "  cd trading-dashboard\backend"
Write-ColorOutput "Green" "  npm start"
Write-ColorOutput "Cyan" "  → Backend will be available at http://localhost:5000`n"

Write-ColorOutput "Yellow" "Terminal 3 - Karan ML Backend (Python FastAPI):"
Write-ColorOutput "Green" "  cd ..\Karan"
Write-ColorOutput "Green" "  python -m venv venv"
Write-ColorOutput "Green" "  venv\Scripts\activate"
Write-ColorOutput "Green" "  pip install -r requirements.txt"
Write-ColorOutput "Green" "  python -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload"
Write-ColorOutput "Cyan" "  → Karan will be available at http://localhost:8000`n"

Write-ColorOutput "Cyan" "Or use Docker Compose (recommended):"
Write-ColorOutput "Green" "  docker-compose up`n"

Write-ColorOutput "Green" "================================================"
Write-ColorOutput "Green" "Files Created:"
Write-ColorOutput "Green" "================================================"
Write-Host "✓ .env.local (Frontend environment)"
Write-Host "✓ backend\.env (Backend environment)"
Write-Host "✓ KARAN_INTEGRATION.md (Integration guide)"
Write-Host "✓ docker-compose.yml (Docker setup)"
Write-Host "✓ src\services\karanClient.js (Karan API wrapper)"
Write-Host "✓ src\services\api.js (Updated with Karan integration)"
Write-Host ""

Write-ColorOutput "Cyan" "Next Steps:"
Write-Host "1. Start all three services in separate terminals"
Write-Host "2. Open http://localhost:5173 in your browser"
Write-Host "3. The dashboard will use Karan for predictions (fallback to Node if unavailable)"
Write-Host "4. Check console logs for integration status"
Write-Host ""
Write-ColorOutput "Green" "Setup complete! Happy trading! 🚀`n"
