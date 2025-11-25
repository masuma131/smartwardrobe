import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Shirt, Heart, User } from 'lucide-react'

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path: string) => location.pathname.includes(path)

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'white',
      borderTop: '1px solid #E2E8F0',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '8px 0 calc(8px + env(safe-area-inset-bottom))',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
      zIndex: 1000
    }}>
      <button
        onClick={() => navigate('/avatar/context')}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          color: isActive('/context') || isActive('/outfits') ? '#3B82F6' : '#64748B'
        }}
      >
        <Home size={24} />
        <span style={{ fontSize: '12px', fontWeight: '500' }}>Home</span>
      </button>

    <button
    onClick={() => navigate('/avatar/wardrobe')}
    style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '8px',
        color: isActive('/wardrobe') ? '#3B82F6' : '#64748B'
    }}
    >
    <Shirt size={24} />
    <span style={{ fontSize: '12px', fontWeight: '500' }}>Wardrobe</span>
    </button>

      <button
        onClick={() => navigate('/avatar/saved')}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          color: isActive('/saved') ? '#3B82F6' : '#64748B'
        }}
      >
        <Heart size={24} />
        <span style={{ fontSize: '12px', fontWeight: '500' }}>Saved</span>
      </button>

        <button
        onClick={() => navigate('/avatar/profile')}
        style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            color: isActive('/profile') ? '#3B82F6' : '#64748B'
        }}
        >
        <User size={24} />
        <span style={{ fontSize: '12px', fontWeight: '500' }}>Profile</span>
        </button>
    </div>
  )
}