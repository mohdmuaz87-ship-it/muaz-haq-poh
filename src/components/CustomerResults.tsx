import { Link } from 'react-router-dom'
import {
  customerResults,
  resultMonths,
  resultsNote,
  type CustomerResult,
  type ResultMetric,
} from '../data/content'

export function findCustomerResult(id: string | null) {
  return customerResults.find((item) => item.id === id) ?? customerResults[0]
}

export function CustomerTabs({
  selectedId,
  onSelect,
}: {
  selectedId: string
  onSelect: (id: string) => void
}) {
  return (
    <div className="customer-tabs" role="tablist" aria-label="Customers">
      {customerResults.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={item.id === selectedId}
          className={item.id === selectedId ? 'is-active' : ''}
          onClick={() => onSelect(item.id)}
        >
          {item.name}
        </button>
      ))}
    </div>
  )
}

export function ResultsNote({ text = resultsNote }: { text?: string }) {
  return <p className="why-note">{text}</p>
}

export function CustomerSummary({ customer }: { customer: CustomerResult }) {
  return (
    <div className="result-summary" role="tabpanel" aria-label={`${customer.name} summary`}>
      {customer.summary.map((metric) => (
        <article key={metric.id} className="result-card">
          <div className="result-card-head">
            <h3>{metric.label}</h3>
            <span className="result-change">{metric.change}</span>
          </div>
          <div className="result-before-after">
            <div>
              <span>Before</span>
              <strong>{metric.before}</strong>
            </div>
            <div>
              <span>After · Month 6</span>
              <strong>{metric.months[5]}</strong>
            </div>
          </div>
          <ol className="result-months">
            {resultMonths.map((label, index) => (
              <li key={label}>
                <span>{label}</span>
                <strong>{metric.months[index]}</strong>
              </li>
            ))}
          </ol>
        </article>
      ))}
      <div className="results-more">
        <Link to={`/numbers?customer=${customer.id}`} className="results-more-link">
          View more results
        </Link>
      </div>
    </div>
  )
}

export function CustomerTables({ customer }: { customer: CustomerResult }) {
  return (
    <div className="result-tables" role="tabpanel" aria-label={`${customer.name} full results`}>
      {customer.groups.map((group) => (
        <section key={group.title} className="result-table-block">
          <h2>{group.title}</h2>
          <div className="result-table-wrap">
            <table className="result-table">
              <thead>
                <tr>
                  <th scope="col">Metric</th>
                  <th scope="col">Before</th>
                  {resultMonths.map((label) => (
                    <th key={label} scope="col">
                      {label}
                    </th>
                  ))}
                  <th scope="col">After</th>
                  <th scope="col">Change</th>
                </tr>
              </thead>
              <tbody>
                {group.metrics.map((metric) => (
                  <ResultTableRow key={metric.id} metric={metric} />
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  )
}

function ResultTableRow({ metric }: { metric: ResultMetric }) {
  return (
    <tr>
      <th scope="row">{metric.label}</th>
      <td>{metric.before}</td>
      {metric.months.map((value, index) => (
        <td key={resultMonths[index]}>{value}</td>
      ))}
      <td>{metric.months[5]}</td>
      <td className="result-change">{metric.change}</td>
    </tr>
  )
}
