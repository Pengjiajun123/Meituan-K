import { useState, useEffect } from 'react'

export default function StatusBar() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      const now = new Date()
      const h = String(now.getHours()).padStart(2, '0')
      const m = String(now.getMinutes()).padStart(2, '0')
      setTime(`${h}:${m}`)
    }
    update()
    const id = setInterval(update, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="flex items-center justify-between px-6 text-white text-xs font-semibold"
      style={{ paddingTop: 14, paddingBottom: 8, fontSize: 13, letterSpacing: 0.2 }}
    >
      <span>{time}</span>
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
          <rect x="0" y="8" width="3" height="4" rx="0.5" opacity="1"/>
          <rect x="4.5" y="5" width="3" height="7" rx="0.5" opacity="1"/>
          <rect x="9" y="2" width="3" height="10" rx="0.5" opacity="1"/>
          <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.35"/>
        </svg>
        {/* WiFi */}
        <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
          <path d="M1 4.5 C3.5 2, 11.5 2, 14 4.5" opacity="0.35"/>
          <path d="M2.8 6.5 C4.5 5, 10.5 5, 12.2 6.5"/>
          <path d="M4.8 8.5 C5.8 7.5, 9.2 7.5, 10.2 8.5"/>
          <circle cx="7.5" cy="11" r="1" fill="white" stroke="none"/>
        </svg>
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="relative" style={{ width: 22, height: 12, border: '1.5px solid rgba(255,255,255,0.6)', borderRadius: 3 }}>
            <div style={{ position: 'absolute', top: 2, left: 2, right: 4, bottom: 2, background: 'white', borderRadius: 1.5 }}/>
          </div>
          <div style={{ width: 2, height: 5, background: 'rgba(255,255,255,0.6)', borderRadius: 1 }}/>
        </div>
      </div>
    </div>
  )
}
