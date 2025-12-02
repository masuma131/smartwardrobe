import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Share2 } from 'lucide-react'
import type { ClothingItem } from '../../lib/types'
import BottomNav from './components/BottomNav'

export default function CapsuleViewScreen() {
  const location = useLocation()
  const navigate = useNavigate()
  
  // Add fallback and logging
  const capsuleItems = (location.state?.capsuleItems || []) as ClothingItem[]
  
  console.log('CapsuleViewScreen - capsuleItems:', capsuleItems)
  console.log('CapsuleViewScreen - location.state:', location.state)

  // If no items, show empty state
  if (!capsuleItems || capsuleItems.length === 0) {
    return (
      <div style={{ 
        height: '100vh',
        background: '#ECFDF5',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        paddingBottom: '100px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '48px 32px',
          textAlign: 'center',
          maxWidth: '400px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
        }}>
          <div style={{ fontSize: '80px', marginBottom: '24px' }}>📦</div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669', marginBottom: '12px' }}>
            No Items Selected
          </h2>
          <p style={{ color: '#6B7280', marginBottom: '32px', lineHeight: '1.6' }}>
            Go back and select items for your capsule wardrobe
          </p>
          <button
            onClick={() => navigate('/capsule/builder')}
            style={{
              background: 'linear-gradient(135deg, #10B981, #059669)',
              color: 'white',
              padding: '16px 32px',
              borderRadius: '16px',
              border: 'none',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)'
            }}
          >
            Back to Builder
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  const groupedItems = {
    top: capsuleItems.filter((item: ClothingItem) => item.category === 'top'),
    bottom: capsuleItems.filter((item: ClothingItem) => item.category === 'bottom'),
    shoes: capsuleItems.filter((item: ClothingItem) => item.category === 'shoes'),
    outerwear: capsuleItems.filter((item: ClothingItem) => item.category === 'outerwear')
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: '#ECFDF5',
      paddingBottom: '100px'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #10B981, #059669)',
        padding: '20px 16px',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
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
              cursor: 'pointer'
            }}
          >
            <ArrowLeft size={20} color="white" />
          </button>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>
            Your Capsule
          </h1>
        </div>
        
        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '16px' }}>
          {capsuleItems.length} essential pieces • {capsuleItems.length * 3} possible combinations
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => alert('Export feature coming soon!')}
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.2)',
              border: '2px solid white',
              color: 'white',
              padding: '12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Download size={18} />
            Export
          </button>
          <button
            onClick={() => alert('Share feature coming soon!')}
            style={{
              flex: 1,
              background: 'white',
              border: 'none',
              color: '#059669',
              padding: '12px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <Share2 size={18} />
            Share
          </button>
        </div>
      </div>

      {/* Grouped Items */}
      <div style={{ padding: '16px' }}>
        {Object.entries(groupedItems).map(([category, items]) => {
          if (items.length === 0) return null
          
          const categoryLabels = {
            top: { label: 'Tops', icon: '👕' },
            bottom: { label: 'Bottoms', icon: '👖' },
            shoes: { label: 'Shoes', icon: '👞' },
            outerwear: { label: 'Outerwear', icon: '🧥' }
          }
          
          const categoryInfo = categoryLabels[category as keyof typeof categoryLabels]
          
          return (
            <div key={category} style={{ marginBottom: '24px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                marginBottom: '12px'
              }}>
                <span style={{ fontSize: '24px' }}>{categoryInfo.icon}</span>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#059669' }}>
                  {categoryInfo.label}
                </h2>
                <span style={{
                  background: '#D1FAE5',
                  color: '#059669',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {items.length}
                </span>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px'
              }}>
                {items.map((item: ClothingItem) => (
                  <div
                    key={item.id}
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '8px',
                      border: '2px solid #D1FAE5'
                    }}
                  >
                    <div style={{
                      width: '100%',
                      aspectRatio: '1',
                      background: '#F9FAFB',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      marginBottom: '8px'
                    }}>
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const emoji = item.category === 'top' ? '👕' : 
                                       item.category === 'bottom' ? '👖' : 
                                       item.category === 'shoes' ? '👞' : '🧥'
                          target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:32px;">${emoji}</div>`
                        }}
                      />
                    </div>
                    <p style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      color: '#374151',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      textAlign: 'center'
                    }}>
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <BottomNav />
    </div>
  )
}