import { useNavigate, useLocation } from 'react-router-dom'
import { Shirt, Heart, Sparkles } from 'lucide-react'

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
      borderTop: '1px solid #FDF2F8',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '8px 0 calc(8px + env(safe-area-inset-bottom))',
      boxShadow: '0 -2px 10px rgba(236, 72, 153, 0.1)',
      zIndex: 1000,
      height: '80px'
    }}>
      {/* Wardrobe */}
      <button
        onClick={() => navigate('/swipe/wardrobe')}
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
          color: isActive('/wardrobe') ? '#EC4899' : '#9CA3AF'
        }}
      >
        <Shirt size={28} />
        <span style={{ fontSize: '11px', fontWeight: '600' }}>Wardrobe</span>
      </button>

      {/* Swipe (Center - Elevated) */}
      <button
        onClick={() => navigate('/swipe/outfits')}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #EC4899, #BE185D)',
          border: '4px solid white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(236, 72, 153, 0.4)',
          transform: 'translateY(-20px)',
          position: 'relative'
        }}
      >
        <Sparkles size={32} color="white" />
      </button>

      {/* Saved */}
      <button
        onClick={() => navigate('/swipe/saved')}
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
          color: isActive('/saved') ? '#EC4899' : '#9CA3AF'
        }}
      >
        <Heart size={28} />
        <span style={{ fontSize: '11px', fontWeight: '600' }}>Saved</span>
      </button>
    </div>
  )
}