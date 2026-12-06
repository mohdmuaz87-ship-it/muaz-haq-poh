import { Link, Navigate, useParams } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { insights } from '../data/content'

export function InsightPage() {
  const { slug } = useParams()
  const insight = insights.find((item) => item.slug === slug)
  if (!insight) return <Navigate to="/insights" replace />

  return (
    <PageShell eyebrow={insight.cadence} title={insight.title}>
      <p className="page-lead">{insight.dek}</p>
      <div className="prose">
        {insight.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <Link to="/insights" className="text-link">
        Back to insights
      </Link>
    </PageShell>
  )
}
