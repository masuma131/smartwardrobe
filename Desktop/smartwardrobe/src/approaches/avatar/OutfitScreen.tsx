import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { generateOutfits, swapItem } from '../../lib/outfit-engine'
import { trackEvent } from '../../lib/analytics'
import type { Outfit, ClothingItem } from '../../lib/types'
import { ArrowLeft, Heart } from 'lucide-react'
import BottomNav from './components/BottomNav'
import { saveOutfit, isOutfitSaved } from '../../lib/saved-outfits'


export default function OutfitScreen() {
  const location = useLocation()
  const navigate = useNavigate()
  const { context } = location.state || {}
  
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [startTime] = useState(Date.now())
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    if (!context) {
      navigate('/avatar/context')
      return
    }

    const generated = generateOutfits(context)
    setOutfits(generated)
    trackEvent('avatar', 'outfits_generated', { count: generated.length })
  }, [context, navigate])

  // Check if current outfit is saved
  useEffect(() => {
    if (outfits.length > 0) {
      setIsSaved(isOutfitSaved(outfits[currentIndex].id))
    }
  }, [currentIndex, outfits])

  const handleSwapItem = (itemToReplace: ClothingItem) => {
    const newOutfit = swapItem(outfits[currentIndex], itemToReplace)
    const updatedOutfits = [...outfits]
    updatedOutfits[currentIndex] = newOutfit
    setOutfits(updatedOutfits)
    setIsSaved(false) // New outfit, no longer saved
    trackEvent('avatar', 'item_swapped', { itemId: itemToReplace.id })
  }

  const handleToggleSave = () => {
    const currentOutfit = outfits[currentIndex]
    
    if (isSaved) {
      // Don't implement unsave for now - just keep it saved
      return
    } else {
      const success = saveOutfit(currentOutfit)
      if (success) {
        setIsSaved(true)
        trackEvent('avatar', 'outfit_saved_to_collection', { outfitId: currentOutfit.id })
      }
    }
  }

  const handleSave = () => {
    const timeElapsed = Date.now() - startTime
    const currentOutfit = outfits[currentIndex]
    
    // Save to collection
    saveOutfit(currentOutfit)
    
    trackEvent('avatar', 'outfit_saved', { 
      outfitId: currentOutfit.id,
      timeElapsed 
    })
    navigate('/avatar/confirm', { 
      state: { 
        outfit: currentOutfit,
        timeElapsed 
      } 
    })
  }

  const handleRegenerate = () => {
    const newOutfits = generateOutfits(context)
    setOutfits(newOutfits)
    setCurrentIndex(0)
    trackEvent('avatar', 'outfits_regenerated', {})
  }

  const handleBack = () => {
    trackEvent('avatar', 'back_to_context', {})
    navigate('/avatar/context')
  }

  if (outfits.length === 0) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading...</p>
      </div>
    )
  }

  const currentOutfit = outfits[currentIndex]
  const topItem = currentOutfit.items.find(i => i.category === 'top')
  const bottomItem = currentOutfit.items.find(i => i.category === 'bottom')
  const shoesItem = currentOutfit.items.find(i => i.category === 'shoes')
  const outerwearItem = currentOutfit.items.find(i => i.category === 'outerwear')

  return (
    <div style={{ minHeight: '100vh', background: '#EFF6FF', padding: '16px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        {/* Back Button and Save Heart */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <button
            onClick={handleBack}
            style={{
              background: 'white',
              border: '1px solid #E2E8F0',
              padding: '10px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'}
            onMouseOut={(e) => e.currentTarget.style.background = 'white'}
          >
            <ArrowLeft size={20} color="#475569" />
          </button>

          {/* Heart Save Button */}
          <button
            onClick={handleToggleSave}
            style={{
              background: 'white',
              border: '1px solid #E2E8F0',
              padding: '10px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'}
            onMouseOut={(e) => e.currentTarget.style.background = 'white'}
          >
            <Heart 
              size={20} 
              color={isSaved ? '#EF4444' : '#475569'}
              fill={isSaved ? '#EF4444' : 'none'}
            />
          </button>
        </div>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', marginBottom: '8px' }}>
            Avatar Try-On
          </h1>
          <p style={{ fontSize: '14px', color: '#64748B' }}>
            Outfit {currentIndex + 1} of {outfits.length}
          </p>
        </div>

        {/* Paper Doll Avatar */}
        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          {/* Avatar Head */}
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{ 
              fontSize: '48px', 
              width: '80px', 
              height: '80px',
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

          {/* Clothing Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Outerwear (if exists) */}
            {outerwearItem && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '180px',
                  height: '200px',
                  margin: '0 auto',
                  background: '#F1F5F9',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '2px solid #3B82F6',
                  position: 'relative'
                }}>
                  <img 
                    src={outerwearItem.imageUrl}
                    alt={outerwearItem.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#64748B;font-size:48px;">🧥</div>`
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: '#3B82F6',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    OUTERWEAR
                  </div>
                </div>
              </div>
            )}

            {/* Top */}
            {topItem && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '180px',
                  height: '200px',
                  margin: '0 auto',
                  background: '#F1F5F9',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '2px solid #3B82F6',
                  position: 'relative'
                }}>
                  <img 
                    src={topItem.imageUrl}
                    alt={topItem.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#64748B;font-size:48px;">👕</div>`
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: '#3B82F6',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    TOP
                  </div>
                </div>
              </div>
            )}

            {/* Bottom */}
            {bottomItem && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '180px',
                  height: '200px',
                  margin: '0 auto',
                  background: '#F1F5F9',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '2px solid #3B82F6',
                  position: 'relative'
                }}>
                  <img 
                    src={bottomItem.imageUrl}
                    alt={bottomItem.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#64748B;font-size:48px;">👖</div>`
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: '#3B82F6',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    BOTTOM
                  </div>
                </div>
              </div>
            )}

            {/* Shoes */}
            {shoesItem && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '180px',
                  height: '180px',
                  margin: '0 auto',
                  background: '#F1F5F9',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '2px solid #3B82F6',
                  position: 'relative'
                }}>
                  <img 
                    src={shoesItem.imageUrl}
                    alt={shoesItem.name}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#64748B;font-size:48px;">👞</div>`
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: '#3B82F6',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    SHOES
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Item Details & Swap */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', marginBottom: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '12px', color: '#1E40AF' }}>
            Current Outfit
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {currentOutfit.items.map((item) => (
              <div 
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px',
                  background: '#F8FAFC',
                  borderRadius: '8px'
                }}
              >
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#1E293B' }}>{item.name}</p>
                  <p style={{ fontSize: '12px', color: '#64748B', textTransform: 'capitalize' }}>{item.category}</p>
                </div>
                <button
                  onClick={() => handleSwapItem(item)}
                  style={{
                    background: '#3B82F6',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Swap
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <button
            onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            style={{
              flex: 1,
              padding: '12px',
              background: currentIndex === 0 ? '#E2E8F0' : '#CBD5E1',
              color: '#475569',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: currentIndex === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            ← Previous
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => Math.min(outfits.length - 1, prev + 1))}
            disabled={currentIndex === outfits.length - 1}
            style={{
              flex: 1,
              padding: '12px',
              background: currentIndex === outfits.length - 1 ? '#E2E8F0' : '#CBD5E1',
              color: '#475569',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: currentIndex === outfits.length - 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Next →
          </button>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            onClick={handleRegenerate}
            style={{
              width: '100%',
              padding: '14px',
              background: 'white',
              color: '#3B82F6',
              border: '2px solid #3B82F6',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            🔄 Generate New Outfits
          </button>
          <button
            onClick={handleSave}
            style={{
              width: '100%',
              padding: '14px',
              background: '#3B82F6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ✓ Save This Outfit
          </button>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}