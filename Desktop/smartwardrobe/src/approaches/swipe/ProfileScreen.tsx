import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, ChevronUp, LogOut } from 'lucide-react'
import BottomNav from './components/BottomNav'

export default function ProfileScreen() {
  const navigate = useNavigate()
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  const stats = [
    { label: 'Swipes', value: '47', color: '#EC4899' },
    { label: 'Items', value: '25', color: '#BE185D' },
    { label: 'Saved', value: '8', color: '#F472B6' }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#FDF2F8', paddingBottom: '80px' }}>
      {/* Compact Header with Stats */}
      <div style={{
        background: 'linear-gradient(135deg, #EC4899, #BE185D)',
        padding: '32px 16px',
        color: 'white'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            margin: '0 auto 16px',
            border: '4px solid rgba(255,255,255,0.3)'
          }}>
            👤
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
            Sarah Johnson
          </h2>
          <p style={{ fontSize: '14px', opacity: 0.9 }}>
            sarah.j@email.com
          </p>
        </div>

        {/* Inline Stats */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          background: 'rgba(255,255,255,0.2)',
          borderRadius: '16px',
          padding: '16px'
        }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
                {stat.value}
              </p>
              <p style={{ fontSize: '12px', opacity: 0.9 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Accordion Sections */}
      <div style={{ padding: '16px' }}>
        {/* Account Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          marginBottom: '12px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(236, 72, 153, 0.1)'
        }}>
          <button
            onClick={() => toggleSection('account')}
            style={{
              width: '100%',
              padding: '20px',
              background: 'transparent',
              border: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: '700', color: '#BE185D' }}>
              👤 Account Settings
            </span>
            {expandedSection === 'account' ? <ChevronUp color="#EC4899" /> : <ChevronDown color="#EC4899" />}
          </button>
          {expandedSection === 'account' && (
            <div style={{ padding: '0 20px 20px', borderTop: '1px solid #FDF2F8' }}>
              <button style={{
                width: '100%',
                padding: '12px',
                background: '#FDF2F8',
                border: 'none',
                borderRadius: '12px',
                color: '#BE185D',
                fontWeight: '600',
                marginTop: '12px',
                cursor: 'pointer',
                textAlign: 'left'
              }}>
                Edit Profile
              </button>
              <button style={{
                width: '100%',
                padding: '12px',
                background: '#FDF2F8',
                border: 'none',
                borderRadius: '12px',
                color: '#BE185D',
                fontWeight: '600',
                marginTop: '8px',
                cursor: 'pointer',
                textAlign: 'left'
              }}>
                Change Password
              </button>
            </div>
          )}
        </div>

        {/* Preferences Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          marginBottom: '12px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(236, 72, 153, 0.1)'
        }}>
          <button
            onClick={() => toggleSection('preferences')}
            style={{
              width: '100%',
              padding: '20px',
              background: 'transparent',
              border: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: '700', color: '#BE185D' }}>
              🎨 Style Preferences
            </span>
            {expandedSection === 'preferences' ? <ChevronUp color="#EC4899" /> : <ChevronDown color="#EC4899" />}
          </button>
          {expandedSection === 'preferences' && (
            <div style={{ padding: '0 20px 20px', borderTop: '1px solid #FDF2F8' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
                {['Trendy', 'Casual', 'Bold', 'Minimal', 'Chic'].map((pref) => (
                  <span
                    key={pref}
                    style={{
                      padding: '10px 16px',
                      background: '#FDF2F8',
                      color: '#EC4899',
                      borderRadius: '20px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}
                  >
                    {pref}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          marginBottom: '12px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(236, 72, 153, 0.1)'
        }}>
          <button
            onClick={() => toggleSection('notifications')}
            style={{
              width: '100%',
              padding: '20px',
              background: 'transparent',
              border: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: '700', color: '#BE185D' }}>
              🔔 Notifications
            </span>
            {expandedSection === 'notifications' ? <ChevronUp color="#EC4899" /> : <ChevronDown color="#EC4899" />}
          </button>
          {expandedSection === 'notifications' && (
            <div style={{ padding: '0 20px 20px', borderTop: '1px solid #FDF2F8' }}>
              <p style={{ fontSize: '14px', color: '#9CA3AF', marginTop: '12px' }}>
                Manage your notification preferences
              </p>
            </div>
          )}
        </div>

        {/* Help Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          marginBottom: '24px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(236, 72, 153, 0.1)'
        }}>
          <button
            onClick={() => toggleSection('help')}
            style={{
              width: '100%',
              padding: '20px',
              background: 'transparent',
              border: 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: '700', color: '#BE185D' }}>
              ❓ Help & Support
            </span>
            {expandedSection === 'help' ? <ChevronUp color="#EC4899" /> : <ChevronDown color="#EC4899" />}
          </button>
          {expandedSection === 'help' && (
            <div style={{ padding: '0 20px 20px', borderTop: '1px solid #FDF2F8' }}>
              <p style={{ fontSize: '14px', color: '#9CA3AF', marginTop: '12px' }}>
                Get help with SwipeStyle
              </p>
            </div>
          )}
        </div>

        {/* Logout Button */}
        <button
          onClick={() => navigate('/')}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            padding: '18px',
            background: 'white',
            border: '3px solid #EF4444',
            borderRadius: '16px',
            color: '#EF4444',
            fontSize: '18px',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)'
          }}
        >
          <LogOut size={24} />
          Logout
        </button>

        <p style={{
          textAlign: 'center',
          fontSize: '12px',
          color: '#D1D5DB',
          marginTop: '24px'
        }}>
          Version 1.0.0
        </p>
      </div>
      <BottomNav />
    </div>
  )
}