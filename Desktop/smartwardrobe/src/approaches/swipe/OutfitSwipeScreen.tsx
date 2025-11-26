import { useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { getNextCategoryItem } from '../../lib/outfit-engine'
import { trackEvent } from '../../lib/analytics'
import type { OutfitContext, ClothingItem, Outfit } from '../../lib/types'
import SwipeCard from './SwipeCard'
import { RotateCcw } from 'lucide-react'
import './swipe.css'

const CATEGORIES = ['top', 'bottom', 'shoes'] as const

export default function OutfitSwipeScreen() {
  const navigate = useNavigate()
  const [context, setContext] = useState<OutfitContext | null>(null)
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0) // 0=top, 1=bottom, 2=shoes
  const [currentItem, setCurrentItem] = useState<ClothingItem | null>(null)
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([]) // [top, bottom, shoes]
  const [rejectedItemsByCategory, setRejectedItemsByCategory] = useState<Record<string, string[]>>({
    top: [],
    bottom: [],
    shoes: []
  })
  const [isLoading, setIsLoading] = useState(true)

  // Initialize
  useEffect(() => {
    const contextStr = sessionStorage.getItem('outfit_context')
    if (!contextStr) {
      navigate('/swipe/context')
      return
    }

    const parsedContext = JSON.parse(contextStr) as OutfitContext
    setContext(parsedContext)
    
    // Get first top
    const firstTop = getNextCategoryItem('top', parsedContext, [])
    setCurrentItem(firstTop)
    setIsLoading(false)

    trackEvent('swipe', 'swipe_started', {
      context: parsedContext
    })
  }, [navigate])

  // Listen for swipe events from SwipeCard
  useEffect(() => {
    if (!currentItem || !context) return

    const handleSwipe = (e: Event) => {
      const customEvent = e as CustomEvent
      const { direction } = customEvent.detail

      const currentCategory = CATEGORIES[currentCategoryIndex]

      if (direction === 'right') {
        // Accepted - add to selected items
        const newSelected = [...selectedItems]
        newSelected[currentCategoryIndex] = currentItem
        setSelectedItems(newSelected)
        
        trackEvent('swipe', 'item_accepted', {
          category: currentCategory,
          itemId: currentItem.id
        })

        // Move to next category
        if (currentCategoryIndex < 2) {
          const nextCategory = CATEGORIES[currentCategoryIndex + 1]
          const nextItem = getNextCategoryItem(nextCategory as any, context, rejectedItemsByCategory[nextCategory])
          setCurrentItem(nextItem)
          setCurrentCategoryIndex(currentCategoryIndex + 1)
        } else {
          // All categories done
          handleFinishSelection(newSelected)
        }
      } else {
        // Rejected - get next item in same category
        setRejectedItemsByCategory(prev => ({
          ...prev,
          [currentCategory]: [...prev[currentCategory], currentItem.id]
        }))
        
        const nextItem = getNextCategoryItem(currentCategory as any, context, [
          ...rejectedItemsByCategory[currentCategory],
          currentItem.id
        ])
        setCurrentItem(nextItem)
        
        trackEvent('swipe', 'item_rejected', {
          category: currentCategory,
          itemId: currentItem.id
        })
      }
    }

    window.addEventListener('outfit-swiped', handleSwipe)
    return () => window.removeEventListener('outfit-swiped', handleSwipe)
  }, [currentCategoryIndex, currentItem, selectedItems, context, rejectedItemsByCategory])

  const handleRegenerateItems = () => {
    if (!context) return

    setCurrentCategoryIndex(0)
    setSelectedItems([])
    setRejectedItemsByCategory({ top: [], bottom: [], shoes: [] })

    const firstTop = getNextCategoryItem('top', context, [])
    setCurrentItem(firstTop)

    trackEvent('swipe', 'selection_reset', {})
  }

  const handleFinishSelection = useCallback((finalSelectedItems: ClothingItem[]) => {
    if (finalSelectedItems.length < 3) {
      // Not all items selected
      const shouldRegenerate = window.confirm(
        'You haven\'t selected all items yet. Would you like to try again?'
      )
      if (shouldRegenerate) {
        handleRegenerateItems()
      } else {
        // Create outfit from what was selected
        const outfit: Outfit = {
          id: `outfit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          items: finalSelectedItems.filter(Boolean),
          context: context!,
          createdAt: Date.now()
        }
        sessionStorage.setItem('liked_outfits', JSON.stringify([outfit]))
        navigate('/swipe/saved')
      }
    } else {
      // All items selected - create outfit
      const outfit: Outfit = {
        id: `outfit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        items: finalSelectedItems as [ClothingItem, ClothingItem, ClothingItem],
        context: context!,
        createdAt: Date.now()
      }

      sessionStorage.setItem('liked_outfits', JSON.stringify([outfit]))
      
      trackEvent('swipe', 'selection_complete', {
        top: finalSelectedItems[0]?.id,
        bottom: finalSelectedItems[1]?.id,
        shoes: finalSelectedItems[2]?.id
      })

      navigate('/swipe/saved')
    }
  }, [context, navigate])

  if (isLoading) {
    return (
      <div className="swipe-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            display: 'inline-block', 
            animation: 'spin 1s linear infinite',
            width: '48px',
            height: '48px',
            border: '4px solid rgba(102, 126, 234, 0.2)',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            marginBottom: '16px'
          }} />
          <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '16px' }}>Loading items...</p>
        </div>
      </div>
    )
  }

  if (!context || !currentItem) {
    return null
  }

  const categoryNames = ['Top', 'Bottom', 'Shoes']
  const categoryEmojis: Record<string, string> = { top: '👕', bottom: '👖', shoes: '👟' }
  const currentCategory = CATEGORIES[currentCategoryIndex]
  const categoryEmoji = categoryEmojis[currentCategory]

  return (
    <div className="swipe-container" style={{ paddingBottom: '128px' }}>
      <div className="swipe-content" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px', textAlign: 'center', color: 'white' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '900', margin: '0 0 8px 0' }}>Build Your Outfit</h1>
          <p style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)', margin: '0' }}>
            👈 Swipe LEFT to reject • Swipe RIGHT to accept 👉
          </p>
        </div>

        {/* Progress */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          marginBottom: '24px',
          color: 'white',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '800', color: selectedItems[0] ? '#10b981' : 'rgba(255, 255, 255, 0.5)' }}>
              {selectedItems[0] ? '✓' : '○'} Top
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '800', color: selectedItems[1] ? '#10b981' : 'rgba(255, 255, 255, 0.5)' }}>
              {selectedItems[1] ? '✓' : '○'} Bottom
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: '800', color: selectedItems[2] ? '#10b981' : 'rgba(255, 255, 255, 0.5)' }}>
              {selectedItems[2] ? '✓' : '○'} Shoes
            </div>
          </div>
        </div>

        {/* Current Category Display */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          border: '2px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '24px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', opacity: 0.8 }}>
            Selecting
          </div>
          <div style={{ fontSize: '24px', fontWeight: '800' }}>
            {categoryEmoji} {categoryNames[currentCategoryIndex]}
          </div>
        </div>

        {/* Swipe Card Area */}
        <div style={{ position: 'relative', height: '500px', marginBottom: '32px' }}>
          <AnimatePresence>
            {currentItem && (
              <SwipeCard
                key={`${currentItem.id}-${currentCategoryIndex}`}
                outfit={{ 
                  id: currentItem.id,
                  items: [currentItem],
                  context,
                  createdAt: Date.now()
                }}
                index={currentCategoryIndex}
                totalCards={3}
                onSwipeComplete={() => {}}
                onInspect={() => {}}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Quick Actions - footer bar so it doesn't overlap the swipe card */}
        

        {/* Instructions */}
        <div style={{
          background: 'rgba(102, 126, 234, 0.08)',
          border: '1px solid rgba(102, 126, 234, 0.15)',
          borderRadius: '12px',
          padding: '16px',
          fontSize: '13px',
          color: '#475569',
          lineHeight: '1.6',
          textAlign: 'center'
        }}>
          ℹ️ <strong>How it works:</strong> Keep swiping right to accept an item. Each rejection shows a new option in the same category. Once you accept a top, bottom, and shoes, you're done!
        </div>
      </div>
      {/* Fixed footer actions (keeps buttons off the card and visible on all viewports) */}
      <div style={{ position: 'fixed', left: 0, right: 0, bottom: 20, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
        <div style={{ maxWidth: '600px', width: '100%', padding: '8px', pointerEvents: 'auto' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleRegenerateItems}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: 'white',
                border: '2px solid #e2e8f0',
                color: '#475569',
                fontWeight: '700',
                padding: '14px 16px',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontSize: '14px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#667eea'
                e.currentTarget.style.background = 'rgba(102, 126, 234, 0.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0'
                e.currentTarget.style.background = 'white'
              }}
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              onClick={() => handleFinishSelection(selectedItems)}
              style={{
                flex: 1,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                fontWeight: '700',
                padding: '14px 16px',
                borderRadius: '12px',
                cursor: 'pointer',
                border: 'none',
                fontSize: '14px',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                boxShadow: '0 8px 24px rgba(102, 126, 234, 0.3)',
                opacity: selectedItems.length === 3 ? 1 : 0.5
              }}
              disabled={selectedItems.length < 3}
              onMouseEnter={(e) => {
                if (selectedItems.length === 3) {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.4)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.3)'
              }}
            >
              {selectedItems.length === 3 ? 'Complete Selection' : `Select All Items (${selectedItems.length}/3)`}
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
