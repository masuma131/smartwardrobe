import type { OutfitContext } from '../../../lib/types'

interface ContextMenuProps {
  context: OutfitContext
  onContextChange: (type: 'weather' | 'occasion', value: string) => void
  onClose: () => void
}

export default function ContextMenu({ context, onContextChange, onClose }: ContextMenuProps) {
  const weatherOptions = [
    { value: 'sunny', icon: '☀️', label: 'Sunny' },
    { value: 'rainy', icon: '🌧️', label: 'Rainy' },
    { value: 'cold', icon: '❄️', label: 'Cold' },
    { value: 'hot', icon: '🔥', label: 'Hot' }
  ]

  const occasionOptions = [
    { value: 'casual', icon: '👕', label: 'Casual' },
    { value: 'formal', icon: '👔', label: 'Formal' },
    { value: 'athletic', icon: '⚽', label: 'Athletic' },
    { value: 'party', icon: '🎉', label: 'Party' }
  ]

  return (
    <div style={{
      position: 'absolute',
      top: '60px',
      left: '8px',
      right: '8px',
      background: 'white',
      borderRadius: '12px',
      padding: '12px',
      boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)',
      zIndex: 100
    }}>
      <div style={{ marginBottom: '12px' }}>
        <p style={{ fontSize: '10px', fontWeight: '700', color: '#BE185D', marginBottom: '6px' }}>
          WEATHER
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
          {weatherOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onContextChange('weather', option.value)
                onClose()
              }}
              style={{
                padding: '8px 4px',
                borderRadius: '8px',
                border: context.weather === option.value ? '2px solid #EC4899' : '2px solid #F3F4F6',
                background: context.weather === option.value ? '#FDF2F8' : 'white',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span style={{ fontSize: '24px' }}>{option.icon}</span>
              <span style={{ 
                fontSize: '9px', 
                fontWeight: '600', 
                color: context.weather === option.value ? '#EC4899' : '#9CA3AF'
              }}>
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p style={{ fontSize: '10px', fontWeight: '700', color: '#BE185D', marginBottom: '6px' }}>
          OCCASION
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
          {occasionOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onContextChange('occasion', option.value)
                onClose()
              }}
              style={{
                padding: '8px 4px',
                borderRadius: '8px',
                border: context.occasion === option.value ? '2px solid #EC4899' : '2px solid #F3F4F6',
                background: context.occasion === option.value ? '#FDF2F8' : 'white',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span style={{ fontSize: '24px' }}>{option.icon}</span>
              <span style={{ 
                fontSize: '9px', 
                fontWeight: '600', 
                color: context.occasion === option.value ? '#EC4899' : '#9CA3AF'
              }}>
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}