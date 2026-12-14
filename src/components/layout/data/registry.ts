export type RegistryCategory = 'foundations' | 'layout' | 'page' | 'marketing' | 'app' | 'forms' | 'core' | 'hooks' | 'preset'

export type PropDoc = {
  name: string
  type: string
  required?: boolean
  default?: string
  description: string
}

export type RegistryItem = {
  id: string
  label: string
  description: string
  category: RegistryCategory
  requires?: string[]
  preset?: boolean
  props?: PropDoc[]
}

export const CATEGORY_LABELS: Record<RegistryCategory, string> = {
  foundations: 'Foundations',
  layout: 'Layout',
  page: 'Page structure',
  marketing: 'Marketing',
  app: 'App & dashboard',
  forms: 'Forms',
  core: 'Core components',
  hooks: 'Hooks',
  preset: 'Presets'
}

export const REGISTRY: RegistryItem[] = [
  // Foundations
  {
    id: 'masked-utils',
    label: 'Masked Utils',
    category: 'foundations',
    description: 'Pure helpers: currency, number, date, time, duration, names, colors, errors, spacing.'
  },
  {
    id: 'masked-themes',
    label: 'Masked Themes',
    category: 'foundations',
    description: 'Base theme, ready-made themes and the colorTheme registry.',
    requires: ['masked-utils']
  },
  {
    id: 'masked-animations',
    label: 'Masked Animations',
    category: 'foundations',
    description: 'Reveal, continuous and controlled animations.',
    requires: ['masked-primitives', 'masked-hooks']
  },
  {
    id: 'masked-config',
    label: 'Masked Config Provider',
    category: 'foundations',
    description: 'Optional global config: linkComponent, imageComponent, toasts, locale.'
  },
  {
    id: 'masked-primitives',
    label: 'Masked Primitives',
    category: 'foundations',
    description: 'Portal, focus-trap, scroll-lock, click-outside, escape, mounted, composeRefs.'
  },
  {
    id: 'masked-skeleton',
    label: 'Masked Skeleton',
    category: 'foundations',
    description: 'Loading placeholder — self-sufficient, --mc-skeleton-* tokens.'
  },

  // Layout
  {
    id: 'masked-div',
    label: 'Masked Div',
    category: 'layout',
    description: 'Polymorphic base container (as): plain, card, outlined, glass.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-stack',
    label: 'Masked Stack',
    category: 'layout',
    description: 'Flex with semantic gap and divider: column, row, inline, spread.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-grid',
    label: 'Masked Grid',
    category: 'layout',
    description: 'Responsive grid: equal, auto, feature, sidebar — per-breakpoint columns.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-container',
    label: 'Masked Container',
    category: 'layout',
    description: 'Page width + responsive gutters: narrow, default, wide, full.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-section',
    label: 'Masked Section',
    category: 'layout',
    description: 'Semantic section with slottable header: plain, tinted, bordered, gradient.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-divider',
    label: 'Masked Divider',
    category: 'layout',
    description: 'Horizontal, vertical or text divider — decorative or semantic.',
    requires: ['masked-themes']
  },

  // Page structure
  {
    id: 'masked-header',
    label: 'Masked Header',
    category: 'page',
    description: 'Navbar with links, actions and Drawer mobile menu: static, sticky, transparent, blur.',
    requires: ['masked-themes', 'masked-config', 'masked-drawer']
  },
  {
    id: 'masked-sidebar',
    label: 'Masked Sidebar',
    category: 'page',
    description: 'Side navigation with collapse and Drawer mobile mode: fixed, inline, floating, minimal.',
    requires: ['masked-themes', 'masked-config', 'masked-drawer']
  },
  {
    id: 'masked-shell',
    label: 'Masked Shell',
    category: 'page',
    description: 'Page structure (header, sidebar, content, footer): app, site, split, centered.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-footer',
    label: 'Masked Footer',
    category: 'page',
    description: 'Footer with brand, link columns, socials and copyright: simple, columns, centered.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-page-header',
    label: 'Masked Page Header',
    category: 'page',
    description: 'Internal page header (breadcrumbs, title, actions): simple, banner, gradient.',
    requires: ['masked-themes']
  },

  // Marketing
  {
    id: 'masked-hero',
    label: 'Masked Hero',
    category: 'marketing',
    description: 'Page hero (eyebrow, title, description, buttons, media): centered, split, gradient, minimal.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-features',
    label: 'Masked Features',
    category: 'marketing',
    description: 'Feature list section: grid, split, spotlight, timeline.',
    requires: ['masked-themes', 'masked-section']
  },
  {
    id: 'masked-stats',
    label: 'Masked Stats',
    category: 'marketing',
    description: 'Highlight numbers in a section (accessible dl): row, grid, highlight.',
    requires: ['masked-themes', 'masked-config', 'masked-section']
  },
  {
    id: 'masked-cta',
    label: 'Masked CTA',
    category: 'marketing',
    description: 'Call to action: banner, gradient, split.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-logo-cloud',
    label: 'Masked Logo Cloud',
    category: 'marketing',
    description: 'Logo cloud section: row, grid, marquee (respects reduced-motion).',
    requires: ['masked-themes', 'masked-section']
  },
  {
    id: 'masked-testimonials',
    label: 'Masked Testimonials',
    category: 'marketing',
    description: 'Testimonials section (figure/blockquote): grid, carousel, spotlight.',
    requires: ['masked-themes', 'masked-config', 'masked-section']
  },
  {
    id: 'masked-faq',
    label: 'Masked FAQ',
    category: 'marketing',
    description: 'FAQ with native details: list, two-columns, boxed.',
    requires: ['masked-themes', 'masked-section']
  },
  {
    id: 'masked-pricing',
    label: 'Masked Pricing',
    category: 'marketing',
    description: 'Plans and pricing with monthly/yearly toggle: cards, table.',
    requires: ['masked-themes', 'masked-config', 'masked-section']
  },
  {
    id: 'masked-newsletter',
    label: 'Masked Newsletter',
    category: 'marketing',
    description: 'Email signup with states and live region: inline, card, band.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-team',
    label: 'Masked Team',
    category: 'marketing',
    description: 'Team section (avatar with fallback, role, links): grid, list, cards.',
    requires: ['masked-themes', 'masked-config', 'masked-section', 'masked-avatar']
  },
  {
    id: 'masked-contact',
    label: 'Masked Contact',
    category: 'marketing',
    description: 'Contact section (real labels, submit states, live region): split, card, minimal.',
    requires: ['masked-themes', 'masked-config', 'masked-section']
  },

  // App & dashboard
  {
    id: 'masked-badge',
    label: 'Masked Badge',
    category: 'app',
    description: 'Short status/counter badge: solid, soft, outline, dot.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-avatar',
    label: 'Masked Avatar',
    category: 'app',
    description: 'Avatar with image, initials and accessible presence: circle, rounded, square.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-tooltip',
    label: 'Masked Tooltip',
    category: 'app',
    description: 'Tooltip on hover and keyboard (WCAG 1.4.13): dark, light.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-popover',
    label: 'Masked Popover',
    category: 'app',
    description: 'Interactive content anchored to a trigger (click or hover-card).',
    requires: ['masked-themes', 'masked-primitives', 'masked-hooks']
  },
  {
    id: 'masked-breadcrumb',
    label: 'Masked Breadcrumb',
    category: 'app',
    description: 'Navigation trail with collapse: default, compact.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-dropdown-menu',
    label: 'Masked Dropdown Menu',
    category: 'app',
    description: 'WAI-ARIA action menu: full keyboard, separators, shortcuts.',
    requires: ['masked-themes', 'masked-config', 'masked-primitives', 'masked-hooks']
  },
  {
    id: 'masked-user-menu',
    label: 'Masked User Menu',
    category: 'app',
    description: 'User menu: avatar trigger + name/email header — composes DropdownMenu and Avatar.',
    requires: ['masked-dropdown-menu', 'masked-avatar']
  },
  {
    id: 'masked-notification-center',
    label: 'Masked NotificationCenter',
    category: 'app',
    description: 'Bell with badge + notification panel — composes MaskedPopover.',
    requires: ['masked-popover']
  },
  {
    id: 'masked-description-list',
    label: 'Masked Description List',
    category: 'app',
    description: 'Typed dl/dt/dd for entity details and metadata.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-modal',
    label: 'Masked Modal',
    category: 'app',
    description: 'WAI-ARIA modal dialog (focus trap, scroll lock): sm, md, lg, full.',
    requires: ['masked-themes', 'masked-config', 'masked-primitives'],
    props: [
      { name: 'open', type: 'boolean', description: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', description: 'Called on close request (Escape, overlay, close button).' },
      { name: 'title', type: 'ReactNode', description: 'Accessible title (aria-labelledby).' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'full'", default: "'md'", description: 'Panel size.' },
      { name: 'variant', type: "'dialog' | 'alert'", default: "'dialog'", description: "'alert' = alertdialog with restrictive defaults." },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', description: 'Close on overlay click (false in alert).' },
      { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Close with Escape (false in alert).' },
      { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
      { name: 'tokens', type: 'ModalTokenOverrides', description: 'Granular --mc-modal-* overrides.' }
    ]
  },
  {
    id: 'masked-select',
    label: 'Masked Select',
    category: 'app',
    description: 'WAI-ARIA select (combobox + listbox): keyboard, typeahead, placeholder.',
    requires: ['masked-themes', 'masked-config', 'masked-utils', 'masked-primitives']
  },
  {
    id: 'masked-empty-state',
    label: 'Masked Empty State',
    category: 'app',
    description: 'Empty state (icon, title, action): default, compact, error, search.',
    requires: ['masked-themes']
  },
  {
    id: 'masked-alert',
    label: 'Masked Alert',
    category: 'app',
    description: 'Accessible inline alert (role alert/status): info, success, warning, error.',
    requires: ['masked-themes', 'masked-config', 'masked-utils']
  },
  {
    id: 'masked-tabs',
    label: 'Masked Tabs',
    category: 'app',
    description: 'WAI-ARIA tabs with roving tabindex: line, pills, enclosed, vertical.',
    requires: ['masked-themes', 'masked-config', 'masked-primitives'],
    props: [
      { name: 'items', type: 'TabItem[]', description: 'Tabs: { id, label, content, icon?, disabled? }.' },
      { name: 'variant', type: "'line' | 'pills' | 'enclosed' | 'vertical'", default: "'line'", description: 'Tab appearance.' },
      { name: 'value', type: 'string', description: 'Selected tab (controlled).' },
      { name: 'defaultValue', type: 'string', description: 'Initial tab (uncontrolled).' },
      { name: 'onChange', type: '(id: string) => void', description: 'Selection callback.' },
      { name: 'activation', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Arrow-key behavior.' },
      { name: 'lazy', type: 'boolean', description: 'Render only the active panel.' }
    ]
  },
  {
    id: 'masked-accordion',
    label: 'Masked Accordion',
    category: 'app',
    description: 'WAI-ARIA accordion, controlled or not: default, boxed, separated.',
    requires: ['masked-themes'],
    props: [
      { name: 'items', type: 'AccordionItem[]', description: '{ id, title, content, disabled? }.' },
      { name: 'variant', type: "'default' | 'boxed' | 'separated'", default: "'default'", description: 'Appearance.' },
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow several open items.' },
      { name: 'collapsible', type: 'boolean', default: 'true', description: 'Allow closing the open item (single mode).' },
      { name: 'value', type: 'string[]', description: 'Open ids (controlled).' },
      { name: 'headingLevel', type: '2 | 3 | 4', default: '3', description: 'Heading level wrapping each button.' }
    ]
  },
  {
    id: 'masked-pagination',
    label: 'Masked Pagination',
    category: 'app',
    description: 'Accessible pagination with optional real links: default, compact, edges.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-stepper',
    label: 'Masked Stepper',
    category: 'app',
    description: 'Steps with text status: horizontal, vertical, dots, progress.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-progress',
    label: 'Masked Progress',
    category: 'app',
    description: 'Accessible progress (role progressbar): linear and circle, determined/indeterminate.',
    requires: ['masked-themes', 'masked-config']
  },
  {
    id: 'masked-table',
    label: 'Masked Table',
    category: 'app',
    description: 'Table with sorting, loading and empty state: simple, striped, bordered, card.',
    requires: ['masked-themes', 'masked-config', 'masked-utils', 'masked-pagination', 'masked-empty-state', 'masked-skeleton']
  },
  {
    id: 'masked-dashboard',
    label: 'Masked Dashboard',
    category: 'app',
    description: 'Ready-made panel (topbar, sidebar with mobile Drawer, page header): analytics, saas, minimal.',
    requires: ['masked-themes', 'masked-config', 'masked-shell', 'masked-sidebar', 'masked-page-header']
  },

  // Forms
  {
    id: 'masked-form',
    label: 'Masked Form',
    category: 'forms',
    description: 'Uncontrolled form: FormData + native validation + validators, injects error/touched.',
    requires: ['masked-input', 'masked-buttons']
  },
  {
    id: 'masked-slider',
    label: 'Masked Slider',
    category: 'forms',
    description: 'Accessible slider (role slider) with variants.',
    requires: ['masked-utils', 'masked-themes', 'masked-hooks']
  },
  {
    id: 'masked-rating',
    label: 'Masked Rating',
    category: 'forms',
    description: 'Star/heart/number rating.',
    requires: ['masked-themes', 'masked-config', 'masked-hooks']
  },
  {
    id: 'masked-otp-input',
    label: 'Masked OTP Input',
    category: 'forms',
    description: 'OTP/PIN cells: auto-advance, distributed paste, numeric/masked modes.',
    requires: ['masked-themes', 'masked-config', 'masked-hooks']
  },
  {
    id: 'masked-combobox',
    label: 'Masked Combobox',
    category: 'forms',
    description: 'Searchable select (combobox + listbox): relevance search, keyboard, clearable.',
    requires: ['masked-themes', 'masked-config', 'masked-hooks', 'masked-primitives']
  },
  {
    id: 'masked-date-picker',
    label: 'Masked DatePicker',
    category: 'forms',
    description: 'Date selection with accessible calendar.',
    requires: ['masked-themes', 'masked-config', 'masked-utils', 'masked-primitives', 'masked-hooks']
  },
  {
    id: 'masked-command-palette',
    label: 'Masked CommandPalette',
    category: 'forms',
    description: 'Command palette (⌘K) with search and hotkey.',
    requires: ['masked-themes', 'masked-config', 'masked-utils', 'masked-popup', 'masked-hooks']
  },

  // Core
  {
    id: 'masked-buttons',
    label: 'Masked Buttons',
    category: 'core',
    description: 'default, outline, ghost, soft, link, gradient, neon, split, toggle, switch, checkbox, radio, group.',
    requires: ['masked-animations', 'masked-themes', 'masked-config', 'masked-hooks', 'masked-primitives']
  },
  {
    id: 'masked-cards',
    label: 'Masked Cards',
    category: 'core',
    description: 'Metric/stats/compare/product/feature/plan cards with --mc-card-* tokens.',
    requires: ['masked-utils', 'masked-themes', 'masked-config']
  },
  {
    id: 'masked-drawer',
    label: 'Masked Drawer',
    category: 'core',
    description: 'Side/top/bottom panel with overlay, SSR-safe portal and focus-trap.',
    requires: ['masked-themes', 'masked-primitives']
  },
  {
    id: 'masked-popup',
    label: 'Masked Popup',
    category: 'core',
    description: 'Accessible popup/dialog (role dialog, portal, overlay).',
    requires: ['masked-themes', 'masked-config', 'masked-primitives']
  },
  {
    id: 'masked-input',
    label: 'Masked Input',
    category: 'core',
    description: 'text, textarea, password, mask, currency, select, time, file, search.',
    requires: ['masked-animations', 'masked-themes', 'masked-config', 'masked-utils', 'masked-hooks']
  },
  {
    id: 'masked-input-formik',
    label: 'Masked Input — Formik',
    category: 'core',
    description: 'Formik-wired (useField) versions of every MaskedInput variant.',
    requires: ['masked-input', 'masked-config']
  },
  {
    id: 'masked-toaster',
    label: 'Masked Toaster',
    category: 'core',
    description: 'Dependency-free toasts: success/error/info/warning/loading/promise, SSR-safe.'
  },

  // Hooks
  {
    id: 'masked-hooks',
    label: 'Masked Hooks',
    category: 'hooks',
    description:
      'useDebounce, useLocalStorage, useMediaQuery, useScrollToTop, useControllable, useClipboard, useToggle, useDisclosure, usePrevious, usePagination, useInView.'
  },
  {
    id: 'masked-hooks-next',
    label: 'Masked Hooks (Next.js)',
    category: 'hooks',
    description: 'useSafeReturn: safely navigate back to the originating route. Next.js only.'
  },

  // Presets
  {
    id: 'masked-layout',
    label: 'Masked Layout',
    category: 'preset',
    preset: true,
    description: 'Layout foundations preset — installs the whole set at once.',
    requires: ['masked-div', 'masked-stack', 'masked-grid', 'masked-container', 'masked-section', 'masked-divider', 'masked-form']
  },
  {
    id: 'masked-page',
    label: 'Masked Page',
    category: 'preset',
    preset: true,
    description: 'Page structure preset — installs the whole set at once.',
    requires: ['masked-shell', 'masked-header', 'masked-sidebar', 'masked-footer', 'masked-page-header']
  },
  {
    id: 'masked-marketing',
    label: 'Masked Marketing',
    category: 'preset',
    preset: true,
    description: 'Marketing sections preset — installs the whole set at once.',
    requires: [
      'masked-hero',
      'masked-features',
      'masked-stats',
      'masked-cta',
      'masked-logo-cloud',
      'masked-testimonials',
      'masked-faq',
      'masked-pricing',
      'masked-newsletter',
      'masked-team',
      'masked-contact'
    ]
  },
  {
    id: 'masked-app',
    label: 'Masked App',
    category: 'preset',
    preset: true,
    description: 'App/dashboard components preset — installs the whole set at once.',
    requires: [
      'masked-dashboard',
      'masked-tabs',
      'masked-breadcrumb',
      'masked-table',
      'masked-pagination',
      'masked-stepper',
      'masked-empty-state',
      'masked-avatar',
      'masked-badge',
      'masked-tooltip',
      'masked-popover',
      'masked-accordion',
      'masked-user-menu',
      'masked-notification-center',
      'masked-description-list'
    ]
  },
  {
    id: 'masked-forms',
    label: 'Masked Forms',
    category: 'preset',
    preset: true,
    description: 'Form fields preset — installs the whole set at once.',
    requires: [
      'masked-slider',
      'masked-rating',
      'masked-otp-input',
      'masked-combobox',
      'masked-date-picker',
      'masked-command-palette',
      'masked-utils',
      'masked-hooks'
    ]
  }
]

export const getRegistryItem = (id: string) => REGISTRY.find(item => item.id === id)

export const registryByCategory = (category: RegistryCategory) => REGISTRY.filter(item => item.category === category)
