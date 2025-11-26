import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'
import type { OutfitContext } from '../../lib/types'
import './swipe.css'

export default function ContextScreen() {
  const navigate = useNavigate()
  const [context, setContext] = useState<OutfitContext>({
    weather: 'sunny',
    occasion: 'casual'
  })
  const [mood, setMood] = useState('')

  const weathers = ['sunny', 'rainy', 'cold', 'hot'] as const
  const occasions = ['casual', 'formal', 'athletic', 'party'] as const
  const moods = ['comfortable', 'bold', 'professional']

  const weatherEmojis = { sunny: '☀️', rainy: '🌧️', cold: '❄️', hot: '🔥' }
  const occasionEmojis = { casual: '👕', formal: '🎩', athletic: '🏃', party: '🎉' }

  const handleGenerate = () => {
    const fullContext: OutfitContext = {
      ...context,
      mood: mood || undefined
    }

    // Track context selection
    trackEvent('swipe', 'context_selected', {
      weather: context.weather,
      occasion: context.occasion,
      mood: mood || 'none',
      timestamp: Date.now()
    })

    // Store context for outfit generation
    sessionStorage.setItem('outfit_context', JSON.stringify(fullContext))

    navigate('/swipe/outfits')
  }

  return (
    <div className="swipe-container">
      <div className="swipe-content" style={{ minHeight: '100vh' }}>
        <div className="swipe-card">
          {/* Header */}
          <div className="swipe-header">
            <h1 className="swipe-title">What's Your Scenario?</h1>
            <p className="swipe-subtitle">Choose the context for your outfit</p>
          </div>

          {/* Body */}
          <div className="swipe-body">
            {/* Weather Selection */}
            <div className="swipe-selector-group">
              <div className="swipe-selector-title">☀️ Weather</div>
              <div className="swipe-selector-grid">
                {weathers.map(weather => (
                  <button
                    key={weather}
                    onClick={() => setContext({ ...context, weather })}
                    className={`swipe-selector-btn ${context.weather === weather ? 'active' : ''}`}
                  >
                    <span className="swipe-selector-emoji">{weatherEmojis[weather]}</span>
                    <span className="swipe-selector-label capitalize">{weather}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion Selection */}
            <div className="swipe-selector-group">
              <div className="swipe-selector-title">📍 Occasion</div>
              <div className="swipe-selector-grid">
                {occasions.map(occasion => (
                  <button
                    key={occasion}
                    onClick={() => setContext({ ...context, occasion })}
                    className={`swipe-selector-btn ${context.occasion === occasion ? 'active' : ''}`}
                  >
                    <span className="swipe-selector-emoji">{occasionEmojis[occasion]}</span>
                    <span className="swipe-selector-label capitalize">{occasion}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mood Selection (Optional) */}
            <div className="swipe-selector-group">
              <div className="swipe-selector-title">✨ Mood/Style <span style={{ fontSize: '12px', color: '#94a3b8' }}>(optional)</span></div>
              <div className="swipe-selector-grid">
                {moods.map(moodOption => (
                  <button
                    key={moodOption}
                    onClick={() => setMood(mood === moodOption ? '' : moodOption)}
                    className={`swipe-selector-btn ${mood === moodOption ? 'active' : ''}`}
                  >
                    <span className="swipe-selector-label capitalize">{moodOption}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div style={{
              background: 'rgba(102, 126, 234, 0.08)',
              border: '1px solid rgba(102, 126, 234, 0.15)',
              borderRadius: '12px',
              padding: '16px',
              fontSize: '15px',
              color: '#475569',
              lineHeight: '1.6'
            }}>
              📋 <strong>Your scenario:</strong> {context.weather} weather, {context.occasion} occasion
              {mood && `, ${mood} vibe`}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              className="swipe-button"
            >
              Generate Outfits
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
