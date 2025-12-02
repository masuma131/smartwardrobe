import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'

export default function OnboardingScreen() {
  const navigate = useNavigate()

  const handleStart = () => {
    trackEvent('swipe', 'onboarding_complete', {})
    navigate('/swipe/outfits')
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom, #EC4899, #BE185D)',
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '16px'
    }}>
      {/* App Logo */}
      <div style={{ 
        width: '100px', 
        height: '100px', 
        background: 'white', 
        borderRadius: '25px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        fontSize: '56px',
        marginBottom: '24px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
      }}>
        👆
      </div>

      {/* App Name */}
      <h1 style={{ 
        fontSize: '32px', 
        fontWeight: 'bold', 
        color: 'white', 
        marginBottom: '8px', 
        textAlign: 'center' 
      }}>
        Welcome to SwipeStyle
      </h1>

      {/* Subtitle */}
      <p style={{ 
        fontSize: '16px', 
        color: '#FBCFE8', 
        marginBottom: '40px', 
        textAlign: 'center', 
        maxWidth: '300px'
      }}>
        Swipe through outfits and find your perfect match
      </p>

      {/* Login Form */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleStart(); }}
        style={{ 
          width: '100%', 
          maxWidth: '400px',
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
        }}
      >
        <h2 style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#BE185D', 
          marginBottom: '24px',
          textAlign: 'center'
        }}>
          Sign In
        </h2>

        {/* Email Input */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '14px', 
            fontWeight: '600', 
            color: '#475569', 
            marginBottom: '8px' 
          }}>
            Email
          </label>
          <input
            type="email"
            placeholder="your@email.com"
            required
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              fontSize: '16px',
              outline: 'none'
            }}
          />
        </div>

        {/* Password Input */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ 
            display: 'block', 
            fontSize: '14px', 
            fontWeight: '600', 
            color: '#475569', 
            marginBottom: '8px' 
          }}>
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            required
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              fontSize: '16px',
              outline: 'none'
            }}
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            background: '#EC4899',
            color: 'white',
            padding: '14px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '16px'
          }}
        >
          Sign In
        </button>

        {/* Forgot Password */}
        <div style={{ textAlign: 'center' }}>
          <button
            type="button"
            style={{
              background: 'transparent',
              color: '#EC4899',
              border: 'none',
              fontSize: '14px',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            Forgot password?
          </button>
        </div>
      </form>

      {/* Sign Up Link */}
      <p style={{ 
        marginTop: '24px', 
        color: '#FBCFE8', 
        fontSize: '14px' 
      }}>
        Don't have an account?{' '}
        <button
          style={{
            background: 'transparent',
            color: 'white',
            border: 'none',
            fontSize: '14px',
            fontWeight: 'bold',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
          onClick={handleStart}
        >
          Sign Up
        </button>
      </p>
    </div>
  )
}