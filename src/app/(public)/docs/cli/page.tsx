'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection, DocSub } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsCli() {
  return (
    <DocArticle>
      <DocHeader title="CLI Reference" description="Every command and flag of the masked-components CLI." />
      <DocSection title="Commands">
        <DocSub title="Interactive install">
          <CodeBlock title="bash" code={`npx masked-components`} />
        </DocSub>
        <DocSub title="Install entries">
          <CodeBlock title="bash" code={`npx masked-components <id> [id...]`} />
        </DocSub>
        <DocSub title="List registry">
          <CodeBlock title="bash" code={`npx masked-components --list`} />
          <DocParagraph>Components and presets are shown in separate sections.</DocParagraph>
        </DocSub>
      </DocSection>
      <DocSection title="Flags">
        <DocList>
          <li><code>--all</code> — install every registry entry</li>
          <li><code>--list</code> — list installable ids without installing</li>
          <li><code>--dry-run</code> — preview what would be written, without touching the filesystem</li>
          <li><code>--force</code> — overwrite files you modified locally</li>
        </DocList>
      </DocSection>
      <DocSection title="Dependency resolution">
        <DocParagraph>
          Each entry declares <code>requires</code> (internal ids) and <code>dependencies</code> (npm packages).
          The CLI installs both automatically — e.g. <code>masked-form</code> pulls <code>masked-input</code> and{' '}
          <code>masked-buttons</code>, and most entries add <code>styled-components</code>.
        </DocParagraph>
      </DocSection>
      <DocSection title="Updating components">
        <DocParagraph>
          Templates are copied into your project, so updates are explicit: re-run the CLI with{' '}
          <code>--force</code> to receive the newer template version. Review the diff first with{' '}
          <code>--dry-run</code>.
        </DocParagraph>
        <DocCallout>
          Without <code>--force</code>, the CLI preserves your local modifications.
        </DocCallout>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Utilities', href: '/docs/utilities' }}
        next={{ label: 'Changelog', href: '/docs/changelog' }}
      />
    </DocArticle>
  )
}
