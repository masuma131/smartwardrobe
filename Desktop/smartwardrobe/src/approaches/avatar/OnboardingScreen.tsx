import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'
import BottomNav from './components/BottomNav'

export default function OnboardingScreen() {
  const navigate = useNavigate()

  const handleStart = () => {
    trackEvent('avatar', 'onboarding_complete', {})
    navigate('/avatar/context')
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom, #3B82F6, #1E3A8A)',
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '16px',
      position: 'relative'
    }}>
      {/* App Logo/Icon */}
      <div style={{ 
        width: '120px', 
        height: '120px', 
        background: 'white', 
        borderRadius: '30px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        fontSize: '64px',
        marginBottom: '32px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        👔
      </div>

      {/* App Name */}
      <h1 style={{ 
        fontSize: '36px', 
        fontWeight: 'bold', 
        color: 'white', 
        marginBottom: '12px', 
        textAlign: 'center' 
      }}>
        StylePick
      </h1>

      {/* Tagline */}
      <p style={{ 
        fontSize: '18px', 
        color: '#BFDBFE', 
        marginBottom: '48px', 
        textAlign: 'center', 
        maxWidth: '300px'
      }}>
        Your personal outfit assistant
      </p>

      {/* CTA Button */}
      <button
        onClick={handleStart}
        style={{
          background: 'white',
          color: '#1E3A8A',
          padding: '18px 48px',
          borderRadius: '12px',
          fontSize: '18px',
          fontWeight: 'bold',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          marginBottom: '16px'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        What Should I Wear Today? ✨
      </button>

      {/* Skip/Browse link */}
      <button
        onClick={handleStart}
        style={{
          background: 'transparent',
          color: '#BFDBFE',
          border: 'none',
          fontSize: '14px',
          cursor: 'pointer',
          textDecoration: 'underline'
        }}
      >
        Browse my wardrobe
      </button>
     <BottomNav />
    </div>
  )
}