import type { SidebarItem } from '@/components/ui/MaskedSidebar/MaskedSidebar.types'

export type DocsNavGroup = {
  title: string
  items: SidebarItem[]
}

export const DOCS_NAV: DocsNavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { id: '/docs', label: 'Introduction', href: '/docs' },
      { id: '/docs/installation', label: 'Installation', href: '/docs/installation' },
      { id: '/docs/configuration', label: 'Configuration', href: '/docs/configuration' }
    ]
  },
  {
    title: 'Guides',
    items: [
      { id: '/docs/theming', label: 'Theming', href: '/docs/theming' },
      { id: '/docs/providers', label: 'Providers', href: '/docs/providers' },
      { id: '/docs/presets', label: 'Presets', href: '/docs/presets' }
    ]
  },
  {
    title: 'Reference',
    items: [
      { id: '/docs/hooks', label: 'Hooks', href: '/docs/hooks' },
      { id: '/docs/utilities', label: 'Utilities', href: '/docs/utilities' },
      { id: '/docs/cli', label: 'CLI Reference', href: '/docs/cli' }
    ]
  },
  {
    title: 'Components',
    items: [
      { id: '/docs/sidebar', label: 'Sidebar', href: '/docs/sidebar' },
      { id: '/docs/input', label: 'Input', href: '/docs/input' }
      // próximas páginas de componentes entram aqui
    ]
  },
  {
    title: 'Project',
    items: [
      { id: '/docs/changelog', label: 'Changelog', href: '/docs/changelog' },
      { id: '/docs/migration', label: 'Migration', href: '/docs/migration' }
    ]
  }
]

export const DOCS_FLAT: SidebarItem[] = DOCS_NAV.flatMap(group => group.items)
