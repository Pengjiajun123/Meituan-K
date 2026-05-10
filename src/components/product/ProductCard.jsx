const EMOJI_COLORS = [
  ['#FFF3E0', '#FF6B35'],
  ['#FFF9C4', '#E8A000'],
  ['#F3E5F5', '#9C27B0'],
  ['#E8F5E9', '#4CAF50'],
  ['#FCE4EC', '#E91E63'],
  ['#E3F2FD', '#2196F3'],
]

export default function ProductCard({ product, index = 0, onOrder }) {
  const isUp = product.heatChange > 0
  const [bg, accent] = EMOJI_COLORS[index % EMOJI_COLORS.length]

  const initials = product.merchantName.slice(0, 2)

  return (
    <div
      className="flex items-center gap-3 active:bg-gray-50 transition-colors"
      style={{
        padding: '12px 16px',
        borderBottom: '1px solid #F5F5F5',
        background: 'white',
      }}
    >
      {/* Product image placeholder */}
      <div
        className="flex-shrink-0 flex items-center justify-center"
        style={{
          width: 60,
          height: 60,
          borderRadius: 12,
          background: bg,
          fontSize: 16,
          fontWeight: 700,
          color: accent,
          letterSpacing: -1,
        }}
      >
        {initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A' }} className="truncate">
            {product.productName}
          </span>
          {product.tag && (
            <span style={{
              fontSize: 9,
              fontWeight: 600,
              background: '#FFF3E0',
              color: '#FF6B35',
              borderRadius: 3,
              padding: '1px 4px',
              flexShrink: 0,
            }}>
              {product.tag}
            </span>
          )}
        </div>
        <div style={{ fontSize: 11, color: '#999', marginBottom: 6 }}>
          {product.merchantName} · {product.deliveryTime}分钟送达
        </div>
        <div className="flex items-center gap-1.5">
          <span style={{ fontSize: 15, fontWeight: 700, color: '#FF6B35' }}>
            ¥{product.price}
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: isUp ? '#1A1A1A' : '#999',
              background: isUp ? '#FFDE00' : '#F0F0F0',
              borderRadius: 3,
              padding: '1px 5px',
            }}
          >
            热度 {isUp ? '+' : ''}{product.heatChange}%
          </span>
        </div>
      </div>

      {/* CTA button */}
      <button
        onClick={onOrder}
        className="flex-shrink-0 active:opacity-80 transition-opacity"
        style={{
          background: product.isGroupBuy ? '#FF6B35' : '#FFDE00',
          color: product.isGroupBuy ? 'white' : '#1A1A1A',
          border: 'none',
          borderRadius: 20,
          padding: '7px 12px',
          fontSize: 12,
          fontWeight: 600,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          letterSpacing: 0.2,
        }}
      >
        {product.isGroupBuy ? '团购' : '下单'}
      </button>
    </div>
  )
}
