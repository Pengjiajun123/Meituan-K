import { useNavigate } from 'react-router-dom'

export default function NavBar({ title, showBack = true, bgColor = '#FFFFFF', titleColor = '#1A1A1A', rightElement }) {
  const navigate = useNavigate()

  return (
    <div
      style={{
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 12px',
        background: bgColor,
        borderBottom: bgColor === '#FFFFFF' ? '1px solid #F0F0F0' : 'none',
      }}
    >
      <div style={{ width: 36, display: 'flex', alignItems: 'center' }}>
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 32, height: 32, borderRadius: 16,
              background: 'rgba(0,0,0,0.06)',
              border: 'none', cursor: 'pointer',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke={titleColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>

      <span style={{ fontSize: 17, fontWeight: 600, color: titleColor, letterSpacing: 0.2 }}>
        {title}
      </span>

      <div style={{ width: 36, display: 'flex', justifyContent: 'flex-end' }}>
        {rightElement}
      </div>
    </div>
  )
}
