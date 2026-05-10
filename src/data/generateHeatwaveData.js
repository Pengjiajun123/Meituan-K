/**
 * Generates candlestick data for different heatwave trend types.
 * Each point: { time, open, close, high, low, isNode }
 */

function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return (s >>> 0) / 0xffffffff
  }
}

export function generateHeatwaveData(type = 'upward', count = 52, categoryId = 'default') {
  const seedMap = {
    yogurt: 1001, milk_tea: 2002, fruit_tea: 3003, coffee: 4004,
    hotpot: 5005, bbq: 6006, fried_chicken: 7007,
    fast_food: 8008, malatang: 9009, light_food: 1010,
    default: 42,
  }
  const rand = seededRandom(seedMap[categoryId] || 42)

  const configs = {
    upward:   { base: 38, drift: 0.35, volatility: 6, nodePositions: [0.55, 0.70, 0.85, 0.95] },
    volatile: { base: 45, drift: 0.10, volatility: 10, nodePositions: [0.30, 0.55, 0.80] },
    cooling:  { base: 62, drift: -0.30, volatility: 6, nodePositions: [0.10, 0.25] },
    spike:    { base: 36, drift: 0.20, volatility: 5, nodePositions: [0.72, 0.80, 0.88, 0.96] },
  }

  const cfg = configs[type] || configs.upward
  const { base, drift, volatility, nodePositions } = cfg

  const points = []
  let current = base

  const timeLabels = generateTimeLabels(count)

  for (let i = 0; i < count; i++) {
    const progress = i / (count - 1)

    let trendBias = drift
    if (type === 'spike' && progress > 0.68) {
      trendBias = 1.2
    }

    const noise = (rand() - 0.5) * volatility * 2
    const trendPush = trendBias * (volatility * 0.6)
    const change = trendPush + noise

    const open = Math.max(10, Math.min(95, current))
    current = Math.max(10, Math.min(95, current + change))
    const close = Math.max(10, Math.min(95, current))

    const bodySize = Math.abs(close - open)
    const wickHigh = (rand() * volatility * 0.5) + bodySize * 0.15
    const wickLow  = (rand() * volatility * 0.5) + bodySize * 0.15

    const high = Math.max(open, close) + wickHigh
    const low  = Math.min(open, close) - wickLow

    const relPos = i / (count - 1)
    const isNode = nodePositions.some(p => Math.abs(relPos - p) < 0.03)

    points.push({
      time: timeLabels[i],
      open: +open.toFixed(2),
      close: +close.toFixed(2),
      high: +Math.min(98, high).toFixed(2),
      low: +Math.max(5, low).toFixed(2),
      isNode,
    })
  }

  return points
}

function generateTimeLabels(count) {
  const labels = []
  const startMinutes = 10 * 60
  const endMinutes = 22 * 60
  const step = (endMinutes - startMinutes) / (count - 1)

  for (let i = 0; i < count; i++) {
    const totalMins = startMinutes + Math.round(i * step)
    const h = Math.floor(totalMins / 60)
    const m = totalMins % 60
    labels.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }
  return labels
}
