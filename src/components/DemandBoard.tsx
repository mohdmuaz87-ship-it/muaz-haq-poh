import { useMemo } from 'react'

const figures = {
  impressions: '13.3K',
  clicks: '142',
  ctr: '1.8%',
  position: '14',
  impressionPeak: 620,
  clickPeak: 14,
}

const dayLabels = ['1', '5', '9', '13', '17', '21', '25', '28']

function dailySeries(peak: number, days = 28) {
  return Array.from({ length: days }, (_, index) => {
    const day = index + 1
    const climb = 0.42 + (day / days) * 0.58
    const wave = 0.82 + Math.sin(day * 0.7) * 0.12 + Math.cos(day * 0.33) * 0.06
    return Math.max(0.4, Number((peak * climb * wave).toFixed(1)))
  })
}

function pathFrom(values: number[], width: number, height: number) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width
      const y = height - ((value - min) / Math.max(max - min, 1)) * (height - 16) - 8
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

export function DemandBoard() {
  const impressions = useMemo(() => dailySeries(figures.impressionPeak), [])
  const clicks = useMemo(() => dailySeries(figures.clickPeak), [])

  const metrics = [
    { label: 'Impressions', value: figures.impressions, tone: 'copper' },
    { label: 'Total clicks', value: figures.clicks, tone: 'moss' },
    { label: 'Click rate', value: figures.ctr, tone: 'paper' },
    { label: 'Average position', value: figures.position, tone: 'ink' },
  ]

  return (
    <article className="demand-board" aria-label="Demand Board sample view">
      <header className="board-head">
        <div>
          <p className="eyebrow">Demand Board</p>
          <h2>Search demand, last 28 days</h2>
        </div>
        <p className="draft-flag">Sample view · draft figures</p>
      </header>
      <div className="board-filters">
        <span>Window: 28 days</span>
        <span>Intent: commercial</span>
        <span>Surface: organic search</span>
      </div>
      <div className="board-metrics">
        {metrics.map((metric) => (
          <div key={metric.label} className={`board-metric tone-${metric.tone}`}>
            <span>{metric.label}</span>
            <div className="metric-slot">
              <strong className="metric-figure">{metric.value}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className="board-chart">
        <div className="chart-legend">
          <span>Impressions</span>
          <span>Total clicks</span>
        </div>
        <svg viewBox="0 0 640 220" role="img" aria-label="Daily impressions and clicks over 28 days">
          {[0, 1, 2, 3].map((line) => (
            <line
              key={line}
              className="chart-grid"
              x1="0"
              x2="640"
              y1={20 + line * 50}
              y2={20 + line * 50}
            />
          ))}
          <path className="board-line queries" d={pathFrom(impressions, 640, 220)} />
          <path className="board-line visits" d={pathFrom(clicks, 640, 220)} />
        </svg>
        <div className="chart-axis">
          {dayLabels.map((label) => (
            <span key={label}>Day {label}</span>
          ))}
        </div>
      </div>
      <p className="board-note">Daily demand across 28 days.</p>
    </article>
  )
}
