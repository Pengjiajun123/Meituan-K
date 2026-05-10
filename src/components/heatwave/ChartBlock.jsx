import { useNavigate } from 'react-router-dom'
import HeatwaveChart from '../chart/HeatwaveChart'

export default function ChartBlock({ trend }) {
  const navigate = useNavigate()
  const isUp = trend.direction === 'up'

  return (
    <div style={{ background: 'white', padding: '0 16px 4px' }}>
      {/* Header row */}
      <div className="flex items-center justify-between" style={{ paddingTop: 10, paddingBottom: 6 }}>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1A1A' }}>
            {trend.name}热浪走势
          </span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: isUp ? '#1A1A1A' : '#999',
              background: isUp ? '#FFDE00' : '#F0F0F0',
              borderRadius: 5,
              padding: '1px 6px',
            }}
          >
            {isUp ? '+' : ''}{trend.changePercent}%
          </span>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2.5" style={{ fontSize: 9, color: '#BBBBBB' }}>
          <span className="flex items-center gap-1">
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 1, background: '#FFDE00', border: '0.5px solid #E8C800' }}/>
            升温
          </span>
          <span className="flex items-center gap-1">
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 1, background: '#1A1A1A' }}/>
            回落
          </span>
          <span className="flex items-center gap-1">
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 50, background: '#FF6B35' }}/>
            节点
          </span>
        </div>
      </div>

      {/* Chart */}
      <div
        style={{
          borderRadius: 10,
          overflow: 'hidden',
          border: '1px solid #EBEBEB',
        }}
      >
        <HeatwaveChart
          categoryId={trend.id}
          chartType={trend.chartType}
          height={180}
        />
      </div>

      {/* Footer: peak info + CTA */}
      <div className="flex items-center justify-between" style={{ paddingTop: 8, paddingBottom: 2 }}>
        <span style={{ fontSize: 11, color: '#999' }}>
          高峰 {trend.peak} · {trend.description.slice(0, 14)}…
        </span>
        <button
          onClick={() => navigate(`/detail/${trend.id}`)}
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: '#FF6B35',
            background: '#FFF4EF',
            border: 'none',
            borderRadius: 12,
            padding: '4px 10px',
            cursor: 'pointer',
          }}
        >
          查看热浪 →
        </button>
      </div>
    </div>
  )
}
