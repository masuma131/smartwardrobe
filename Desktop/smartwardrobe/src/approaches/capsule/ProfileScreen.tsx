import { useNavigate } from 'react-router-dom'
import { ArrowLeft, User, Bell, Lock, Palette, HelpCircle, LogOut, ChevronRight } from 'lucide-react'
import BottomNav from './components/BottomNav'

export default function ProfileScreen() {
  const navigate = useNavigate()

  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Edit Profile', color: '#10B981' },
        { icon: Lock, label: 'Change Password', color: '#10B981' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Palette, label: 'Style Preferences', color: '#8B5CF6', badge: 'New' },
        { icon: Bell, label: 'Notifications', color: '#F59E0B' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & Support', color: '#06B6D4' },
      ]
    }
  ]

  return (
    <div style={{ 
      height: '100vh',
      background: '#ECFDF5',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Profile Header */}
      <div style={{
        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
        padding: '24px 16px 40px',
        color: 'white',
        flexShrink: 0
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'rgba(255,255,255,0.2)',
            border: 'none',
            borderRadius: '12px',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          <ArrowLeft size={20} color="white" />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'rgba(255,255,255,0.2)',
            border: '3px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px'
          }}>
            👤
          </div>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '6px' }}>
              Jessica Smith
            </h1>
            <p style={{ fontSize: '14px', opacity: 0.9 }}>
              jessica@email.com
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        padding: '0 16px',
        marginTop: '-20px',
        marginBottom: '20px',
        flexShrink: 0
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
          }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10B981', marginBottom: '4px' }}>
              12
            </p>
            <p style={{ fontSize: '11px', color: '#6B7280', fontWeight: '600' }}>
              Capsules
            </p>
          </div>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
          }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10B981', marginBottom: '4px' }}>
              48
            </p>
            <p style={{ fontSize: '11px', color: '#6B7280', fontWeight: '600' }}>
              Items
            </p>
          </div>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
          }}>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10B981', marginBottom: '4px' }}>
              144
            </p>
            <p style={{ fontSize: '11px', color: '#6B7280', fontWeight: '600' }}>
              Combos
            </p>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '0 16px 100px'
      }}>
        {settingsSections.map((section, sectionIndex) => (
          <div key={section.title} style={{ marginBottom: '24px' }}>
            <p style={{
              fontSize: '13px',
              fontWeight: '700',
              color: '#6B7280',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: '12px'
            }}>
              {section.title}
            </p>
            
            <div style={{
              background: 'white',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}>
              {section.items.map((item, itemIndex) => (
                <button
                  key={item.label}
                  style={{
                    width: '100%',
                    padding: '16px',
                    background: 'white',
                    border: 'none',
                    borderBottom: itemIndex < section.items.length - 1 ? '1px solid #F3F4F6' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#F9FAFB'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'white'}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: `${item.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <item.icon size={20} color={item.color} />
                  </div>
                  
                  <span style={{
                    flex: 1,
                    textAlign: 'left',
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#1F2937'
                  }}>
                    {item.label}
                  </span>

                  {item.badge && (
                    <span style={{
                      background: '#10B981',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '10px',
                      fontWeight: '700'
                    }}>
                      {item.badge}
                    </span>
                  )}
                  
                  <ChevronRight size={20} color="#9CA3AF" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <button
          style={{
            width: '100%',
            background: 'white',
            border: '2px solid #FEE2E2',
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          <LogOut size={20} color="#DC2626" />
          <span style={{ fontSize: '15px', fontWeight: '700', color: '#DC2626' }}>
            Logout
          </span>
        </button>
      </div>

      <BottomNav />
    </div>
  )
}