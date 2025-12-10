import React, { useState, useEffect, lazy, Suspense, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import { LiveFeed, InputPanel, ActionPanel, AssetAllocation, Scorecards, TechnicalIndicators } from './trading'
import { PortfolioOverview } from './portfolio'
import { RecentDecisions, FeedbackInsights, MarketEvents, FeedbackCollector } from './analytics'
import Button from './common/Button'
import useKaranHealth from '../hooks/useKaranHealth'
import ErrorBoundary from './ErrorBoundary'
import './Dashboard.css'

import { InsightsPanel, LangGraphReport, LangGraphSyncBar } from './layout'
import ScrollToTop from './common/ScrollToTop'
const FloatingAIAssistant = lazy(() => import('./chat/FloatingAIAssistant'))

const Dashboard = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { addToast } = useToast()
  const { health } = useKaranHealth()
  const chartContainerRef = useRef(null)
  const displayName = user?.username || 'Guest Trader'
  const [decisionData, setDecisionData] = useState(null)
  const [technicalIndicators, setTechnicalIndicators] = useState(null)
  const [riskContext] = useState({
    stopLoss: 5,
    targetReturn: 10,
    investmentAmount: 5000,
    riskMode: 'auto',
    horizon: 'week',
    symbol: 'AAPL',
    assetType: 'Stock',
  })
  
  const dashboardSignals = useMemo(() => ({
    latestDecision: decisionData,
    risk: riskContext,
    horizonLabel: 'Week',
    portfolio: {
      totalEquity: 2450000,
      dailyPnL: 18500,
      exposure: 0.68,
      cashBuffer: 0.22,
      leverage: 0.35,
    },
  }), [decisionData, riskContext])

  const handleDecisionUpdate = (decision) => {
    setDecisionData(decision)
    
    // Store technical indicators if available from Karan prediction
    if (decision.karanPrediction?.technical_indicators) {
      setTechnicalIndicators(decision.karanPrediction.technical_indicators)
    }
  }

  const handleInputSubmit = (inputData) => {
    handleDecisionUpdate(inputData)
    addToast({
      title: 'Trade Submitted',
      message: `${inputData.symbol} - ${inputData.action}`,
      variant: 'success'
    })
  }

  useEffect(() => {
    console.log('✅ Dashboard mounted')
  }, [])

  const handleLogout = () => {
    logout()
    addToast({
      title: 'Signed out',
      message: 'Logged out successfully',
      variant: 'info',
    })
    navigate('/login')
  }

  return (
    <ErrorBoundary>
      <div className="dashboard desktop">
        {/* Header */}
        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>Trading Dashboard</h1>
            <p>Multi-asset trading interface</p>
          </div>
          <div className="dashboard-header-right">
            {/* Karan ML Status Indicator */}
            <div 
              className="dashboard-status"
              title={health.error || 'Karan ML Service Status'}
            >
              <div className="status-indicator" style={{
                backgroundColor: health.isHealthy ? '#4ade80' : '#ef4444',
                boxShadow: health.isHealthy ? '0 0 6px #4ade80' : '0 0 6px #ef4444',
              }} />
              <span style={{ color: health.isHealthy ? '#4ade80' : '#ef4444' }}>
                {health.isHealthy ? 'Karan ML' : 'Offline'}
              </span>
            </div>
            
            <div className="dashboard-user-section">
              <div className="dashboard-user-pill">
                <div className="dashboard-user-avatar">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                <div className="dashboard-user-info">
                  <div className="dashboard-username">Signed in as</div>
                  <div className="dashboard-username"><strong>{displayName}</strong></div>
                </div>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="dashboard-grid">
          {/* Main Column */}
          <div className="dashboard-column dashboard-column-main">
            <LiveFeed signals={dashboardSignals} />
            
            <Scorecards risk={riskContext} />
            
            {technicalIndicators && <TechnicalIndicators indicators={technicalIndicators} />}
            
            <InsightsPanel latestTrade={decisionData} risk={riskContext} />
            
            <LangGraphReport />
            
            <FeedbackInsights risk={riskContext} />
            
            <MarketEvents />
            
            {decisionData?.confirmed && decisionData?.karanEnhanced && (
              <FeedbackCollector prediction={decisionData} />
            )}
            
            <LangGraphSyncBar risk={riskContext} />
          </div>

          {/* Sidebar Column */}
          <div className="dashboard-column dashboard-column-sidebar">
            <AssetAllocation portfolioData={dashboardSignals} />
            <PortfolioOverview data={dashboardSignals.portfolio} />
            <InputPanel onSubmit={handleInputSubmit} />
            <ActionPanel
              decisionData={decisionData}
              onDecisionUpdate={handleDecisionUpdate}
              risk={riskContext}
            />
            <RecentDecisions refreshKey={decisionData?.id || decisionData?.timestamp} />
          </div>
        </div>
        
        {/* Floating Components */}
        <Suspense fallback={null}>
          <FloatingAIAssistant />
        </Suspense>
        <ScrollToTop />
      </div>
    </ErrorBoundary>
  )
}

export default Dashboard
