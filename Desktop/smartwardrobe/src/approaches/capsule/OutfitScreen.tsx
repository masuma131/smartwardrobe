import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, RotateCcw, Heart, Bookmark } from 'lucide-react'
import { saveOutfit } from '../../lib/saved-outfits'
import { trackEvent } from '../../lib/analytics'
import type { ClothingItem, Outfit } from '../../lib/types'
import BottomNav from './components/BottomNav'

export default function OutfitsScreen() {
  const location = useLocation()
  const navigate = useNavigate()
  
  const { capsuleItems, context } = location.state || { capsuleItems: [], context: { weather: 'sunny', occasion: 'casual' } }
  
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [saved, setSaved] = useState<{ [key: string]: boolean }>({})

  useEffect(() => {
    if (capsuleItems.length === 0) {
      navigate('/capsule/builder')
      return
    }
    generateOutfitsFromCapsule()
  }, [])

  const generateOutfitsFromCapsule = () => {
    // Generate 5 outfit combinations from the capsule
    const generated: Outfit[] = []
    
    const tops = capsuleItems.filter((item: ClothingItem) => item.category === 'top')
    const bottoms = capsuleItems.filter((item: ClothingItem) => item.category === 'bottom')
    const shoes = capsuleItems.filter((item: ClothingItem) => item.category === 'shoes')
    const outerwear = capsuleItems.filter((item: ClothingItem) => item.category === 'outerwear')

    // Generate 5 random combinations
    for (let i = 0; i < 5; i++) {
      const items: ClothingItem[] = []
      
      if (tops.length > 0) items.push(tops[Math.floor(Math.random() * tops.length)])
      if (bottoms.length > 0) items.push(bottoms[Math.floor(Math.random() * bottoms.length)])
      if (shoes.length > 0) items.push(shoes[Math.floor(Math.random() * shoes.length)])
      
      // Add outerwear for cold/rainy
      if ((context.weather === 'cold' || context.weather === 'rainy') && outerwear.length > 0) {
        items.push(outerwear[Math.floor(Math.random() * outerwear.length)])
      }

      generated.push({
        id: `outfit-${Date.now()}-${i}`,
        items,
        context,
        createdAt: Date.now()
      })
    }

    setOutfits(generated)
    trackEvent('capsule', 'outfits_generated', { count: generated.length })
  }

  const handleSave = () => {
    const currentOutfit = outfits[currentIndex]
    saveOutfit(currentOutfit)
    setSaved({ ...saved, [currentOutfit.id]: true })
    trackEvent('capsule', 'outfit_saved', { outfitId: currentOutfit.id })
  }

  const handleRegenerate = () => {
    generateOutfitsFromCapsule()
    setCurrentIndex(0)
  }

  if (outfits.length === 0 || capsuleItems.length === 0) {
    return null
  }

  const currentOutfit = outfits[currentIndex]
  const isSaved = saved[currentOutfit.id]

  return (
    <div style={{ 
      height: '100vh',
      background: '#ECFDF5',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #10B981, #059669)',
        padding: '20px 16px',
        color: 'white',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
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
            Capsule Outfits
          </h1>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '14px', opacity: 0.9 }}>
            {currentIndex + 1} of {outfits.length} outfits
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: '600',
              textTransform: 'capitalize'
            }}>
              {context.weather}
            </span>
            <span style={{
              background: 'rgba(255,255,255,0.2)',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: '600',
              textTransform: 'capitalize'
            }}>
              {context.occasion}
            </span>
          </div>
        </div>
      </div>

      {/* Outfit Display */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        paddingBottom: '140px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '20px',
          boxShadow: '0 8px 24px rgba(16, 185, 129, 0.15)'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px'
          }}>
            {currentOutfit.items.map((item) => (
              <div
                key={item.id}
                style={{
                  background: '#F9FAFB',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '2px solid #D1FAE5',
                  position: 'relative'
                }}
              >
                <div style={{
                  width: '100%',
                  aspectRatio: '1',
                  position: 'relative'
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
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:48px;">${emoji}</div>`
                    }}
                  />
                </div>
                <div style={{
                  padding: '10px',
                  background: 'white'
                }}>
                  <p style={{
                    fontSize: '12px',
                    fontWeight: '700',
                    color: '#059669',
                    textTransform: 'uppercase',
                    marginBottom: '4px',
                    letterSpacing: '0.5px'
                  }}>
                    {item.category}
                  </p>
                  <p style={{
                    fontSize: '13px',
                    fontWeight: '600',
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
        </div>
      </div>

      {/* Navigation Dots */}
      <div style={{
        position: 'fixed',
        bottom: '160px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '8px',
        background: 'rgba(255,255,255,0.9)',
        padding: '8px 16px',
        borderRadius: '20px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        {outfits.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            style={{
              width: currentIndex === index ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              border: 'none',
              background: currentIndex === index ? '#10B981' : '#D1D5DB',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          />
        ))}
      </div>

    {/* Action Buttons */}
    <div style={{
    position: 'fixed',
    bottom: '80px',
    left: 0,
    right: 0,
    padding: '16px',
    background: '#ECFDF5',
    display: 'flex',
    justifyContent: 'center',
    gap: '16px'
    }}>
    <button
        onClick={handleRegenerate}
        style={{
        flex: 1,
        maxWidth: '160px',
        background: 'white',
        border: '2px solid #10B981',
        color: '#10B981',
        padding: '16px 24px',
        borderRadius: '16px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        transition: 'all 0.2s'
        }}
        onMouseOver={(e) => {
        e.currentTarget.style.background = '#D1FAE5'
        }}
        onMouseOut={(e) => {
        e.currentTarget.style.background = 'white'
        }}
    >
        <RotateCcw size={20} />
        Regenerate
    </button>

    <button
        onClick={handleSave}
        style={{
        flex: 1,
        maxWidth: '160px',
        background: isSaved ? '#D1FAE5' : 'linear-gradient(135deg, #10B981, #059669)',
        border: isSaved ? '2px solid #10B981' : 'none',
        color: isSaved ? '#059669' : 'white',
        padding: '16px 24px',
        borderRadius: '16px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer',
        boxShadow: isSaved ? '0 4px 12px rgba(16, 185, 129, 0.15)' : '0 4px 12px rgba(16, 185, 129, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        transition: 'all 0.2s'
        }}
    >
        <Bookmark size={20} fill={isSaved ? '#059669' : 'none'} />
        {isSaved ? 'Saved' : 'Save'}
    </button>
    </div>

      <BottomNav />
    </div>
  )
}