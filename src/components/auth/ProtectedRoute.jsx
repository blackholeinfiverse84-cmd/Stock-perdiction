import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth()
  const [debug, setDebug] = useState('')

  useEffect(() => {
    console.log('ProtectedRoute - Auth State:', { isAuthenticated, loading, user })
    setDebug(`Auth: ${isAuthenticated}, Loading: ${loading}, User: ${user?.username || 'none'}`)
  }, [isAuthenticated, loading, user])

  if (loading) {
    console.warn('⚠️ ProtectedRoute: Still loading. isAuthenticated:', isAuthenticated, 'user:', user)
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        backgroundColor: '#0a0a0a',
        width: '100%',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div className="spinner"></div>
        <p style={{ color: '#fff' }}>Checking authentication...</p>
        <p style={{ color: '#888', fontSize: '12px' }}>{debug}</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    console.warn('Not authenticated, redirecting to login')
    return <Navigate to="/login" replace />
  }

  console.log('Authenticated, rendering children')
  return children
}

export default ProtectedRoute

