import { useParams } from 'react-router-dom'
import NavBar from '../components/layout/NavBar'
import HeatwaveChart from '../components/chart/HeatwaveChart'
import ProductCard from '../components/product/ProductCard'
import Toast from '../components/common/Toast'
import { getTrendById, getProductsByCategory } from '../data/mockData'
import { useState } from 'react'

export default function HeatwaveDetailPage() {
  const { id } = useParams()
  const trend = getTrendById(id)
  const products = getProductsByCategory(id)
  const [toast, setToast] = useState({ visible: false, message: '' })

  if (!trend) {
    return <div style={{ padding: 32, textAlign: 'center', color: '#999' }}>数据加载中…</div>
  }

  const isUp = trend.direction === 'up'

  function handleOrder(product) {
    const action = product.isGroupBuy ? '已加入团购' : '已下单'
    const suffix = product.isGroupBuy ? '，今晚可核销' : `，预计 ${product.deliveryTime} 分钟送达`
    setToast({ visible: true, message: `${action} ${product.productName}${suffix}` })
  }

  return (
    <div style={{ background: '#F7F7F7', minHeight: '100%' }}>
      <NavBar title={`${trend.name}热浪`} />

      {/* Hero section */}
      <div
        style={{
          background: isUp
            ? 'linear-gradient(135deg, #FFFDE7 0%, #FFF9C4 100%)'
            : 'linear-gradient(135deg, #F5F5F5 0%, #EEEEEE 100%)',
          padding: '20px 20px 16px',
        }}
      >
        <div style={{ fontSize: 11, color: '#999', marginBottom: 6 }}>
          {trend.channel === 'dessert' ? '甜点饮品' : '美食'} · {trend.name}
        </div>

        <div className="flex items-end gap-3" style={{ marginBottom: 8 }}>
          <span style={{ fontSize: 38, fontWeight: 800, color: '#1A1A1A', lineHeight: 1, letterSpacing: -1 }}>
            {isUp ? '+' : ''}{trend.changePercent}%
          </span>
          <span
            style={{
              marginBottom: 4,
              fontSize: 13,
              fontWeight: 600,
              padding: '3px 10px',
              borderRadius: 12,
              background: isUp ? '#FFDE00' : '#E0E0E0',
              color: '#1A1A1A',
            }}
          >
            {isUp ? '正在升温 🔥' : '热度回落'}
          </span>
        </div>

        <div style={{ fontSize: 13, color: '#555', lineHeight: 1.5, marginBottom: 10 }}>
          {trend.description}
        </div>

        <div className="flex items-center gap-3" style={{ fontSize: 11, color: '#999' }}>
          <span>⏰ 高峰 {trend.peak}</span>
          <span>📍 附近区域</span>
        </div>
      </div>

      {/* Chart section */}
      <div style={{ margin: '8px 0 0', background: 'white', padding: '14px 16px 10px' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A', marginBottom: 10 }}>
          今日热度走势
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4" style={{ fontSize: 10, color: '#BBBBBB', marginBottom: 8 }}>
          <span className="flex items-center gap-1">
            <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 1.5, background: '#FFDE00', border: '0.5px solid #E8C800' }}/>
            黄色=升温
          </span>
          <span className="flex items-center gap-1">
            <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 1.5, background: '#1A1A1A' }}/>
            黑色=回落
          </span>
          <span className="flex items-center gap-1">
            <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: '#FF6B35' }}/>
            橙色=升温节点
          </span>
        </div>

        <div style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid #EBEBEB' }}>
          <HeatwaveChart
            categoryId={trend.id}
            chartType={trend.chartType}
            height={220}
          />
        </div>
      </div>

      {/* AI Insight */}
      <div style={{ margin: '8px 16px 0' }}>
        <div
          style={{
            background: '#FFFBEA',
            borderRadius: 12,
            padding: '12px 14px',
            borderLeft: '3px solid #FFDE00',
          }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: 7 }}>
            <span style={{
              display: 'inline-block',
              background: '#1A1A1A',
              color: '#FFDE00',
              fontSize: 9,
              fontWeight: 700,
              borderRadius: 4,
              padding: '2px 5px',
              letterSpacing: 0.5,
            }}>
              AI 解读
            </span>
            <span style={{ fontSize: 11, color: '#BBBBBB' }}>基于实时消费数据</span>
          </div>
          <p style={{ fontSize: 12.5, color: '#555', lineHeight: 1.7, margin: 0 }}>
            {trend.aiInsight}
          </p>
        </div>
      </div>

      {/* Keywords */}
      <div style={{ margin: '8px 16px 0' }}>
        <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
          {trend.keywords.map(kw => (
            <span key={kw} style={{
              display: 'inline-block',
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

      {/* Products */}
      <div style={{ marginTop: 8, background: 'white', paddingBottom: 8 }}>
        <div style={{ padding: '12px 16px 4px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 3, height: 16, background: '#FF6B35', borderRadius: 2, display: 'inline-block' }}/>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A' }}>现在可以点这些</span>
        </div>
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} onOrder={() => handleOrder(product)} />
        ))}
      </div>

      <Toast
        message={toast.message}
        visible={toast.visible}
        onHide={() => setToast({ visible: false, message: '' })}
      />
    </div>
  )
}
