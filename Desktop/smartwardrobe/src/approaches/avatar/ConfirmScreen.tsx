import { useLocation, useNavigate } from 'react-router-dom'

export default function ConfirmScreen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { outfit, timeElapsed } = location.state || {}

  if (!outfit) {
    navigate('/avatar/context')
    return null
  }

  const timeInSeconds = Math.floor(timeElapsed / 1000)
  const minutes = Math.floor(timeInSeconds / 60)
  const seconds = timeInSeconds % 60

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#EFF6FF', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '16px' 
    }}>
      <div style={{ 
        maxWidth: '500px', 
        width: '100%', 
        background: 'white', 
        borderRadius: '16px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)', 
        padding: '32px' 
      }}>
        {/* Success Icon */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            background: '#DCFCE7', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            margin: '0 auto 16px',
            animation: 'scaleIn 0.3s ease-out'
          }}>
            <svg 
              style={{ width: '40px', height: '40px', color: '#16A34A' }} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={3} 
                d="M5 13l4 4L19 7" 
              />
            </svg>
          </div>
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: 'bold', 
            color: '#1E3A8A', 
            marginBottom: '8px' 
          }}>
            Outfit Saved!
          </h1>
          <p style={{ fontSize: '14px', color: '#64748B' }}>
            Task completed successfully
          </p>
        </div>

        {/* Outfit Preview */}
        <div style={{ 
          background: '#F8FAFC', 
          borderRadius: '12px', 
          padding: '16px', 
          marginBottom: '24px',
          border: '1px solid #E2E8F0'
        }}>
          <h3 style={{ 
            fontSize: '14px', 
            fontWeight: '600', 
            color: '#475569', 
            marginBottom: '12px' 
          }}>
            Your Selected Outfit:
          </h3>
          {outfit.items.map((item: any, index: number) => (
            <div 
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: index < outfit.items.length - 1 ? '1px solid #E2E8F0' : 'none'
              }}
            >
              <div style={{ fontSize: '20px', marginRight: '12px' }}>
                {item.category === 'top' && '👕'}
                {item.category === 'bottom' && '👖'}
                {item.category === 'shoes' && '👞'}
                {item.category === 'outerwear' && '🧥'}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#1E293B' }}>
                  {item.name}
                </p>
                <p style={{ fontSize: '12px', color: '#64748B', textTransform: 'capitalize' }}>
                  {item.category}
                </p>
              </div>
              <div style={{ color: '#16A34A', fontSize: '18px' }}>✓</div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ 
          background: '#EFF6FF', 
          borderRadius: '12px', 
          padding: '16px', 
          marginBottom: '24px',
          border: '1px solid #BFDBFE'
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '8px' 
          }}>
            <span style={{ fontSize: '14px', color: '#475569' }}>⏱️ Completion Time:</span>
            <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#1E40AF' }}>
              {minutes}m {seconds}s
            </span>
          </div>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <span style={{ fontSize: '14px', color: '#475569' }}>👕 Outfit Items:</span>
            <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#1E40AF' }}>
              {outfit.items.length}
            </span>
          </div>
        </div>
        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button
            onClick={() => navigate('/avatar/context')}
            style={{
            width: '100%',
            padding: '14px 24px',
            background: '#3B82F6',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer'
            }}
        >
            Create Another Outfit
        </button>
        <button
            onClick={() => navigate('/avatar/saved')}
            style={{
            width: '100%',
            padding: '14px 24px',
            background: 'white',
            color: '#3B82F6',
            border: '2px solid #3B82F6',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
            }}
        >
            View Saved Outfits
        </button>
        </div>
      </div>
    </div>
  )
}