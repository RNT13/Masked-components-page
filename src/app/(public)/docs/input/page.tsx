'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection, DocSub } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsInput() {
  return (
    <DocArticle>
      <DocHeader
        title="Input"
        description="masked-input — text, textarea, password, masked, select, file, search, currency and time variants."
      />
      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-input`} />
      </DocSection>

      <DocSection title="Search input (smart search)">
        <DocParagraph>
          The <code>search</code> variant is a complete filtering engine, not just a text field. Pass your data and
          it handles search, status filters, date filters, sorting and result counts — you render the results via
          a render prop.
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`<MaskedInput  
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
</MaskedInput>`}
        />
        <DocSub title="How it works">
          <DocList>
            <li><code>data</code> — the array to filter. Required for the smart features.</li>
            <li><code>searchFields</code> — item fields searched (supports nested paths like <code>&apos;user.name&apos;</code>). Search is accent- and case-insensitive.</li>
            <li><code>filterField</code> + <code>filterLabels</code> — renders filter chips; each key is matched against the item&apos;s field value.</li>
            <li><code>dateField</code> + <code>showDateFilter</code> — renders All / Today / Upcoming / Past chips (expects <code>YYYY-MM-DD</code> values).</li>
            <li><code>sortOptions</code> — sort chips; each option declares <code>field</code>, <code>direction</code> and <code>type</code> (<code>&apos;string&apos; | &apos;number&apos; | &apos;date&apos;</code>).</li>
            <li><code>children(state)</code> — render prop receiving <code>filteredData</code>, <code>search</code>, <code>resultCount</code>, <code>activeFilterCount</code>, <code>isFiltering</code> and <code>clearFilters</code>.</li>
          </DocList>
        </DocSub>
        <DocSub title="Labels and formatting">
          <DocParagraph>
            <code>filterGroupLabel</code>, <code>dateGroupLabel</code>, <code>sortGroupLabel</code>,{' '}
            <code>dateFilterLabels</code> and <code>resultCountFormatter</code> customize every piece of UI text —
            the defaults are in Portuguese.
          </DocParagraph>
        </DocSub>
        <DocCallout>
          Without <code>data</code>, the search variant behaves as a plain controlled input via{' '}
          <code>value</code>/<code>onChange</code> — the filter UI only appears when the corresponding props are set.
        </DocCallout>
      </DocSection>

      <DocSection title="Headless usage">
        <DocParagraph>
          The same engine is exported as <code>useSmartSearch</code> for fully custom UIs:
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`const { filteredData, setSearch, toggleFilter, clearFilters } = useSmartSearch(items, {\n  searchFields: ['title'],\n  filterField: 'category'\n})`}
        />
      </DocSection>

      <DocSection title="Other variants">
        <DocList>
          <li><code>default</code> — text, email, number</li>
          <li><code>textarea</code>, <code>password</code> (visibility toggle), <code>masked</code> (pattern masks)</li>
          <li><code>select</code>, <code>file</code> (local/remote/cloudinary upload), <code>currency</code>, <code>time</code></li>
        </DocList>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Sidebar', href: '/docs/sidebar' }}
        next={{ label: 'Hooks', href: '/docs/hooks' }}
      />
    </DocArticle>
  )
}  