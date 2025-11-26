import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Outfit } from '../../lib/types'
import { X, Check } from 'lucide-react'

interface SwipeCardProps {
  outfit: Outfit
  index: number
  totalCards: number
  onSwipeComplete: (direction: 'left' | 'right') => void
  onInspect: () => void
}

export default function SwipeCard({
  outfit,
  index,
  totalCards,
  onSwipeComplete,
  onInspect: _onInspect
}: SwipeCardProps) {
  const [startSwipeTime, setStartSwipeTime] = useState<number | null>(null)
  const item = outfit.items[0] // Get the single item being swiped

  const handleDragEnd = (_event: any, info: any) => {
    const swipeThreshold = 100
    const swipeVelocityThreshold = 500

    const swipeDistance = info.offset.x
    const swipeVelocity = info.velocity.x

    // Determine if it's a swipe or just a drag
    if (
      Math.abs(swipeDistance) > swipeThreshold ||
      Math.abs(swipeVelocity) > swipeVelocityThreshold
    ) {
      const direction = swipeDistance > 0 ? 'right' : 'left'

      // Calculate swipe speed
      const endSwipeTime = Date.now()
      const swipeSpeed = startSwipeTime 
        ? (endSwipeTime - startSwipeTime) / 1000 
        : 0

      // Track the swipe
      window.dispatchEvent(
        new CustomEvent('outfit-swiped', {
          detail: { direction, speed: swipeSpeed, outfitId: outfit.id }
        })
      )

      // Call the callback with direction
      onSwipeComplete(direction)
    }
  }

  if (!item) return null

  return (
    <motion.div
      className="absolute w-full h-full"
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        zIndex: totalCards - index
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      drag="x"
      dragElastic={0.2}
      onDragStart={() => setStartSwipeTime(Date.now())}
      onDragEnd={handleDragEnd}
      style={{
        cursor: 'grab',
        touchAction: 'none'
      }}
    >
      <div
        className="w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        style={{
          pointerEvents: 'auto',
          userSelect: 'none'
        }}
      >
        {/* Card Header with Category */}
        <div className="px-6 pt-4 pb-2 flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-500">
            {index + 1} of {totalCards}
          </span>
          <div className="flex gap-2">
            <div className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">
              ✓ Accept (Right)
            </div>
            <div className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-full font-medium">
              ✕ Reject (Left)
            </div>
          </div>
        </div>

        {/* Item Display - Large & Centered */}
        <div className="flex-1 px-6 py-8 flex flex-col items-center justify-center" style={{ touchAction: 'none' }}>
          <div className="w-full max-w-xs aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden flex items-center justify-center mb-6 shadow-lg">
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover"
                draggable={false}
              />
            ) : (
              <div className="text-8xl">
                {item.category === 'top' && '👕'}
                {item.category === 'bottom' && '👖'}
                {item.category === 'shoes' && '👟'}
                {item.category === 'outerwear' && '🧥'}
              </div>
            )}
          </div>

          {/* Item Name & Details */}
          <div className="text-center">
            <h3 className="font-bold text-xl text-gray-900 mb-2">{item.name}</h3>
            <p className="text-sm text-gray-600 capitalize font-medium mb-3">
              {item.category}
            </p>
            
            {/* Tags */}
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center">
                {item.tags.map(tag => (
                  <span key={tag} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Swipe Instructions Footer */}
        <div className="px-6 py-3 border-t border-gray-200 bg-blue-50 text-center text-sm text-blue-700 font-medium">
          👈 Drag left to reject • Drag right to accept 👉
        </div>

        {/* Swipe Indicators */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-6 py-4">
          {/* Left indicator - Reject */}
          <motion.div
            className="absolute left-4 top-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 0.7, scale: 1 }}
          >
            <div className="flex flex-col items-center gap-2">
              <X className="w-12 h-12 text-red-500 font-bold stroke-3" />
              <span className="text-red-500 font-bold text-lg">Reject</span>
            </div>
          </motion.div>

          {/* Right indicator - Accept */}
          <motion.div
            className="absolute right-4 top-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 0.7, scale: 1 }}
          >
            <div className="flex flex-col items-center gap-2">
              <Check className="w-12 h-12 text-green-500 font-bold stroke-3" />
              <span className="text-green-500 font-bold text-lg">Accept</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
