'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsMigration() {
  return (
    <DocArticle>
      <DocHeader title="Migration" description="Upgrading installed components to newer template versions." />
      <DocSection title="How updates work">
        <DocParagraph>
          Components are copied into your project — they don&apos;t auto-update with the npm package. To receive a newer
          template, re-run the CLI:
        </DocParagraph>
        <CodeBlock title="bash" code={`npx masked-components <id> --force`} />
        <DocParagraph>
          Preview first with <code>--dry-run</code>. Without <code>--force</code>, your local edits are preserved.
        </DocParagraph>
      </DocSection>
      <DocSection title="Migrating to 2.x">
        <DocList>
          <li>Update call sites of <code>theme.boxShadow.*()</code> — it now returns the raw value</li>
          <li>Review <code>CurrencyInput</code> <code>onChange</code> handlers — they now fire per digit</li>
          <li>If you imported <code>useInView</code> from <code>masked-hooks</code>, install <code>masked-animations</code>; for <code>useSmartSearch</code>, install <code>masked-input</code></li>
          <li>Re-install shared foundations first: <code>masked-utils</code>, <code>masked-themes</code>, <code>masked-primitives</code>, <code>masked-hooks</code> — other entries depend on them</li>
        </DocList>
      </DocSection>
      <DocSection title="Suggested order">
        <CodeBlock
          title="bash"
          code={`npx masked-components masked-utils masked-themes masked-primitives masked-hooks --force\n# then re-install the components you use`}
        />
      </DocSection>
      <DocCallout>
        After any <code>--force</code> run, review the git diff — templates may include new props, tokens or
        accessibility fixes worth keeping.
      </DocCallout>
      <DocPrevNext
        prev={{ label: 'Changelog', href: '/docs/changelog' }}
        next={{ label: 'Introduction', href: '/docs' }}
      />
    </DocArticle>
  )
}  