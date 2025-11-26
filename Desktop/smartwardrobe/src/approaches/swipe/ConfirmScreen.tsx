import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { trackEvent } from '../../lib/analytics'
import type { Outfit, OutfitContext } from '../../lib/types'
import { CheckCircle, Home, RotateCcw } from 'lucide-react'
import './swipe.css'

export default function ConfirmScreen() {
  const navigate = useNavigate()
  const [outfit, setOutfit] = useState<Outfit | null>(null)
  const [context, setContext] = useState<OutfitContext | null>(null)
  const [participantId, setParticipantId] = useState('')
  const [taskDuration, setTaskDuration] = useState(0)

  useEffect(() => {
    const outfitStr = sessionStorage.getItem('final_outfit')
    const contextStr = sessionStorage.getItem('outfit_context')
    const pId = sessionStorage.getItem('participantId')
    const startTimeStr = sessionStorage.getItem('swipe_task_start')
    const startTime = startTimeStr ? parseInt(startTimeStr) : 0

    if (!outfitStr) {
      navigate('/swipe/onboarding')
      return
    }

    const parsed = JSON.parse(outfitStr) as Outfit
    const parsedContext = JSON.parse(contextStr || '{}') as OutfitContext

    setOutfit(parsed)
    setContext(parsedContext)
    setParticipantId(pId || 'Unknown')

    if (startTime > 0) {
      const duration = Math.floor((Date.now() - startTime) / 1000)
      setTaskDuration(duration)
    }

    trackEvent('swipe', 'task_completed', {
      outfitId: parsed.id,
      participantId: pId,
      taskDuration,
      context: parsedContext
    })
  }, [navigate, taskDuration])

  const handleNewTask = () => {
    // Clear session for new task
    sessionStorage.removeItem('liked_outfits')
    sessionStorage.removeItem('inspecting_outfit')
    sessionStorage.removeItem('outfit_context')
    sessionStorage.removeItem('final_outfit')
    sessionStorage.removeItem('swipe_task_start')

    navigate('/swipe/context')
  }

  const handleStartNew = () => {
    // Complete flow - go back to onboarding
    sessionStorage.clear()
    navigate('/swipe/onboarding')
  }

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}m ${secs}s`
  }

  return (
    <div className="swipe-container min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-center p-6 pb-20">
      <div className="w-full max-w-md space-y-8">
        {/* Success Animation */}
        <div className="flex justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          >
            <div className="relative w-24 h-24">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-4 border-transparent border-t-green-600 border-r-green-400 rounded-full"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <CheckCircle className="w-16 h-16 text-green-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center space-y-3"
        >
          <h1 className="text-4xl font-bold text-gray-900">Task Complete!</h1>
          <p className="text-lg text-gray-600">
            Your outfit has been saved
          </p>
        </motion.div>

        {/* Selected Outfit Preview */}
        {outfit && context && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
          >
            <h2 className="font-bold text-gray-900">Your Selected Outfit</h2>

            {/* Items Grid */}
            <div className="grid grid-cols-2 gap-3">
              {outfit.items.map(item => (
                <div key={item.id} className="space-y-2">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-contain max-h-40"
                        draggable={false}
                      />
                    ) : (
                      <div className="text-3xl">
                        {item.category === 'top' && '👕'}
                        {item.category === 'bottom' && '👖'}
                        {item.category === 'shoes' && '👟'}
                        {item.category === 'outerwear' && '🧥'}
                      </div>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-gray-600 uppercase">
                    {item.category}
                  </p>
                  <p className="text-sm font-medium text-gray-900 line-clamp-2">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>

            {/* Scenario Info */}
            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm font-semibold text-gray-900 mb-2">
                Scenario: {context.weather} weather, {context.occasion} occasion
              </p>
              {context.mood && (
                <p className="text-sm text-gray-700">Mood: {context.mood}</p>
              )}
            </div>
          </motion.div>
        )}

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 gap-3"
        >
          <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
            <p className="text-xs text-gray-600 uppercase font-semibold">
              Participant ID
            </p>
            <p className="text-lg font-bold text-blue-600 mt-1">{participantId}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center border border-purple-200">
            <p className="text-xs text-gray-600 uppercase font-semibold">
              Time Spent
            </p>
            <p className="text-lg font-bold text-purple-600 mt-1">
              {formatDuration(taskDuration)}
            </p>
          </div>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4 text-center"
        >
          <p className="text-sm text-green-800">
            Thank you for using the Swipe Approach! Your interaction data has been recorded for analysis.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-3 pt-4"
        >
          <button
            onClick={handleNewTask}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try New Scenario
          </button>
          <button
            onClick={handleStartNew}
            className="w-full bg-white border border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Back to Start
          </button>
        </motion.div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 pt-4">
          Swipe Approach • Experiment Session
        </p>
      </div>
    </div>
  )
}
