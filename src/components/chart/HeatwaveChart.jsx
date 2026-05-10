import { useRef, useEffect, useState, useMemo } from 'react'
import { generateHeatwaveData } from '../../data/generateHeatwaveData'

const C = {
  up: '#FFDE00',
  upStroke: '#E8C800',
  down: '#1A1A1A',
  downStroke: '#1A1A1A',
  node: '#FF6B35',
  nodeStroke: '#E05A25',
  grid: '#F0F0F0',
  axisText: '#BBBBBB',
  wickWidth: 1,
  candleMinH: 2,
}

const PAD = { top: 16, right: 10, bottom: 28, left: 10 }
const GRID_ROWS = 5

function normalize(value, min, max, rangeMin, rangeMax) {
  if (max === min) return (rangeMin + rangeMax) / 2
  return rangeMax - ((value - min) / (max - min)) * (rangeMax - rangeMin)
}

export default function HeatwaveChart({ categoryId, chartType, height = 200, showTitle = false, title = '' }) {
  const containerRef = useRef(null)
  const [width, setWidth] = useState(340)

  useEffect(() => {
    if (!containerRef.current) return
    const ro = new ResizeObserver(entries => {
      const w = entries[0].contentRect.width
      if (w > 0) setWidth(w)
    })
    ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  const data = useMemo(
    () => generateHeatwaveData(chartType, 52, categoryId),
    [chartType, categoryId]
  )

  const innerW = width - PAD.left - PAD.right
  const innerH = height - PAD.top - PAD.bottom

  const count = data.length
  const totalCandleWidth = innerW / count
  const candleBodyW = Math.max(3, Math.min(7, totalCandleWidth * 0.55))
  const candleGap = totalCandleWidth - candleBodyW

  const allValues = data.flatMap(d => [d.high, d.low])
  const dataMin = Math.min(...allValues)
  const dataMax = Math.max(...allValues)
  const padding = (dataMax - dataMin) * 0.08
  const yMin = dataMin - padding
  const yMax = dataMax + padding

  const toY = val => normalize(val, yMin, yMax, PAD.top, PAD.top + innerH)
  const toX = i => PAD.left + i * totalCandleWidth + totalCandleWidth / 2

  const gridLines = Array.from({ length: GRID_ROWS + 1 }, (_, i) => {
    const y = PAD.top + (innerH / GRID_ROWS) * i
    return y
  })

  const timeTickIndices = [0, Math.floor(count * 0.25), Math.floor(count * 0.5), Math.floor(count * 0.75), count - 1]

  return (
    <div ref={containerRef} className="w-full">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
        style={{ display: 'block' }}
      >
        {/* Background */}
        <rect x={0} y={0} width={width} height={height} fill="white" />

        {/* Grid lines */}
        {gridLines.map((y, i) => (
          <line
            key={i}
            x1={PAD.left}
            y1={y}
            x2={width - PAD.right}
            y2={y}
            stroke={C.grid}
            strokeWidth={1}
          />
        ))}

        {/* Candlesticks */}
        {data.map((d, i) => {
          const x = toX(i)
          const yOpen = toY(d.open)
          const yClose = toY(d.close)
          const yHigh = toY(d.high)
          const yLow = toY(d.low)

          const isUp = d.close >= d.open
          const fill = d.isNode ? C.node : (isUp ? C.up : C.down)
          const stroke = d.isNode ? C.nodeStroke : (isUp ? C.upStroke : C.downStroke)

          const bodyTop = Math.min(yOpen, yClose)
          const bodyH = Math.max(C.candleMinH, Math.abs(yClose - yOpen))

          return (
            <g key={i}>
              {/* Upper wick */}
              <line
                x1={x}
                y1={yHigh}
                x2={x}
                y2={bodyTop}
                stroke={stroke}
                strokeWidth={C.wickWidth}
              />
              {/* Lower wick */}
              <line
                x1={x}
                y1={bodyTop + bodyH}
                x2={x}
                y2={yLow}
                stroke={stroke}
                strokeWidth={C.wickWidth}
              />
              {/* Body */}
              <rect
                x={x - candleBodyW / 2}
                y={bodyTop}
                width={candleBodyW}
                height={bodyH}
                fill={fill}
                stroke={stroke}
                strokeWidth={0.5}
                rx={0.5}
              />
              {/* Node dot */}
              {d.isNode && (
                <circle
                  cx={x}
                  cy={bodyTop - 4}
                  r={2.5}
                  fill={C.node}
                />
              )}
            </g>
          )
        })}

        {/* Time axis labels */}
        {timeTickIndices.map(i => {
          const x = toX(i)
          const label = data[i]?.time || ''
          const anchor = i === 0 ? 'start' : i === count - 1 ? 'end' : 'middle'
          return (
            <text
              key={i}
              x={x}
              y={height - 6}
              textAnchor={anchor}
              fontSize={10}
              fill={C.axisText}
              fontFamily="-apple-system, sans-serif"
            >
              {label}
            </text>
          )
        })}

        {/* Chart title (optional) */}
        {showTitle && title && (
          <text
            x={PAD.left + 4}
            y={PAD.top + 14}
            fontSize={11}
            fill="#999"
            fontFamily="-apple-system, sans-serif"
          >
            {title}
          </text>
        )}
      </svg>
    </div>
  )
}
