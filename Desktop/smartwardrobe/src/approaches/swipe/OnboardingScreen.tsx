import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'
import './swipe.css'

export default function OnboardingScreen() {
  const [participantId, setParticipantId] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleStart = () => {
    if (!participantId.trim()) {
      setError('Please enter a participant ID')
      return
    }

    // Track onboarding completion
    trackEvent('swipe', 'onboarding_complete', {
      participantId,
      timestamp: Date.now()
    })

    // Store participant ID in session storage
    sessionStorage.setItem('participantId', participantId)
    sessionStorage.setItem('swipe_task_start', Date.now().toString())

    navigate('/swipe/context')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleStart()
    }
  }

  return (
    <div className="swipe-container">
      <div className="swipe-content" style={{ minHeight: '100vh' }}>
        <div className="swipe-card">
          {/* Header */}
          <div className="swipe-header">
            <h1 className="swipe-title">SmartWardrobe</h1>
            <p className="swipe-subtitle">Swipe-Based Outfit Builder</p>
          </div>

          {/* Body */}
          <div className="swipe-body">
            {/* Welcome Message */}
            <div className="swipe-welcome">
              <p style={{ fontWeight: '600', color: '#1e293b', marginBottom: '12px' }}>
                👋 Welcome to the Swipe Approach!
              </p>
              <p>
                You have 25 clothing items pre-loaded in your wardrobe. Swipe through outfit suggestions to find the perfect look.
              </p>
              <ul className="swipe-list">
                <li>
                  <span>👆</span>
                  <span>Swipe left/right to like or pass</span>
                </li>
                <li>
                  <span>🔍</span>
                  <span>Tap cards to inspect details</span>
                </li>
                <li>
                  <span>⚡</span>
                  <span>We track your interactions</span>
                </li>
              </ul>
            </div>

            {/* Input Section */}
            <div>
              <label htmlFor="participantId" className="swipe-label">
                Participant ID
              </label>
              <input
                id="participantId"
                type="text"
                placeholder="e.g., P01, P02"
                value={participantId}
                onChange={(e) => {
                  setParticipantId(e.target.value)
                  setError('')
                }}
                onKeyPress={handleKeyPress}
                className="swipe-input"
                maxLength={10}
              />
              {error && (
                <div className="swipe-error">{error}</div>
              )}
            </div>

            {/* Action Button */}
            <button
              onClick={handleStart}
              className="swipe-button"
            >
              Start Task
            </button>

            {/* Estimate */}
            <p className="swipe-estimate">
              ⏱️ Estimated time: ~2-3 minutes
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
