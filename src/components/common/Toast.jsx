import { useEffect, useState } from 'react'

export default function Toast({ message, visible, onHide, duration = 2200 }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (visible) {
      setShow(true)
      const t = setTimeout(() => {
        setShow(false)
        setTimeout(onHide, 300)
      }, duration)
      return () => clearTimeout(t)
    }
  }, [visible])

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: '50%',
        transform: `translateX(-50%) translateY(${show ? 0 : 16}px)`,
        opacity: show ? 1 : 0,
        transition: 'all 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
        zIndex: 100,
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      <div
        style={{
          background: 'rgba(26,26,26,0.88)',
          color: 'white',
          borderRadius: 24,
          padding: '10px 18px',
          fontSize: 13,
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          backdropFilter: 'blur(8px)',
        }}
      >
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 18,
          height: 18,
          background: '#FFDE00',
          borderRadius: '50%',
          flexShrink: 0,
        }}>
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6L5 9L10 3" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        {message}
      </div>
    </div>
  )
}
