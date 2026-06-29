import { Card, CardHeader } from '../../components/common/Card.jsx'
import { DataTable } from '../../components/common/DataTable.jsx'
import { PageHeader } from '../../components/common/PageHeader.jsx'
import { StatusBadge } from '../../components/common/StatusBadge.jsx'
import { auditLogs } from '../../data/mockData.js'
import { formatDateTime } from '../../utils/formatters.js'

export default function AuditLogsPage() {
  return (
    <>
      <PageHeader title="Audit Logs" description="Immutable administrative, system, and risk-engine events for election governance." />
      <Card>
        <CardHeader title="Security event stream" description="Review operational accountability records." />
        <DataTable
          data={auditLogs}
          columns={[
            { key: 'event', header: 'Event', render: (row) => <div><p className="font-bold">{row.event}</p><p className="text-xs text-slate-500">{row.actor}</p></div> },
            { key: 'severity', header: 'Severity', render: (row) => <StatusBadge status={row.severity === 'high' ? 'rejected' : row.severity === 'medium' ? 'pending' : 'approved'} /> },
            { key: 'timestamp', header: 'Timestamp', render: (row) => formatDateTime(row.timestamp) },
          ]}
        />
      </Card>
    </>
  )
}
