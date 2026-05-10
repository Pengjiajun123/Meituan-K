import { Outlet } from 'react-router-dom'
import StatusBar from './StatusBar'
import BottomNav from './BottomNav'

export default function AppShell() {
  return (
    /* Outer device shell */
    <div
      style={{
        width: 375,
        height: 812,
        borderRadius: 44,
        background: '#1A1A1A',
        boxShadow:
          '0 0 0 1px #333, 0 0 0 9px #1A1A1A, 0 40px 100px rgba(0,0,0,0.35)',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      {/* Dynamic Island / Notch */}
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 120,
          height: 34,
          background: '#000',
          borderRadius: 20,
          zIndex: 60,
        }}
      />

      {/* Status bar — sits above page content, always dark */}
      <div style={{ background: '#1A1A1A', paddingTop: 0 }}>
        <StatusBar />
      </div>

      {/* Screen content area */}
      <div
        style={{
          position: 'absolute',
          top: 54,
          left: 0,
          right: 0,
          bottom: 0,
          background: '#F7F7F7',
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Scrollable page */}
        <div
          className="no-scrollbar"
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            paddingBottom: 60,
          }}
        >
          <Outlet />
        </div>

        {/* Bottom navigation — fixed at bottom of screen */}
        <BottomNav />
      </div>
    </div>
  )
}
