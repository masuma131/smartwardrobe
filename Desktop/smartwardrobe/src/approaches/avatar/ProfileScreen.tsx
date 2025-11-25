import { useNavigate } from 'react-router-dom'
import { ArrowLeft, User, Settings, Bell, HelpCircle, LogOut, ChevronRight } from 'lucide-react'
import BottomNav from './components/BottomNav'

export default function ProfileScreen() {
  const navigate = useNavigate()

  const menuItems = [
    { icon: <User size={20} />, label: 'Edit Profile', action: () => {} },
    { icon: <Bell size={20} />, label: 'Notifications', action: () => {} },
    { icon: <Settings size={20} />, label: 'Settings', action: () => {} },
    { icon: <HelpCircle size={20} />, label: 'Help & Support', action: () => {} }
  ]

  const stats = [
    { label: 'Outfits', value: '12' },
    { label: 'Items', value: '25' },
    { label: 'Saved', value: '5' }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#EFF6FF', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(to bottom, #3B82F6, #1E3A8A)',
          padding: '16px',
          paddingBottom: '80px',
          position: 'relative'
        }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              padding: '8px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              marginBottom: '24px'
            }}
          >
            <ArrowLeft size={24} color="white" />
          </button>
        </div>

        {/* Profile Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          margin: '-60px 16px 24px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          {/* Avatar */}
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: '#DBEAFE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px',
            margin: '0 auto 16px'
          }}>
            👤
          </div>

          {/* Name */}
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#1E3A8A',
            textAlign: 'center',
            marginBottom: '8px'
          }}>
            Sarah Johnson
          </h2>

          {/* Email */}
          <p style={{
            fontSize: '14px',
            color: '#64748B',
            textAlign: 'center',
            marginBottom: '24px'
          }}>
            sarah.j@email.com
          </p>

          {/* Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            paddingTop: '16px',
            borderTop: '1px solid #E2E8F0'
          }}>
            {stats.map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <p style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#3B82F6',
                  marginBottom: '4px'
                }}>
                  {stat.value}
                </p>
                <p style={{
                  fontSize: '12px',
                  color: '#64748B'
                }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          margin: '0 16px 16px',
          overflow: 'hidden',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          {menuItems.map((item, index) => (
            <button
              key={item.label}
              onClick={item.action}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                padding: '16px',
                background: 'white',
                border: 'none',
                borderBottom: index < menuItems.length - 1 ? '1px solid #E2E8F0' : 'none',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <div style={{ color: '#3B82F6', marginRight: '16px' }}>
                {item.icon}
              </div>
              <span style={{
                flex: 1,
                fontSize: '16px',
                color: '#1E293B',
                fontWeight: '500'
              }}>
                {item.label}
              </span>
              <ChevronRight size={20} color="#CBD5E1" />
            </button>
          ))}
        </div>

        {/* Preferences */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          margin: '0 16px 16px',
          padding: '16px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: 'bold',
            color: '#1E3A8A',
            marginBottom: '16px'
          }}>
            Style Preferences
          </h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Casual', 'Formal', 'Minimalist', 'Trendy', 'Classic'].map((pref) => (
              <span
                key={pref}
                style={{
                  padding: '8px 16px',
                  background: '#EFF6FF',
                  color: '#3B82F6',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                {pref}
              </span>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => navigate('/')}
          style={{
            width: 'calc(100% - 32px)',
            margin: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '16px',
            background: 'white',
            border: '2px solid #EF4444',
            borderRadius: '12px',
            color: '#EF4444',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          <LogOut size={20} />
          Logout
        </button>

        {/* Version */}
        <p style={{
          textAlign: 'center',
          fontSize: '12px',
          color: '#94A3B8',
          marginTop: '24px'
        }}>
          Version 1.0.0
        </p>
      </div>

      <BottomNav />
    </div>
  )
}