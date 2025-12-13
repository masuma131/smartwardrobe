import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Camera, Upload, Plus, X, Check } from 'lucide-react'
import { trackEvent } from '../../lib/analytics'

export default function AddClothingScreen() {
  const navigate = useNavigate()
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<'top' | 'bottom' | 'shoes' | 'outerwear' | ''>('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [customTag, setCustomTag] = useState('')
  const [showToast, setShowToast] = useState(false)

  const categories = [
    { value: 'top', label: 'Top', icon: '👕', color: '#3B82F6' },
    { value: 'bottom', label: 'Bottom', icon: '👖', color: '#8B5CF6' },
    { value: 'shoes', label: 'Shoes', icon: '👞', color: '#EC4899' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥', color: '#F59E0B' }
  ]

  const suggestedTags = [
    'casual', 'formal', 'professional', 'party', 'athletic',
    'warm', 'cold', 'rainy', 'sunny', 'versatile',
    'basic', 'trendy', 'classic', 'minimalist'
  ]

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      trackEvent('avatar', 'image_selected', { type: 'upload' })
    }
  }

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      trackEvent('avatar', 'image_captured', { type: 'camera' })
    }
  }

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const addCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim())) {
      setSelectedTags([...selectedTags, customTag.trim()])
      setCustomTag('')
    }
  }

  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter(t => t !== tag))
  }

  const handleSave = () => {
    if (!imagePreview || !name || !category || selectedTags.length === 0) {
      return
    }

    // In a real app, this would save to backend
    // const newItem = {
    //   id: `item-${Date.now()}`,
    //   name,
    //   category,
    //   imageUrl: imagePreview,
    //   tags: selectedTags
    // }

    trackEvent('avatar', 'clothing_item_added', { 
      category, 
      tagCount: selectedTags.length 
    })

    // Show toast
    setShowToast(true)

    // Navigate after 2 seconds
    setTimeout(() => {
      navigate('/avatar/wardrobe')
    }, 2000)
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: '#EFF6FF',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }}>
      {/* Toast Notification */}
      {showToast && (
        <div style={{
          position: 'fixed',
          top: 'calc(16px + env(safe-area-inset-top))',
          left: '16px',
          right: '16px',
          background: '#10B981',
          color: 'white',
          padding: '16px 20px',
          borderRadius: '16px',
          boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 9999,
          animation: 'slideDown 0.3s ease-out'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Check size={20} color="white" strokeWidth={3} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '15px', fontWeight: '700', marginBottom: '2px' }}>
              Item Added Successfully!
            </p>
            <p style={{ fontSize: '13px', opacity: 0.9 }}>
              {name} added to your wardrobe
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{
        background: 'linear-gradient(to bottom, #3B82F6, #1E3A8A)',
        padding: '16px',
        paddingTop: 'calc(16px + env(safe-area-inset-top))',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'rgba(255,255,255,0.2)',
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
            <ArrowLeft size={20} color="white" />
          </button>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>
            Add New Item
          </h1>
        </div>
        <p style={{ fontSize: '13px', opacity: 0.9, paddingLeft: '52px' }}>
          Upload or capture your clothing item
        </p>
      </div>

      {/* Content - Scrollable */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 16px 100px'
      }}>
        {/* Image Upload Section */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '700',
            color: '#1E40AF',
            marginBottom: '12px'
          }}>
            Item Photo *
          </label>

          {!imagePreview ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {/* Camera Capture Button */}
              <label style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'white',
                border: '3px dashed #3B82F6',
                borderRadius: '20px',
                padding: '32px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'}
              onMouseOut={(e) => e.currentTarget.style.background = 'white'}
              >
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleCameraCapture}
                  style={{ display: 'none' }}
                />
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: '#DBEAFE',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px'
                }}>
                  <Camera size={32} color="#3B82F6" />
                </div>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#1E40AF', marginBottom: '4px' }}>
                  Take a Photo
                </p>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Use your camera
                </p>
              </label>

              {/* Upload from Gallery Button */}
              <label style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'white',
                border: '3px dashed #CBD5E1',
                borderRadius: '20px',
                padding: '32px',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = '#F8FAFC'}
              onMouseOut={(e) => e.currentTarget.style.background = 'white'}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  style={{ display: 'none' }}
                />
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: '#F1F5F9',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px'
                }}>
                  <Upload size={32} color="#64748B" />
                </div>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#475569', marginBottom: '4px' }}>
                  Upload from Gallery
                </p>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Choose existing photo
                </p>
              </label>
            </div>
          ) : (
            <div style={{
              position: 'relative',
              background: 'white',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={imagePreview} 
                alt="Preview" 
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover'
                }}
              />
              <button
                onClick={() => setImagePreview(null)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(0,0,0,0.7)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} color="white" />
              </button>
            </div>
          )}
        </div>

        {/* Item Name */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '700',
            color: '#1E40AF',
            marginBottom: '8px'
          }}>
            Item Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., White Button Shirt"
            style={{
              width: '100%',
              padding: '14px 16px',
              background: 'white',
              border: '2px solid #E2E8F0',
              borderRadius: '12px',
              fontSize: '15px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
            onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
          />
        </div>

        {/* Category Selection */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '700',
            color: '#1E40AF',
            marginBottom: '12px'
          }}>
            Category *
          </label>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px'
          }}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value as any)}
                style={{
                  padding: '16px',
                  background: category === cat.value ? cat.color : 'white',
                  border: category === cat.value ? 'none' : '2px solid #E2E8F0',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.2s',
                  boxShadow: category === cat.value ? `0 4px 12px ${cat.color}40` : 'none'
                }}
              >
                <span style={{ fontSize: '32px' }}>{cat.icon}</span>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '700',
                  color: category === cat.value ? 'white' : '#475569'
                }}>
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Tags Section */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '700',
            color: '#1E40AF',
            marginBottom: '8px'
          }}>
            Tags * (Select at least one)
          </label>
          
          {/* Selected Tags */}
          {selectedTags.length > 0 && (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '12px',
              padding: '12px',
              background: '#DBEAFE',
              borderRadius: '12px'
            }}>
              {selectedTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    background: '#3B82F6',
                    color: 'white',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <X size={14} color="white" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Suggested Tags */}
          <p style={{ fontSize: '12px', color: '#64748B', marginBottom: '8px' }}>
            Suggested tags:
          </p>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '12px'
          }}>
            {suggestedTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  padding: '8px 14px',
                  background: selectedTags.includes(tag) ? '#3B82F6' : 'white',
                  color: selectedTags.includes(tag) ? 'white' : '#64748B',
                  border: selectedTags.includes(tag) ? 'none' : '2px solid #E2E8F0',
                  borderRadius: '8px',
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

          {/* Custom Tag Input */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={customTag}
              onChange={(e) => setCustomTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addCustomTag()}
              placeholder="Add custom tag..."
              style={{
                flex: 1,
                padding: '10px 14px',
                background: 'white',
                border: '2px solid #E2E8F0',
                borderRadius: '10px',
                fontSize: '14px',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3B82F6'}
              onBlur={(e) => e.target.style.borderColor = '#E2E8F0'}
            />
            <button
              onClick={addCustomTag}
              style={{
                padding: '10px 16px',
                background: '#3B82F6',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Plus size={20} color="white" />
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={!imagePreview || !name || !category || selectedTags.length === 0}
          style={{
            width: '100%',
            padding: '16px',
            background: (!imagePreview || !name || !category || selectedTags.length === 0) 
              ? '#CBD5E1' 
              : '#3B82F6',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: (!imagePreview || !name || !category || selectedTags.length === 0) 
              ? 'not-allowed' 
              : 'pointer',
            boxShadow: (!imagePreview || !name || !category || selectedTags.length === 0)
              ? 'none'
              : '0 4px 12px rgba(59, 130, 246, 0.4)'
          }}
        >
          Add to Wardrobe
        </button>
      </div>

      {/* Animation Styles */}
      <style>
        {`
          @keyframes slideDown {
            from {
              transform: translateY(-100%);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  )
}