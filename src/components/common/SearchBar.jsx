export default function SearchBar({ placeholder = '搜索商家或商品' }) {
  return (
    <div className="px-4 py-2" style={{ background: 'white' }}>
      <div
        className="flex items-center gap-2 px-3"
        style={{
          height: 36,
          background: '#F5F5F5',
          borderRadius: 18,
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="#BBBBBB" strokeWidth="2"/>
          <path d="M16.5 16.5L21 21" stroke="#BBBBBB" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: 13, color: '#BBBBBB' }}>{placeholder}</span>
      </div>
    </div>
  )
}
