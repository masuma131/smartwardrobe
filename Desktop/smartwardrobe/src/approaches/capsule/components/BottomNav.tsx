import { useNavigate, useLocation } from 'react-router-dom'
import { Package, Grid3x3, Bookmark, User } from 'lucide-react'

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
      borderTop: '1px solid #E5E7EB',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '12px 0 calc(12px + env(safe-area-inset-bottom))',
      boxShadow: '0 -4px 12px rgba(0,0,0,0.05)',
      zIndex: 1000
    }}>
      <button
        onClick={() => navigate('/capsule/builder')}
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
          color: isActive('/builder') ? '#10B981' : '#9CA3AF'
        }}
      >
        <Package size={26} />
        <span style={{ fontSize: '11px', fontWeight: '600' }}>Builder</span>
      </button>

      <button
        onClick={() => navigate('/capsule/wardrobe')}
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
          color: isActive('/wardrobe') ? '#10B981' : '#9CA3AF'
        }}
      >
        <Grid3x3 size={26} />
        <span style={{ fontSize: '11px', fontWeight: '600' }}>Wardrobe</span>
      </button>

      <button
        onClick={() => navigate('/capsule/saved')}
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
          color: isActive('/saved') ? '#10B981' : '#9CA3AF'
        }}
      >
        <Bookmark size={26} />
        <span style={{ fontSize: '11px', fontWeight: '600' }}>Saved</span>
      </button>

      <button
        onClick={() => navigate('/capsule/profile')}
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
          color: isActive('/profile') ? '#10B981' : '#9CA3AF'
        }}
      >
        <User size={26} />
        <span style={{ fontSize: '11px', fontWeight: '600' }}>Profile</span>
      </button>
    </div>
  )
}