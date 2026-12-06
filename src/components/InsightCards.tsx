import { Link } from 'react-router-dom'
import type { Insight } from '../data/content'

function InsightCard({
  insight,
  tabIndex,
}: {
  insight: Insight
  tabIndex?: number
}) {
  return (
    <Link
      to={`/insights/${insight.slug}`}
      className="insight-card"
      tabIndex={tabIndex}
    >
      <img src={insight.image} alt={insight.imageAlt} width={800} height={520} />
      <h3>{insight.title}</h3>
    </Link>
  )
}

export function InsightCards({ items }: { items: Insight[] }) {
  return (
    <div className="insight-marquee" aria-label="Stories from the work">
      <div className="insight-track">
        <div className="insight-row">
          {items.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </div>
        <div className="insight-row insight-row-loop" aria-hidden="true">
          {items.map((insight) => (
            <InsightCard key={`${insight.slug}-loop`} insight={insight} tabIndex={-1} />
          ))}
        </div>
      </div>
    </div>
  )
}
