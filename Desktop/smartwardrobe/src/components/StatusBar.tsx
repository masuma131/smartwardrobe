import { Wifi, Battery, Signal } from 'lucide-react'

export default function StatusBar() {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  })

  return (
    <div style={{
      background: 'white',
      padding: '8px 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '14px',
      fontWeight: '600',
      color: '#1E293B',
      borderBottom: '1px solid #E2E8F0',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* Left: Time */}
      <span>{currentTime}</span>

      {/* Right: Icons */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Signal size={16} />
        <Wifi size={16} />
        <Battery size={16} />
      </div>
    </div>
  )
}