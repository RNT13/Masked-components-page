import type { SidebarItem } from '@/components/ui/MaskedSidebar/MaskedSidebar.types'
import { CATEGORY_LABELS, REGISTRY, type RegistryCategory } from './registry'

export type DocsNavGroup = {
  title: string
  items: SidebarItem[]
}

/** Ids que possuem guia dedicado — a nav aponta para o guia, não para o detalhe genérico. */
export const COMPONENT_GUIDES: Record<string, string> = {
  'masked-sidebar': '/docs/sidebar',
  'masked-input': '/docs/input',
  'masked-form': '/docs/form',
  'masked-table': '/docs/table',
  'masked-dashboard': '/docs/dashboard',
  'masked-command-palette': '/docs/command-palette'
}

const componentHref = (id: string) => COMPONENT_GUIDES[id] ?? `/docs/components/${id}`

/** Ordem das categorias na sidebar. */
const CATEGORY_ORDER: RegistryCategory[] = ['core', 'layout', 'page', 'forms', 'app', 'marketing', 'foundations', 'hooks', 'preset']

const componentGroups: DocsNavGroup[] = CATEGORY_ORDER.map(category => ({
  title: `Components — ${CATEGORY_LABELS[category]}`,
  items: REGISTRY.filter(item => item.category === category).map(item => ({
    id: componentHref(item.id),
    label: item.label,
    href: componentHref(item.id)
  }))
})).filter(group => group.items.length > 0)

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
      { id: '/docs/presets', label: 'Presets', href: '/docs/presets' },
      { id: '/docs/choosing', label: 'Choosing components', href: '/docs/choosing' }
    ]
  },
  {
    title: 'Reference',
    items: [
      { id: '/docs/hooks', label: 'Hooks', href: '/docs/hooks' },
      { id: '/docs/troubleshooting', label: 'Troubleshooting', href: '/docs/troubleshooting' },
      { id: '/docs/utilities', label: 'Utilities', href: '/docs/utilities' },
      { id: '/docs/cli', label: 'CLI Reference', href: '/docs/cli' }
    ]
  },
  ...componentGroups,
  {
    title: 'Project',
    items: [
      { id: '/docs/changelog', label: 'Changelog', href: '/docs/changelog' },
      { id: '/docs/migration', label: 'Migration', href: '/docs/migration' }
    ]
  }
]

export const DOCS_FLAT: SidebarItem[] = DOCS_NAV.flatMap(group => group.items)
