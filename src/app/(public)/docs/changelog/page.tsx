'use client'

import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocList } from '@/components/layout/Doc/Doc.styles'

export default function DocsChangelog() {
  return (
    <DocArticle>
      <DocHeader
        title="Changelog"
        description="Highlights per release. The canonical source is CHANGELOG.md in the CLI repository."
      />
      <DocSection title="2.x — ecosystem expansion">
        <DocList>
          <li>Layout foundations: <code>masked-div</code>, <code>masked-stack</code>, <code>masked-grid</code>, <code>masked-container</code>, <code>masked-section</code></li>
          <li>Page structure: <code>masked-header</code>, <code>masked-footer</code>, <code>masked-sidebar</code>, <code>masked-shell</code></li>
          <li>Marketing: hero, features, pricing, testimonials, CTA, stats, FAQ, logo cloud, team, newsletter, banner</li>
          <li>App & dashboard: command palette, data table, stats cards, charts, activity feed, notifications, user card, empty state, page header, filter bar</li>
          <li>Forms: masked-form, field, select, checkbox, radio, switch, textarea, search input, currency input</li>
          <li>Animated text & motion: <code>MaskedCountUp</code>, <code>MaskedTypewriter</code>, <code>MaskedTextReveal</code>, <code>MaskedMarquee</code>, <code>MaskedParallax</code></li>
          <li>Presets: <code>preset-essentials</code>, <code>preset-forms</code>, <code>preset-dashboard</code>, <code>preset-marketing</code>, <code>preset-all</code></li>
        </DocList>
      </DocSection>
      <DocSection title="Breaking changes in 2.x">
        <DocList>
          <li><code>theme.boxShadow.*()</code> returns only the shadow value — write <code>box-shadow: {'${theme.boxShadow.md()}'}</code></li>
          <li><code>CurrencyInput</code> <code>onChange</code> fires per digit typed</li>
          <li><code>useInView</code> ships exclusively with <code>masked-animations</code>; <code>useSmartSearch</code> exclusively with <code>masked-input</code></li>
        </DocList>
      </DocSection>
      <DocCallout>
        Full history: <code>CHANGELOG.md</code> in <code>RNT13/masked-components-cli</code>.
      </DocCallout>
      <DocPrevNext
        prev={{ label: 'CLI Reference', href: '/docs/cli' }}
        next={{ label: 'Migration', href: '/docs/migration' }}
      />
    </DocArticle>
  )
}
