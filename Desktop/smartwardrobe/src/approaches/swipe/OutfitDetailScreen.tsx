import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { swapItem, getAlternatives } from '../../lib/outfit-engine'
import { trackEvent } from '../../lib/analytics'
import type { Outfit, ClothingItem, OutfitContext } from '../../lib/types'
import { ChevronLeft, Shuffle } from 'lucide-react'
import './swipe.css'

export default function OutfitDetailScreen() {
  const navigate = useNavigate()
  const [outfit, setOutfit] = useState<Outfit | null>(null)
  const [context, setContext] = useState<OutfitContext | null>(null)
  const [swappingItem, setSwappingItem] = useState<ClothingItem | null>(null)
  const [alternatives, setAlternatives] = useState<ClothingItem[]>([])
  const [swapCount, setSwapCount] = useState(0)

  useEffect(() => {
    const outfitStr = sessionStorage.getItem('inspecting_outfit')
    const contextStr = sessionStorage.getItem('outfit_context')

    if (!outfitStr || !contextStr) {
      navigate('/swipe/outfits')
      return
    }

    const parsedOutfit = JSON.parse(outfitStr) as Outfit
    const parsedContext = JSON.parse(contextStr) as OutfitContext

    setOutfit(parsedOutfit)
    setContext(parsedContext)

    trackEvent('swipe', 'outfit_inspected', {
      outfitId: parsedOutfit.id,
      itemCount: parsedOutfit.items.length
    })
  }, [navigate])

  const handleSelectItemForSwap = (item: ClothingItem) => {
    if (!context) return

    setSwappingItem(item)
    const alts = getAlternatives(item.category, context, [item.id])
    setAlternatives(alts)

    trackEvent('swipe', 'item_selected_for_swap', {
      itemId: item.id,
      category: item.category,
      alternativesCount: alts.length
    })
  }

  const handleSwapItem = (newItem: ClothingItem) => {
    if (!outfit || !swappingItem) return

    const newOutfit = swapItem(outfit, swappingItem)
    setOutfit(newOutfit)
    setSwappingItem(null)
    setAlternatives([])
    setSwapCount(swapCount + 1)

    trackEvent('swipe', 'item_swapped', {
      oldItemId: swappingItem.id,
      newItemId: newItem.id,
      category: swappingItem.category
    })
  }

  const handleBack = () => {
    navigate('/swipe/outfits')
  }

  if (!outfit || !context) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Outfit Details</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Outfit Overview */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Your Outfit Preview</h2>

          {/* Grid of Items - Clickable for Swap */}
          <div className="grid grid-cols-2 gap-4">
            {outfit.items.map(item => (
              <motion.div
                key={item.id}
                className="cursor-pointer group relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectItemForSwap(item)}
              >
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden flex items-center justify-center relative">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-6xl">
                      {item.category === 'top' && '👕'}
                      {item.category === 'bottom' && '👖'}
                      {item.category === 'shoes' && '👟'}
                      {item.category === 'outerwear' && '🧥'}
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Shuffle className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Item Label */}
                <div className="mt-2">
                  <p className="text-sm font-semibold text-gray-900 capitalize">
                    {item.category}
                  </p>
                  <p className="text-xs text-gray-600 truncate">{item.name}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Swap Count */}
          {swapCount > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
              <p className="text-sm text-green-700 font-medium">
                ✓ {swapCount} item{swapCount !== 1 ? 's' : ''} swapped
              </p>
            </div>
          )}
        </div>

        {/* Item Details for Selection */}
        {swappingItem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 border-t-2 border-gray-200 pt-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900">
                Choose Alternative {swappingItem.category.charAt(0).toUpperCase() + swappingItem.category.slice(1)}
              </h3>
              <button
                onClick={() => {
                  setSwappingItem(null)
                  setAlternatives([])
                }}
                className="text-xs text-gray-500 hover:text-gray-700"
              >
                Cancel
              </button>
            </div>

            {/* Current Selection */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-xs text-gray-600 uppercase font-semibold mb-2">Currently Wearing:</p>
              {swappingItem.imageUrl ? (
                <img
                  src={swappingItem.imageUrl}
                  alt={swappingItem.name}
                  className="w-full h-32 object-cover rounded-lg mb-2"
                />
              ) : (
                <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-2 text-4xl">
                  {swappingItem.category === 'top' && '👕'}
                  {swappingItem.category === 'bottom' && '👖'}
                  {swappingItem.category === 'shoes' && '👟'}
                  {swappingItem.category === 'outerwear' && '🧥'}
                </div>
              )}
              <p className="font-semibold text-gray-900">{swappingItem.name}</p>
              <p className="text-xs text-gray-600 flex flex-wrap gap-1 mt-2">
                {swappingItem.tags.map(tag => (
                  <span key={tag} className="bg-white px-2 py-1 rounded text-xs">
                    {tag}
                  </span>
                ))}
              </p>
            </div>

            {/* Alternatives Grid */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">
                {alternatives.length} alternatives available
              </p>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {alternatives.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No other alternatives available for this context
                  </p>
                ) : (
                  alternatives.map(alt => (
                    <motion.button
                      key={alt.id}
                      onClick={() => handleSwapItem(alt)}
                      whileHover={{ scale: 1.02 }}
                      className="w-full text-left p-3 border border-gray-200 hover:border-blue-400 hover:bg-blue-50 rounded-lg transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        {alt.imageUrl ? (
                          <img
                            src={alt.imageUrl}
                            alt={alt.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                        ) : (
                          <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center text-xl">
                            {alt.category === 'top' && '👕'}
                            {alt.category === 'bottom' && '👖'}
                            {alt.category === 'shoes' && '👟'}
                            {alt.category === 'outerwear' && '🧥'}
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 truncate">{alt.name}</p>
                          <p className="text-xs text-gray-600 flex flex-wrap gap-1">
                            {alt.tags.slice(0, 2).map(tag => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </p>
                        </div>
                        <div className="text-blue-600 group-hover:text-blue-700 font-semibold">
                          →
                        </div>
                      </div>
                    </motion.button>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Context Info */}
        {!swappingItem && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <p className="font-semibold text-gray-900">Context</p>
            <div className="text-gray-700 space-y-1">
              <p>
                <span className="font-medium">Weather:</span> {context.weather}
              </p>
              <p>
                <span className="font-medium">Occasion:</span> {context.occasion}
              </p>
              {context.mood && (
                <p>
                  <span className="font-medium">Mood:</span> {context.mood}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {!swappingItem && (
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleBack}
              className="flex-1 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Keep Swiping
            </button>
            <button
              onClick={() => {
                // This outfit can be saved later from the saved screen
                trackEvent('swipe', 'detail_screen_approved', {
                  outfitId: outfit.id,
                  swapsInSession: swapCount
                })
                navigate('/swipe/outfits')
              }}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
            >
              Good to Go
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
