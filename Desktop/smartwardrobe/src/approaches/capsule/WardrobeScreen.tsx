import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Filter, Search } from 'lucide-react'
import { mockWardrobe } from '../../lib/mock-wardrobe'
import BottomNav from './components/BottomNav'

export default function WardrobeScreen() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const allTags = Array.from(new Set(mockWardrobe.flatMap(item => item.tags)))
  
  const filteredItems = mockWardrobe.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilters = selectedFilters.length === 0 || 
                          selectedFilters.some(filter => item.tags.includes(filter))
    return matchesSearch && matchesFilters
  })

  const toggleFilter = (tag: string) => {
    if (selectedFilters.includes(tag)) {
      setSelectedFilters(selectedFilters.filter(f => f !== tag))
    } else {
      setSelectedFilters([...selectedFilters, tag])
    }
  }

  return (
    <div style={{ 
      height: '100vh',
      background: '#ECFDF5',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '20px 16px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#059669', marginBottom: '4px' }}>
              Wardrobe
            </h1>
            <p style={{ fontSize: '14px', color: '#6B7280' }}>
              {filteredItems.length} items available
            </p>
          </div>
          
          <button
            onClick={() => navigate('/capsule/add-clothing')}
            style={{
              background: 'linear-gradient(135deg, #10B981, #059669)',
              border: 'none',
              borderRadius: '16px',
              padding: '12px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
            }}
          >
            <Plus size={20} color="white" />
            <span style={{ color: 'white', fontSize: '14px', fontWeight: '700' }}>
              Add
            </span>
          </button>
        </div>

        {/* Search Bar */}
        <div style={{ position: 'relative' }}>
          <Search 
            size={20} 
            color="#9CA3AF" 
            style={{ 
              position: 'absolute', 
              left: '16px', 
              top: '50%', 
              transform: 'translateY(-50%)' 
            }} 
          />
          <input
            type="text"
            placeholder="Search wardrobe..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px 14px 48px',
              borderRadius: '12px',
              border: '2px solid #E5E7EB',
              fontSize: '15px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#10B981'}
            onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
          />
        </div>
      </div>

      {/* Filter Tags */}
      <div style={{
        padding: '12px 16px',
        background: 'white',
        borderBottom: '1px solid #E5E7EB',
        overflowX: 'auto',
        display: 'flex',
        gap: '8px',
        flexShrink: 0
      }}>
        <div style={{
          padding: '8px 12px',
          borderRadius: '10px',
          background: '#F3F4F6',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          minWidth: 'fit-content'
        }}>
          <Filter size={16} color="#6B7280" />
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#6B7280' }}>Filters</span>
        </div>
        
        {allTags.slice(0, 8).map((tag) => (
          <button
            key={tag}
            onClick={() => toggleFilter(tag)}
            style={{
              padding: '8px 16px',
              borderRadius: '10px',
              border: 'none',
              background: selectedFilters.includes(tag) ? '#10B981' : '#F3F4F6',
              color: selectedFilters.includes(tag) ? 'white' : '#6B7280',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              minWidth: 'fit-content',
              transition: 'all 0.2s'
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Masonry Grid of Items */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px',
        paddingBottom: '100px'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px'
        }}>
          {filteredItems.map((item, index) => {
            // Create varying heights for masonry effect
            const heights = ['180px', '220px', '200px']
            const height = heights[index % 3]
            
            return (
              <div
                key={item.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{
                  width: '100%',
                  height: height,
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
                      target.parentElement!.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:40px;">${emoji}</div>`
                    }}
                  />
                  
                  {/* Category Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    background: 'rgba(16, 185, 129, 0.9)',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: '700',
                    textTransform: 'uppercase'
                  }}>
                    {item.category}
                  </div>
                </div>

                <div style={{ padding: '10px' }}>
                  <p style={{
                    fontSize: '12px',
                    fontWeight: '700',
                    color: '#1F2937',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.name}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}