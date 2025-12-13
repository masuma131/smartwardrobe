import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Sparkles } from 'lucide-react'
import { trackEvent } from '../../lib/analytics'

export default function AddClothingScreen() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Image, 2: Details, 3: Tags
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<'top' | 'bottom' | 'shoes' | 'outerwear' | ''>('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const totalSteps = 3

  const categories = [
    { value: 'top', label: 'Tops', icon: '👕', color: '#10B981' },
    { value: 'bottom', label: 'Bottoms', icon: '👖', color: '#059669' },
    { value: 'shoes', label: 'Shoes', icon: '👞', color: '#34D399' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥', color: '#047857' }
  ]

  const allTags = [
    'casual', 'formal', 'professional', 'party', 'athletic',
    'warm', 'cold', 'rainy', 'sunny', 'versatile',
    'basic', 'trendy', 'classic', 'minimalist', 'statement'
  ]

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
        trackEvent('capsule', 'image_selected', { type: 'upload' })
      }
      reader.readAsDataURL(file)
    }
  }

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag))
    } else {
      if (selectedTags.length < 5) {
        setSelectedTags([...selectedTags, tag])
      }
    }
  }

  const canProceed = () => {
    if (step === 1) return imagePreview !== null
    if (step === 2) return name.trim() !== '' && category !== ''
    if (step === 3) return selectedTags.length > 0
    return false
  }

  const handleNext = () => {
    if (canProceed() && step < totalSteps) {
      setStep(step + 1)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    } else {
      navigate(-1)
    }
  }

  const handleFinish = () => {
    if (!imagePreview || !name || !category || selectedTags.length === 0) {
      return
    }

    // const newItem = {
    //   id: `item-${Date.now()}`,
    //   name,
    //   category,
    //   imageUrl: imagePreview,
    //   tags: selectedTags
    // }

    trackEvent('capsule', 'clothing_item_added', { 
      category, 
      tagCount: selectedTags.length 
    })

    // Show success and navigate
    navigate('/capsule/wardrobe', { 
      state: { showToast: true, itemName: name }
    })
  }

  return (
    <div style={{ 
      height: '100vh',
      background: 'linear-gradient(180deg, #ECFDF5 0%, #D1FAE5 100%)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px 16px',
        paddingTop: 'calc(20px + env(safe-area-inset-top))',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0
      }}>
        <button
          onClick={handleBack}
          style={{
            background: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          {step === 1 ? <X size={20} color="#059669" /> : <ChevronLeft size={20} color="#059669" />}
        </button>

        <div style={{ flex: 1, textAlign: 'center' }}>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#059669', marginBottom: '4px' }}>
            STEP {step} OF {totalSteps}
          </p>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>
            {step === 1 && 'Add Photo'}
            {step === 2 && 'Item Details'}
            {step === 3 && 'Choose Tags'}
          </h1>
        </div>

        <div style={{ width: '40px' }} /> {/* Spacer for centering */}
      </div>

      {/* Progress Dots */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '8px',
        padding: '0 16px 20px',
        flexShrink: 0
      }}>
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            style={{
              width: step >= s ? '32px' : '8px',
              height: '8px',
              background: step >= s ? '#10B981' : '#D1FAE5',
              borderRadius: '4px',
              transition: 'all 0.3s'
            }}
          />
        ))}
      </div>

      {/* Content Area - Changes based on step */}
      <div style={{
        flex: 1,
        padding: '0 20px 20px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* STEP 1: Image Upload */}
        {step === 1 && (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {!imagePreview ? (
              <label style={{
                width: '100%',
                maxWidth: '400px',
                aspectRatio: '3/4',
                background: 'white',
                borderRadius: '32px',
                border: '4px dashed #10B981',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 8px 32px rgba(16, 185, 129, 0.15)'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageSelect}
                  style={{ display: 'none' }}
                />
                <div style={{
                  width: '100px',
                  height: '100px',
                  background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px'
                }}>
                  <ImageIcon size={48} color="white" strokeWidth={2} />
                </div>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669', marginBottom: '12px' }}>
                  Upload or Capture
                </h2>
                <p style={{ fontSize: '15px', color: '#6B7280', textAlign: 'center', maxWidth: '280px' }}>
                  Take a photo of your clothing item or choose from gallery
                </p>
              </label>
            ) : (
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '400px',
                aspectRatio: '3/4',
                background: 'white',
                borderRadius: '32px',
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
              }}>
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                <button
                  onClick={() => setImagePreview(null)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(10px)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '44px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={24} color="white" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Item Details */}
        {step === 2 && (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
            paddingTop: '20px'
          }}>
            {/* Item Name */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '15px',
                fontWeight: '700',
                color: '#059669',
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Item Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Denim Jacket"
                autoFocus
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  background: 'white',
                  border: '3px solid #D1FAE5',
                  borderRadius: '20px',
                  fontSize: '17px',
                  outline: 'none',
                  fontWeight: '600',
                  color: '#1F2937'
                }}
                onFocus={(e) => e.target.style.borderColor = '#10B981'}
                onBlur={(e) => e.target.style.borderColor = '#D1FAE5'}
              />
            </div>

            {/* Category */}
            <div>
              <label style={{
                display: 'block',
                fontSize: '15px',
                fontWeight: '700',
                color: '#059669',
                marginBottom: '16px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Category
              </label>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px'
              }}>
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value as any)}
                    style={{
                      padding: '24px 16px',
                      background: category === cat.value 
                        ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' 
                        : 'white',
                      border: category === cat.value ? 'none' : '3px solid #D1FAE5',
                      borderRadius: '24px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.2s',
                      boxShadow: category === cat.value 
                        ? '0 8px 24px rgba(16, 185, 129, 0.3)' 
                        : '0 2px 8px rgba(0,0,0,0.05)',
                      transform: category === cat.value ? 'scale(1.05)' : 'scale(1)'
                    }}
                  >
                    <span style={{ fontSize: '40px' }}>{cat.icon}</span>
                    <span style={{
                      fontSize: '15px',
                      fontWeight: '700',
                      color: category === cat.value ? 'white' : '#374151'
                    }}>
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Tags */}
        {step === 3 && (
          <div style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            paddingTop: '20px'
          }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '24px'
            }}>
              <p style={{ fontSize: '15px', color: '#6B7280' }}>
                Select up to 5 tags that describe this item
              </p>
              <p style={{ 
                fontSize: '13px', 
                color: '#10B981',
                fontWeight: '700',
                marginTop: '8px'
              }}>
                {selectedTags.length}/5 selected
              </p>
            </div>

            <div style={{
              flex: 1,
              overflowY: 'auto',
              paddingBottom: '20px'
            }}>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                justifyContent: 'center'
              }}>
                {allTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag)
                  const isDisabled = !isSelected && selectedTags.length >= 5
                  
                  return (
                    <button
                      key={tag}
                      onClick={() => !isDisabled && toggleTag(tag)}
                      disabled={isDisabled}
                      style={{
                        padding: '14px 24px',
                        background: isSelected 
                          ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' 
                          : 'white',
                        color: isSelected ? 'white' : isDisabled ? '#CBD5E1' : '#374151',
                        border: isSelected ? 'none' : '3px solid #D1FAE5',
                        borderRadius: '16px',
                        fontSize: '15px',
                        fontWeight: '700',
                        cursor: isDisabled ? 'not-allowed' : 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: isSelected 
                          ? '0 4px 16px rgba(16, 185, 129, 0.3)' 
                          : '0 2px 8px rgba(0,0,0,0.05)',
                        opacity: isDisabled ? 0.4 : 1,
                        transform: isSelected ? 'scale(1.05)' : 'scale(1)'
                      }}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Button */}
      <div style={{
        padding: '20px',
        paddingBottom: 'calc(20px + env(safe-area-inset-bottom))',
        background: 'transparent',
        flexShrink: 0
      }}>
        <button
          onClick={step === totalSteps ? handleFinish : handleNext}
          disabled={!canProceed()}
          style={{
            width: '100%',
            padding: '18px',
            background: canProceed() 
              ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' 
              : '#D1FAE5',
            color: canProceed() ? 'white' : '#9CA3AF',
            border: 'none',
            borderRadius: '20px',
            fontSize: '17px',
            fontWeight: '800',
            cursor: canProceed() ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: canProceed() 
              ? '0 8px 24px rgba(16, 185, 129, 0.4)' 
              : 'none',
            transition: 'all 0.3s'
          }}
        >
          {step === totalSteps ? (
            <>
              <Sparkles size={22} />
              Add to Capsule
            </>
          ) : (
            <>
              Continue
              <ChevronRight size={22} />
            </>
          )}
        </button>
      </div>
    </div>
  )
}