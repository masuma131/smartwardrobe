import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSavedOutfits, removeSavedOutfit } from '../../lib/saved-outfits'
import { Trash2, Calendar, Sparkles } from 'lucide-react'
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
    if (window.confirm('Remove this capsule outfit?')) {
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
            No Saved Outfits
          </h2>
          <p style={{ color: '#6B7280', marginBottom: '32px', lineHeight: '1.6' }}>
            Build your capsule and save outfits to see them here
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
            Start Building
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div style={{ 
      height: '100vh',
      background: 'linear-gradient(180deg, #ECFDF5 0%, #D1FAE5 100%)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Floating Header */}
      <div style={{
        padding: '20px 16px 16px',
        flexShrink: 0
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '8px'
        }}>
          <Sparkles size={28} color="#059669" />
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#059669' }}>
            Saved
          </h1>
        </div>
        <p style={{ fontSize: '14px', color: '#6B7280', marginLeft: '40px' }}>
          {savedOutfits.length} capsule outfit{savedOutfits.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Magazine-Style Cards */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '0 16px 100px'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {savedOutfits.map((outfit, index) => {
            // Alternate layout patterns
            const isLeftAligned = index % 2 === 0
            
            return (
              <div
                key={outfit.id}
                style={{
                  background: 'white',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                  position: 'relative',
                  transform: isLeftAligned ? 'rotate(-0.5deg)' : 'rotate(0.5deg)',
                  transition: 'transform 0.3s'
                }}
              >
                {/* Top Bar with Delete */}
                <div style={{
                  background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h3 style={{ 
                      fontSize: '18px', 
                      fontWeight: 'bold', 
                      color: 'white',
                      marginBottom: '4px'
                    }}>
                      Capsule #{index + 1}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={12} color="rgba(255,255,255,0.8)" />
                      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)' }}>
                        {new Date(outfit.createdAt).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(outfit.id)}
                    style={{
                      background: 'rgba(255,255,255,0.2)',
                      border: '2px solid rgba(255,255,255,0.5)',
                      borderRadius: '12px',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <Trash2 size={18} color="white" />
                  </button>
                </div>

                {/* Context Tags */}
                <div style={{
                  padding: '16px 16px 12px',
                  display: 'flex',
                  gap: '8px'
                }}>
                  <span style={{
                    background: '#ECFDF5',
                    color: '#059669',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '700',
                    textTransform: 'capitalize',
                    border: '2px solid #D1FAE5'
                  }}>
                    {outfit.context.weather === 'sunny' && '☀️'} 
                    {outfit.context.weather === 'rainy' && '🌧️'}
                    {outfit.context.weather === 'cold' && '❄️'}
                    {outfit.context.weather === 'hot' && '🔥'}
                    {' '}{outfit.context.weather}
                  </span>
                  <span style={{
                    background: '#ECFDF5',
                    color: '#059669',
                    padding: '6px 14px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '700',
                    textTransform: 'capitalize',
                    border: '2px solid #D1FAE5'
                  }}>
                    {outfit.context.occasion === 'casual' && '👕'}
                    {outfit.context.occasion === 'formal' && '👔'}
                    {outfit.context.occasion === 'athletic' && '⚽'}
                    {outfit.context.occasion === 'party' && '🎉'}
                    {' '}{outfit.context.occasion}
                  </span>
                </div>

                {/* Outfit Items - Collage Style */}
                <div style={{
                  padding: '0 16px 20px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '12px'
                }}>
                  {outfit.items.map((item, itemIndex) => (
                    <div
                      key={item.id}
                      style={{
                        background: '#F9FAFB',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        border: '3px solid #D1FAE5',
                        position: 'relative',
                        // Stagger the cards slightly
                        transform: itemIndex % 2 === 0 ? 'rotate(-1deg)' : 'rotate(1deg)'
                      }}
                    >
                      {/* Image */}
                      <div style={{
                        width: '100%',
                        aspectRatio: '1',
                        position: 'relative'
                      }}>
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'cover' 
                          }}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.style.display = 'none'
                            const emoji = item.category === 'top' ? '👕' : 
                                         item.category === 'bottom' ? '👖' : 
                                         item.category === 'shoes' ? '👞' : '🧥'
                            target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:48px;">${emoji}</div>`
                          }}
                        />
                        
                        {/* Category Badge - Top Right */}
                        <div style={{
                          position: 'absolute',
                          top: '8px',
                          right: '8px',
                          background: '#10B981',
                          color: 'white',
                          padding: '4px 10px',
                          borderRadius: '8px',
                          fontSize: '9px',
                          fontWeight: '800',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px',
                          boxShadow: '0 2px 8px rgba(16, 185, 129, 0.4)'
                        }}>
                          {item.category}
                        </div>
                      </div>

                      {/* Item Name */}
                      <div style={{
                        padding: '10px',
                        background: 'white'
                      }}>
                        <p style={{
                          fontSize: '13px',
                          fontWeight: '700',
                          color: '#1F2937',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}>
                          {item.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div style={{
                  height: '6px',
                  background: 'linear-gradient(90deg, #10B981 0%, #059669 50%, #10B981 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 3s infinite'
                }} />
              </div>
            )
          })}
        </div>
      </div>

      <BottomNav />

      {/* Add shimmer animation */}
      <style>
        {`
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}
      </style>
    </div>
  )
}