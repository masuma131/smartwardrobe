import { useLocation, useNavigate } from 'react-router-dom'

export default function ConfirmScreen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { savedOutfit, timeElapsed } = location.state || {}

  if (!savedOutfit) {
    navigate('/swipe/context')
    return null
  }

  const timeInSeconds = Math.floor(timeElapsed / 1000)
  const minutes = Math.floor(timeInSeconds / 60)
  const seconds = timeInSeconds % 60

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#FDF2F8', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '16px' 
    }}>
      <div style={{ 
        maxWidth: '500px', 
        width: '100%', 
        background: 'white', 
        borderRadius: '24px', 
        boxShadow: '0 8px 24px rgba(236, 72, 153, 0.2)', 
        padding: '32px' 
      }}>
        {/* Success Icon */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            background: '#FCE7F3', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto 16px'
          }}>
            <span style={{ fontSize: '48px' }}>💕</span>
          </div>
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: 'bold', 
            color: '#BE185D', 
            marginBottom: '8px' 
          }}>
            Perfect Match!
          </h1>
          <p style={{ fontSize: '14px', color: '#9CA3AF' }}>
            Outfit saved successfully
          </p>
        </div>

        {/* Outfit Preview */}
        <div style={{ 
          background: '#FDF2F8', 
          borderRadius: '16px', 
          padding: '16px', 
          marginBottom: '24px'
        }}>
          <h3 style={{ 
            fontSize: '14px', 
            fontWeight: '600', 
            color: '#BE185D', 
            marginBottom: '12px' 
          }}>
            Your Saved Outfit:
          </h3>
          {savedOutfit.items.map((item: any, index: number) => (
            <div 
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: index < savedOutfit.items.length - 1 ? '1px solid #F3E8FF' : 'none'
              }}
            >
              <div style={{ fontSize: '20px', marginRight: '12px' }}>
                {item.category === 'top' && '👕'}
                {item.category === 'bottom' && '👖'}
                {item.category === 'shoes' && '👞'}
                {item.category === 'outerwear' && '🧥'}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#BE185D' }}>
                  {item.name}
                </p>
                <p style={{ fontSize: '12px', color: '#9CA3AF', textTransform: 'capitalize' }}>
                  {item.category}
                </p>
              </div>
              <div style={{ color: '#EC4899', fontSize: '18px' }}>✓</div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ 
          background: '#FCE7F3', 
          borderRadius: '12px', 
          padding: '16px', 
          marginBottom: '24px'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '8px' 
          }}>
            <span style={{ fontSize: '14px', color: '#BE185D' }}>⏱️ Time Taken:</span>
            <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#EC4899' }}>
              {minutes}m {seconds}s
            </span>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <span style={{ fontSize: '14px', color: '#BE185D' }}>👗 Items:</span>
            <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#EC4899' }}>
              {savedOutfit.items.length}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            onClick={() => navigate('/swipe/context')}
            style={{
              width: '100%',
              padding: '14px 24px',
              background: '#EC4899',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            Swipe More Outfits
          </button>
          <button
            onClick={() => navigate('/')}
            style={{
              width: '100%',
              padding: '14px 24px',
              background: 'white',
              color: '#EC4899',
              border: '2px solid #EC4899',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Exit to Home
          </button>
        </div>
      </div>
    </div>
  )
}