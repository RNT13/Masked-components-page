import type { PropDoc } from '@/components/layout/data/registry'

export const COMPONENT_PROPS: Record<string, PropDoc[]> = {
  // src/components/layout/data/componentProps.ts — acrescentar ao COMPONENT_PROPS

  'masked-select': [
    { name: 'options', type: 'SelectOption[]', required: true, description: '{ value, label, icon?, disabled? }.' },
    { name: 'value', type: 'string', description: 'Selected value (controlled).' },
    { name: 'defaultValue', type: 'string', description: 'Initial value (uncontrolled).' },
    { name: 'onChange', type: '(value: string) => void', description: 'Called with the selected value.' },
    { name: 'placeholder', type: 'string', description: 'Text when nothing is selected.' },
    { name: 'label', type: 'string', description: 'Accessible label of the select.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Trigger size.' },
    { name: 'disabled', type: 'boolean', description: 'Disables the select.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
    { name: 'tokens', type: 'SelectTokenOverrides', description: 'Granular --mc-select-* overrides (bg, itemBg, selectedBg, radius, shadow…).' }
  ],

  'masked-slider': [
    { name: 'variant', type: "'default' | 'filled' | 'steps'", default: "'default'", description: 'Slider appearance.' },
    { name: 'min', type: 'number', default: '0', description: 'Minimum value.' },
    { name: 'max', type: 'number', default: '100', description: 'Maximum value.' },
    { name: 'step', type: 'number', default: '1', description: 'Step between values.' },
    { name: 'value', type: 'number', description: 'Current value (controlled).' },
    { name: 'defaultValue', type: 'number', default: 'min', description: 'Initial value (uncontrolled).' },
    { name: 'onChange', type: '(value: number) => void', description: 'Called with the new value.' },
    { name: 'label', type: 'ReactNode', description: 'Visible label bound to the field. Without it, pass aria-label.' },
    { name: 'showValue', type: 'boolean', description: 'Shows the current value in an <output>.' },
    { name: 'formatValue', type: '(value: number) => string', description: 'Formats the displayed value and aria-valuetext.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Fill and thumb palette.' },
    { name: 'tokens', type: 'SliderTokenOverrides', description: 'Granular --mc-slider-* overrides.' }
  ],

  'masked-rating': [
    { name: 'variant', type: "'stars' | 'hearts' | 'numbers'", default: "'stars'", description: 'Rating shape.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Item size.' },
    { name: 'max', type: 'number', default: '5', description: 'Number of items.' },
    { name: 'value', type: 'number', description: 'Current rating 0..max (controlled).' },
    { name: 'defaultValue', type: 'number', default: '0', description: 'Initial rating (uncontrolled).' },
    { name: 'onChange', type: '(value: number) => void', description: 'Called with the new rating.' },
    { name: 'readOnly', type: 'boolean', description: 'Display only — renders an image with accessible name.' },
    { name: 'allowClear', type: 'boolean', default: 'false', description: 'Clicking the chosen rating clears it back to 0.' },
    { name: 'name', type: 'string', description: 'Radio field name for <form>. Default: generated.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Filled items palette.' },
    { name: 'tokens', type: 'RatingTokenOverrides', description: 'Granular --mc-rating-* overrides.' }
  ],

  'masked-progress': [
    { name: 'variant', type: "'linear' | 'circle'", default: "'linear'", description: 'Indicator shape.' },
    { name: 'value', type: 'number', description: 'Current value (0..max). Omit for indeterminate mode.' },
    { name: 'max', type: 'number', default: '100', description: 'Maximum value.' },
    { name: 'indeterminate', type: 'boolean', description: 'Forces indeterminate mode even with value.' },
    { name: 'label', type: 'ReactNode', description: 'Visible label; also names the progressbar.' },
    { name: 'showValue', type: 'boolean', description: 'Shows the percentage (determinate only).' },
    { name: 'size', type: 'number', default: '8 / 40', description: 'Bar thickness / circle diameter in px.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Indicator palette.' },
    { name: 'tokens', type: 'ProgressTokenOverrides', description: 'Granular --mc-progress-* overrides.' }
  ],

  'masked-avatar': [
    { name: 'variant', type: "'circle' | 'rounded' | 'square'", default: "'circle'", description: 'Avatar shape.' },
    { name: 'size', type: 'AvatarSizeName | number', default: "'md'", description: 'Named size (xs 24 → xl 80) or px number.' },
    { name: 'src', type: 'string', description: 'Image URL. Falls back to name initials on missing/error.' },
    { name: 'alt', type: 'string', description: 'Image alt. Default: name. Pass alt="" when the name is adjacent text.' },
    { name: 'name', type: 'string', description: 'Person name — generates initials and accessible name.' },
    { name: 'status', type: "'online' | 'away' | 'busy' | 'offline'", description: 'Presence dot + hidden text for screen readers.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Initials background palette.' },
    { name: 'tokens', type: 'AvatarTokenOverrides', description: 'Granular --mc-avatar-* overrides.' }
  ],

  'masked-pagination': [
    { name: 'variant', type: "'default' | 'compact' | 'edges'", default: "'default'", description: 'Pagination layout.' },
    { name: 'pageCount', type: 'number', required: true, description: 'Total pages (>= 1).' },
    { name: 'page', type: 'number', description: 'Current page, base 1 (controlled).' },
    { name: 'defaultPage', type: 'number', default: '1', description: 'Initial page (uncontrolled).' },
    { name: 'onChange', type: '(page: number) => void', description: 'Called with the new page.' },
    { name: 'siblingCount', type: 'number', default: '1', description: 'Pages shown on each side of the current one.' },
    {
      name: 'hrefBuilder',
      type: '(page: number) => string',
      description: 'Generates real links via MaskedConfigProvider linkComponent (SEO-friendly).'
    },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Current page palette.' },
    { name: 'tokens', type: 'PaginationTokenOverrides', description: 'Granular --mc-pagination-* overrides.' }
  ],

  'masked-otp-input': [
    { name: 'length', type: 'number', default: '6', description: 'Number of cells.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Cell size.' },
    { name: 'value', type: 'string', description: 'Current code (controlled).' },
    { name: 'defaultValue', type: 'string', description: 'Initial code (uncontrolled).' },
    { name: 'onChange', type: '(value: string) => void', description: 'Called on every change.' },
    { name: 'onComplete', type: '(value: string) => void', description: 'Fired when all cells are filled.' },
    { name: 'numericOnly', type: 'boolean', default: 'true', description: 'Restricts to digits (inputMode="numeric").' },
    { name: 'masked', type: 'boolean', default: 'false', description: 'Hides characters (PIN mode).' },
    { name: 'name', type: 'string', description: 'Hidden input name for <form>.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Cell border/focus palette.' },
    { name: 'tokens', type: 'OtpTokenOverrides', description: 'Granular --mc-otp-* overrides.' }
  ],

  'masked-date-picker': [
    { name: 'variant', type: "'popover' | 'inline'", default: "'popover'", description: 'Picker presentation.' },
    { name: 'value', type: 'string | null', description: 'Selected date "YYYY-MM-DD" (controlled). null = no date.' },
    { name: 'defaultValue', type: 'string | null', description: 'Initial date (uncontrolled).' },
    { name: 'onChange', type: '(value: string | null) => void', description: 'Receives "YYYY-MM-DD" or null on clear.' },
    { name: 'min', type: 'string', description: 'Earliest allowed date.' },
    { name: 'max', type: 'string', description: 'Latest allowed date.' },
    { name: 'isDateDisabled', type: '(date: string) => boolean', description: 'Blocks specific dates (holidays, sold-out days).' },
    { name: 'weekStart', type: '0 | 1 | … | 6', default: '0', description: 'First day of the week.' },
    { name: 'label', type: 'ReactNode', description: 'Visible field label. Without it, pass ariaLabel.' },
    { name: 'clearable', type: 'boolean', default: 'true', description: 'Shows the clear button when a date is set.' },
    { name: 'name', type: 'string', description: 'Hidden field for <form> — submits "YYYY-MM-DD".' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Selected day palette.' },
    { name: 'tokens', type: 'DatePickerTokenOverrides', description: 'Granular --mc-date-picker-* overrides.' }
  ],

  'masked-combobox': [
    { name: 'options', type: 'ComboboxOption[]', required: true, description: '{ value, label, keywords?, description?, icon?, disabled? }.' },
    { name: 'value', type: 'string', description: 'Selected value (controlled).' },
    { name: 'defaultValue', type: 'string', description: 'Initial value (uncontrolled).' },
    { name: 'onChange', type: '(value: string) => void', description: 'Called with the selected value.' },
    { name: 'placeholder', type: 'string', description: 'Input text while nothing is selected.' },
    { name: 'emptyMessage', type: 'string', description: 'Message when the search returns no options.' },
    { name: 'clearable', type: 'boolean', description: '× button to clear the selection.' },
    { name: 'name', type: 'string', description: 'Hidden input name — participates in <form>/FormData.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Field size.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
    { name: 'tokens', type: 'ComboboxTokenOverrides', description: 'Granular --mc-combobox-* overrides.' }
  ],

  'masked-table': [
    {
      name: 'columns',
      type: 'TableColumn<T>[]',
      required: true,
      description: '{ key, header, cell?, align?, width?, sortable?, sortValue?, rowHeader?, alwaysVisible? }.'
    },
    { name: 'data', type: 'T[]', required: true, description: 'Row data.' },
    { name: 'rowKey', type: 'keyof T | (row, i) => string', required: true, description: 'Stable row identifier.' },
    { name: 'variant', type: "'simple' | 'striped' | 'bordered' | 'card'", default: "'simple'", description: 'Table appearance.' },
    { name: 'caption', type: 'string', description: 'Accessible table name (visually hidden unless captionVisible).' },
    { name: 'sort / defaultSort', type: 'TableSort', description: '{ key, direction } — controlled/uncontrolled sorting.' },
    { name: 'manualSort', type: 'boolean', description: 'Sorting happens outside (server); component only reports onSortChange.' },
    { name: 'search', type: 'TableSearch', description: 'Global search in the toolbar — true for defaults or { value, keys, placeholder… }.' },
    { name: 'filters', type: 'TableColumnFilter<T>[]', description: 'Per-column select filters in the toolbar.' },
    { name: 'selection', type: 'TableSelection', description: 'Row checkboxes + bulk actions bar.' },
    { name: 'columnVisibility', type: 'TableColumnVisibility', description: 'Column show/hide picker.' },
    { name: 'pagination', type: 'TablePagination', description: '{ pageSize, page?, onChange? } — renders MaskedPagination.' },
    { name: 'loading / loadingRows', type: 'boolean / number', description: 'Skeleton rows + aria-busy.' },
    { name: 'emptyState', type: 'MaskedEmptyStateProps', description: 'Rich empty state inside tbody.' },
    { name: 'maxHeight', type: 'string', description: 'Scrollable area height — header sticks to top.' },
    { name: 'onRowClick', type: '(row, i) => void', description: 'Row click/Enter/Space handler.' },
    { name: 'tokens', type: 'TableTokenOverrides', description: 'Granular --mc-table-* overrides.' }
  ],

  'masked-form': [
    {
      name: 'onSubmit',
      type: '(values, event) => void | Promise<void>',
      required: true,
      description: 'Runs after native + custom validation passes. Async sets submitting.'
    },
    { name: 'validators', type: 'FormValidators', description: 'Per-name validators; async ones run only on submit.' },
    { name: 'errors', type: 'FormErrors', description: 'External errors (e.g. API) — take precedence over validation errors.' },
    { name: 'revalidateOnChange', type: 'boolean', default: 'true', description: 'Revalidates the field on change after first submit.' },
    { name: 'noValidate', type: 'boolean', default: 'false', description: 'Disables native browser validation.' },
    {
      name: 'MaskedField name',
      type: 'string',
      required: true,
      description: 'Must match the child control name — injects name/error/touched via cloneElement.'
    }
  ],

  'masked-dashboard': [
    {
      name: 'variant',
      type: "'analytics' | 'saas' | 'minimal'",
      default: "'analytics'",
      description: 'Panel style: fixed sidebar / floating card / clean.'
    },
    { name: 'navItems', type: 'SidebarItem[]', required: true, description: 'Sidebar navigation items.' },
    { name: 'brand', type: 'ReactNode', description: 'Logo at sidebar top (and mobile topbar).' },
    { name: 'activeId / defaultActiveId', type: 'string', description: 'Active nav item (controlled/uncontrolled).' },
    { name: 'topbar', type: 'ReactNode', description: 'Right slot of the top bar (search, notifications, avatar).' },
    { name: 'title / description', type: 'ReactNode', description: 'Page header — not rendered without title.' },
    { name: 'breadcrumbs / actions', type: 'ReactNode', description: 'Slots above and beside the title.' },
    { name: 'sidebarFooter', type: 'ReactNode', description: 'Sidebar bottom slot (profile, help).' },
    { name: 'contentWidth', type: "'default' | 'wide' | 'full'", default: "'wide'", description: 'Content area width.' },
    { name: 'skipLinkLabel', type: 'string', description: '"Skip to content" link text (localized default).' },
    { name: 'tokens', type: 'DashboardTokenOverrides', description: 'Granular --mc-dashboard-* overrides.' }
  ],

  'masked-command-palette': [
    {
      name: 'items',
      type: 'CommandItem[]',
      required: true,
      description: '{ id, label, description?, icon?, group?, keywords?, shortcut?, onSelect? }.'
    },
    { name: 'variant', type: "'default' | 'compact'", default: "'default'", description: 'Palette density.' },
    { name: 'open / defaultOpen', type: 'boolean', description: 'Open state (controlled/uncontrolled).' },
    { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open state callback.' },
    { name: 'onSelect', type: '(item) => void', description: 'Called for any chosen item (plus item onSelect).' },
    { name: 'hotkey', type: 'string | false', default: "'k'", description: 'Ctrl/⌘ + key global shortcut. false disables it.' },
    { name: 'placeholder / emptyMessage', type: 'string', description: 'Input placeholder / no-results text (localized defaults).' },
    { name: 'width', type: 'string', default: "'36rem'", description: 'Panel width (CSS).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Painted panel palette.' },
    { name: 'tokens', type: 'CommandPaletteTokenOverrides', description: 'Granular --mc-command-palette-* overrides.' }
  ]
}
