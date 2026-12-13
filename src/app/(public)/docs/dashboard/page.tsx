'use client'
import { CodeBlock } from "@/components/layout/CodeBlock/CodeBlock"
import { DashboardDemo } from "@/components/layout/demos/DashboardDemo"
import { DocArticle, DocHeader, DocSection, DocCallout, DocPrevNext } from "@/components/layout/Doc/Doc"
import { DocParagraph, DocList } from "@/components/layout/Doc/Doc.styles"
import { DocDemo } from "@/components/layout/DocDemo/DocDemo"




const DASHBOARD_DEMO_CODE = `const [active, setActive] = useState('overview')

<MaskedDashboard
  variant="sidebar"
  navItems={NAV}
  activeId={active}
  onActiveChange={setActive}
  brand={<strong>Acme Inc.</strong>}
  title="Overview"
  description="Key metrics for the last 30 days"
  topbar={<MaskedAvatar name="Ada Lovelace" size="sm" />}
  actions={<MaskedButton variant="gradient" size="sm">New order</MaskedButton>}
>
  <MaskedStack gap="lg">
    <MaskedGrid cols={3} gap="md">
      <MaskedCards $variant="metric" label="Revenue" value="$48.2k" trend="up" trendValue="+12%" />
      <MaskedCards $variant="metric" label="Orders" value="1,240" trend="up" trendValue="+8%" />
      <MaskedCards $variant="metric" label="Refunds" value="12" trend="down" trendValue="-3%" />
    </MaskedGrid>

    <MaskedTable<Order>
      columns={COLUMNS}
      data={ORDERS}
      rowKey={(row) => row.id}
      caption="Recent orders"
    />
  </MaskedStack>
</MaskedDashboard>`

export default function DashboardDocPage() {
  return (
    <DocArticle>
      <DocHeader
        title="Dashboard"
        description="masked-dashboard — a complete app shell: sidebar navigation, topbar, page header and content area in one component."
      />

      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components masked-dashboard`} />
        <DocCallout>
          Requires masked-shell, masked-sidebar, masked-page-header and
          masked-button — the CLI resolves them automatically.
        </DocCallout>
      </DocSection>

      <DocSection title="See it in action">
        <DocParagraph>
          A working dashboard with sidebar navigation, metric cards and a data
          table. Click the nav items — <code>activeId</code> is controlled by
          state.
        </DocParagraph>
        <DocDemo wide>
          <DashboardDemo />
        </DocDemo>
        <CodeBlock title="tsx" code={DASHBOARD_DEMO_CODE} />
        <DocCallout>
          The demo runs inside a narrow stage, so the sidebar renders in its
          collapsed/mobile form — that is the real responsive behavior, not a
          bug. On a full-width page the sidebar shows expanded.
        </DocCallout>
      </DocSection>

      <DocSection title="Composition">
        <DocList>
          <li><code>navItems</code> — sidebar links; <code>activeId</code> + <code>onActiveChange</code> control selection</li>
          <li><code>brand</code> — logo/title slot at the top of the sidebar</li>
          <li><code>topbar</code> — right-side slot in the topbar (avatar, actions)</li>
          <li><code>title</code> / <code>description</code> / <code>breadcrumbs</code> / <code>actions</code> — rendered by the internal MaskedPageHeader</li>
          <li><code>children</code> — the page content area</li>
        </DocList>
      </DocSection>

      <DocSection title="Variants and layout">
        <DocList>
          <li><code>variant</code> — <code>sidebar</code> | <code>topnav</code> | <code>minimal</code></li>
          <li><code>parts</code> — override the variant of each part: <code>{`{ sidebar: 'glass', pageHeader: 'compact' }`}</code></li>
          <li><code>contentWidth</code> — <code>default</code> | <code>wide</code> | <code>full</code> for the widget area</li>
          <li><code>colorTheme</code> / <code>tokens</code> — palette and granular --mc-dashboard-* overrides</li>
        </DocList>
        <DocCallout>
          On mobile the sidebar collapses into a Drawer automatically — the
          hamburger button in the topbar is wired internally, no state needed.
        </DocCallout>
      </DocSection>

      <DocPrevNext
        prev={{ label: 'Table', href: '/docs/table' }}
        next={{ label: 'Command Palette', href: '/docs/command-palette' }}
      />
    </DocArticle>
  )
}
