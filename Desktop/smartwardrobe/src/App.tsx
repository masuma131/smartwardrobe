import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Smartphone } from 'lucide-react'
import AvatarApproach from './approaches/avatar'
import SwipeApproach from './approaches/swipe'
import CapsuleApproach from './approaches/capsule'
import StatusBar from './components/StatusBar'

function LandingPage() {
  const approaches = [
    {
      name: 'Avatar Try-On',
      path: '/avatar/onboarding',
      description: 'Visualize outfits on a personalized digital avatar',
      color: '#3B82F6',
      icon: '👤',
      status: 'complete'
    },

    {
      name: 'Swipe-Based',
      path: '/swipe/onboarding',
      description: 'Browse outfits with intuitive swipe gestures',
      color: '#EC4899',
      icon: '👆',
      status: 'complete'
    },
    {
      name: 'Capsule Builder',
      path: '/capsule',
      description: 'Create versatile outfit combinations from curated sets',
      color: '#10B981',
      icon: '🎒',
      status: 'complete'
    }
  ]

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)', padding: '48px 16px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
            SmartWardrobe
          </h1>
          <p style={{ fontSize: '20px', color: '#4B5563', marginBottom: '8px' }}>
            Interactive Outfit Recommendation System
          </p>
          <p style={{ fontSize: '14px', color: '#6B7280' }}>
            Select an approach to begin testing
          </p>
        </div>

        {/* Approach Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '48px' }}>
          {approaches.map((approach) => (
            <Link
              key={approach.path}
              to={approach.path}
              style={{
                display: 'block',
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                textDecoration: 'none',
                transition: 'all 0.3s',
                opacity: approach.status === 'coming-soon' ? 0.6 : 1,
                pointerEvents: approach.status === 'coming-soon' ? 'none' : 'auto'
              }}
              onClick={(e) => approach.status === 'coming-soon' && e.preventDefault()}
            >
              <div style={{ background: approach.color, color: 'white', padding: '24px' }}>
                <div style={{ fontSize: '48px', marginBottom: '12px' }}>{approach.icon}</div>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px', color: 'white' }}>
                  {approach.name}
                </h2>
                {approach.status === 'coming-soon' && (
                  <span style={{ 
                    display: 'inline-block', 
                    background: 'rgba(255,255,255,0.2)', 
                    color: 'white', 
                    fontSize: '12px', 
                    padding: '4px 12px', 
                    borderRadius: '12px' 
                  }}>
                    Coming Soon
                  </span>
                )}
              </div>
              <div style={{ padding: '24px' }}>
                <p style={{ color: '#4B5563', fontSize: '14px', lineHeight: '1.6' }}>
                  {approach.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Section */}
        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '32px', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>
            About This Study
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            <div>
              <h4 style={{ fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Purpose</h4>
              <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '1.6' }}>
                We're testing different user interface approaches for outfit recommendation. 
                Each approach uses the same backend logic but presents information differently.
              </p>
            </div>
            <div>
              <h4 style={{ fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Your Task</h4>
              <p style={{ fontSize: '14px', color: '#4B5563', lineHeight: '1.6' }}>
                Select an approach above, complete the outfit selection task, and provide feedback. 
                We'll measure completion time, interactions, and user preferences.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ textAlign: 'center', fontSize: '14px', color: '#6B7280' }}>
          <p>BTH745 Project • Group 1 • 2025</p>
          <p style={{ marginTop: '8px' }}>Masuma Begum, Rajini Deshika, Mary-Anne Ibeh, Daniel Cheng, Aliasgher Virani</p>
        </div>
      </div>
    </div>
  )
}

function MobileOnlyBlocker() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '48px 32px',
        maxWidth: '500px',
        textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 32px'
        }}>
          <Smartphone size={48} color="white" strokeWidth={2} />
        </div>

        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#1F2937',
          marginBottom: '16px'
        }}>
          Mobile View Required
        </h1>

        <p style={{
          fontSize: '16px',
          color: '#6B7280',
          lineHeight: '1.6',
          marginBottom: '32px'
        }}>
          This application is designed for mobile devices only. 
          Please resize your browser window or use mobile device emulation.
        </p>

        <div style={{
          background: '#F3F4F6',
          borderRadius: '16px',
          padding: '24px',
          textAlign: 'left'
        }}>
          <p style={{
            fontSize: '14px',
            fontWeight: '700',
            color: '#1F2937',
            marginBottom: '12px'
          }}>
            💡 To view on desktop:
          </p>
          <ol style={{
            fontSize: '14px',
            color: '#6B7280',
            lineHeight: '1.8',
            paddingLeft: '20px'
          }}>
            <li>Open Chrome DevTools (F12 or Cmd+Option+I)</li>
            <li>Click the device toggle button (Ctrl+Shift+M)</li>
            <li>Select a mobile device (iPhone, Galaxy, etc.)</li>
            <li>Refresh the page</li>
            <li>Make sure to zoom out if you see zoomed in screen</li>
          </ol>
        </div>

        <p style={{
          fontSize: '12px',
          color: '#9CA3AF',
          marginTop: '24px'
        }}>
          Max width: 768px required
        </p>
      </div>
    </div>
  )
}

function App() {
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    // Check on mount
    checkMobile()

    // Add resize listener
    window.addEventListener('resize', checkMobile)

    // Cleanup
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  if (!isMobile) {
    return <MobileOnlyBlocker />
  }

  return (
    <BrowserRouter>
      <StatusBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/avatar/*" element={<AvatarApproach />} />
        <Route path="/swipe/*" element={<SwipeApproach />} />
        <Route path="/capsule/*" element={<CapsuleApproach />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App