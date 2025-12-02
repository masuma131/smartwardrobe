import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockWardrobe } from '../../lib/mock-wardrobe'
import { trackEvent } from '../../lib/analytics'
import { Check, Sparkles, X, Sun, CloudRain, Snowflake, Flame, Coffee, Briefcase, Dumbbell, PartyPopper } from 'lucide-react'
import type { ClothingItem, OutfitContext } from '../../lib/types'
import BottomNav from './components/BottomNav'

export default function CapsuleBuilderScreen() {
  const navigate = useNavigate()
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([])
  const [activeCategory, setActiveCategory] = useState<'top' | 'bottom' | 'shoes' | 'outerwear'>('top')
  const [showContextModal, setShowContextModal] = useState(false)
  const [context, setContext] = useState<OutfitContext>({ weather: 'sunny', occasion: 'casual' })

  const categories = [
    { value: 'top' as const, label: 'Tops', icon: '👕', target: 5 },
    { value: 'bottom' as const, label: 'Bottoms', icon: '👖', target: 3 },
    { value: 'shoes' as const, label: 'Shoes', icon: '👞', target: 2 },
    { value: 'outerwear' as const, label: 'Outerwear', icon: '🧥', target: 2 }
  ]

  const weatherOptions = [
    { 
      value: 'sunny', 
      icon: Sun, 
      label: 'Sunny', 
      color: '#F59E0B', 
      gradient: 'linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)' 
    },
    { 
      value: 'rainy', 
      icon: CloudRain, 
      label: 'Rainy', 
      color: '#3B82F6', 
      gradient: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)' 
    },
    { 
      value: 'cold', 
      icon: Snowflake, 
      label: 'Cold', 
      color: '#06B6D4', 
      gradient: 'linear-gradient(135deg, #67E8F9 0%, #06B6D4 100%)' 
    },
    { 
      value: 'hot', 
      icon: Flame, 
      label: 'Hot', 
      color: '#EF4444', 
      gradient: 'linear-gradient(135deg, #FCA5A5 0%, #EF4444 100%)' 
    }
  ]

  const occasionOptions = [
    { 
      value: 'casual', 
      icon: Coffee, 
      label: 'Casual', 
      color: '#10B981', 
      gradient: 'linear-gradient(135deg, #6EE7B7 0%, #10B981 100%)' 
    },
    { 
      value: 'formal', 
      icon: Briefcase, 
      label: 'Formal', 
      color: '#8B5CF6', 
      gradient: 'linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%)' 
    },
    { 
      value: 'athletic', 
      icon: Dumbbell, 
      label: 'Athletic', 
      color: '#F97316', 
      gradient: 'linear-gradient(135deg, #FDBA74 0%, #F97316 100%)' 
    },
    { 
      value: 'party', 
      icon: PartyPopper, 
      label: 'Party', 
      color: '#EC4899', 
      gradient: 'linear-gradient(135deg, #F9A8D4 0%, #EC4899 100%)' 
    }
  ]

  const categoryItems = mockWardrobe.filter(item => item.category === activeCategory)
  const totalTarget = categories.reduce((sum, cat) => sum + cat.target, 0)
  const progress = (selectedItems.length / totalTarget) * 100

  const isItemSelected = (itemId: string) => {
    return selectedItems.some(item => item.id === itemId)
  }

  const toggleItem = (item: ClothingItem) => {
    if (isItemSelected(item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id))
      trackEvent('capsule', 'item_removed', { itemId: item.id })
    } else {
      setSelectedItems([...selectedItems, item])
      trackEvent('capsule', 'item_added', { itemId: item.id })
    }
  }

  const handleGenerateOutfits = () => {
    if (selectedItems.length === 0) {
      alert('Please select at least some items for your capsule first!')
      return
    }
    
    // Show context modal instead of navigating directly
    setShowContextModal(true)
  }

  const handleConfirmContext = () => {
    trackEvent('capsule', 'generate_outfits', { itemCount: selectedItems.length, context })
    setShowContextModal(false)
    navigate('/capsule/outfits', { 
      state: { 
        capsuleItems: selectedItems,
        context: context
      } 
    })
  }

  const handleContextChange = (type: 'weather' | 'occasion', value: string) => {
    setContext({ ...context, [type]: value })
  }

  return (
    <div style={{ 
      height: '100vh',
      background: '#ECFDF5',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Floating Header Card */}
      <div style={{
        margin: '16px 16px 0',
        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
        borderRadius: '24px',
        padding: '20px',
        color: 'white',
        boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)',
        flexShrink: 0
      }}>
        <div style={{ marginBottom: '12px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '6px' }}>
            Build Capsule
          </h1>
          <p style={{ fontSize: '13px', opacity: 0.9 }}>
            Select {totalTarget} essential pieces
          </p>
        </div>
        
        {/* Progress Section */}
        <div style={{ 
          background: 'rgba(255,255,255,0.15)',
          borderRadius: '12px',
          padding: '10px',
          marginBottom: '12px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600' }}>Progress</span>
            <span style={{ fontSize: '12px', fontWeight: '700' }}>
              {selectedItems.length} / {totalTarget}
            </span>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '10px',
            height: '8px',
            overflow: 'hidden'
          }}>
            <div style={{
              background: 'white',
              height: '100%',
              width: `${progress}%`,
              transition: 'width 0.3s',
              borderRadius: '10px'
            }} />
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerateOutfits}
          disabled={selectedItems.length === 0}
          style={{
            width: '100%',
            background: 'white',
            color: '#059669',
            border: 'none',
            padding: '12px',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: selectedItems.length === 0 ? 'not-allowed' : 'pointer',
            opacity: selectedItems.length === 0 ? 0.5 : 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          <Sparkles size={18} />
          Generate Outfits
        </button>
      </div>

      {/* Category Pills */}
      <div style={{
        padding: '16px',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        flexShrink: 0
      }}>
        {categories.map((cat) => {
          const selected = selectedItems.filter(item => item.category === cat.value).length
          const isComplete = selected >= cat.target
          const isActive = activeCategory === cat.value
          
          return (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              style={{
                padding: '12px 20px',
                borderRadius: '16px',
                border: 'none',
                background: isActive ? 'linear-gradient(135deg, #10B981, #059669)' : 'white',
                color: isActive ? 'white' : '#374151',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minWidth: 'fit-content',
                position: 'relative',
                boxShadow: isActive ? '0 6px 20px rgba(16, 185, 129, 0.3)' : '0 2px 8px rgba(0,0,0,0.05)',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ fontSize: '24px' }}>{cat.icon}</span>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>
                  {cat.label}
                </p>
                <p style={{ 
                  fontSize: '11px',
                  fontWeight: '600',
                  opacity: isActive ? 0.9 : 0.6
                }}>
                  {selected}/{cat.target} selected
                </p>
              </div>
              {isComplete && (
                <div style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  background: '#FBBF24',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '3px solid #ECFDF5'
                }}>
                  <Check size={14} color="white" strokeWidth={3} />
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Items Grid */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '0 16px 100px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '12px'
        }}>
          {categoryItems.map((item) => {
            const selected = isItemSelected(item.id)
            
            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item)}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: selected ? '3px solid #10B981' : '3px solid transparent',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.2s',
                  boxShadow: selected ? '0 8px 24px rgba(16, 185, 129, 0.25)' : '0 2px 8px rgba(0,0,0,0.06)',
                  transform: selected ? 'scale(0.98)' : 'scale(1)'
                }}
              >
                {/* Item Image */}
                <div style={{
                  width: '100%',
                  aspectRatio: '1',
                  background: '#F9FAFB',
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
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:56px;">${emoji}</div>`
                    }}
                  />
                  
                  {/* Selection Overlay */}
                  {selected && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'rgba(16, 185, 129, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <div style={{
                        background: '#10B981',
                        borderRadius: '50%',
                        width: '48px',
                        height: '48px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.5)'
                      }}>
                        <Check size={28} color="white" strokeWidth={3} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Item Info */}
                <div style={{ padding: '12px' }}>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '700',
                    color: selected ? '#059669' : '#1F2937',
                    marginBottom: '6px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.name}
                  </p>

                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {item.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '10px',
                          padding: '4px 8px',
                          background: selected ? '#D1FAE5' : '#F3F4F6',
                          color: selected ? '#059669' : '#6B7280',
                          borderRadius: '6px',
                          fontWeight: '600'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
{/* Context Modal - Slide Up from Bottom */}
      {showContextModal && (
        <>
          {/* Backdrop */}
          <div 
            onClick={() => setShowContextModal(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 1000,
              animation: 'fadeIn 0.3s'
            }}
          />

          {/* Modal */}
          <div style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'white',
            borderTopLeftRadius: '32px',
            borderTopRightRadius: '32px',
            padding: '24px 20px',
            paddingBottom: 'calc(20px + env(safe-area-inset-bottom))',
            zIndex: 1001,
            boxShadow: '0 -10px 40px rgba(0,0,0,0.2)',
            animation: 'slideUp 0.3s',
            overflow: 'hidden'
          }}>
            {/* Drag Handle */}
            <div style={{
              width: '40px',
              height: '4px',
              background: '#E5E7EB',
              borderRadius: '2px',
              margin: '0 auto 20px'
            }} />

            {/* Close Button */}
            <button
              onClick={() => setShowContextModal(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#F3F4F6',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} color="#6B7280" />
            </button>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#059669', marginBottom: '4px' }}>
                Set Your Vibe
              </h2>
              <p style={{ fontSize: '12px', color: '#6B7280' }}>
                Choose weather & occasion
              </p>
            </div>

            {/* Weather Selection */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ 
                fontSize: '10px', 
                fontWeight: '800', 
                color: '#059669',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '10px'
              }}>
                Weather
              </h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                {weatherOptions.map((option) => {
                  const isSelected = context.weather === option.value
                  const IconComponent = option.icon
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleContextChange('weather', option.value)}
                      style={{
                        padding: '12px',
                        borderRadius: '14px',
                        border: isSelected ? `2.5px solid ${option.color}` : '2.5px solid #F3F4F6',
                        background: isSelected ? option.gradient : 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s',
                        transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                        boxShadow: isSelected ? `0 4px 16px ${option.color}40` : '0 2px 6px rgba(0,0,0,0.05)'
                      }}
                    >
                      <IconComponent 
                        size={28} 
                        color={isSelected ? 'white' : option.color}
                        strokeWidth={2.5}
                      />
                      <span style={{ 
                        fontSize: '13px', 
                        fontWeight: '700',
                        color: isSelected ? 'white' : '#374151'
                      }}>
                        {option.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Occasion Selection */}
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ 
                fontSize: '10px', 
                fontWeight: '800', 
                color: '#059669',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '10px'
              }}>
                Occasion
              </h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px'
              }}>
                {occasionOptions.map((option) => {
                  const isSelected = context.occasion === option.value
                  const IconComponent = option.icon
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleContextChange('occasion', option.value)}
                      style={{
                        padding: '12px',
                        borderRadius: '14px',
                        border: isSelected ? `2.5px solid ${option.color}` : '2.5px solid #F3F4F6',
                        background: isSelected ? option.gradient : 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s',
                        transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                        boxShadow: isSelected ? `0 4px 16px ${option.color}40` : '0 2px 6px rgba(0,0,0,0.05)'
                      }}
                    >
                      <IconComponent 
                        size={28} 
                        color={isSelected ? 'white' : option.color}
                        strokeWidth={2.5}
                      />
                      <span style={{ 
                        fontSize: '13px', 
                        fontWeight: '700',
                        color: isSelected ? 'white' : '#374151'
                      }}>
                        {option.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Confirm Button */}
            <button
              onClick={handleConfirmContext}
              style={{
                width: '100%',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                color: 'white',
                padding: '14px',
                borderRadius: '14px',
                border: 'none',
                fontSize: '15px',
                fontWeight: '800',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(16, 185, 129, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Sparkles size={18} />
              Generate My Outfits
            </button>
          </div>
        </>
      )}

      <BottomNav />

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
          }
        `}
      </style>
    </div>
  )
}