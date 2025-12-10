/**
 * Karan ML API Service
 * Handles all interactions with the Karan ML prediction service
 * Base URL: http://localhost:8000
 */

const KARAN_API_URL = import.meta.env.VITE_KARAN_API_URL || 'http://localhost:8000'

/**
 * Generic API request handler
 */
const karanRequest = async (endpoint, method = 'GET', data = null) => {
  const url = `${KARAN_API_URL}${endpoint}`
  
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  }
  
  if (data && method !== 'GET') {
    options.body = JSON.stringify(data)
  }
  
  try {
    const response = await fetch(url, options)
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.detail || errorData.error || `HTTP ${response.status}`)
    }
    
    return await response.json()
  } catch (error) {
    console.error(`Karan API Error [${endpoint}]:`, error)
    throw error
  }
}

/**
 * Get predictions for multiple symbols
 * 
 * @param {Array<string>} symbols - Stock symbols (e.g., ['AAPL', 'TSLA'])
 * @param {string} horizon - Time horizon: 'intraday' (1 day), 'short' (5 days), 'long' (30 days)
 * @param {Object} riskParams - Optional risk parameters
 * @returns {Promise<Object>} Predictions with metadata
 */
export const predictStocks = async (symbols, horizon = 'intraday', riskParams = {}) => {
  const payload = {
    symbols: symbols.map(s => s.toUpperCase()),
    horizon: mapHorizon(horizon),
    risk_profile: riskParams.riskProfile || null,
    stop_loss_pct: riskParams.stopLoss || null,
    capital_risk_pct: riskParams.capitalAtRisk || null,
    drawdown_limit_pct: riskParams.drawdownLimit || null,
  }
  
  return await karanRequest('/tools/predict', 'POST', payload)
}

/**
 * Deep analysis of a single stock with multiple horizons
 * 
 * @param {string} symbol - Stock symbol (e.g., 'AAPL')
 * @param {Array<string>} horizons - Array of horizons to analyze
 * @param {Object} riskParams - Risk parameters (required)
 * @returns {Promise<Object>} Detailed analysis
 */
export const analyzeStock = async (symbol, horizons = ['intraday'], riskParams = {}) => {
  const payload = {
    symbol: symbol.toUpperCase(),
    horizons: horizons.map(h => mapHorizon(h)),
    stop_loss_pct: riskParams.stopLoss || 2.0,
    capital_risk_pct: riskParams.capitalAtRisk || 1.0,
    drawdown_limit_pct: riskParams.drawdownLimit || 5.0,
  }
  
  return await karanRequest('/tools/analyze', 'POST', payload)
}

/**
 * Scan and rank multiple symbols by confidence
 * 
 * @param {Array<string>} symbols - Stock symbols to scan
 * @param {string} horizon - Time horizon
 * @param {number} minConfidence - Minimum confidence threshold (0.0-1.0)
 * @param {Object} riskParams - Optional risk parameters
 * @returns {Promise<Object>} Ranked predictions
 */
export const scanStocks = async (symbols, horizon = 'intraday', minConfidence = 0.3, riskParams = {}) => {
  const payload = {
    symbols: symbols.map(s => s.toUpperCase()),
    horizon: mapHorizon(horizon),
    min_confidence: minConfidence,
    stop_loss_pct: riskParams.stopLoss || null,
    capital_risk_pct: riskParams.capitalAtRisk || null,
  }
  
  return await karanRequest('/tools/scan_all', 'POST', payload)
}

/**
 * Submit user feedback for RL agent learning
 * 
 * @param {string} symbol - Stock symbol
 * @param {string} predictedAction - What Karan predicted: 'LONG', 'SHORT', 'HOLD'
 * @param {string} userFeedback - User's assessment: 'correct' or 'incorrect'
 * @param {number} actualReturn - Optional actual return percentage
 * @returns {Promise<Object>} Feedback result
 */
