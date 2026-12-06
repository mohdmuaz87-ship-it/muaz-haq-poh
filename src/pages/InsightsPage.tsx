import { InsightCards } from '../components/InsightCards'
import { PageShell } from '../components/PageShell'
import { insights } from '../data/content'

export function InsightsPage() {
  return (
    <PageShell eyebrow="Insights and stories" title="Stories from the work, the meetings, and the numbers.">
      <p className="page-lead">
        These notes are the operating journal: who I met, what we decided, and which
        demand we chose to harvest first.
      </p>
      <InsightCards items={insights} />
    </PageShell>
  )
}
