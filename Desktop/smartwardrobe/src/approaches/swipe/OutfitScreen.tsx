import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { generateOutfits } from '../../lib/outfit-engine'
import { saveOutfit } from '../../lib/saved-outfits'
import { trackEvent } from '../../lib/analytics'
import type { Outfit, OutfitContext } from '../../lib/types'
import { X, Heart, RotateCcw } from 'lucide-react'
import BottomNav from './components/BottomNav'
import ContextMenu from './components/ContextMenu'

export default function OutfitScreen() {
  const location = useLocation()
  const navigate = useNavigate()
  const [context, setContext] = useState<OutfitContext>(
    location.state?.context || { weather: 'sunny', occasion: 'casual' }
  )
  
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [startTime] = useState(Date.now())
  const [showContextMenu, setShowContextMenu] = useState(false)
  const [feedback, setFeedback] = useState<{ [key: string]: 'like' | 'dislike' | null }>({})
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null)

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

  useEffect(() => {
    const generated = generateOutfits(context, 3)
    setOutfits(generated)
    setCurrentIndex(0)
    setFeedback({})
    trackEvent('swipe', 'outfits_generated', { count: generated.length })
  }, [context])

  const handleContextChange = (type: 'weather' | 'occasion', value: string) => {
    const newContext = { ...context, [type]: value }
    setContext(newContext)
    trackEvent('swipe', 'context_changed', { context: newContext })
  }

  const handleDislike = () => {
    const currentOutfit = outfits[currentIndex]
    setFeedback({ ...feedback, [currentOutfit.id]: 'dislike' })
    trackEvent('swipe', 'outfit_disliked', { outfitId: currentOutfit.id })
  }

  const handleLoveAndSave = () => {
    const currentOutfit = outfits[currentIndex]
    
    saveOutfit(currentOutfit)
    setFeedback({ ...feedback, [currentOutfit.id]: 'like' })
    
    trackEvent('swipe', 'outfit_liked', { outfitId: currentOutfit.id })
    trackEvent('swipe', 'outfit_saved', { outfitId: currentOutfit.id })
    
    const timeElapsed = Date.now() - startTime
    navigate('/swipe/confirm', { 
      state: { 
        savedOutfit: currentOutfit,
        timeElapsed 
      } 
    })
  }

  const handleRegenerate = () => {
    const newOutfits = generateOutfits(context, 3)
    setOutfits(newOutfits)
    setCurrentIndex(0)
    setFeedback({})
    trackEvent('swipe', 'outfits_regenerated', {})
  }

  // Swipe handlers
  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe && currentIndex < outfits.length - 1) {
      setSwipeDirection('left')
      setTimeout(() => {
        setCurrentIndex(currentIndex + 1)
        setSwipeDirection(null)
      }, 300)
      trackEvent('swipe', 'outfit_swiped_left', {})
    }
    
    if (isRightSwipe && currentIndex > 0) {
      setSwipeDirection('right')
      setTimeout(() => {
        setCurrentIndex(currentIndex - 1)
        setSwipeDirection(null)
      }, 300)
      trackEvent('swipe', 'outfit_swiped_right', {})
    }
  }

  if (outfits.length === 0) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p>Loading...</p>
      </div>
    )
  }

  const currentOutfit = outfits[currentIndex]
  const currentFeedback = feedback[currentOutfit.id]
  const topItem = currentOutfit.items.find(i => i.category === 'top')
  const bottomItem = currentOutfit.items.find(i => i.category === 'bottom')
  const shoesItem = currentOutfit.items.find(i => i.category === 'shoes')
  const outerwearItem = currentOutfit.items.find(i => i.category === 'outerwear')

  return (
    <div style={{ 
      height: '100vh',
      background: '#FDF2F8', 
      padding: '8px',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      <div style={{ maxWidth: '500px', margin: '0 auto', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>

        <div style={{ position: 'relative' }}>
          {/* Compact Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexShrink: 0 }}>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 'bold', color: '#BE185D', marginBottom: '2px' }}>
                Swipe Outfits
              </h1>
              <p style={{ fontSize: '11px', color: '#9CA3AF' }}>
                {currentIndex + 1} of {outfits.length}
              </p>
            </div>
            
            <button
              onClick={() => setShowContextMenu(!showContextMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '20px',
                background: 'white',
                border: '2px solid #EC4899',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(236, 72, 153, 0.2)'
              }}
            >
              <span style={{ fontSize: '16px' }}>🎯</span>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#BE185D' }}>
                Context
              </span>
            </button>
          </div>

          {/* Context Menu Overlay */}
          {showContextMenu && (
            <ContextMenu 
              context={context}
              onContextChange={handleContextChange}
              onClose={() => setShowContextMenu(false)}
            />
          )}
        </div>

        {/* Swipeable Outfit Display - FIXED HEIGHT */}
        <div 
          style={{ 
            position: 'relative',
            height: 'calc(100vh - 280px)',
            marginBottom: '10px',
            flexShrink: 0
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Outfit Card with Swipe Animation */}
          <div style={{
            background: 'white',
            borderRadius: '14px',
            padding: '10px',
            boxShadow: '0 8px 24px rgba(236, 72, 153, 0.2)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transform: swipeDirection === 'left' ? 'translateX(-100%) rotate(-10deg)' : 
                       swipeDirection === 'right' ? 'translateX(100%) rotate(10deg)' : 'none',
            opacity: swipeDirection ? 0.5 : 1,
            transition: 'all 0.3s ease-out'
          }}>
            {/* Context Badge */}
            <div style={{ 
              display: 'flex', 
              gap: '6px', 
              marginBottom: '6px',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <span style={{
                background: '#FDF2F8',
                color: '#EC4899',
                padding: '3px 8px',
                borderRadius: '8px',
                fontSize: '10px',
                fontWeight: '600',
                textTransform: 'capitalize'
              }}>
                {weatherOptions.find(w => w.value === context.weather)?.icon} {context.weather}
              </span>
              <span style={{
                background: '#FDF2F8',
                color: '#EC4899',
                padding: '3px 8px',
                borderRadius: '8px',
                fontSize: '10px',
                fontWeight: '600',
                textTransform: 'capitalize'
              }}>
                {occasionOptions.find(o => o.value === context.occasion)?.icon} {context.occasion}
              </span>
            </div>

            {/* Swipe Instruction */}
            <p style={{ 
              textAlign: 'center', 
              fontSize: '9px', 
              color: '#9CA3AF',
              marginBottom: '6px',
              fontStyle: 'italic',
              flexShrink: 0
            }}>
              ← Swipe to see more →
            </p>

            {/* Outfit Items - Horizontal Grid */}
            <div style={{ 
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '6px',
              minHeight: 0
            }}>
              {outerwearItem && (
                <div style={{
                  background: '#FDF2F8',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '2px solid #EC4899',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 0
                  }}>
                    <img 
                      src={outerwearItem.imageUrl}
                      alt={outerwearItem.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        target.parentElement!.innerHTML = `<div style="font-size: 28px;">🧥</div>`
                      }}
                    />
                  </div>
                  <div style={{
                    background: '#EC4899',
                    color: 'white',
                    padding: '3px',
                    fontSize: '8px',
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
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '2px solid #EC4899',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 0
                  }}>
                    <img 
                      src={topItem.imageUrl}
                      alt={topItem.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        target.parentElement!.innerHTML = `<div style="font-size: 28px;">👕</div>`
                      }}
                    />
                  </div>
                  <div style={{
                    background: '#EC4899',
                    color: 'white',
                    padding: '3px',
                    fontSize: '8px',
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
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '2px solid #EC4899',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 0
                  }}>
                    <img 
                      src={bottomItem.imageUrl}
                      alt={bottomItem.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        target.parentElement!.innerHTML = `<div style="font-size: 28px;">👖</div>`
                      }}
                    />
                  </div>
                  <div style={{
                    background: '#EC4899',
                    color: 'white',
                    padding: '3px',
                    fontSize: '8px',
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
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '2px solid #EC4899',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 0
                  }}>
                    <img 
                      src={shoesItem.imageUrl}
                      alt={shoesItem.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                        target.parentElement!.innerHTML = `<div style="font-size: 28px;">👞</div>`
                      }}
                    />
                  </div>
                  <div style={{
                    background: '#EC4899',
                    color: 'white',
                    padding: '3px',
                    fontSize: '8px',
                    fontWeight: 'bold',
                    textAlign: 'center'
                  }}>
                    SHOES
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Feedback Buttons - ALWAYS VISIBLE */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', paddingBottom: '90px', flexShrink: 0 }}>
          <button
            onClick={handleDislike}
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: currentFeedback === 'dislike' ? '#DC2626' : 'white',
              border: '3px solid #DC2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: currentFeedback === 'dislike' ? '0 4px 12px rgba(220, 38, 38, 0.4)' : '0 4px 12px rgba(220, 38, 38, 0.2)'
            }}
          >
            <X size={30} color={currentFeedback === 'dislike' ? 'white' : '#DC2626'} />
          </button>

          <button
            onClick={handleRegenerate}
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: 'white',
              border: '2px solid #EC4899',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(236, 72, 153, 0.2)'
            }}
          >
            <RotateCcw size={22} color="#EC4899" />
          </button>

          <button
            onClick={handleLoveAndSave}
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              background: '#EC4899',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(236, 72, 153, 0.6)'
            }}
          >
            <Heart 
              size={30} 
              color="white"
              fill="white"
            />
          </button>
        </div>
      </div>
      
      <BottomNav />
    </div>
  )
}