// src/app/(public)/docs/sidebar/page.tsx  
'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { DocArticle, DocCallout, DocHeader, DocPrevNext, DocSection } from '@/components/layout/Doc/Doc'
import { DocList, DocParagraph } from '@/components/layout/Doc/Doc.styles'

export default function DocsSidebar() {
  return (
    <DocArticle>
      <DocHeader
        title="Sidebar"
        description="Collapsible side navigation with grouped items, mobile drawer and seven visual variants."
      />

      <DocSection title="Installation">
        <CodeBlock title="bash" code={`npx masked-components masked-sidebar`} />
        <DocParagraph>
          Requires <code>masked-themes</code> and <code>masked-config</code> — installed automatically by the CLI.
        </DocParagraph>
      </DocSection>

      <DocSection title="Usage">
        <DocParagraph>
          Items with <code>href</code> render as links through your configured <code>linkComponent</code>; items
          without it render as buttons. The active item gets <code>aria-current=&quot;page&quot;</code>.
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`import { MaskedSidebar } from '@/components/MaskedSidebar'\n\n<MaskedSidebar\n  items={[\n    { id: 'home', label: 'Home', href: '/' },\n    { id: 'docs', label: 'Docs', href: '/docs', badge: 'new' }\n  ]}\n  activeId="docs"\n/>`}
        />
      </DocSection>

      <DocSection title="Variants">
        <DocList>
          <li><code>fixed</code> — sticky full-height with a right border. Default; ideal for app shells.</li>
          <li><code>inline</code> — same look as fixed, but static (flows in the layout). For docs and embedded panels.</li>
          <li><code>floating</code> — detached card with radius and shadow. For dashboards and admin areas.</li>
          <li><code>minimal</code> — transparent, no background or border. Inherits the parent&apos;s visual context.</li>
          <li><code>solid</code> — sticky full-height, solid block without border. For layouts with a contrasting background.</li>
          <li><code>glass</code> — sticky translucent with backdrop-blur. For UIs over scrollable content.</li>
          <li><code>rail</code> — always collapsed (72px, icons only). For dense apps; labels stay accessible.</li>
        </DocList>
        <CodeBlock
          title="tsx"
          code={`<MaskedSidebar variant="floating" items={items} />\n<MaskedSidebar variant="rail" items={items} collapsible={false} />\n<MaskedSidebar variant="glass" tokens={{ blur: '16px' }} items={items} />`}
        />
      </DocSection>

      <DocSection title="Groups">
        <DocParagraph>
          Pass <code>groups</code> instead of <code>items</code> to render titled sections — works on desktop and
          inside the mobile drawer.
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`<MaskedSidebar\n  groups={[\n    { title: 'Getting Started', items: introItems },\n    { title: 'Reference', items: refItems }\n  ]}\n  activeId={pathname}\n/>`}
        />
      </DocSection>

      <DocSection title="Mobile">
        <DocParagraph>
          Set <code>mobileOpen</code> and the sidebar hides below the tablet breakpoint, opening its content in a{' '}
          <code>MaskedDrawer</code> instead. Selecting an item closes the drawer automatically.
        </DocParagraph>
        <CodeBlock
          title="tsx"
          code={`const [open, setOpen] = useState(false)\n\n<MaskedSidebar\n  items={items}\n  mobileOpen={open}\n  onMobileClose={() => setOpen(false)}\n/>`}
        />
      </DocSection>

      <DocSection title="Tokens">
        <DocParagraph>
          Customize via <code>--mc-sidebar-*</code> variables or the <code>tokens</code> prop: <code>bg</code>,{' '}
          <code>fg</code>, <code>border</code>, <code>width</code>, <code>collapsedWidth</code>, <code>blur</code>,{' '}
          <code>bgOpacity</code> and <code>groupGap</code>.
        </DocParagraph>
        <DocCallout>
          <code>rail</code> ignores <code>collapsed</code> and hides the toggle — it is always icon-only on desktop,
          but renders expanded inside the mobile drawer.
        </DocCallout>
      </DocSection>

      <DocPrevNext
        prev={{ label: 'Header', href: '/docs/header' }}
        next={{ label: 'Footer', href: '/docs/footer' }}
      />
    </DocArticle>
  )
}  