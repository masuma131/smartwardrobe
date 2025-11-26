import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSavedOutfits, removeSavedOutfit } from '../../lib/saved-outfits'
import { Trash2 } from 'lucide-react'
import BottomNav from './components/BottomNav'
import type { Outfit } from '../../lib/types'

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
    const success = removeSavedOutfit(outfitId)
    if (success) {
      loadSavedOutfits() // Refresh list
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#EFF6FF', padding: '16px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', marginBottom: '24px' }}>
          Saved Outfits
        </h1>

        {savedOutfits.length === 0 ? (
          // Empty state
          <div style={{ 
            background: 'white', 
            borderRadius: '16px', 
            padding: '48px 24px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>💫</div>
            <p style={{ color: '#64748B', marginBottom: '24px' }}>
              Your saved outfits will appear here
            </p>
            <button
              onClick={() => navigate('/avatar/context')}
              style={{
                background: '#3B82F6',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Create Your First Outfit
            </button>
          </div>
        ) : (
          // Saved outfits grid
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {savedOutfits.map((outfit) => {
              const topItem = outfit.items.find(i => i.category === 'top')
              const bottomItem = outfit.items.find(i => i.category === 'bottom')
              const shoesItem = outfit.items.find(i => i.category === 'shoes')
              const outerwearItem = outfit.items.find(i => i.category === 'outerwear')

              return (
                <div
                  key={outfit.id}
                  style={{
                    background: 'white',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    position: 'relative'
                  }}
                >
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(outfit.id)}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                      zIndex: 10
                    }}
                  >
                    <Trash2 size={16} color="#EF4444" />
                  </button>

                  {/* Outfit Images Stack */}
                  <div style={{ padding: '16px', paddingTop: '40px' }}>
                    {/* Avatar Head */}
                    <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                      <div style={{ 
                        fontSize: '32px', 
                        width: '50px', 
                        height: '50px',
                        margin: '0 auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#DBEAFE',
                        borderRadius: '50%'
                      }}>
                        👤
                      </div>
                    </div>

                    {/* Clothing Items */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {/* Outerwear */}
                      {outerwearItem && (
                        <div style={{
                          width: '100%',
                          height: '80px',
                          background: '#F1F5F9',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid #3B82F6'
                        }}>
                          <img 
                            src={outerwearItem.imageUrl}
                            alt={outerwearItem.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                              target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:24px;">🧥</div>`
                            }}
                          />
                        </div>
                      )}

                      {/* Top */}
                      {topItem && (
                        <div style={{
                          width: '100%',
                          height: '80px',
                          background: '#F1F5F9',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid #3B82F6'
                        }}>
                          <img 
                            src={topItem.imageUrl}
                            alt={topItem.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                              target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:24px;">👕</div>`
                            }}
                          />
                        </div>
                      )}

                      {/* Bottom */}
                      {bottomItem && (
                        <div style={{
                          width: '100%',
                          height: '80px',
                          background: '#F1F5F9',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid #3B82F6'
                        }}>
                          <img 
                            src={bottomItem.imageUrl}
                            alt={bottomItem.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                              target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:24px;">👖</div>`
                            }}
                          />
                        </div>
                      )}

                      {/* Shoes */}
                      {shoesItem && (
                        <div style={{
                          width: '100%',
                          height: '70px',
                          background: '#F1F5F9',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1px solid #3B82F6'
                        }}>
                          <img 
                            src={shoesItem.imageUrl}
                            alt={shoesItem.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.style.display = 'none'
                              target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:24px;">👞</div>`
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Outfit Info */}
                  <div style={{ padding: '12px 16px', borderTop: '1px solid #E2E8F0' }}>
                    <p style={{ 
                      fontSize: '11px', 
                      color: '#64748B', 
                      textTransform: 'capitalize',
                      marginBottom: '4px'
                    }}>
                      {outfit.context.weather} • {outfit.context.occasion}
                    </p>
                    <p style={{ fontSize: '10px', color: '#94A3B8' }}>
                      {new Date(outfit.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}