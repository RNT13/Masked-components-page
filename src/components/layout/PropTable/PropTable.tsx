'use client'

import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'
import type { PropDoc } from '@/components/layout/data/registry'

export function PropTable({ props }: { props: PropDoc[] }) {
  return (
    <MaskedTable<PropDoc>
      variant="bordered"
      columns={[
        { key: 'name', header: 'Prop', sortable: true, rowHeader: true },
        { key: 'type', header: 'Type' },
        {
          key: 'required',
          header: 'Required',
          cell: (r) => (r.required ? 'Yes' : '—')
        },
        { key: 'default', header: 'Default', cell: (r) => r.default ?? '—' },
        { key: 'description', header: 'Description' }
      ]}
      data={props}
      rowKey="name"
      caption="Component props"
      search={{ placeholder: 'Filter props…' }}
    />
  )
}
