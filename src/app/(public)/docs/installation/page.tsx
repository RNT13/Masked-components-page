'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocHeader, DocSection, DocSub, DocCallout, DocPrevNext } from '@/components/layout/Doc/Doc'
import { DocParagraph, DocList } from '@/components/layout/Doc/Doc.styles'

export default function DocsInstallation() {
  return (
    <DocArticle>
      <DocHeader title="Installation" description="Install components, presets, hooks and utilities with the CLI." />
      <DocSection title="Interactive install">
        <CodeBlock title="bash" code={`npx masked-components`} />
      </DocSection>
      <DocSection title="Install specific entries">
        <CodeBlock title="bash" code={`npx masked-components masked-buttons masked-input`} />
        <DocParagraph>
          Internal dependencies resolve automatically — <code>masked-form</code> also installs{' '}
          <code>masked-input</code> and <code>masked-buttons</code>.
        </DocParagraph>
      </DocSection>
      <DocSection title="Useful flags">
        <DocSub title="List everything">
          <CodeBlock title="bash" code={`npx masked-components --list`} />
        </DocSub>
        <DocSub title="Install all">
          <CodeBlock title="bash" code={`npx masked-components --all`} />
        </DocSub>
        <DocSub title="Preview without writing">
          <CodeBlock title="bash" code={`npx masked-components --dry-run`} />
        </DocSub>
        <DocSub title="Overwrite local changes">
          <CodeBlock title="bash" code={`npx masked-components masked-buttons --force`} />
        </DocSub>
      </DocSection>
      <DocSection title="Requirements">
        <DocList>
          <li>React 18+ with TypeScript</li>
          <li><code>styled-components ^6.1.0</code> — installed automatically for most entries</li>
          <li><code>formik ^2.4.0</code> — only for <code>masked-input-formik</code></li>
        </DocList>
        <DocCallout><code>masked-toaster</code> and <code>masked-utils</code> have no styled-components dependency.</DocCallout>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Introduction', href: '/docs' }}
        next={{ label: 'Configuration', href: '/docs/configuration' }}
      />
    </DocArticle>
  )
}
