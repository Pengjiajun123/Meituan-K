import { useState } from 'react'
import NavBar from '../components/layout/NavBar'
import Toast from '../components/common/Toast'
import { MERCHANT_DATA } from '../data/mockData'

export default function MerchantAssistantPage() {
  const [toast, setToast] = useState({ visible: false, message: '' })
  const m = MERCHANT_DATA

  function handlePurchase() {
    setToast({ visible: true, message: `已购买${m.categoryName}热浪推荐位，预计获得更多曝光` })
  }

  return (
    <div style={{ background: '#F7F7F7', minHeight: '100%' }}>
      <NavBar title="商家热浪助手" showBack={false} />

      {/* Merchant identity card */}
      <div style={{ background: 'white', padding: '16px 16px 12px', borderBottom: '1px solid #F0F0F0' }}>
        <div className="flex items-center gap-3">
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: 'linear-gradient(135deg, #FFDE00, #FF9800)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700, color: '#1A1A1A',
          }}>
            K
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#1A1A1A' }}>{m.merchantName}</div>
            <div style={{ fontSize: 11, color: '#999', marginTop: 2 }}>商家 ID: MT2025081234 · 甜点饮品</div>
          </div>
          <span style={{
            marginLeft: 'auto',
            background: '#FFFBEA',
            border: '1px solid #FFDE00',
            color: '#1A1A1A',
            fontSize: 10,
            fontWeight: 700,
            borderRadius: 8,
            padding: '3px 8px',
          }}>
            热浪商家
          </span>
        </div>
      </div>

      {/* Current trend status */}
      <div style={{ margin: '8px 0 0', background: 'white', padding: '14px 16px 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A1A', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 3, height: 16, background: '#FFDE00', borderRadius: 2, display: 'inline-block' }}/>
          当前趋势
        </div>

        <div style={{
          background: '#FFFBEA',
          borderRadius: 12,
          padding: '14px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
        }}>
          <MetricItem label="所属热浪" value={m.categoryName} accent />
          <MetricItem label="热度变化" value={`+${m.heatChange}%`} accent />
          <MetricItem label="高峰时段" value={m.peak} />
          <MetricItem label="主要用户" value={m.primaryUsers} small />
        </div>

        <div style={{ marginTop: 10 }}>
          <div style={{ fontSize: 11, color: '#999', marginBottom: 6 }}>用户关键词</div>
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            {m.keywords.map(kw => (
              <span key={kw} style={{
                background: '#F5F5F5',
                color: '#555',
                fontSize: 11,
                borderRadius: 12,
                padding: '4px 10px',
              }}>
                # {kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* AI suggestions */}
      <div style={{ margin: '8px 0 0', background: 'white', padding: '14px 16px 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A1A', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 3, height: 16, background: '#FF6B35', borderRadius: 2, display: 'inline-block' }}/>
          <span>AI 经营建议</span>
          <span style={{
            background: '#1A1A1A', color: '#FFDE00',
            fontSize: 9, fontWeight: 700,
            borderRadius: 4, padding: '2px 5px',
            letterSpacing: 0.5, marginLeft: 2,
          }}>
            AI
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {m.suggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-3"
              style={{ padding: '10px 12px', background: '#FAFAFA', borderRadius: 10 }}>
              <span style={{
                flexShrink: 0,
                width: 20, height: 20,
                background: i === 4 ? '#FFDE00' : '#F0F0F0',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 700,
                color: i === 4 ? '#1A1A1A' : '#999',
              }}>
                {i + 1}
              </span>
              <span style={{ fontSize: 13, color: '#333', lineHeight: 1.5 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Expected metrics */}
      <div style={{ margin: '8px 0 0', background: 'white', padding: '14px 16px 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1A1A', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 3, height: 16, background: '#FFDE00', borderRadius: 2, display: 'inline-block' }}/>
          购买热浪推荐位后预计收益
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            { label: '曝光量', value: m.metrics.exposure },
            { label: '下单量', value: m.metrics.orders },
            { label: '复购率', value: m.metrics.repurchase },
            { label: '团购核销', value: m.metrics.groupBuy },
          ].map(item => (
            <div key={item.label} style={{
              background: '#FFFBEA',
              borderRadius: 10,
              padding: '12px 14px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#1A1A1A', letterSpacing: -0.5 }}>
                {item.value}
              </div>
              <div style={{ fontSize: 11, color: '#999', marginTop: 3 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Business logic */}
      <div style={{ margin: '8px 16px 0' }}>
        <div style={{
          background: 'white',
          borderRadius: 12,
          padding: '12px 14px',
          borderLeft: '3px solid #FFDE00',
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#999', marginBottom: 6 }}>平台商业逻辑</div>
          <p style={{ fontSize: 12, color: '#666', lineHeight: 1.7, margin: 0 }}>
            平台数据 → AI 识别品类趋势 → K 线可视化 → 用户点击 → 商家获得精准曝光 → 用户下单 → 商家购买热浪推荐位 → 美团赚取广告费 + 佣金 + 团购核销增长
          </p>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '16px 16px 24px' }}>
        <button
          onClick={handlePurchase}
          className="w-full active:opacity-80 transition-opacity"
          style={{
            background: 'linear-gradient(135deg, #FFDE00, #FF9800)',
            color: '#1A1A1A',
            border: 'none',
            borderRadius: 16,
            padding: '15px 0',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: 0.3,
            boxShadow: '0 4px 16px rgba(255, 180, 0, 0.4)',
          }}
        >
          购买酸奶类热浪推荐位
        </button>
        <p style={{ textAlign: 'center', fontSize: 11, color: '#BBBBBB', marginTop: 8, marginBottom: 0 }}>
          推荐位每日 ¥199 起 · 按效果结算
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

function MetricItem({ label, value, accent, small }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: '#BBBBBB', marginBottom: 3 }}>{label}</div>
      <div style={{
        fontSize: small ? 11 : 14,
        fontWeight: 700,
        color: accent ? '#1A1A1A' : '#333',
      }}>
        {value}
      </div>
    </div>
  )
}
