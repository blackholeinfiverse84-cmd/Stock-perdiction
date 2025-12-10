/**
 * Karan ML Health Monitor Hook
 * Monitors the health of Karan ML service and provides status to components
 */

import { useState, useEffect, useCallback } from 'react'
import { healthCheck } from '../services/karanAPI'

export const useKaranHealth = (checkInterval = 60000) => {
  const [health, setHealth] = useState({
    status: 'unknown',
    isHealthy: false,
    lastCheck: null,
    metrics: null,
    error: null,
  })

  const checkHealth = useCallback(async () => {
    try {
      const result = await healthCheck()
      
      setHealth({
        status: result.status,
        isHealthy: result.status === 'healthy',
        lastCheck: new Date(),
        metrics: result.system || null,
        error: null,
      })
    } catch (error) {
      setHealth({
        status: 'offline',
        isHealthy: false,
        lastCheck: new Date(),
        metrics: null,
        error: null,
      })
    }
  }, [])

  useEffect(() => {
    // Check immediately on mount
    checkHealth()

    // Set up interval for periodic checks
    const interval = setInterval(checkHealth, checkInterval)

    return () => clearInterval(interval)
  }, [checkHealth, checkInterval])

  return { health, checkHealth }
}

export default useKaranHealth
