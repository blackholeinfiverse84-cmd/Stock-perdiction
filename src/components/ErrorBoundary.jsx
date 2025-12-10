import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { 
      hasError: false, 
      error: null,
      errorInfo: null 
    }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('❌ Error Boundary caught error:', error)
    console.error('Error Info:', errorInfo)
    this.setState({ errorInfo })
  }

  handleReset = () => {
    this.setState({ 
      hasError: false, 
      error: null,
      errorInfo: null 
    })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '40px',
          color: '#fff',
          backgroundColor: '#1a1a1a',
          borderRadius: '8px',
          margin: '20px',
          border: '2px solid #ff4444',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}>
          <h2 style={{ color: '#ff6666', marginTop: 0 }}>⚠️ Something Went Wrong</h2>
          
          <p>An unexpected error occurred. Here's the detail:</p>
          
          <details style={{
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            backgroundColor: '#000',
            padding: '15px',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '12px',
            color: '#0f0'
          }}>
            <summary style={{ cursor: 'pointer', color: '#ff9999', marginBottom: '10px' }}>
              Error Details (Click to expand)
            </summary>
            {this.state.error?.toString()}
            {this.state.errorInfo && (
              <>
                {'\n\n'}Component Stack:{'\n'}
                {this.state.errorInfo.componentStack}
              </>
            )}
          </details>

          <div style={{ marginTop: '20px' }}>
            <button
              onClick={this.handleReset}
              style={{
                padding: '12px 24px',
                fontSize: '16px',
                backgroundColor: '#007AFF',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#0051D5'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#007AFF'}
            >
              Try Again
            </button>
            
            <p style={{ fontSize: '12px', color: '#999', marginTop: '15px' }}>
              If this error persists, please check the console (F12) for more information.
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
