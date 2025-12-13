import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Heart, RotateCw, Camera, Upload } from 'lucide-react'
import { trackEvent } from '../../lib/analytics'

type AddStep = 'upload' | 'details' | 'preview'

export default function AddClothingScreen() {
  const navigate = useNavigate()
  const [step, setStep] = useState<AddStep>('upload')
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<'top' | 'bottom' | 'shoes' | 'outerwear' | ''>('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showSuccess, setShowSuccess] = useState(false)

  const categories = [
    { value: 'top', label: 'Top', icon: '👕', color: '#EC4899' },
    { value: 'bottom', label: 'Bottom', icon: '👖', color: '#BE185D' },
    { value: 'shoes', label: 'Shoes', icon: '👞', color: '#F472B6' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥', color: '#9F1239' }
  ]

  const allTags = [
    'casual', 'formal', 'professional', 'party', 'athletic',
    'warm', 'cold', 'rainy', 'sunny', 'versatile',
    'basic', 'trendy', 'classic', 'statement'
  ]

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
        setStep('details')
        trackEvent('swipe', 'image_selected', { type: 'upload' })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
        setStep('details')
        trackEvent('swipe', 'image_captured', { type: 'camera' })
      }
      reader.readAsDataURL(file)
    }
  }

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const handlePreview = () => {
    if (name && category && selectedTags.length > 0) {
      setStep('preview')
    }
  }

  const handleSave = () => {
    // const newItem = {
    //   id: `item-${Date.now()}`,
    //   name,
    //   category,
    //   imageUrl: imagePreview,
    //   tags: selectedTags
    // }

    trackEvent('swipe', 'clothing_item_added', { 
      category, 
      tagCount: selectedTags.length 
    })

    setShowSuccess(true)
    setTimeout(() => {
      navigate('/swipe/wardrobe')
    }, 2000)
  }

  const handleRetake = () => {
    setImagePreview(null)
    setName('')
    setCategory('')
    setSelectedTags([])
    setStep('upload')
  }

  return (
    <div style={{ 
      height: '100vh',
      background: 'linear-gradient(180deg, #FDF2F8 0%, #FCE7F3 100%)',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Success Overlay */}
      {showSuccess && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(236, 72, 153, 0.95)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          animation: 'fadeIn 0.3s'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            background: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px',
            animation: 'scaleIn 0.5s'
          }}>
            <Heart size={60} color="#EC4899" fill="#EC4899" />
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', marginBottom: '12px' }}>
            Great Outfit!
          </h2>
          <p style={{ fontSize: '18px', color: 'white', opacity: 0.9 }}>
            {name} added to wardrobe
          </p>
        </div>
      )}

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
          onClick={() => navigate(-1)}
          style={{
            background: 'white',
            border: '2px solid #EC4899',
            borderRadius: '50%',
            width: '44px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(236, 72, 153, 0.2)'
          }}
        >
          <X size={24} color="#EC4899" />
        </button>

        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#BE185D' }}>
          Add New Item
        </h1>

        <div style={{ width: '44px' }} /> {/* Spacer */}
      </div>

      {/* Content Area - Card Style */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        {/* STEP: Upload */}
        {step === 'upload' && (
          <div style={{
            width: '100%',
            maxWidth: '400px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {/* Camera Button */}
            <label style={{
              background: 'white',
              borderRadius: '28px',
              padding: '40px 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              cursor: 'pointer',
              border: '4px solid #EC4899',
              boxShadow: '0 8px 32px rgba(236, 72, 153, 0.25)',
              transition: 'transform 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02) rotate(1deg)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
            >
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleCameraCapture}
                style={{ display: 'none' }}
              />
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Camera size={40} color="white" strokeWidth={2.5} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#BE185D', marginBottom: '8px' }}>
                  Take a Photo
                </p>
                <p style={{ fontSize: '14px', color: '#9CA3AF' }}>
                  Snap a pic of your item
                </p>
              </div>
            </label>

            {/* Upload Button */}
            <label style={{
              background: 'white',
              borderRadius: '28px',
              padding: '40px 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
              cursor: 'pointer',
              border: '4px solid #F9A8D4',
              boxShadow: '0 8px 32px rgba(249, 168, 212, 0.25)',
              transition: 'transform 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02) rotate(-1deg)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                style={{ display: 'none' }}
              />
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #F9A8D4 0%, #EC4899 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Upload size={40} color="white" strokeWidth={2.5} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#BE185D', marginBottom: '8px' }}>
                  Choose from Gallery
                </p>
                <p style={{ fontSize: '14px', color: '#9CA3AF' }}>
                  Pick an existing photo
                </p>
              </div>
            </label>
          </div>
        )}

        {/* STEP: Details */}
        {step === 'details' && imagePreview && (
          <div style={{
            width: '100%',
            maxWidth: '400px',
            background: 'white',
            borderRadius: '32px',
            boxShadow: '0 20px 60px rgba(236, 72, 153, 0.3)',
            overflow: 'hidden',
            animation: 'cardFlip 0.6s'
          }}>
            {/* Image Preview */}
            <div style={{
              width: '100%',
              height: '300px',
              position: 'relative',
              background: '#FDF2F8'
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
                onClick={handleRetake}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(236, 72, 153, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <RotateCw size={20} color="white" />
              </button>
            </div>

            {/* Form */}
            <div style={{ padding: '24px' }}>
              {/* Name Input */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: '#BE185D',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Name Your Item
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Summer Dress"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: '#FDF2F8',
                    border: '2px solid #F9A8D4',
                    borderRadius: '16px',
                    fontSize: '16px',
                    outline: 'none',
                    fontWeight: '600',
                    color: '#1F2937'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#EC4899'}
                  onBlur={(e) => e.target.style.borderColor = '#F9A8D4'}
                />
              </div>

              {/* Category Chips */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: '#BE185D',
                  marginBottom: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Category
                </label>
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  flexWrap: 'wrap'
                }}>
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setCategory(cat.value as any)}
                      style={{
                        padding: '10px 20px',
                        background: category === cat.value ? '#EC4899' : '#FDF2F8',
                        color: category === cat.value ? 'white' : '#BE185D',
                        border: 'none',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s',
                        boxShadow: category === cat.value ? '0 4px 12px rgba(236, 72, 153, 0.3)' : 'none'
                      }}
                    >
                      <span style={{ fontSize: '18px' }}>{cat.icon}</span>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: '#BE185D',
                  marginBottom: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Tags ({selectedTags.length} selected)
                </label>
                <div style={{
                  display: 'flex',
                  gap: '6px',
                  flexWrap: 'wrap',
                  maxHeight: '120px',
                  overflowY: 'auto'
                }}>
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      style={{
                        padding: '8px 14px',
                        background: selectedTags.includes(tag) ? '#EC4899' : '#FDF2F8',
                        color: selectedTags.includes(tag) ? 'white' : '#9CA3AF',
                        border: 'none',
                        borderRadius: '16px',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Button */}
              <button
                onClick={handlePreview}
                disabled={!name || !category || selectedTags.length === 0}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: (!name || !category || selectedTags.length === 0)
                    ? '#F9A8D4'
                    : 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  fontSize: '17px',
                  fontWeight: '800',
                  cursor: (!name || !category || selectedTags.length === 0) ? 'not-allowed' : 'pointer',
                  boxShadow: (!name || !category || selectedTags.length === 0) 
                    ? 'none' 
                    : '0 6px 20px rgba(236, 72, 153, 0.4)',
                  opacity: (!name || !category || selectedTags.length === 0) ? 0.5 : 1
                }}
              >
                Preview Item
              </button>
            </div>
          </div>
        )}

        {/* STEP: Preview */}
        {step === 'preview' && imagePreview && (
          <div style={{
            width: '100%',
            maxWidth: '400px',
            background: 'white',
            borderRadius: '32px',
            boxShadow: '0 20px 60px rgba(236, 72, 153, 0.3)',
            overflow: 'hidden',
            animation: 'cardFlip 0.6s'
          }}>
            {/* Preview Card */}
            <div style={{
              width: '100%',
              height: '400px',
              position: 'relative',
              background: '#FDF2F8'
            }}>
              <img 
                src={imagePreview} 
                alt={name} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              {/* Name Overlay */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                padding: '40px 24px 24px',
                color: 'white'
              }}>
                <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>
                  {name}
                </h2>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {selectedTags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '6px 12px',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '12px',
                        fontSize: '13px',
                        fontWeight: '600'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{
              padding: '24px',
              display: 'flex',
              gap: '12px'
            }}>
              <button
                onClick={() => setStep('details')}
                style={{
                  flex: 1,
                  padding: '16px',
                  background: 'white',
                  color: '#EC4899',
                  border: '2px solid #EC4899',
                  borderRadius: '20px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <X size={20} />
                Edit
              </button>
              <button
                onClick={handleSave}
                style={{
                  flex: 1,
                  padding: '16px',
                  background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '20px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(236, 72, 153, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Heart size={20} />
                Love It!
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes scaleIn {
            from { transform: scale(0); }
            to { transform: scale(1); }
          }
          @keyframes cardFlip {
            0% { transform: rotateY(90deg); opacity: 0; }
            100% { transform: rotateY(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  )
}