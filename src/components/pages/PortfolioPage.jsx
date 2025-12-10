import React from 'react'
import { AssetAllocation } from '../trading'
import { PortfolioOverview } from '../portfolio'
import { RecentDecisions } from '../analytics'
import './PortfolioPage.css'

const PortfolioPage = ({ dashboardSignals, decisionData }) => {
  return (
    <div className="portfolio-page">
      {/* Asset Allocation - Main focus */}
      <AssetAllocation portfolioData={dashboardSignals} />

      {/* Portfolio Overview */}
      <PortfolioOverview data={dashboardSignals?.portfolio} />

      {/* Recent Decisions */}
      <RecentDecisions refreshKey={decisionData?.id || decisionData?.timestamp} />
    </div>
  )
}

export default PortfolioPage

