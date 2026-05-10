import { useState } from 'react'
import NavBar from '../components/layout/NavBar'
import SearchBar from '../components/common/SearchBar'
import CategoryTabs from '../components/common/CategoryTabs'
import HeatwaveSummaryCards from '../components/heatwave/HeatwaveSummaryCards'
import ChartBlock from '../components/heatwave/ChartBlock'
import ProductCard from '../components/product/ProductCard'
import Toast from '../components/common/Toast'
import { FOOD_TRENDS, getProductsByCategory } from '../data/mockData'

const ALL_TAB = { id: 'all', name: '全部' }

export default function FoodChannelPage() {
  const [activeCategoryId, setActiveCategoryId] = useState('hotpot')
  const [toast, setToast] = useState({ visible: false, message: '' })

  const activeTrend = FOOD_TRENDS.find(t => t.id === activeCategoryId) || FOOD_TRENDS[0]
  const products = getProductsByCategory(activeCategoryId)
  const tabs = [ALL_TAB, ...FOOD_TRENDS.map(t => ({ id: t.id, name: t.name }))]

  function handleTabChange(id) {
    setActiveCategoryId(id === 'all' ? FOOD_TRENDS[0].id : id)
  }

  function handleOrder(product) {
    const action = product.isGroupBuy ? '已加入团购' : '已下单'
    const suffix = product.isGroupBuy ? '，今晚可核销 🎫' : `，预计 ${product.deliveryTime} 分钟送达 🎉`
    setToast({ visible: true, message: `${action} ${product.productName}${suffix}` })
  }

  return (
    <div style={{ background: '#F7F7F7', minHeight: '100%' }}>
      <NavBar title="美食" showBack={false} bgColor="#FF6B35" titleColor="white" />
      <SearchBar placeholder="搜索美食商家或菜品" />
      <CategoryTabs tabs={tabs} active={activeCategoryId} onChange={handleTabChange} />

      {/* 今日热浪 */}
      <div style={{ marginTop: 8, background: 'white' }}>
        <SectionHeader color="#FF6B35" title="今日美食热浪" sub="实时更新" />
        <HeatwaveSummaryCards trends={FOOD_TRENDS} activeId={activeCategoryId} onSelect={setActiveCategoryId} />
        <ChartBlock trend={activeTrend} />
      </div>

      {/* Products */}
      <div style={{ marginTop: 8, background: 'white', paddingBottom: 8 }}>
        <SectionHeader
          color="#FFDE00"
          title={`跟上${activeTrend.name}热浪`}
          sub={`${products.length} 款可选`}
        />
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} onOrder={() => handleOrder(product)} />
        ))}
      </div>

      <Toast message={toast.message} visible={toast.visible} onHide={() => setToast({ visible: false, message: '' })} />
    </div>
  )
}

function SectionHeader({ color, title, sub }) {
  return (
    <div style={{ padding: '12px 16px 0', display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ display: 'inline-block', width: 3, height: 16, background: color, borderRadius: 2 }} />
      <span style={{ fontSize: 14, fontWeight: 700, color: '#1A1A1A' }}>{title}</span>
      {sub && <span style={{ fontSize: 11, color: '#BBBBBB', marginLeft: 2 }}>{sub}</span>}
    </div>
  )
}
