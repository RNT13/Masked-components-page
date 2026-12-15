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

  'masked-sidebar': [
    {
      title: 'Usage',
      body: 'Items with `href` render as links through your configured `linkComponent`; items without it render as buttons. The active item gets `aria-current="page"`.',
      code: {
        title: 'tsx',
        snippet: `import { MaskedSidebar } from '@/components/MaskedSidebar'

<MaskedSidebar
  items={[
    { id: 'home', label: 'Home', href: '/' },
    { id: 'docs', label: 'Docs', href: '/docs', badge: 'new' }
  ]}
  activeId="docs"
/>`
      }
    },
    {
      title: 'Variants',
      list: [
        '`fixed` — sticky full-height with a right border. Default; ideal for app shells.',
        '`inline` — same look as fixed, but static (flows in the layout). For docs and embedded panels.',
        '`floating` — detached card with radius and shadow. For dashboards and admin areas.',
        '`minimal` — transparent, no background or border. Inherits the parent visual context.',
        '`solid` — sticky full-height, solid block without border. For layouts with a contrasting background.',
        '`glass` — sticky translucent with backdrop-blur. For UIs over scrollable content.',
        '`rail` — always collapsed (72px, icons only). For dense apps; labels stay accessible.'
      ],
      code: {
        title: 'tsx',
        snippet: `<MaskedSidebar variant="floating" items={items} />
<MaskedSidebar variant="rail" items={items} collapsible={false} />
<MaskedSidebar variant="glass" tokens={{ blur: '16px' }} items={items} />`
      }
    },
    {
      title: 'Groups',
      body: 'Pass `groups` instead of `items` to render titled sections — works on desktop and inside the mobile drawer.',
      code: {
        title: 'tsx',
        snippet: `<MaskedSidebar
  groups={[
    { title: 'Getting Started', items: introItems },
    { title: 'Reference', items: refItems }
  ]}
  activeId={pathname}
/>`
      }
    },
    {
      title: 'Mobile',
      body: 'Set `mobileOpen` and the sidebar hides below the tablet breakpoint, opening its content in a `MaskedDrawer` instead. Selecting an item closes the drawer automatically.',
      code: {
        title: 'tsx',
        snippet: `const [open, setOpen] = useState(false)

<MaskedSidebar
  items={items}
  mobileOpen={open}
  onMobileClose={() => setOpen(false)}
/>`
      }
    },
    {
      title: 'Tokens',
      body: 'Customize via `--mc-sidebar-*` variables or the `tokens` prop: `bg`, `fg`, `border`, `width`, `collapsedWidth`, `blur`, `bgOpacity` and `groupGap`.',
      callout: '`rail` ignores `collapsed` and hides the toggle — it is always icon-only on desktop, but renders expanded inside the mobile drawer.'
    }
  ],

  'masked-form': [
    {
      title: 'How it works',
      body: '`MaskedForm` reads values straight from `FormData` — controls stay uncontrolled. `MaskedField` wraps a single control and injects `name`, `error` and `touched` via `cloneElement`.',
      list: [
        'Native validation (required, type="email") runs first.',
        '`validators` run next — sync on change, async only on submit.',
        'External `errors` (API) take precedence over validation errors.',
        '`submitting` / `validating` states are exposed via context.'
      ]
    },
    {
      title: 'Usage',
      code: {
        title: 'tsx',
        snippet: `import { MaskedForm, MaskedField } from '@/components/ui/MaskedForm/MaskedForm'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'

<MaskedForm
  validators={{
    email: (v) => (String(v).includes('@') ? null : 'Invalid e-mail'),
    password: (v) => (String(v).length >= 8 ? null : 'Min. 8 characters')
  }}
  onSubmit={async (values) => {
    await api.register(values)
  }}
>
  <MaskedField name="email">
    <MaskedInput label="E-mail" type="email" required />
  </MaskedField>
  <MaskedField name="password">
    <MaskedInput variant="password" label="Password" required />
  </MaskedField>
  <MaskedButton type="submit">Create account</MaskedButton>
</MaskedForm>`
      }
    },
    {
      title: 'Async validators',
      body: 'Validators returning a Promise run **only on submit** — change revalidation ignores them so you never fire a request per keystroke. While they run, `validating` is true in the form context.',
      code: {
        title: 'tsx',
        snippet: `validators={{
  username: async (v) =>
    (await api.isAvailable(String(v))) ? null : 'Username taken'
}}`
      }
    },
    {
      title: 'Server errors',
      code: {
        title: 'tsx',
        snippet: `const [errors, setErrors] = useState<FormErrors>({})

<MaskedForm
  errors={errors}
  onSubmit={async (values) => {
    const res = await api.register(values)
    if (!res.ok) setErrors(res.fieldErrors) // merged, external wins
  }}
>`
      }
    },
    {
      title: 'Formik alternative',
      body: 'If your project already uses Formik, install `masked-input-formik` instead — it ships Formik-bound inputs. `masked-form` is the dependency-free path.'
    }
  ],

  'masked-dashboard': [
    {
      title: 'Composition',
      list: [
        '`navItems` — sidebar links; `activeId` + `onActiveChange` control selection',
        '`brand` — logo/title slot at the top of the sidebar',
        '`topbar` — right-side slot in the topbar (avatar, actions)',
        '`title` / `description` / `breadcrumbs` / `actions` — rendered by the internal MaskedPageHeader',
        '`children` — the page content area'
      ]
    },
    {
      title: 'Variants and layout',
      list: [
        '`variant` — `sidebar` | `topnav` | `minimal`',
        "`parts` — override the variant of each part: `{ sidebar: 'glass', pageHeader: 'compact' }`",
        '`contentWidth` — `default` | `wide` | `full` for the widget area',
        '`colorTheme` / `tokens` — palette and granular --mc-dashboard-* overrides'
      ],
      callout:
        'On mobile the sidebar collapses into a Drawer automatically — the hamburger button in the topbar is wired internally, no state needed.'
    }
  ],

  'masked-command-palette': [
    {
      title: 'Usage',
      code: {
        title: 'tsx',
        snippet: `const items: CommandItem[] = [
  { id: 'new', label: 'New file', group: 'Actions', shortcut: 'N', onSelect: createFile },
  { id: 'theme', label: 'Toggle theme', keywords: ['dark', 'light'], onSelect: toggleTheme },
  { id: 'docs', label: 'Go to docs', group: 'Navigate', onSelect: () => router.push('/docs') }
]

// Uncontrolled — opens with ⌘K / Ctrl+K out of the box
<MaskedCommandPalette items={items} />`
      }
    },
    {
      title: 'Controlled',
      code: {
        title: 'tsx',
        snippet: `const [open, setOpen] = useState(false)

<MaskedCommandPalette
  items={items}
  open={open}
  onOpenChange={setOpen}
  onSelect={(item) => track(item.id)}
/>`
      }
    },
    {
      title: 'Items',
      list: [
        '`group` clusters items under a heading; ungrouped items float on top.',
        '`keywords` add search terms (synonyms, acronyms) — matching uses `commandScore` from masked-utils.',
        '`shortcut` is display-only — wire real shortcuts yourself.',
        '`description` and `icon` render only in the `default` variant.'
      ],
      callout:
        '`hotkey="k"` is the default — pass `hotkey={false}` to disable the global listener (e.g. when embedding the palette inside another dialog).'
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

  'masked-link': [
    {
      title: 'MaskedLink vs MaskedButton variant="link"',
      body: 'Both render anchors, but they serve different purposes. MaskedLink is a textual link — inline, inherits surrounding typography, no button chrome. MaskedButton variant="link" is a button-styled action that keeps button semantics (sizes, icons, loading).',
      subsections: [
        {
          title: 'Use MaskedLink when',
          list: [
            'The link lives inside a paragraph or text flow',
            'You want it to inherit the surrounding font size and weight',
            'It is pure navigation — no action semantics needed'
          ]
        },
        {
          title: 'Use MaskedButton variant="link" when',
          list: [
            'The element triggers an action (submit, open, toggle) that happens to navigate',
            'You need button features: `size`, `leftIcon`/`rightIcon`, `loading`, `disabled`',
            'It sits in a toolbar or button group where alignment with other buttons matters'
          ]
        }
      ],
      callout: 'Both resolve `linkComponent` from `MaskedConfigProvider` — in a Next.js app they render `next/link` automatically.'
    },
    {
      title: 'Router integration',
      body: 'With `MaskedConfigProvider`, every MaskedLink renders your `linkComponent`. Without a provider it renders a plain `<a>`.',
      code: {
        title: 'tsx',
        snippet: `<MaskedConfigProvider linkComponent={NextLink}>
  <App />
</MaskedConfigProvider>

// per-instance override still wins:
<MaskedLink href="/docs" linkComponent={NextLink}>Docs</MaskedLink>`
      }
    }
  ],

  'masked-image': [
    {
      title: 'Framework-agnostic image component',
      body: 'Renders a native `<img>` by default. With `MaskedConfigProvider` (or the `imageComponent` prop) it renders your framework image component — `next/image` props like `fill`, `sizes` and `priority` are forwarded.',
      code: {
        title: 'tsx',
        snippet: `<MaskedConfigProvider imageComponent={NextImage}>
  <App />
</MaskedConfigProvider>`
      }
    },
    {
      title: 'Fallback handling',
      list: [
        '`fallback` as string — swaps `src` once on error, no loop',
        '`fallback` as ReactNode — renders the node instead of the image',
        'No fallback — renders `null` on error'
      ]
    }
  ],

  'masked-table': [
    {
      title: 'Minimal',
      code: {
        title: 'tsx',
        snippet: `type User = { id: string; name: string; role: string }

<MaskedTable<User>
  rowKey="id"
  caption="Team members"
  columns={[
    { key: 'name', header: 'Name', sortable: true, rowHeader: true },
    { key: 'role', header: 'Role' }
  ]}
  data={users}
/>`
      }
    },
    {
      title: 'Toolbar: search + filters + columns',
      code: {
        title: 'tsx',
        snippet: `<MaskedTable<User>
  rowKey="id"
  columns={columns}
  data={users}
  search={{ placeholder: 'Search members…', keys: ['name'] }}
  filters={[
    {
      key: 'role',
      options: [
        { value: 'admin', label: 'Admin' },
        { value: 'member', label: 'Member' }
      ]
    }
  ]}
  columnVisibility
/>`
      },
      body: "`search` accepts `true` (defaults) or an object to control the value and restrict columns. `filters` render selects in the toolbar; `columnVisibility` adds a show/hide picker — columns with `alwaysVisible` can't be hidden."
    },
    {
      title: 'Sorting',
      list: [
        '**Client-side (default):** mark columns `sortable`; the table sorts by `sortValue(row)` or `row[key]`.',
        '**Server-side:** pass `manualSort` + `sort` + `onSortChange` — the component only reports intent.'
      ]
    },
    {
      title: 'Selection + pagination',
      code: {
        title: 'tsx',
        snippet: `<MaskedTable<User>
  rowKey="id"
  columns={columns}
  data={users}
  selection={{
    onChange: setSelected,
    bulkActions: (keys) => (
      <MaskedButton size="sm" variant="outline" onClick={() => remove(keys)}>
        Delete {keys.length}
      </MaskedButton>
    )
  }}
  pagination={{ pageSize: 20 }}
/>`
      }
    },
    {
      title: 'Loading and empty',
      body: '`loading` renders `MaskedSkeleton` rows and sets `aria-busy`. For empty data, prefer `emptyState` (a full `MaskedEmptyState` inside tbody) over the plain `empty` text.',
      callout: 'With `maxHeight`, the header sticks to the top of the scrollable region — name it with `scrollLabel` for screen readers.'
    }
  ]
}
