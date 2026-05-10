import { useState } from 'react'
import NavBar from '../components/layout/NavBar'
import Toast from '../components/common/Toast'
import { FOLLOW_CARDS } from '../data/mockData'

export default function FollowHeatwavePage() {
  const [toast, setToast] = useState({ visible: false, message: '' })

  function handleFollow(card) {
    setToast({ visible: true, message: `已加入${card.categoryName}热浪，正在为你匹配最近商家` })
  }

  return (
    <div style={{ background: '#F7F7F7', minHeight: '100%' }}>
      <NavBar title="跟热浪" showBack={false} />

      {/* Header */}
      <div style={{ padding: '16px 16px 8px', background: 'white', borderBottom: '1px solid #F0F0F0' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#1A1A1A', marginBottom: 4, letterSpacing: -0.5 }}>
          现在跟哪波？🔥
        </div>
        <div style={{ fontSize: 13, color: '#999' }}>
          附近热度最高的品类，现在就能下单
        </div>
      </div>

      {/* Cards */}
      <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {FOLLOW_CARDS.map((card, idx) => (
          <FollowCard key={card.id} card={card} index={idx} onFollow={() => handleFollow(card)} />
        ))}
      </div>

      {/* Bottom hint */}
      <div style={{ padding: '8px 16px 20px', textAlign: 'center' }}>
        <p style={{ fontSize: 11, color: '#BBBBBB', margin: 0 }}>
          热度数据每 30 分钟更新 · 基于附近真实消费趋势
        </p>
      </div>

      <Toast
        message={toast.message}
        visible={toast.visible}
        onHide={() => setToast({ visible: false, message: '' })}
      />
    </div>
  )
}

function FollowCard({ card, index, onFollow }) {
  const gradients = [
    'linear-gradient(135deg, #FFDE00 0%, #FF9800 100%)',
    'linear-gradient(135deg, #FF6B35 0%, #E53935 100%)',
    'linear-gradient(135deg, #FFAB00 0%, #FF6B35 100%)',
  ]
  const bg = gradients[index % gradients.length]
  const isLight = index === 0

  return (
    <div
      style={{
        borderRadius: 18,
        background: bg,
        padding: '20px 20px 18px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative bg circle */}
      <div style={{
        position: 'absolute', right: -20, top: -20,
        width: 110, height: 110,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.12)',
      }}/>
      <div style={{
        position: 'absolute', right: 20, bottom: -30,
        width: 80, height: 80,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)',
      }}/>

      <div style={{ position: 'relative' }}>
        {/* Top row */}
        <div className="flex items-start justify-between" style={{ marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: isLight ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
              {card.name}
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: isLight ? '#1A1A1A' : 'white', lineHeight: 1, letterSpacing: -1 }}>
              +{card.heatChange}%
            </div>
          </div>
          <span style={{
            background: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.2)',
            color: isLight ? '#1A1A1A' : 'white',
            fontSize: 11,
            fontWeight: 600,
            borderRadius: 12,
            padding: '4px 10px',
          }}>
            {card.tag}
          </span>
        </div>

        {/* Delivery info */}
        {card.deliveryTime && (
          <div style={{ fontSize: 12, color: isLight ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.8)', marginBottom: 14 }}>
            📦 约 {card.deliveryTime} 分钟送达
          </div>
        )}
        {!card.deliveryTime && (
          <div style={{ fontSize: 12, color: isLight ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.8)', marginBottom: 14 }}>
            🎫 今日可核销团购券
          </div>
        )}

        {/* CTA button */}
        <button
          onClick={onFollow}
          className="w-full active:opacity-80 transition-opacity"
          style={{
            background: isLight ? '#1A1A1A' : 'white',
            color: isLight ? '#FFDE00' : '#1A1A1A',
            border: 'none',
            borderRadius: 24,
            padding: '12px 0',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: 0.3,
          }}
        >
          {card.btnText}
        </button>
      </div>
    </div>
  )
}
