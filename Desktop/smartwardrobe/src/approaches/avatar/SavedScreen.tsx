import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BottomNav from './components/BottomNav'

export default function SavedScreen() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#EFF6FF', padding: '16px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            background: 'white',
            border: '1px solid #E2E8F0',
            padding: '10px',
            borderRadius: '8px',
            cursor: 'pointer',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ArrowLeft size={20} color="#475569" />
        </button>

        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1E3A8A', marginBottom: '24px' }}>
          Saved Outfits
        </h1>

        {/* Empty state */}
        <div style={{ 
          background: 'white', 
          borderRadius: '16px', 
          padding: '48px 24px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💫</div>
          <p style={{ color: '#64748B', marginBottom: '24px' }}>
            Your saved outfits will appear here
          </p>
          <button
            onClick={() => navigate('/avatar/context')}
            style={{
              background: '#3B82F6',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Create Your First Outfit
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}