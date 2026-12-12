'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocHeader, DocSection, DocCallout, DocPrevNext } from '@/components/layout/Doc/Doc'
import { DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsTheming() {
  return (
    <DocArticle>
      <DocHeader title="Theming" description="Theme engine, ready-made themes, colorTheme registry and --mc-* tokens." />
      <DocSection title="ThemeEngineProvider">
        <DocParagraph>Wrap your app once — the theme persists and applies via data attributes:</DocParagraph>
        <CodeBlock
          title="tsx"
          code={`import { ThemeEngineProvider } from '@/styles/ThemeEngine/ThemeEngineProvider'\n\n<ThemeEngineProvider defaultTheme="dark" storageKey="mc-theme">\n  <App />\n</ThemeEngineProvider>`}
        />
      </DocSection>
      <DocSection title="colorTheme">
        <DocParagraph>
          Most components accept <code>colorTheme</code>, remapping their <code>--mc-*</code> tokens to a registered
          palette — no class overrides needed.
        </DocParagraph>
        <CodeBlock title="tsx" code={`<MaskedButton variant="default" colorTheme="baseTeal">\n  Save\n</MaskedButton>`} />
      </DocSection>
      <DocSection title="Tokens">
        <DocParagraph>
          Every component exposes CSS variables like <code>--mc-btn-*</code>, <code>--mc-card-*</code> and{' '}
          <code>--mc-skeleton-*</code>. Override inline, via colorTheme, or globally.
        </DocParagraph>
      </DocSection>
      <DocSection title="Without a provider">
        <DocParagraph>
          Components fall back to <code>maskedTheme</code> — the provider is optional. <code>useMaskedTheme()</code>{' '}
          resolves the active theme safely in both cases.
        </DocParagraph>
        <DocCallout>All shipped themes are contrast-checked (WCAG AA) in the CLI test suite.</DocCallout>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Configuration', href: '/docs/configuration' }}
        next={{ label: 'Providers', href: '/docs/providers' }}
      />
    </DocArticle>
  )
}
