'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsConfiguration() {
  return (
    <DocArticle>
      <DocHeader
        title="Configuration"
        description="Global optional config: router link, image component, toast callbacks and locale."
      />
      <DocSection title="MaskedConfigProvider">
        <DocParagraph>
          Everything works without it, but the provider lets components integrate with your framework:
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`import Link from 'next/link'\nimport { MaskedConfigProvider } from '@/components/MaskedConfigProvider'\n\n<MaskedConfigProvider\n  config={{ linkComponent: Link, locale: 'en-US' }}\n>\n  {children}\n</MaskedConfigProvider>`}
        />
      </DocSection>
      <DocSection title="What it configures">
        <DocList>
          <li><code>linkComponent</code> — components that render links (sidebar, header, buttons with href) use your router Link</li>
          <li><code>imageComponent</code> — plug next/image where images appear</li>
          <li><code>locale</code> — drives aria labels, dictionaries and locale-aware formatting</li>
          <li>Toast callbacks — connects components like FileInput to your toaster</li>
        </DocList>
      </DocSection>
      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-config`} />
        <DocCallout>
          <code>useMaskedConfig()</code> has a safe fallback — components never crash without the provider.
        </DocCallout>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Installation', href: '/docs/installation' }}
        next={{ label: 'Theming', href: '/docs/theming' }}
      />
    </DocArticle>
  )
}
