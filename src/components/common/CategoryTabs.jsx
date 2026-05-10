export default function CategoryTabs({ tabs, active, onChange }) {
  return (
    <div
      className="flex no-scrollbar"
      style={{
        overflowX: 'auto',
        background: 'white',
        borderBottom: '1px solid #F0F0F0',
        paddingLeft: 12,
        paddingRight: 12,
      }}
    >
      {tabs.map(tab => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className="flex-shrink-0 flex flex-col items-center justify-center transition-all"
            style={{
              padding: '10px 10px 8px',
              marginRight: 4,
              position: 'relative',
              minWidth: 52,
            }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? '#1A1A1A' : '#999',
                whiteSpace: 'nowrap',
                letterSpacing: 0.2,
              }}
            >
              {tab.name}
            </span>
            {isActive && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 20,
                  height: 3,
                  background: '#FFDE00',
                  borderRadius: 2,
                }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
