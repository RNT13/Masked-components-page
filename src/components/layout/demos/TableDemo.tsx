'use client'

import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'
import type { TableColumn } from '@/components/ui/MaskedTable/MaskedTable.types'
import { toast } from '@/components/ui/MaskedToaster'

type Order = { id: string; customer: string; status: string; total: number }

const ORDERS: Order[] = [
  { id: '#1042', customer: 'Ada Lovelace', status: 'Paid', total: 1240 },
  { id: '#1041', customer: 'Alan Turing', status: 'Pending', total: 860 },
  { id: '#1040', customer: 'Grace Hopper', status: 'Paid', total: 2130 },
  { id: '#1039', customer: 'Edsger Dijkstra', status: 'Refunded', total: 430 },
  { id: '#1038', customer: 'Margaret Hamilton', status: 'Paid', total: 990 },
  { id: '#1037', customer: 'Dennis Ritchie', status: 'Pending', total: 1500 }
]

const COLUMNS: TableColumn<Order>[] = [
  { key: 'id', header: 'Order', rowHeader: true, alwaysVisible: true },
  { key: 'customer', header: 'Customer', sortable: true },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    cell: (row) => (
      <MaskedBadge colorTheme={row.status === 'Paid' ? 'success' : row.status === 'Pending' ? 'warning' : 'danger'}>
        {row.status}
      </MaskedBadge>
    )
  },
  {
    key: 'total',
    header: 'Total',
    align: 'end',
    sortable: true,
    cell: (row) => `$${row.total.toLocaleString('en-US')}`
  }
]

export function TableDemo() {
  return (
    <MaskedTable<Order>
      variant="striped"
      columns={COLUMNS}
      data={ORDERS}
      rowKey="id"
      caption="Recent orders"
      search={{ placeholder: 'Search orders…' }}
      filters={[
        {
          key: 'status',
          options: [
            { value: 'Paid', label: 'Paid' },
            { value: 'Pending', label: 'Pending' },
            { value: 'Refunded', label: 'Refunded' }
          ]
        }
      ]}
      selection={{
        bulkActions: (keys) => (
          <MaskedButton size="sm" variant="outline" onClick={() => toast.info(`${keys.length} orders selected`)}>
            Export {keys.length}
          </MaskedButton>
        )
      }}
      columnVisibility
      pagination={{ pageSize: 4 }}
      defaultSort={{ key: 'total', direction: 'desc' }}
    />
  )
}
