import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../lib/analytics'

export default function OnboardingScreen() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    trackEvent('avatar', 'login_complete', {})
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
        👔
      </div>

      {/* App Name */}
      <h1 style={{ 
        fontSize: '32px', 
        fontWeight: 'bold', 
        color: 'white', 
        marginBottom: '8px', 
        textAlign: 'center' 
      }}>
        Welcome to StylePick
      </h1>

      {/* Subtitle */}
      <p style={{ 
        fontSize: '16px', 
        color: '#BFDBFE', 
        marginBottom: '40px', 
        textAlign: 'center', 
        maxWidth: '300px'
      }}>
        Your personal outfit assistant
      </p>

      {/* Login Form */}
      <form 
        onSubmit={handleLogin}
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
          color: '#1E3A8A', 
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            onFocus={(e) => e.currentTarget.style.borderColor = '#3B82F6'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            onFocus={(e) => e.currentTarget.style.borderColor = '#3B82F6'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#E2E8F0'}
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            background: '#3B82F6',
            color: 'white',
            padding: '14px',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '16px'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#2563EB'}
          onMouseOut={(e) => e.currentTarget.style.background = '#3B82F6'}
        >
          Sign In
        </button>

        {/* Forgot Password */}
        <div style={{ textAlign: 'center' }}>
          <button
            type="button"
            style={{
              background: 'transparent',
              color: '#3B82F6',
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
        color: '#BFDBFE', 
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
          onClick={handleLogin}
        >
          Sign Up
        </button>
      </p>
    </div>
  )
}