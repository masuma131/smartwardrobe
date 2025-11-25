import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, Filter } from 'lucide-react'
import { mockWardrobe } from '../../lib/mock-wardrobe'
import BottomNav from './components/BottomNav'

export default function WardrobeScreen() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { value: 'all', label: 'All', icon: '👔' },
    { value: 'top', label: 'Tops', icon: '👕' },
    { value: 'bottom', label: 'Bottoms', icon: '👖' },
    { value: 'shoes', label: 'Shoes', icon: '👞' },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥' }
  ]

  const filteredItems = selectedCategory === 'all' 
    ? mockWardrobe 
    : mockWardrobe.filter(item => item.category === selectedCategory)

  return (
    <div style={{ minHeight: '100vh', background: '#EFF6FF', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          background: 'white', 
          padding: '16px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          borderBottom: '1px solid #E2E8F0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <button
              onClick={() => navigate(-1)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <ArrowLeft size={24} color="#1E3A8A" />
            </button>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', flex: 1 }}>
              My Wardrobe
            </h1>
            <button
              style={{
                background: 'transparent',
                border: 'none',
                padding: '8px',
                cursor: 'pointer'
              }}
            >
              <Filter size={20} color="#64748B" />
            </button>
          </div>

          {/* Search Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#F1F5F9',
            padding: '12px 16px',
            borderRadius: '12px',
            gap: '12px'
          }}>
            <Search size={20} color="#64748B" />
            <input
              type="text"
              placeholder="Search your wardrobe..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '16px',
                color: '#1E293B'
              }}
            />
          </div>
        </div>

        {/* Category Filter */}
        <div style={{ 
          padding: '16px',
          overflowX: 'auto',
          whiteSpace: 'nowrap'
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '20px',
                  border: 'none',
                  background: selectedCategory === cat.value ? '#3B82F6' : 'white',
                  color: selectedCategory === cat.value ? 'white' : '#64748B',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items Count */}
        <div style={{ padding: '0 16px 16px' }}>
          <p style={{ fontSize: '14px', color: '#64748B' }}>
            {filteredItems.length} items
          </p>
        </div>

        {/* Items Grid */}
        <div style={{
          padding: '0 16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px'
        }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                cursor: 'pointer'
              }}
              onClick={() => {/* Could open item detail */}}
            >
              <div style={{
                width: '100%',
                height: '180px',
                background: '#F1F5F9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const emoji = item.category === 'top' ? '👕' : 
                                 item.category === 'bottom' ? '👖' : 
                                 item.category === 'shoes' ? '👞' : '🧥'
                    target.parentElement!.innerHTML = `<div style="font-size: 48px;">${emoji}</div>`
                  }}
                />
              </div>
              <div style={{ padding: '12px' }}>
                <p style={{ 
                  fontSize: '14px', 
                  fontWeight: '600', 
                  color: '#1E293B',
                  marginBottom: '4px',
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
                        fontSize: '11px',
                        padding: '2px 8px',
                        background: '#EFF6FF',
                        color: '#3B82F6',
                        borderRadius: '4px'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Item Button (Floating) */}
        <button
          style={{
            position: 'fixed',
            bottom: '90px',
            right: '16px',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: '#3B82F6',
            color: 'white',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onClick={() => {/* Add item functionality */}}
        >
          +
        </button>
      </div>

      <BottomNav />
    </div>
  )
}