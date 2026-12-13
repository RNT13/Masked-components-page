'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocHeader, DocSection, DocCallout, DocPrevNext } from '@/components/layout/Doc/Doc'
import { DocParagraph, DocList } from '@/components/layout/Doc/Doc.styles'

export default function TableGuidePage() {
  return (
    <DocArticle>
      <DocHeader
        title="Table"
        description="masked-table — sorting, global search, column filters, row selection, column visibility, pagination, loading and empty states. One component, full data grid."
      />

      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-table`} />
      </DocSection>

      <DocSection title="Minimal">
        <CodeBlock
          title="tsx"
          code={`type User = { id: string; name: string; role: string }

<MaskedTable<User>
  rowKey="id"
  caption="Team members"
  columns={[
    { key: 'name', header: 'Name', sortable: true, rowHeader: true },
    { key: 'role', header: 'Role' }
  ]}
  data={users}
/>`}
        />
      </DocSection>

      <DocSection title="Toolbar: search + filters + columns">
        <CodeBlock
          title="tsx"
          code={`<MaskedTable<User>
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
/>`}
        />
        <DocParagraph>
          <code>search</code> accepts <code>true</code> (defaults) or an object to control the value
          and restrict columns. <code>filters</code> render selects in the toolbar;{' '}
          <code>columnVisibility</code> adds a show/hide picker — columns with{' '}
          <code>alwaysVisible</code> can&apos;t be hidden.
        </DocParagraph>
      </DocSection>

      <DocSection title="Sorting">
        <DocList>
          <li><strong>Client-side (default):</strong> mark columns <code>sortable</code>; the table sorts by <code>sortValue(row)</code> or <code>row[key]</code>.</li>
          <li><strong>Server-side:</strong> pass <code>manualSort</code> + <code>sort</code> + <code>onSortChange</code> — the component only reports intent.</li>
        </DocList>
      </DocSection>

      <DocSection title="Selection + pagination">
        <CodeBlock
          title="tsx"
          code={`<MaskedTable<User>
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
/>`}
        />
      </DocSection>

      <DocSection title="Loading and empty">
        <DocParagraph>
          <code>loading</code> renders <code>MaskedSkeleton</code> rows and sets <code>aria-busy</code>.
          For empty data, prefer <code>emptyState</code> (a full <code>MaskedEmptyState</code> inside
          tbody) over the plain <code>empty</code> text.
        </DocParagraph>
        <DocCallout>
          With <code>maxHeight</code>, the header sticks to the top of the scrollable region —
          name it with <code>scrollLabel</code> for screen readers.
        </DocCallout>
      </DocSection>

      <DocPrevNext
        prev={{ label: 'Form', href: '/docs/form' }}
        next={{ label: 'Dashboard', href: '/docs/dashboard' }}
      />
    </DocArticle>
  )
}
