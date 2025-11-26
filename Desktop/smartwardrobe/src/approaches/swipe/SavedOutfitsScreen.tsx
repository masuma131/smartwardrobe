import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { trackEvent } from '../../lib/analytics'
import type { Outfit, OutfitContext } from '../../lib/types'
import { CheckCircle, ChevronLeft, RotateCcw } from 'lucide-react'
import './swipe.css'

export default function SavedOutfitsScreen() {
  const navigate = useNavigate()
  const [likedOutfits, setLikedOutfits] = useState<Outfit[]>([])
  const [context, setContext] = useState<OutfitContext | null>(null)
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null)
  const [participantId, setParticipantId] = useState('')

  useEffect(() => {
    const likedStr = sessionStorage.getItem('liked_outfits')
    const contextStr = sessionStorage.getItem('outfit_context')
    const pId = sessionStorage.getItem('participantId')

    if (!likedStr || !contextStr) {
      navigate('/swipe/outfits')
      return
    }

    const parsed = JSON.parse(likedStr) as Outfit[]
    const parsedContext = JSON.parse(contextStr) as OutfitContext

    setLikedOutfits(parsed)
    setContext(parsedContext)
    setParticipantId(pId || 'Unknown')

    // Select first outfit by default if no selection
    if (parsed.length > 0 && !selectedOutfit) {
      setSelectedOutfit(parsed[0])
    }

    trackEvent('swipe', 'saved_screen_viewed', {
      totalLikedOutfits: parsed.length,
      participantId: pId
    })
  }, [navigate, selectedOutfit])

  const handleConfirmSelection = () => {
    if (!selectedOutfit || !context) return

    const taskEndTime = Date.now()
    const taskStartTime = parseInt(sessionStorage.getItem('swipe_task_start') || '0')
    const timeElapsed = taskEndTime - taskStartTime

    trackEvent('swipe', 'outfit_saved', {
      outfitId: selectedOutfit.id,
      timeElapsed,
      totalLikedOutfits: likedOutfits.length,
      participantId,
      context
    })

    // Store final selected outfit
    sessionStorage.setItem('final_outfit', JSON.stringify(selectedOutfit))

    navigate('/swipe/confirm')
  }

  const handleBackToSwipe = () => {
    navigate('/swipe/outfits')
  }

  const handleStartOver = () => {
    // Clear session and go back to context
    sessionStorage.removeItem('liked_outfits')
    sessionStorage.removeItem('inspecting_outfit')
    sessionStorage.removeItem('outfit_context')
    navigate('/swipe/context')
  }

  if (!context) {
    return null
  }

  return (
    <div className="swipe-container min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pb-32">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBackToSwipe}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Select Your Outfit</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Main Display */}
        {selectedOutfit && (
          <motion.div
            key={selectedOutfit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Selected Outfit Preview */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">Your Selected Outfit</h2>

                {/* Items Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {selectedOutfit.items.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="aspect-square max-h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-contain"
                                draggable={false}
                              />
                            ) : (
                          <div className="text-4xl">
                            {item.category === 'top' && '👕'}
                            {item.category === 'bottom' && '👖'}
                            {item.category === 'shoes' && '👟'}
                            {item.category === 'outerwear' && '🧥'}
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-600 uppercase">
                          {item.category}
                        </p>
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Item Details */}
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Outfit Details</h3>
                  <div className="space-y-2">
                    {selectedOutfit.items.map(item => (
                      <div key={item.id} className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold mt-1">✓</span>
                        <div>
                          <p className="font-medium text-gray-900">
                            {item.category.charAt(0).toUpperCase() + item.category.slice(1)}: {item.name}
                          </p>
                          <p className="text-xs text-gray-600 flex flex-wrap gap-1">
                            {item.tags.map(tag => (
                              <span key={tag} className="bg-gray-100 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Context Match */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm font-semibold text-green-700 flex items-center gap-2 mb-2">
                    <CheckCircle className="w-5 h-5" />
                    Perfect for your scenario
                  </p>
                  <p className="text-sm text-green-700">
                    <span className="font-medium">Weather:</span> {context.weather} •{' '}
                    <span className="font-medium">Occasion:</span> {context.occasion}
                    {context.mood && (
                      <>
                        {' '}• <span className="font-medium">Mood:</span> {context.mood}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Liked Outfits Carousel - Only if multiple */}
        {likedOutfits.length > 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">
              Other Liked Outfits ({likedOutfits.length - 1})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {likedOutfits.map((outfit, idx) => (
                <motion.button
                  key={outfit.id}
                  onClick={() => setSelectedOutfit(outfit)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-left p-4 rounded-xl transition-all border-2 ${
                    selectedOutfit?.id === outfit.id
                      ? 'border-blue-600 bg-blue-50 shadow-lg'
                      : 'border-gray-200 bg-white hover:border-blue-300'
                  }`}
                >
                  <p className="font-semibold text-gray-900 mb-3">Option {idx + 1}</p>
                  <div className="space-y-1">
                    {outfit.items.map(item => (
                      <p key={item.id} className="text-sm text-gray-600">
                        {item.name}
                      </p>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* No Liked Outfits Message */}
        {likedOutfits.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center space-y-4">
            <p className="text-lg font-semibold text-yellow-900">
              No outfits liked yet
            </p>
            <p className="text-yellow-700">
              Swipe through more outfits or generate a new set
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleBackToSwipe}
                className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Keep Swiping
              </button>
              <button
                onClick={handleStartOver}
                className="flex-1 bg-white border border-yellow-300 hover:border-yellow-400 text-yellow-700 font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Start Over
              </button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {likedOutfits.length > 0 && selectedOutfit && (
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleBackToSwipe}
              className="flex-1 bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-4 px-6 rounded-lg transition-colors"
            >
              Back to Swiping
            </button>
            <button
              onClick={handleConfirmSelection}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Confirm & Complete
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
