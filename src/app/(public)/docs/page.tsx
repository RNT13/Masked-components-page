'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocHeader, DocSection, DocCallout, DocPrevNext } from '@/components/layout/Doc/Doc'
import { DocParagraph, DocList } from '@/components/layout/Doc/Doc.styles'

export default function DocsIntroduction() {
  return (
    <DocArticle>
      <DocHeader
        title="Masked Components"
        description="A React + TypeScript component ecosystem installed into your project — you own the code."
      />
      <DocSection title="What it is">
        <DocParagraph>
          Masked Components is not a runtime dependency. The CLI copies component source files into your project —
          like shadcn/ui — so you can read, modify and extend every component.
        </DocParagraph>
        <DocList>
          <li>55+ installable entries: components, presets, hooks, utilities and theme systems</li>
          <li>Variants, colorTheme palettes and --mc-* CSS tokens on every component</li>
          <li>SSR-safe, accessible, styled-components based</li>
        </DocList>
      </DocSection>
      <DocSection title="Quick start">
        <CodeBlock title="bash" code={`npx masked-components`} />
        <DocParagraph>Pick entries from the interactive list, or install directly:</DocParagraph>
        <CodeBlock title="bash" code={`npx masked-components masked-buttons masked-themes`} />
      </DocSection>
      <DocSection title="How it works">
        <DocList>
          <li>Templates are copied into your project with internal dependencies resolved</li>
          <li>Customize freely — the code is yours</li>
        </DocList>
        <DocCallout>
          Updates are explicit: re-run the CLI with <code>--force</code> to receive a newer template version.
        </DocCallout>
      </DocSection>
      <DocPrevNext next={{ label: 'Installation', href: '/docs/installation' }} />
    </DocArticle>
  )
}
