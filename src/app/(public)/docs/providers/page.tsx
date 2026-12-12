'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsProviders() {
  return (
    <DocArticle>
      <DocHeader
        title="Providers"
        description="The three providers of the ecosystem and the recommended setup order."
      />
      <DocSection title="Recommended setup">
        <CodeBlock
          title="tsx"
          code={`<ThemeEngineProvider defaultTheme="dark" storageKey="mc-theme">\n  <MaskedConfigProvider config={{ linkComponent: Link, locale: 'en-US' }}>\n    {children}\n    <MaskedToaster position="bottom-right" />\n  </MaskedConfigProvider>\n</ThemeEngineProvider>`}
        />
      </DocSection>
      <DocSection title="ThemeEngineProvider">
        <DocParagraph>
          From <code>masked-themes</code>. Applies the active theme via <code>data-mc-theme</code>, persists the
          choice and feeds <code>useMaskedTheme()</code>. Optional — components fall back to{' '}
          <code>maskedTheme</code>.
        </DocParagraph>
      </DocSection>
      <DocSection title="MaskedConfigProvider">
        <DocParagraph>
          From <code>masked-config</code>. Wires <code>linkComponent</code>, <code>imageComponent</code>, locale
          and toast callbacks. Optional.
        </DocParagraph>
      </DocSection>
      <DocSection title="MaskedToaster">
        <DocParagraph>
          From <code>masked-toaster</code>. Mount once near the root to receive <code>toast()</code> calls from
          anywhere — including components that emit toasts internally.
        </DocParagraph>
      </DocSection>
      <DocSection title="AnimationProvider">
        <DocParagraph>
          From <code>masked-animations</code>. Only needed if you use controlled/one-shot animation features that
          coordinate through context.
        </DocParagraph>
        <DocCallout>All providers are optional individually — add only what your app uses.</DocCallout>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Theming', href: '/docs/theming' }}
        next={{ label: 'Presets', href: '/docs/presets' }}
      />
    </DocArticle>
  )
}
