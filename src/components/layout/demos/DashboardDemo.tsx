'use client'

import { useState } from 'react'
import { MaskedAvatar } from '@/components/ui/MaskedAvatar/MaskedAvatar'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'
import { MaskedDashboard } from '@/components/ui/MaskedDashboard/MaskedDashboard'
import { MaskedGrid } from '@/components/ui/MaskedGrid/MaskedGrid'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'

const NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'customers', label: 'Customers' },
  { id: 'settings', label: 'Settings' }
]

type Order = { id: string; customer: string; status: string; total: string }

const ORDERS: Order[] = [
  { id: '#1042', customer: 'Ada Lovelace', status: 'Paid', total: '$1,240' },
  { id: '#1041', customer: 'Alan Turing', status: 'Pending', total: '$860' },
  { id: '#1040', customer: 'Grace Hopper', status: 'Paid', total: '$2,150' }
]

const COLUMNS = [
  { key: 'id', header: 'Order' },
  { key: 'customer', header: 'Customer' },
  { key: 'status', header: 'Status' },
  { key: 'total', header: 'Total', align: 'end' as const }
]

export function DashboardDemo() {
  const [active, setActive] = useState('overview')

  return (
    <MaskedDashboard
      variant="minimal"
      navItems={NAV}
      activeId={active}
      onActiveChange={setActive}
      brand={<strong>Acme Inc.</strong>}
      title="Overview"
      description="Key metrics for the last 30 days"
      topbar={
        <MaskedAvatar name="Ada Lovelace" size="sm" />
      }
      actions={
        <MaskedButton variant="gradient" size="sm">
          New order
        </MaskedButton>
      }
    >
      <MaskedStack gap="lg">
        <MaskedGrid cols={3} gap="md">
          <MaskedCards $variant="metric" label="Revenue" value="$48.2k" trend="up" trendValue="+12%" />
          <MaskedCards $variant="metric" label="Orders" value="1,240" trend="up" trendValue="+8%" />
          <MaskedCards $variant="metric" label="Refunds" value="12" trend="down" trendValue="-3%" />
        </MaskedGrid>

        <MaskedTable<Order>
          columns={COLUMNS}
          data={ORDERS}
          rowKey={(row) => row.id}
          caption="Recent orders"
        />
      </MaskedStack>
    </MaskedDashboard>
  )
}  