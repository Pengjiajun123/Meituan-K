export default function HeatwaveSummaryCards({ trends, activeId, onSelect }) {
  return (
    <div className="no-scrollbar" style={{ overflowX: 'auto', padding: '12px 16px', display: 'flex', gap: 10 }}>
      {trends.map(trend => {
        const isActive = trend.id === activeId
        const isUp = trend.direction === 'up'
        return (
          <button
            key={trend.id}
            onClick={() => onSelect(trend.id)}
            className="flex-shrink-0 transition-all active:scale-95"
            style={{
              width: 86,
              padding: '10px 10px 8px',
              borderRadius: 12,
              background: isActive ? '#FFFBEA' : 'white',
              border: `1.5px solid ${isActive ? '#FFDE00' : '#EBEBEB'}`,
              textAlign: 'left',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 12, color: '#666', marginBottom: 5, fontWeight: 500 }}>
              {trend.name}
            </div>
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                color: isUp ? '#1A1A1A' : '#999',
                lineHeight: 1,
                letterSpacing: -0.3,
              }}
            >
              {isUp ? '+' : ''}{trend.changePercent}%
            </div>
            <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 3 }}>
              {isUp ? (
                <span style={{
                  display: 'inline-block',
                  background: '#FFDE00',
                  borderRadius: 4,
                  padding: '1px 5px',
                  fontSize: 9,
                  fontWeight: 600,
                  color: '#1A1A1A',
                  letterSpacing: 0.2,
                }}>
                  升温
                </span>
              ) : (
                <span style={{
                  display: 'inline-block',
                  background: '#F0F0F0',
                  borderRadius: 4,
                  padding: '1px 5px',
                  fontSize: 9,
                  fontWeight: 600,
                  color: '#999',
                  letterSpacing: 0.2,
                }}>
                  回落
                </span>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
