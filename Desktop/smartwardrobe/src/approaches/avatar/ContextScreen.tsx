import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'
import type { OutfitContext } from '../../lib/types'
import BottomNav from './components/BottomNav'

export default function ContextScreen() {
  const navigate = useNavigate()
  const [context, setContext] = useState<OutfitContext>({
    weather: 'sunny',
    occasion: 'casual'
  })

  const handleGenerate = () => {
    trackEvent('avatar', 'context_selected', { context })
    navigate('/avatar/outfits', { state: { context } })
  }

  const weatherOptions = [
    { value: 'sunny', icon: '☀️', label: 'Sunny' },
    { value: 'rainy', icon: '🌧️', label: 'Rainy' },
    { value: 'cold', icon: '❄️', label: 'Cold' },
    { value: 'hot', icon: '🔥', label: 'Hot' }
  ]

  const occasionOptions = [
    { value: 'casual', icon: '👕', label: 'Casual' },
    { value: 'formal', icon: '👔', label: 'Formal' },
    { value: 'athletic', icon: '⚽', label: 'Athletic' },
    { value: 'party', icon: '🎉', label: 'Party' }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#EFF6FF', padding: '16px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto', paddingTop: '32px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎨</div>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1E3A8A', marginBottom: '8px' }}>
            Set Your Context
          </h1>
          <p style={{ fontSize: '14px', color: '#64748B' }}>
            Choose weather and occasion to generate outfits
          </p>
        </div>

        {/* Weather Selection */}
        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '24px', 
          marginBottom: '16px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)' 
        }}>
          <label style={{ 
            display: 'block', 
            fontSize: '16px', 
            fontWeight: '600', 
            color: '#1E40AF', 
            marginBottom: '16px' 
          }}>
            Weather
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {weatherOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setContext({ ...context, weather: option.value as any })}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: context.weather === option.value ? '2px solid #3B82F6' : '2px solid #E2E8F0',
                  background: context.weather === option.value ? '#EFF6FF' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>{option.icon}</div>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '600', 
                  color: context.weather === option.value ? '#1E40AF' : '#64748B' 
                }}>
                  {option.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Occasion Selection */}
        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '24px', 
          marginBottom: '24px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)' 
        }}>
          <label style={{ 
            display: 'block', 
            fontSize: '16px', 
            fontWeight: '600', 
            color: '#1E40AF', 
            marginBottom: '16px' 
          }}>
            Occasion
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {occasionOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setContext({ ...context, occasion: option.value as any })}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: context.occasion === option.value ? '2px solid #3B82F6' : '2px solid #E2E8F0',
                  background: context.occasion === option.value ? '#EFF6FF' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>{option.icon}</div>
                <div style={{ 
                  fontSize: '14px', 
                  fontWeight: '600', 
                  color: context.occasion === option.value ? '#1E40AF' : '#64748B' 
                }}>
                  {option.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          style={{
            width: '100%',
            background: '#3B82F6',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '12px',
            fontSize: '18px',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(59, 130, 246, 0.3)'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#2563EB'}
          onMouseOut={(e) => e.currentTarget.style.background = '#3B82F6'}
        >
          Generate Outfits ✨
        </button>
      </div>
    <BottomNav />
    </div>
  )
}