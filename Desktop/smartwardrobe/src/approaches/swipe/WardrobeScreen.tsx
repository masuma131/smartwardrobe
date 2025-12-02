import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Plus } from 'lucide-react'
import { mockWardrobe } from '../../lib/mock-wardrobe'
import BottomNav from './components/BottomNav'

export default function WardrobeScreen() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState<string>('top')

  const categories = [
    { value: 'top', label: 'Tops', icon: '👕', count: mockWardrobe.filter(i => i.category === 'top').length },
    { value: 'bottom', label: 'Bottoms', icon: '👖', count: mockWardrobe.filter(i => i.category === 'bottom').length },
    { value: 'shoes', label: 'Shoes', icon: '👞', count: mockWardrobe.filter(i => i.category === 'shoes').length },
    { value: 'outerwear', label: 'Outerwear', icon: '🧥', count: mockWardrobe.filter(i => i.category === 'outerwear').length }
  ]

  const filteredItems = mockWardrobe.filter(item => item.category === selectedCategory)

  const handleAddItem = () => {
    // TODO: Implement add item functionality
    alert('Add item functionality coming soon!')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FDF2F8', paddingBottom: '100px' }}>
      {/* Header with Profile Icon */}
      <div style={{ 
        background: 'linear-gradient(to right, #EC4899, #BE185D)',
        padding: '24px 16px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '4px' }}>
            My Wardrobe
          </h1>
          <p style={{ fontSize: '14px', opacity: 0.9 }}>
            Tap a category to browse
          </p>
        </div>
        
        {/* Profile Icon */}
        <button
          onClick={() => navigate('/swipe/profile')}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            border: '2px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <User size={24} color="white" />
        </button>
      </div>

      {/* Category Buttons */}
      <div style={{ 
        padding: '16px',
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px'
      }}>
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            style={{
              padding: '20px',
              borderRadius: '20px',
              border: selectedCategory === cat.value ? '3px solid #EC4899' : '3px solid transparent',
              background: selectedCategory === cat.value ? '#EC4899' : 'white',
              color: selectedCategory === cat.value ? 'white' : '#BE185D',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s',
              boxShadow: selectedCategory === cat.value ? '0 4px 16px rgba(236, 72, 153, 0.4)' : '0 2px 8px rgba(0,0,0,0.05)'
            }}
          >
            <span style={{ fontSize: '36px' }}>{cat.icon}</span>
            <span>{cat.label}</span>
            <span style={{ fontSize: '12px', opacity: 0.8, fontWeight: '600' }}>
              {cat.count} items
            </span>
          </button>
        ))}
      </div>

      {/* Section Header with Count and Add Button */}
      <div style={{ 
        padding: '0 16px 16px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#BE185D' }}>
            {categories.find(c => c.value === selectedCategory)?.label}
          </h2>
          <div style={{
            background: '#EC4899',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '16px',
            fontSize: '13px',
            fontWeight: '600'
          }}>
            {filteredItems.length}
          </div>
        </div>

        {/* Add Item Button */}
        <button
          onClick={handleAddItem}
          style={{
            background: '#EC4899',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(236, 72, 153, 0.3)',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Plus size={20} color="white" />
          <span style={{ 
            color: 'white', 
            fontSize: '14px', 
            fontWeight: '700' 
          }}>
            Add
          </span>
        </button>
      </div>

      {/* Items List */}
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredItems.map((item) => (
          <div
            key={item.id}
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              gap: '16px',
              alignItems: 'center',
              boxShadow: '0 2px 8px rgba(236, 72, 153, 0.1)',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}
          >
            <div style={{
              width: '80px',
              height: '100px',
              background: '#FDF2F8',
              borderRadius: '12px',
              overflow: 'hidden',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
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
                  target.parentElement!.innerHTML = `<div style="font-size: 40px;">${emoji}</div>`
                }}
              />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ 
                fontSize: '16px', 
                fontWeight: '700', 
                color: '#BE185D',
                marginBottom: '8px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {item.name}
              </p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {item.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '11px',
                      padding: '4px 10px',
                      background: '#FDF2F8',
                      color: '#EC4899',
                      borderRadius: '12px',
                      fontWeight: '600'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ color: '#EC4899', fontSize: '20px', flexShrink: 0 }}>
              →
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  )
}