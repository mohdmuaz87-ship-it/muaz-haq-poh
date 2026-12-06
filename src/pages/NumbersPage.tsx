import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CustomerTables, CustomerTabs, findCustomerResult, ResultsNote } from '../components/CustomerResults'
import { PageShell } from '../components/PageShell'
import { customerResults } from '../data/content'

export function NumbersPage() {
  const [params, setParams] = useSearchParams()
  const initial = findCustomerResult(params.get('customer'))
  const [customerId, setCustomerId] = useState(initial.id)
  const customer = useMemo(
    () => customerResults.find((item) => item.id === customerId) ?? customerResults[0],
    [customerId],
  )

  return (
    <PageShell eyebrow="The numbers" title="Before and after, customer by customer.">
      <p className="draft-flag">Draft figures until the live ledger is connected</p>
      <CustomerTabs
        selectedId={customer.id}
        onSelect={(id) => {
          setCustomerId(id)
          setParams({ customer: id }, { replace: true })
        }}
      />
      <ResultsNote text={customer.why} />
      <CustomerTables customer={customer} />
    </PageShell>
  )
}
