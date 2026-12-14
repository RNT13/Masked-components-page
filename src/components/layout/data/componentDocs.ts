// src/components/layout/data/componentDocs.ts
export type ComponentDocSection = {
  title: string
  body?: string // parágrafo (suporta `code` inline via markdown simples? não — texto puro)
  code?: { title: string; snippet: string }
  list?: string[]
  callout?: string
  subsections?: { title: string; list?: string[]; body?: string }[]
}

export const COMPONENT_DOCS: Record<string, ComponentDocSection[]> = {
  'masked-input': [
    {
      title: 'Search input (smart search)',
      body: 'The search variant is a complete filtering engine, not just a text field. Pass your data and it handles search, status filters, date filters, sorting and result counts — you render the results via a render prop.',
      code: {
        title: 'tsx',
        snippet: `<MaskedInput
  variant="search"
  data={products}
  searchFields={['name', 'description']}
  filterField="status"
  filterLabels={{ active: 'Active', archived: 'Archived' }}
  sortOptions={[
    { key: 'price_desc', label: 'Highest price', field: 'price', direction: 'desc', type: 'number' }
  ]}
>
  {(state) => (
    <ul>
      {state.filteredData.map((p) => <li key={p.id}>{p.name}</li>)}
    </ul>
  )}
</MaskedInput>`
      },
      subsections: [
        {
          title: 'How it works',
          list: [
            '`data` — the array to filter. Required for the smart features.',
            '`searchFields` — item fields searched (supports nested paths like `user.name`). Accent- and case-insensitive.',
            '`filterField` + `filterLabels` — renders filter chips matched against the item field value.',
            '`dateField` + `showDateFilter` — All / Today / Upcoming / Past chips (expects `YYYY-MM-DD`).',
            '`sortOptions` — sort chips; each declares `field`, `direction` and `type`.',
            '`children(state)` — render prop receiving `filteredData`, `search`, `resultCount`, `activeFilterCount`, `isFiltering`, `clearFilters`.'
          ]
        },
        {
          title: 'Labels and formatting',
          body: '`filterGroupLabel`, `dateGroupLabel`, `sortGroupLabel`, `dateFilterLabels` and `resultCountFormatter` customize every piece of UI text — the defaults are in Portuguese.'
        }
      ],
      callout:
        'Without `data`, the search variant behaves as a plain controlled input via `value`/`onChange` — the filter UI only appears when the corresponding props are set.'
    },
    {
      title: 'Headless usage',
      body: 'The same engine is exported as `useSmartSearch` for fully custom UIs:',
      code: {
        title: 'tsx',
        snippet: `const { filteredData, setSearch, toggleFilter, clearFilters } = useSmartSearch(items, {
  searchFields: ['title'],
  filterField: 'category'
})`
      }
    },
    {
      title: 'Other variants',
      list: [
        '`default` — text, email, number',
        '`textarea`, `password` (visibility toggle), `masked` (pattern masks)',
        '`select`, `file` (local/remote/cloudinary upload), `currency`, `time`'
      ]
    }
  ],

  'masked-buttons': [
    {
      title: 'Variants',
      list: [
        '`default`, `outline`, `ghost`, `soft`, `link` — standard actions',
        '`gradient`, `neon` — emphasis variants',
        '`split` — button with attached dropdown',
        '`toggle`, `switch`, `checkbox`, `radio` — state controls',
        '`group` — segmented control'
      ]
    },
    {
      title: 'Icons and sizes',
      body: '`leftIcon`/`rightIcon` accept any ReactNode; `size` scales padding and font (`sm`, `md`, `lg`); `shape="square"` produces icon-only buttons.',
      code: {
        title: 'tsx',
        snippet: `<MaskedButton variant="outline" size="sm" shape="square" leftIcon={<FaGithub />} aria-label="GitHub" />`
      }
    },
    {
      title: 'As a link',
      body: 'Pass `href` and the button renders an anchor — with `MaskedConfigProvider` it uses your `linkComponent` (Next `Link`) automatically.',
      code: {
        title: 'tsx',
        snippet: `<MaskedButton variant="gradient" href="/docs">Get started</MaskedButton>`
      }
    }
  ],

  'masked-table': [
    {
      title: 'Toolbar features',
      body: 'Search, column filters, selection, column visibility and pagination are opt-in props — the table composes `masked-pagination`, `masked-empty-state` and `masked-skeleton` internally.',
      code: {
        title: 'tsx',
        snippet: `<MaskedTable<Order>
  columns={COLUMNS}
  data={orders}
  rowKey={(r) => r.id}
  search={{ fields: ['customer', 'id'], placeholder: 'Search orders…' }}
  filter={{ field: 'status', labels: STATUS_LABELS }}
  selection={{ onChange: setSelected }}
  columnVisibility
  pagination={{ pageSize: 5 }}
/>`
      },
      callout: 'Sorting is per-column via `sortable: true` on the column definition — click the header to cycle asc/desc.'
    }
  ]
}
