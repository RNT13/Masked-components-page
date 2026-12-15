'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection, DocSub } from '@/components/layout/Doc/Doc'
import { DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsPresets() {
  return (
    <DocArticle>
      <DocHeader
        title="Presets"
        description="Curated bundles — one command installs a whole set of related entries."
      />
      <DocSection title="How presets work">
        <DocParagraph>
          Presets copy no files of their own — they aggregate other registry ids through{' '}
          <code>requires</code>. Installing a preset is identical to installing each entry manually.
        </DocParagraph>
      </DocSection>
      <DocSection title="Available presets">
        <DocSub title="masked-layout">
          <DocParagraph>Layout foundations: div, stack, grid, container, section, divider and form.</DocParagraph>
          <CodeBlock title="bash" code={`npx masked-components masked-layout`} />
        </DocSub>
        <DocSub title="masked-page">
          <DocParagraph>Page structure: shell, header, sidebar, footer and page-header.</DocParagraph>
          <CodeBlock title="bash" code={`npx masked-components masked-page`} />
        </DocSub>
        <DocSub title="masked-marketing">
          <DocParagraph>Marketing blocks: hero, features, stats, cta, logo-cloud, testimonials, faq, pricing, newsletter, team and contact.</DocParagraph>
          <CodeBlock title="bash" code={`npx masked-components masked-marketing`} />
        </DocSub>
        <DocSub title="masked-app">
          <DocParagraph>App/dashboard set: dashboard, tabs, breadcrumb, table, pagination, stepper, empty-state, avatar, badge, tooltip, popover, accordion, user-menu, notification-center and description-list.</DocParagraph>
          <CodeBlock title="bash" code={`npx masked-components masked-app`} />
        </DocSub>
        <DocSub title="masked-forms">
          <DocParagraph>Advanced form controls: slider, rating, otp-input, combobox, date-picker and command-palette (plus utils and hooks).</DocParagraph>
          <CodeBlock title="bash" code={`npx masked-components masked-forms`} />
        </DocSub>
      </DocSection>
      <DocSection title="Listing presets">
        <CodeBlock title="bash" code={`npx masked-components --list`} />
        <DocCallout><code>--list</code> shows Components and Presets in separate sections.</DocCallout>
      </DocSection>
      <DocPrevNext
        prev={{ label: 'Providers', href: '/docs/providers' }}
        next={{ label: 'Choosing components', href: '/docs/choosing' }}
      />
    </DocArticle>
  )
}
