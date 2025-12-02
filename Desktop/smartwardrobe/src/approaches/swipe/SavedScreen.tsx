import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSavedOutfits, removeSavedOutfit } from '../../lib/saved-outfits'
import { User, Trash2 } from 'lucide-react'
import type { Outfit } from '../../lib/types'
import BottomNav from './components/BottomNav'

export default function SavedScreen() {
  const navigate = useNavigate()
  const [savedOutfits, setSavedOutfits] = useState<Outfit[]>([])

  useEffect(() => {
    loadSavedOutfits()
  }, [])

  const loadSavedOutfits = () => {
    const outfits = getSavedOutfits()
    setSavedOutfits(outfits)
  }

  const handleDelete = (outfitId: string) => {
    if (window.confirm('Delete this outfit?')) {
      const success = removeSavedOutfit(outfitId)
      if (success) {
        loadSavedOutfits()
      }
    }
  }

  if (savedOutfits.length === 0) {
    return (
      <div style={{ 
        height: '100vh',
        background: '#FDF2F8', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '16px',
        paddingBottom: '100px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '72px', marginBottom: '24px' }}>💕</div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#BE185D', marginBottom: '12px' }}>
            No Saved Outfits
          </h2>
          <p style={{ color: '#9CA3AF', marginBottom: '32px' }}>
            Start swiping to save your favorites
          </p>
          <button
            onClick={() => navigate('/swipe/outfits')}
            style={{
              background: '#EC4899',
              color: 'white',
              padding: '14px 32px',
              borderRadius: '24px',
              border: 'none',
              fontWeight: '600',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Start Swiping
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div style={{ 
      height: '100vh',
      background: '#FDF2F8', 
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header with Profile Icon */}
      <div style={{ 
        background: 'linear-gradient(to right, #EC4899, #BE185D)',
        padding: '24px 16px 20px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
            Saved Outfits
          </h1>
          <p style={{ fontSize: '14px', opacity: 0.9 }}>
            {savedOutfits.length} {savedOutfits.length === 1 ? 'outfit' : 'outfits'} saved
          </p>
        </div>
        
        <button
          onClick={() => navigate('/swipe/profile')}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <User size={20} color="white" />
        </button>
      </div>

      {/* Scrollable Single Column of Outfits */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        paddingBottom: '100px'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          {savedOutfits.map((outfit, index) => {
            const topItem = outfit.items.find(i => i.category === 'top')
            const bottomItem = outfit.items.find(i => i.category === 'bottom')
            const shoesItem = outfit.items.find(i => i.category === 'shoes')
            const outerwearItem = outfit.items.find(i => i.category === 'outerwear')

            return (
              <div
                key={outfit.id}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '16px',
                  boxShadow: '0 4px 12px rgba(236, 72, 153, 0.15)',
                  position: 'relative'
                }}
              >
                {/* Header with Number and Delete */}
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <div>
                    <p style={{ 
                      fontSize: '16px', 
                      fontWeight: 'bold', 
                      color: '#BE185D',
                      marginBottom: '6px'
                    }}>
                      Outfit #{index + 1}
                    </p>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <span style={{
                        background: '#FDF2F8',
                        color: '#EC4899',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontWeight: '600',
                        textTransform: 'capitalize'
                      }}>
                        {outfit.context.weather}
                      </span>
                      <span style={{
                        background: '#FDF2F8',
                        color: '#EC4899',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontWeight: '600',
                        textTransform: 'capitalize'
                      }}>
                        {outfit.context.occasion}
                      </span>
                    </div>
                  </div>

                  {/* Delete Button - Softer Red */}
                  <button
                    onClick={() => handleDelete(outfit.id)}
                    style={{
                      background: '#FEE2E2',
                      border: '2px solid #FCA5A5',
                      borderRadius: '12px',
                      width: '44px',
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = '#FEF2F2'
                      e.currentTarget.style.borderColor = '#EF4444'
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = '#FEE2E2'
                      e.currentTarget.style.borderColor = '#FCA5A5'
                    }}
                  >
                    <Trash2 size={20} color="#DC2626" />
                  </button>
                </div>

                {/* 2x2 Grid of Items */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '10px',
                  marginBottom: '12px'
                }}>
                  {outerwearItem && (
                    <div style={{
                      background: '#FDF2F8',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '2px solid #EC4899',
                      aspectRatio: '1',
                      position: 'relative'
                    }}>
                      <img 
                        src={outerwearItem.imageUrl}
                        alt={outerwearItem.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px;">🧥</div>`
                        }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: '#EC4899',
                        color: 'white',
                        padding: '4px',
                        fontSize: '9px',
                        fontWeight: 'bold',
                        textAlign: 'center'
                      }}>
                        OUTERWEAR
                      </div>
                    </div>
                  )}

                  {topItem && (
                    <div style={{
                      background: '#FDF2F8',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '2px solid #EC4899',
                      aspectRatio: '1',
                      position: 'relative'
                    }}>
                      <img 
                        src={topItem.imageUrl}
                        alt={topItem.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px;">👕</div>`
                        }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: '#EC4899',
                        color: 'white',
                        padding: '4px',
                        fontSize: '9px',
                        fontWeight: 'bold',
                        textAlign: 'center'
                      }}>
                        TOP
                      </div>
                    </div>
                  )}

                  {bottomItem && (
                    <div style={{
                      background: '#FDF2F8',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '2px solid #EC4899',
                      aspectRatio: '1',
                      position: 'relative'
                    }}>
                      <img 
                        src={bottomItem.imageUrl}
                        alt={bottomItem.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px;">👖</div>`
                        }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: '#EC4899',
                        color: 'white',
                        padding: '4px',
                        fontSize: '9px',
                        fontWeight: 'bold',
                        textAlign: 'center'
                      }}>
                        BOTTOM
                      </div>
                    </div>
                  )}

                  {shoesItem && (
                    <div style={{
                      background: '#FDF2F8',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      border: '2px solid #EC4899',
                      aspectRatio: '1',
                      position: 'relative'
                    }}>
                      <img 
                        src={shoesItem.imageUrl}
                        alt={shoesItem.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:36px;">👞</div>`
                        }}
                      />
                      <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: '#EC4899',
                        color: 'white',
                        padding: '4px',
                        fontSize: '9px',
                        fontWeight: 'bold',
                        textAlign: 'center'
                      }}>
                        SHOES
                      </div>
                    </div>
                  )}
                </div>

                {/* Date */}
                <p style={{ 
                  fontSize: '11px', 
                  color: '#9CA3AF',
                  textAlign: 'center'
                }}>
                  Saved on {new Date(outfit.createdAt).toLocaleDateString()}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}