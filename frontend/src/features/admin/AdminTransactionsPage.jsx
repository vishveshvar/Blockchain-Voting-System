import { Card, CardHeader } from '../../components/common/Card.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { TransactionList } from '../../components/domain/TransactionList.jsx'
import { transactions } from '../../data/mockData.js'

export default function AdminTransactionsPage() {
  return (
    <>
      <PageHeader title="Blockchain Transactions" description="Track vote receipts, eligibility mints, identity verification, and confirmation status." />
      <Card>
        <CardHeader title="Ledger activity" description="Fake blockchain service data ready to be replaced by a block explorer or backend indexer." />
        <TransactionList transactions={transactions} />
      </Card>
    </>
  )
}
