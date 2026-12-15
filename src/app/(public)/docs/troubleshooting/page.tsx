'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import {
  DocArticle,
  DocCallout,
  DocHeader,
  DocPrevNext,
  DocSection
} from '@/components/layout/Doc/Doc'
import { DocParagraph } from '@/components/layout/Doc/Doc.styles'
import { MaskedLink } from '@/components/ui/MaskedLink/MaskedLink'

export default function TroubleshootingPage() {
  return (
    <DocArticle>
      <DocHeader
        title="Troubleshooting"
        description="Common issues when installing or using Masked Components — and how to fix them."
      />

      <DocSection title="Command not found: masked-components">
        <DocParagraph>
          Run through <code>npx</code> so the latest published version is always used:
        </DocParagraph>
        <CodeBlock title="bash" code={`npx masked-components@latest`} />
      </DocSection>

      <DocSection title="Components look unstyled">
        <DocParagraph>
          Styles resolve through the theme. Make sure <code>masked-themes</code> is installed and
          the app is wrapped in <code>ThemeEngineProvider</code> — or accept the default{' '}
          <code>maskedTheme</code> fallback. Missing <code>masked-utils</code> also breaks most
          entries; reinstall with dependencies:
        </DocParagraph>
        <CodeBlock title="bash" code={`npx masked-components masked-themes masked-utils`} />
      </DocSection>

      <DocSection title="Type errors after updating the CLI">
        <DocParagraph>
          Templates evolve between versions. Re-run with <code>--force</code> to overwrite local
          copies with the current templates — review the diff first if you customized files:
        </DocParagraph>
        <CodeBlock title="bash" code={`npx masked-components --force`} />
      </DocSection>

      <DocSection title="Animations not running">
        <DocParagraph>
          Continuous border variants (<code>continuousGoldBorderPremium</code>,{' '}
          <code>continuousSilverBorderPremium</code>) rely on registered CSS custom properties.
          The registration runs automatically when <code>masked-animations</code> is imported —
          if you import animation CSS directly from{' '}
          <code>animations/continuousAnimations</code>, the module self-registers since v2.2.0.
          Also check <code>prefers-reduced-motion</code>: the library respects it by default.
        </DocParagraph>
      </DocSection>

      <DocSection title="Search input filters not appearing">
        <DocParagraph>
          The <code>search</code> variant of <code>MaskedInput</code> only renders filter chips
          when <code>filterField</code> + <code>filterLabels</code> are provided, and sort options
          when <code>sortOptions</code> is set. See the{' '}
          <MaskedLink href="/docs/components/masked-input/">Input docs</MaskedLink> for the full
          contract.
        </DocParagraph>
      </DocSection>

      <DocCallout>
        Still stuck? Open an issue at{' '}
        <MaskedLink
          href="https://github.com/RNT13/masked-components-cli/issues"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/RNT13/masked-components-cli
        </MaskedLink>{' '}
        with the CLI version (<code>npx masked-components --version</code>) and the entry id.
      </DocCallout>

      <DocPrevNext
        prev={{ label: 'CLI Reference', href: '/docs/cli' }}
        next={{ label: 'Changelog', href: '/docs/changelog' }}
      />
    </DocArticle>
  )
}
