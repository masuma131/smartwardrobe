import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AvatarApproach from './approaches/avatar'
import SwipeApproach from './approaches/swipe'
import CapsuleApproach from './approaches/capsule'
import './App.css'

function LandingPage() {
  const approaches = [
    {
      name: 'Avatar Try-On',
      path: '/avatar/onboarding',
      description: 'Visualize outfits on a personalized digital avatar',
      icon: '👤',
      status: 'complete'
    },
    {
      name: 'Swipe-Based',
      path: '/swipe/onboarding',
      description: 'Browse outfits with intuitive swipe gestures',
      icon: '👆',
      status: 'complete'
    },
    {
      name: 'Capsule Builder',
      path: '/capsule',
      description: 'Create versatile outfit combinations from curated sets',
      icon: '🎒',
      status: 'coming-soon'
    }
  ]

  return (
    <div className="landing-page">
      <div className="landing-container">
        {/* Header */}
        <div className="landing-header">
          <h1 className="landing-title">
            SmartWardrobe
          </h1>
          <p className="landing-subtitle">
            Interactive Outfit Recommendation Research Study
          </p>
          <p className="landing-description">
            Compare three different approaches to outfit selection
          </p>
        </div>

        {/* Approach Cards */}
        <div className="approaches-grid">
          {approaches.map((approach) => (
            <Link
              key={approach.path}
              to={approach.path}
              className={`approach-card ${approach.status === 'coming-soon' ? 'coming-soon' : ''}`}
              onClick={(e) => approach.status === 'coming-soon' && e.preventDefault()}
            >
              <div className="card-header">
                <div className="card-icon">{approach.icon}</div>
                <h2 className="card-title">
                  {approach.name}
                </h2>
                {approach.status === 'coming-soon' && (
                  <span className="card-badge">
                    Coming Soon
                  </span>
                )}
              </div>
              <div className="card-body">
                <p className="card-description">
                  {approach.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Info Section */}
        <div className="info-section">
          <h3 className="info-title">
            📋 About This Study
          </h3>
          <div className="info-grid">
            <div className="info-box">
              <h4>🎯 Purpose</h4>
              <p>
                We're testing three different user interface approaches for outfit recommendation. Each approach uses the same outfit engine but presents the selection experience differently.
              </p>
            </div>
            <div className="info-box">
              <h4>✨ Your Task</h4>
              <p>
                Select one approach, complete the outfit selection task, and provide feedback. We'll measure completion time, interactions, and user preferences across approaches.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="landing-footer">
          <p>BTH745 Project • Group 1 • 2025</p>
          <p>Masuma Begum, Rajini Deshika, Mary-Anne Ibeh, Daniel Cheng, Aliasgher Virani</p>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Avatar Approach */}
        <Route path="/avatar/*" element={<AvatarApproach />} />
        
        {/* Swipe Approach */}
        <Route path="/swipe/*" element={<SwipeApproach />} />

        {/* Capsule Approach */}
        <Route path="/capsule/*" element={<CapsuleApproach />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App