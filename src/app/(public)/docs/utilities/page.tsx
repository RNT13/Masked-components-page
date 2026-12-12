'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsUtilities() {
  return (
    <DocArticle>
      <DocHeader
        title="Utilities"
        description="masked-utils: pure, SSR-safe helpers with zero dependencies — formatting, dates, colors, strings and more."
      />
      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-utils`} />
        <DocParagraph>
          Everything is re-exported from a single barrel — import from the package root:
        </DocParagraph>
        <CodeBlock title="tsx" code={`import { formatCurrency, getInitials } from '@/utils/masked-utils'`} />
      </DocSection>

      <DocSection title="Formatting">
        <DocList>
          <li><code>currency</code> — <code>formatCurrency</code> and friends, locale-aware</li>
          <li><code>number</code> — number formatting, <code>getPercentage</code></li>
          <li><code>name</code> — <code>getFirstName</code>, <code>getInitials</code> and display-name helpers</li>
          <li><code>string</code> — case conversion, truncation and slug helpers</li>
        </DocList>
        <CodeBlock title="tsx" code={`formatCurrency(1234.5, { locale: 'en-US', currency: 'USD' }) // "$1,234.50"`} />
      </DocSection>

      <DocSection title="Date & time">
        <DocList>
          <li><code>date</code> — date formatting and manipulation</li>
          <li><code>time</code> — time formatting and conversion</li>
          <li><code>duration</code> — human-readable durations</li>
          <li><code>calendar</code> — calendar grid generation</li>
          <li><code>weekday</code> — weekday names and ordering</li>
          <li><code>locale</code> — locale resolution helpers</li>
        </DocList>
      </DocSection>

      <DocSection title="Color">
        <DocParagraph>
          <code>color</code> provides conversion and WCAG contrast helpers — the same functions used internally to
          contrast-check the shipped themes.
        </DocParagraph>
      </DocSection>

      <DocSection title="Data & misc">
        <DocList>
          <li><code>data</code> — collection helpers (group, sort, unique)</li>
          <li><code>commandScore</code> — fuzzy-match scoring used by the command palette</li>
          <li><code>validators</code> — common input validators</li>
          <li><code>spacing</code> — spacing value helpers</li>
          <li><code>error</code> — error normalization</li>
        </DocList>
      </DocSection>

      <DocCallout>
        No dependencies and no React — every function is pure and safe to run on the server.
      </DocCallout>

      <DocPrevNext
        prev={{ label: 'Hooks', href: '/docs/hooks' }}
        next={{ label: 'CLI Reference', href: '/docs/cli' }}
      />
    </DocArticle>
  )
}