export const submitFeedback = async (symbol, predictedAction, userFeedback, actualReturn = null) => {
  const payload = {
    symbol: symbol.toUpperCase(),
    predicted_action: predictedAction.toUpperCase(),
    user_feedback: userFeedback.toLowerCase(),
    actual_return: actualReturn,
  }
  
  return await karanRequest('/tools/feedback', 'POST', payload)
}

/**
 * Train RL agent for a specific symbol
 * 
 * @param {string} symbol - Stock symbol
 * @param {string} horizon - Time horizon
 * @param {number} nEpisodes - Number of training episodes (10-100)
 * @param {boolean} forceRetrain - Force retrain even if model exists
 * @returns {Promise<Object>} Training results
 */
export const trainRL = async (symbol, horizon = 'intraday', nEpisodes = 50, forceRetrain = false) => {
  const payload = {
    symbol: symbol.toUpperCase(),
    horizon: mapHorizon(horizon),
    n_episodes: nEpisodes,
    force_retrain: forceRetrain,
  }
  
  return await karanRequest('/tools/train_rl', 'POST', payload)
}

/**
 * Fetch and cache stock data
 * 
 * @param {Array<string>} symbols - Stock symbols
 * @param {string} period - Historical period: '1d', '5d', '1mo', '3mo', '6mo', '1y', '2y', '5y', '10y'
 * @param {boolean} includeFeatures - Calculate technical indicators
 * @param {boolean} refresh - Force refresh from source
 * @returns {Promise<Object>} Fetched data info
 */
export const fetchStockData = async (symbols, period = '2y', includeFeatures = true, refresh = false) => {
  const payload = {
    symbols: symbols.map(s => s.toUpperCase()),
    period,
    include_features: includeFeatures,
    refresh,
  }
  
  return await karanRequest('/tools/fetch_data', 'POST', payload)
}

/**
 * Check Karan ML service health
 * 
 * @returns {Promise<Object>} Health status with system metrics
 */
export const healthCheck = async () => {
  try {
    return await karanRequest('/tools/health', 'GET')
  } catch (error) {
    // Karan service is optional - return offline status silently
    return { status: 'offline', message: 'Karan service unavailable' }
  }
}

/**
 * Get rate limit status
 * 
 * @returns {Promise<Object>} Rate limit information
 */
export const getRateLimitStatus = async () => {
  return await karanRequest('/auth/status', 'GET')
}

/**
 * Get API information
 * 
 * @returns {Promise<Object>} API metadata
 */
export const getAPIInfo = async () => {
  return await karanRequest('/', 'GET')
}

/**
 * Map frontend horizon names to Karan API horizon names
 * 
 * @param {string} horizon - Frontend horizon
 * @returns {string} Karan API horizon
 */
const mapHorizon = (horizon) => {
  const horizonMap = {
    'day': 'intraday',
    'week': 'short',
    'month': 'long',
    'intraday': 'intraday',
    'short': 'short',
    'long': 'long',
  }
  
  return horizonMap[horizon.toLowerCase()] || 'intraday'
}

/**
 * Parse Karan prediction response for frontend display
 * 
 * @param {Object} prediction - Raw prediction from Karan API
 * @returns {Object} Formatted prediction for UI
 */
export const formatPrediction = (prediction) => {
  return {
    symbol: prediction.symbol,
    action: prediction.action,
    confidence: prediction.confidence,
    expectedReturn: prediction.expected_return,
    currentPrice: prediction.current_price,
    predictedPrice: prediction.predicted_price,
    horizon: prediction.horizon,
    reason: prediction.reason,
    technicalIndicators: prediction.technical_indicators,
    riskAnalysis: prediction.risk_analysis,
    overfittingWarnings: prediction.overfitting_warnings || [],
    timestamp: prediction.timestamp,
  }
}

export default {
  predictStocks,
  analyzeStock,
  scanStocks,
  submitFeedback,
  trainRL,
  fetchStockData,
  healthCheck,
  getRateLimitStatus,
  getAPIInfo,
  formatPrediction,
}
