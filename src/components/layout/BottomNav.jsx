import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  {
    path: '/dessert',
    label: '甜饮',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3C9 3 6.5 5 6.5 8.5C6.5 12 9 14 12 14C15 14 17.5 12 17.5 8.5C17.5 5 15 3 12 3Z"
          fill={active ? '#FFDE00' : 'none'}
          stroke={active ? '#D4B800' : '#BBBBBB'}
          strokeWidth="1.8"
        />
        <path
          d="M8 14L7 21H17L16 14"
          stroke={active ? '#D4B800' : '#BBBBBB'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line x1="9" y1="17.5" x2="15" y2="17.5" stroke={active ? '#D4B800' : '#BBBBBB'} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    path: '/food',
    label: '美食',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C7 2 3 6.5 3 12C3 17.5 7 21 12 21C17 21 21 17.5 21 12C21 6.5 17 2 12 2Z"
          fill={active ? '#FFDE00' : 'none'}
          stroke={active ? '#D4B800' : '#BBBBBB'}
          strokeWidth="1.8"
        />
        <path d="M8 10H16M8 14H13" stroke={active ? '#D4B800' : '#BBBBBB'} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    path: '/follow',
    label: '跟热浪',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
          fill={active ? '#FFDE00' : 'none'}
          stroke={active ? '#D4B800' : '#BBBBBB'}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    path: '/merchant',
    label: '商家助手',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect
          x="3" y="3" width="18" height="18" rx="4"
          fill={active ? '#FFDE00' : 'none'}
          stroke={active ? '#D4B800' : '#BBBBBB'}
          strokeWidth="1.8"
        />
        <path d="M7 9H17M7 13H17M7 17H12" stroke={active ? '#D4B800' : '#BBBBBB'} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <div
      style={{
        height: 60,
        display: 'flex',
        alignItems: 'center',
        background: 'white',
        borderTop: '1px solid #F0F0F0',
        paddingBottom: 4,
        flexShrink: 0,
      }}
    >
      {tabs.map(tab => {
        const active = pathname.startsWith(tab.path)
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px 0',
            }}
          >
            {tab.icon(active)}
            <span style={{
              fontSize: 10,
              fontWeight: active ? 600 : 400,
              color: active ? '#1A1A1A' : '#BBBBBB',
              lineHeight: 1,
            }}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
