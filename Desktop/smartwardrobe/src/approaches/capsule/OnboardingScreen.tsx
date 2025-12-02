import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'

export default function OnboardingScreen() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleStart = () => {
    trackEvent('capsule', 'onboarding_complete', {})
    navigate('/capsule/builder')
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '32px',
        padding: '48px 32px',
        maxWidth: '400px',
        width: '100%',
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontSize: '72px', marginBottom: '16px' }}>📦</div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#059669', marginBottom: '12px' }}>
            Capsule Builder
          </h1>
          <p style={{ fontSize: '15px', color: '#6B7280', lineHeight: '1.6' }}>
            Create your perfect minimal wardrobe with essential, versatile pieces
          </p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '13px', 
            fontWeight: '600', 
            color: '#374151',
            marginBottom: '8px' 
          }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: '12px',
              border: '2px solid #E5E7EB',
              fontSize: '15px',
              outline: 'none',
              transition: 'border 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#10B981'}
            onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
          />
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '13px', 
            fontWeight: '600', 
            color: '#374151',
            marginBottom: '8px' 
          }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: '12px',
              border: '2px solid #E5E7EB',
              fontSize: '15px',
              outline: 'none',
              transition: 'border 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#10B981'}
            onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
          />
        </div>

        <button
          onClick={handleStart}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #10B981, #059669)',
            color: 'white',
            padding: '16px',
            borderRadius: '12px',
            border: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
            marginBottom: '20px'
          }}
        >
          Start Building Capsule
        </button>

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#6B7280' }}>
          New here? <span style={{ color: '#10B981', fontWeight: '600', cursor: 'pointer' }}>Create account</span>
        </p>
      </div>
    </div>
  )
}