/**
 * Karan Backend Client
 * Handles all communication with the Karan ML prediction system
 * 
 * API Endpoint: http://localhost:8000 (configurable via env)
 */

import axios from 'axios'

const KARAN_API_BASE_URL = import.meta.env.VITE_KARAN_API_URL || 'http://localhost:8000'

// Create axios instance for Karan API
const karanClient = axios.create({
  baseURL: KARAN_API_BASE_URL,
  timeout: 120000, // 2 minutes for model training
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
karanClient.interceptors.request.use(
  (config) => {
    console.log(`[Karan] ${config.method.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('[Karan] Request error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor
karanClient.interceptors.response.use(
  (response) => {
    console.log(`[Karan] Response: ${response.status}`)
    return response
  },
  (error) => {
    if (error.response) {
      console.error(`[Karan] Error ${error.response.status}:`, error.response.data)
    } else if (error.request) {
      console.error('[Karan] No response received:', error.request)
    } else {
      console.error('[Karan] Error:', error.message)
    }
    return Promise.reject(error)
  }
)

/**
 * Health Check - Verify Karan API is running
 */
export const checkKaranHealth = async () => {
  try {
    const response = await karanClient.get('/health')
    return { ok: true, data: response.data }
  } catch (error) {
    return {
      ok: false,
      error: error.message || 'Karan API unreachable',
    }
  }
}

/**
 * Get Predictions from Karan
 * 
 * @param {Array<string>} symbols - Stock symbols (e.g., ["RPOWER.NS", "TCS.NS"])
 * @param {string} horizon - "intraday" (1 day), "short" (5 days), or "long" (30 days)
 * @param {string} riskProfile - "conservative", "moderate", or "aggressive"
 * @returns {Promise<Object>} Prediction result with action, confidence, reasoning
 */
export const getPredictions = async (symbols, horizon = 'intraday', riskProfile = 'moderate') => {
  try {
    const response = await karanClient.post('/predict', {
      symbols: Array.isArray(symbols) ? symbols : [symbols],
      horizon,
      risk_profile: riskProfile,
    })

    // Transform response into standardized format
    const predictions = Array.isArray(response.data) ? response.data : [response.data]
    
    return {
      success: true,
      data: predictions.map((pred) => ({
        symbol: pred.symbol,
        action: pred.action, // BUY, SELL, HOLD
        confidence: pred.confidence,
        expectedReturn: pred.expected_return,
        reason: pred.reason,
        technicalSummary: pred.technical_summary,
        riskAnalysis: pred.risk_analysis,
        timestamp: new Date().toISOString(),
      })),
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.detail || error.message || 'Failed to fetch predictions',
    }
  }
}

/**
 * Fetch and Cache Stock Data
 * 
 * @param {Array<string>} symbols - Stock symbols
 * @param {string} period - "1y", "2y", "5y", etc.
 * @param {boolean} includeFeatures - Whether to calculate technical indicators
 */
export const fetchStockData = async (symbols, period = '2y', includeFeatures = true) => {
  try {
    const response = await karanClient.post('/fetch_data', {
      symbols: Array.isArray(symbols) ? symbols : [symbols],
      period,
      include_features: includeFeatures,
    })

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.detail || error.message || 'Failed to fetch stock data',
    }
  }
}

/**
 * Train ML Models
 * 
 * @param {Array<string>} symbols - Stock symbols
 * @param {string} horizon - "intraday", "short", or "long"
 * @param {boolean} forceRetrain - Force retraining even if models exist
 */
export const trainMLModels = async (symbols, horizon = 'intraday', forceRetrain = false) => {
  try {
    const response = await karanClient.post('/train_ml', {
      symbols: Array.isArray(symbols) ? symbols : [symbols],
      horizon,
      force_retrain: forceRetrain,
    })

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.detail || error.message || 'Failed to train ML models',
    }
  }
}

/**
 * Train Reinforcement Learning Agent
 * 
 * @param {string} symbol - Stock symbol
 * @param {string} horizon - "intraday", "short", or "long"
 * @param {number} episodes - Number of training episodes
 */
export const trainRLAgent = async (symbol, horizon = 'intraday', episodes = 100) => {
  try {
    const response = await karanClient.post('/train_rl', {
      symbol,
      horizon,
      n_episodes: episodes,
    })

    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.detail || error.message || 'Failed to train RL agent',
    }
  }
}

/**
 * Get Technical Indicators for a Symbol
 * 
 * @param {string} symbol - Stock symbol
 * @returns {Promise<Object>} Technical indicators (RSI, MACD, etc.)
 */
export const getTechnicalIndicators = async (symbol) => {
  try {
    const response = await karanClient.get(`/technical-indicators/${symbol}`)
    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.detail || error.message,
    }
  }
}

/**
 * Get Model Performance Metrics
 * 
 * @param {string} symbol - Stock symbol
 * @param {string} horizon - Prediction horizon
 */
export const getModelMetrics = async (symbol, horizon = 'intraday') => {
  try {
    const response = await karanClient.get(`/model-metrics/${symbol}/${horizon}`)
    return {
      success: true,
      data: response.data,
    }
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.detail || error.message,
    }
  }
}

/**
 * Batch Prediction for Multiple Symbols
 * 
 * @param {Array<string>} symbols - List of stock symbols
 * @param {string} horizon - Prediction horizon
 * @param {string} riskProfile - Risk profile
 */
export const batchPredict = async (symbols, horizon = 'intraday', riskProfile = 'moderate') => {
  try {
    const predictions = await Promise.all(
      symbols.map((symbol) => getPredictions(symbol, horizon, riskProfile))
    )

    return {
      success: true,
      data: predictions.flatMap((p) => (p.success ? p.data : [])),
      errors: predictions.filter((p) => !p.success),
    }
  } catch (error) {
    return {
      success: false,
      error: error.message,
    }
  }
}

export const KaranClient = {
  checkHealth: checkKaranHealth,
  getPredictions,
  fetchData: fetchStockData,
  trainML: trainMLModels,
  trainRL: trainRLAgent,
  getTechnicalIndicators,
  getModelMetrics,
  batchPredict,
}

export default KaranClient
