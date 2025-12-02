import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'
import type { OutfitContext } from '../../lib/types'
import { ChevronRight } from 'lucide-react'
import BottomNav from './components/BottomNav'


export default function ContextScreen() {
  const navigate = useNavigate()
  const [step, setStep] = useState<'weather' | 'occasion'>('weather')
  const [context, setContext] = useState<OutfitContext>({
    weather: 'sunny',
    occasion: 'casual'
  })

  const weatherOptions = [
    { value: 'sunny', icon: '☀️', label: 'Sunny', desc: 'Clear and bright' },
    { value: 'rainy', icon: '🌧️', label: 'Rainy', desc: 'Wet weather' },
    { value: 'cold', icon: '❄️', label: 'Cold', desc: 'Bundle up' },
    { value: 'hot', icon: '🔥', label: 'Hot', desc: 'Stay cool' }
  ]

  const occasionOptions = [
    { value: 'casual', icon: '👕', label: 'Casual', desc: 'Everyday comfort' },
    { value: 'formal', icon: '👔', label: 'Formal', desc: 'Professional look' },
    { value: 'athletic', icon: '⚽', label: 'Athletic', desc: 'Active wear' },
    { value: 'party', icon: '🎉', label: 'Party', desc: 'Night out' }
  ]

  const handleWeatherSelect = (weather: string) => {
    setContext({ ...context, weather: weather as any })
    setTimeout(() => setStep('occasion'), 300)
  }

  const handleOccasionSelect = (occasion: string) => {
    const finalContext = { ...context, occasion: occasion as any }
    trackEvent('swipe', 'context_selected', { context: finalContext })
    navigate('/swipe/outfits', { state: { context: finalContext } })
  }

  const currentOptions = step === 'weather' ? weatherOptions : occasionOptions
  const handleSelect = step === 'weather' ? handleWeatherSelect : handleOccasionSelect

  return (
    <div style={{ minHeight: '100vh', background: '#FDF2F8', padding: '16px', paddingBottom: '32px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto', paddingTop: '32px' }}>
        {/* Progress */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <div style={{ 
              flex: 1, 
              height: '4px', 
              background: step === 'weather' ? '#EC4899' : '#E879F9',
              borderRadius: '2px' 
            }} />
            <div style={{ 
              flex: 1, 
              height: '4px', 
              background: step === 'occasion' ? '#EC4899' : '#F3E8FF',
              borderRadius: '2px' 
            }} />
          </div>
          <p style={{ fontSize: '12px', color: '#9CA3AF', textAlign: 'center' }}>
            Step {step === 'weather' ? '1' : '2'} of 2
          </p>
        </div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#BE185D', marginBottom: '8px' }}>
            {step === 'weather' ? 'Select Weather' : 'Select Occasion'}
          </h1>
          <p style={{ fontSize: '14px', color: '#9CA3AF' }}>
            {step === 'weather' ? 'What\'s the weather like?' : 'What\'s the occasion?'}
          </p>
        </div>

        {/* Swipe Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {currentOptions.map((option, index) => (
            <button
              key={option.value}
              onClick={() => handleSelect(option.value)}
              style={{
                background: 'white',
                borderRadius: '20px',
                padding: '24px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(236, 72, 153, 0.15)',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                transition: 'all 0.2s',
                animation: `slideIn 0.3s ease-out ${index * 0.1}s both`
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateX(8px)'
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(236, 72, 153, 0.25)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateX(0)'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(236, 72, 153, 0.15)'
              }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: '#FDF2F8',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px'
              }}>
                {option.icon}
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#BE185D', marginBottom: '4px' }}>
                  {option.label}
                </h3>
                <p style={{ fontSize: '14px', color: '#9CA3AF' }}>
                  {option.desc}
                </p>
              </div>
              <ChevronRight size={24} color="#EC4899" />
            </button>
          ))}
        </div>

        {/* Back button for occasion step */}
        {step === 'occasion' && (
          <button
            onClick={() => setStep('weather')}
            style={{
              marginTop: '24px',
              width: '100%',
              background: 'transparent',
              color: '#EC4899',
              border: '2px solid #EC4899',
              padding: '12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            ← Back to Weather
          </button>
        )}
      </div>
      <BottomNav />
    </div>
  )
}