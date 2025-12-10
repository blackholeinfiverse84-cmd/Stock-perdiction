import React from 'react'
import Card from '../common/Card'

/**
 * TechnicalIndicators Component
 * Displays technical analysis indicators from Karan ML predictions
 */
const TechnicalIndicators = ({ indicators }) => {
  if (!indicators) {
    return null
  }

  const indicatorGroups = [
    {
      title: 'Trend Indicators',
      items: [
        { key: 'SMA_20', label: 'SMA (20)', format: (v) => v?.toFixed(2) },
        { key: 'SMA_50', label: 'SMA (50)', format: (v) => v?.toFixed(2) },
        { key: 'EMA_12', label: 'EMA (12)', format: (v) => v?.toFixed(2) },
        { key: 'MACD', label: 'MACD', format: (v) => v?.toFixed(3) },
      ],
    },
    {
      title: 'Momentum',
      items: [
        { key: 'RSI', label: 'RSI', format: (v) => v?.toFixed(1), warning: (v) => v > 70 || v < 30 },
        { key: 'Stochastic', label: 'Stochastic', format: (v) => v?.toFixed(1) },
        { key: 'CCI', label: 'CCI', format: (v) => v?.toFixed(1) },
      ],
    },
    {
      title: 'Volatility',
      items: [
        { key: 'BB_Upper', label: 'BB Upper', format: (v) => v?.toFixed(2) },
        { key: 'BB_Lower', label: 'BB Lower', format: (v) => v?.toFixed(2) },
        { key: 'ATR', label: 'ATR', format: (v) => v?.toFixed(2) },
      ],
    },
    {
      title: 'Volume',
      items: [
        { key: 'Volume', label: 'Volume', format: (v) => v?.toLocaleString() },
        { key: 'OBV', label: 'OBV', format: (v) => v?.toLocaleString() },
      ],
    },
  ]

  return (
    <Card title="Technical Indicators" subtitle="Real-time analysis from Karan ML" className="technical-indicators">
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '20px' 
      }}>
        {indicatorGroups.map((group) => (
          <div key={group.title} style={{ 
            backgroundColor: '#1a1a1a', 
            padding: '15px', 
            borderRadius: '8px',
            border: '1px solid #333'
          }}>
            <h4 style={{ 
              margin: '0 0 12px 0', 
              fontSize: '0.85rem', 
              color: '#888',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              {group.title}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {group.items.map((item) => {
                const value = indicators[item.key]
                const isWarning = item.warning && value !== undefined && item.warning(value)
                
                return (
                  <div key={item.key} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '6px',
                    backgroundColor: isWarning ? 'rgba(239, 68, 68, 0.1)' : 'transparent',
                    borderRadius: '4px'
                  }}>
                    <span style={{ fontSize: '0.85rem', color: '#999' }}>
                      {item.label}
                    </span>
                    <span style={{ 
                      fontSize: '0.9rem', 
                      fontWeight: '600',
                      color: isWarning ? '#ef4444' : '#fff'
                    }}>
                      {value !== undefined && value !== null ? item.format(value) : 'N/A'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default TechnicalIndicators
