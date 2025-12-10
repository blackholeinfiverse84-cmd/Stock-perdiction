import React, { useState } from 'react'
import Card from '../common/Card'
import Button from '../common/Button'
import { submitFeedback } from '../../services/karanAPI'
import { useToast } from '../../contexts/ToastContext'

/**
 * FeedbackCollector Component
 * Allows users to provide feedback on Karan ML predictions for RL learning
 */
const FeedbackCollector = ({ prediction }) => {
  const [submitting, setSubmitting] = useState(false)
  const [feedbackGiven, setFeedbackGiven] = useState(false)
  const [actualReturn, setActualReturn] = useState('')
  const { addToast } = useToast()

  if (!prediction || !prediction.karanEnhanced) {
    return null
  }

  const handleFeedback = async (isCorrect) => {
    setSubmitting(true)
    
    try {
      const result = await submitFeedback(
        prediction.symbol,
        prediction.action,
        isCorrect ? 'correct' : 'incorrect',
        actualReturn ? parseFloat(actualReturn) : null
      )

      if (result.status === 'success') {
        setFeedbackGiven(true)
        addToast({
          title: 'Feedback Submitted',
          message: 'Thank you! Karan ML is learning from your input.',
          variant: 'success',
        })
      }
    } catch (error) {
      console.error('Feedback submission error:', error)
      addToast({
        title: 'Feedback Failed',
        message: 'Unable to submit feedback. Please try again.',
        variant: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (feedbackGiven) {
    return (
      <Card className="feedback-collector">
        <div style={{ 
          textAlign: 'center', 
          padding: '20px',
          color: '#4ade80'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>✓</div>
          <div style={{ fontSize: '1rem', fontWeight: '600' }}>
            Feedback Received
          </div>
          <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '8px' }}>
            Karan ML will use this to improve future predictions
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card 
      title="Rate This Prediction" 
      subtitle={`How did Karan ML perform on ${prediction.symbol}?`}
      className="feedback-collector"
    >
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '15px',
        padding: '10px 0'
      }}>
        <div style={{
          padding: '12px',
          backgroundColor: '#1a1a1a',
          borderRadius: '8px',
          border: '1px solid #333'
        }}>
          <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '8px' }}>
            Predicted Action
          </div>
          <div style={{ 
            fontSize: '1.1rem', 
            fontWeight: '600',
            color: prediction.action === 'LONG' ? '#4ade80' : prediction.action === 'SHORT' ? '#ef4444' : '#888'
          }}>
            {prediction.action} {prediction.symbol}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px' }}>
            Confidence: {(prediction.confidence || 0).toFixed(1)}%
          </div>
        </div>

        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '0.85rem', 
            color: '#888',
            marginBottom: '8px'
          }}>
            Actual Return (optional)
          </label>
          <input
            type="number"
            step="0.01"
            placeholder="e.g., 2.5 for +2.5%"
            value={actualReturn}
            onChange={(e) => setActualReturn(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#1a1a1a',
              border: '1px solid #333',
              borderRadius: '6px',
              color: '#fff',
              fontSize: '0.9rem'
            }}
          />
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '10px',
          marginTop: '10px'
        }}>
          <Button
            variant="success"
            size="md"
            onClick={() => handleFeedback(true)}
            disabled={submitting}
            style={{ width: '100%' }}
          >
            {submitting ? 'Submitting...' : '✓ Correct'}
          </Button>
          <Button
            variant="danger"
            size="md"
            onClick={() => handleFeedback(false)}
            disabled={submitting}
            style={{ width: '100%' }}
          >
            {submitting ? 'Submitting...' : '✗ Incorrect'}
          </Button>
        </div>

        <div style={{ 
          fontSize: '0.75rem', 
          color: '#666',
          textAlign: 'center',
          marginTop: '5px'
        }}>
          Your feedback helps Karan ML's reinforcement learning agent improve
        </div>
      </div>
    </Card>
  )
}

export default FeedbackCollector
