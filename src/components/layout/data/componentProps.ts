import type { PropDoc } from '@/components/layout/data/registry'

export const COMPONENT_PROPS: Record<string, PropDoc[]> = {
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

  'masked-modal': [
    { name: 'open', type: 'boolean', description: 'Controls visibility.' },
    { name: 'onClose', type: '() => void', description: 'Called on close request (Escape, overlay, close button).' },
    { name: 'title', type: 'ReactNode', description: 'Accessible title (aria-labelledby).' },
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'full'", default: "'md'", description: 'Panel size.' },
    { name: 'variant', type: "'dialog' | 'alert'", default: "'dialog'", description: "'alert' = alertdialog with restrictive defaults." },
    { name: 'closeOnOverlay', type: 'boolean', default: 'true', description: 'Close on overlay click (false in alert).' },
    { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Close with Escape (false in alert).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
    { name: 'tokens', type: 'ModalTokenOverrides', description: 'Granular --mc-modal-* overrides.' }
  ],

  'masked-buttons': [
    {
      name: 'variant',
      type: "'default' | 'outline' | 'ghost' | 'link' | 'gradient' | 'neon' | 'soft' | 'toggle' | 'checkbox' | 'switch' | 'radio' | 'split'",
      default: "'default'",
      description: 'Visual/behavior variant.'
    },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size.' },
    { name: 'shape', type: "'rounded' | 'circle' | 'square'", description: 'Corner shape.' },
    { name: 'state', type: "'default' | 'disabled' | 'loading' | 'error'", description: 'Visual state.' },
    { name: 'disabled', type: 'boolean', description: "Shortcut for state='disabled'." },
    { name: 'active', type: 'boolean', description: 'Selected/active styling.' },
    { name: 'href', type: 'string', description: 'Renders as link (uses linkComponent when set).' },
    { name: 'leftIcon / rightIcon', type: 'ReactNode', description: 'Icons before/after the label.' },
    { name: 'loadingText', type: 'string', description: 'Text shown while loading.' },
    { name: 'ariaLabel', type: 'string', description: 'Accessible name — required for icon-only buttons.' },
    { name: 'fullWidth', type: 'boolean', description: 'Stretches to container width.' },
    {
      name: 'checked / defaultChecked / onCheckedChange',
      type: 'boolean / (checked) => void',
      description: '(checkbox, switch, radio) Controlled state.'
    },
    { name: 'options / onOptionSelect', type: 'SplitOption[] / (value) => void', description: '(split) Dropdown options and selection callback.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key — derives --mc-btn-* tokens.' },
    { name: 'tokens', type: 'Record<string, string | number>', description: 'Granular --mc-btn-* overrides.' }
  ],
  'masked-badge': [
    { name: 'variant', type: "'solid' | 'soft' | 'outline' | 'dot'", default: "'soft'", description: 'Badge appearance.' },
    { name: 'size', type: "'sm' | 'md'", description: 'Badge size.' },
    { name: 'as', type: 'ElementType', default: "'span'", description: 'Rendered element (polymorphic).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key; without it the badge is neutral.' },
    { name: 'tokens', type: 'BadgeTokenOverrides', description: 'Granular --mc-badge-* overrides.' }
  ],
  'masked-alert': [
    { name: 'tone', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Semantic tone.' },
    { name: 'variant', type: "'soft' | 'solid' | 'outline'", default: "'soft'", description: 'Appearance.' },
    { name: 'title', type: 'ReactNode', description: 'Highlighted title.' },
    { name: 'icon', type: 'ReactNode', description: 'Decorative icon (default: tone icon).' },
    { name: 'dismissible', type: 'boolean', description: 'Shows the close button.' },
    { name: 'onClose', type: '() => void', description: 'Called on dismiss (self-hides when uncontrolled).' },
    { name: 'action', type: 'ReactNode', description: 'Optional action slot (e.g. Undo button).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key (overrides tone).' },
    { name: 'tokens', type: 'AlertTokenOverrides', description: 'Granular --mc-alert-* overrides.' }
  ],
  'masked-tooltip': [
    { name: 'content', type: 'ReactNode', required: true, description: 'Tooltip content (short text, non-interactive).' },
    { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Preferred side.' },
    { name: 'variant', type: "'dark' | 'light'", default: "'dark'", description: 'Appearance.' },
    { name: 'delay', type: 'number', default: '150', description: 'Open delay in ms (hover/focus).' },
    { name: 'disabled', type: 'boolean', description: 'Renders only the child.' },
    { name: 'children', type: 'ReactNode', required: true, description: 'Trigger element (should be focusable).' },
    { name: 'tokens', type: 'TooltipTokenOverrides', description: 'Granular --mc-tooltip-* overrides.' }
  ],
  'masked-popover': [
    { name: 'content', type: 'ReactNode', required: true, description: 'Interactive popover content.' },
    { name: 'children', type: 'ReactNode', required: true, description: 'Single trigger element — receives aria-haspopup/aria-expanded.' },
    { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'", description: 'Preferred side relative to the trigger.' },
    { name: 'align', type: "'start' | 'center' | 'end'", default: "'center'", description: 'Cross-axis alignment.' },
    { name: 'trigger', type: "'click' | 'hover'", default: "'click'", description: "How it opens — 'hover' covers the hover-card case." },
    {
      name: 'open / defaultOpen / onOpenChange',
      type: 'boolean / boolean / (open: boolean) => void',
      description: 'Controlled or uncontrolled open state.'
    },
    { name: 'closeOnOutside / closeOnEscape', type: 'boolean', default: 'true', description: 'Dismiss behaviors.' },
    { name: 'delay', type: 'number', default: '150', description: 'Open delay in hover mode (ms).' },
    { name: 'disabled', type: 'boolean', description: 'Renders only the trigger.' },
    { name: 'tokens', type: 'MaskedPopoverTokens', description: 'bg, fg, border, radius, shadow, padding overrides.' }
  ],
  'masked-link': [
    { name: 'href', type: 'string', required: true, description: 'Destination URL.' },
    { name: 'variant', type: "'default' | 'muted' | 'button'", default: "'default'", description: 'Visual style of the link.' },
    { name: 'underline', type: "'always' | 'hover' | 'none'", default: "'hover'", description: 'Underline behavior.' },
    { name: 'external', type: 'boolean', default: 'false', description: 'Adds target="_blank" rel="noopener noreferrer" and external indicator.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Renders a non-navigable <span> with aria-disabled.' },
    { name: 'linkComponent', type: 'ComponentType', description: 'Overrides the provider linkComponent for this instance.' },
    { name: 'colorTheme', type: 'string', description: 'Named colorTheme from the registry.' }
  ],
  'masked-image': [
    { name: 'src', type: 'string', required: true, description: 'Image source URL.' },
    { name: 'alt', type: 'string', required: true, description: 'Alternative text (required for accessibility).' },
    { name: 'width / height', type: 'number', description: 'Dimensions; forwarded to imageComponent when injected.' },
    { name: 'fill', type: 'boolean', default: 'false', description: 'next/image-style fill mode (requires injected component).' },
    { name: 'sizes', type: 'string', description: 'Responsive sizes hint, forwarded to imageComponent.' },
    { name: 'priority', type: 'boolean', default: 'false', description: 'Forces loading="eager" and forwards priority.' },
    { name: 'loading', type: "'lazy' | 'eager'", default: "'lazy'", description: 'Native loading attribute.' },
    { name: 'fallback', type: 'string | ReactNode', description: 'Fallback src or content rendered on error (no loop).' },
    { name: 'imageComponent', type: 'ComponentType', description: 'Overrides the provider imageComponent for this instance.' },
    { name: 'radius / shadow / objectFit', type: 'string', description: 'Visual tokens applied to the wrapper.' }
  ],
  'masked-empty-state': [
    { name: 'title', type: 'ReactNode', required: true, description: 'Heading content.' },
    { name: 'variant', type: "'default' | 'compact' | 'error' | 'search'", default: "'default'", description: 'Situation preset.' },
    { name: 'description', type: 'ReactNode', description: 'Supporting text.' },
    { name: 'icon', type: 'ReactNode', description: 'Decorative illustration (aria-hidden).' },
    { name: 'action', type: 'ReactNode', description: 'Action slot (button, link).' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '3', description: 'Heading level of the title.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Rendered element (polymorphic).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key (icon color).' },
    { name: 'tokens', type: 'EmptyStateTokenOverrides', description: 'Granular --mc-empty-state-* overrides.' }
  ],
  'masked-input': [
    {
      name: 'variant',
      type: "'default' | 'textarea' | 'password' | 'masked' | 'select' | 'file' | 'search' | 'currency' | 'time'",
      required: true,
      description: 'Discriminates the input type (union).'
    },
    { name: 'name / value / onChange', type: 'string / any / (value) => void', description: 'Field identity and controlled value.' },
    { name: 'label', type: 'string', description: 'Field label.' },
    { name: 'helperText', type: 'string', description: 'Hint below the field (hidden on error; aria-describedby).' },
    { name: 'error / touched / showError', type: 'string / boolean / boolean', description: 'Validation state display.' },
    { name: 'required / disabled', type: 'boolean', description: 'Field state.' },
    { name: 'mask', type: 'string | (value) => string', description: "(masked) Pattern — only '0' digits are replaced." },
    { name: 'options', type: '{ value, label }[]', description: '(select) Option list.' },
    {
      name: 'data / searchFields / children',
      type: 'T[] / string[] / (state) => ReactNode',
      description: '(search) Smart-search data, fields and render-prop.'
    },
    {
      name: 'uploadHandler / fileMode / imageComponent',
      type: 'fn / enum / ComponentType',
      description: '(file) Injectable upload and preview image.'
    },
    { name: 'symbol / currencyConfig', type: 'string / object', description: '(currency) Formatting.' },
    { name: 'minuteStep / clearable', type: 'number / boolean', description: '(time) Picker behavior.' },
    { name: 'colorTheme', type: 'InputColorTheme', description: 'Registered palette key.' },
    { name: 'tokens', type: 'InputTokenOverrides', description: 'Granular --mc-input-* overrides.' }
  ],
  'masked-input-formik': [
    { name: 'name', type: 'string', required: true, description: 'Formik field name — wired via useField(name).' },
    {
      name: '…variant props',
      type: 'InputVariantMap[variant]',
      description: 'Each wrapper accepts all props of its MaskedInput variant (label, helperText, mask, options, data, etc.) — see masked-input.'
    },
    {
      name: 'value / onChange / error / touched',
      type: 'injected',
      description: 'Provided automatically by Formik (field.value, helpers.setValue, meta.error, meta.touched) — do not pass manually.'
    }
  ],
  'masked-cards': [
    {
      name: '$variant',
      type: "'metric' | 'stat' | 'compare' | 'product' | 'feature' | 'plan' | 'profile' | 'article' | 'service' | 'testimonial' | 'pricing'",
      required: true,
      description: 'Discriminates the card type (union).'
    },
    {
      name: 'appearance',
      type: "'elevated' | 'filled' | 'outlined' | 'flat' | 'gradient' | 'glass'",
      default: "'elevated'",
      description: 'Visual style, independent of variant.'
    },
    { name: 'layout', type: "'vertical' | 'horizontal' | 'overlay' | 'split' | 'compact'", default: "'vertical'", description: 'Content layout.' },
    { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", description: 'Card size.' },
    { name: 'href / hrefLabel / onClick', type: 'string / string / MouseEventHandler', description: 'Stretched link/button behavior.' },
    {
      name: 'selectable / selectionMode / selected / onSelectedChange',
      type: 'boolean / enum / boolean / fn',
      description: 'Selection (role radio/checkbox; works with MaskedCardGroup).'
    },
    { name: 'expandable / expandContent / expanded', type: 'boolean / ReactNode / boolean', description: 'Expandable section.' },
    { name: 'mediaRatio', type: "'1:1' | '4:3' | '16:9' | '21:9' | '3:4' | '9:16' | 'auto'", description: 'Media aspect ratio.' },
    { name: 'colorTheme', type: 'string', description: 'Registered palette key — derives --mc-card-* tokens.' },
    { name: 'tokens', type: 'CardTokenOverrides', description: 'Granular --mc-card-* overrides.' }
  ],

  'masked-tabs': [
    { name: 'items', type: 'TabItem[]', description: 'Tabs: { id, label, content, icon?, disabled? }.' },
    { name: 'variant', type: "'line' | 'pills' | 'enclosed' | 'vertical'", default: "'line'", description: 'Tab appearance.' },
    { name: 'value', type: 'string', description: 'Selected tab (controlled).' },
    { name: 'defaultValue', type: 'string', description: 'Initial tab (uncontrolled).' },
    { name: 'onChange', type: '(id: string) => void', description: 'Selection callback.' },
    { name: 'activation', type: "'automatic' | 'manual'", default: "'automatic'", description: 'Arrow-key behavior.' },
    { name: 'lazy', type: 'boolean', description: 'Render only the active panel.' }
  ],

  'masked-accordion': [
    { name: 'items', type: 'AccordionItem[]', description: '{ id, title, content, disabled? }.' },
    { name: 'variant', type: "'default' | 'boxed' | 'separated'", default: "'default'", description: 'Appearance.' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow several open items.' },
    { name: 'collapsible', type: 'boolean', default: 'true', description: 'Allow closing the open item (single mode).' },
    { name: 'value', type: 'string[]', description: 'Open ids (controlled).' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '3', description: 'Heading level wrapping each button.' }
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
  ],

  'masked-drawer': [
    { name: 'isOpen', type: 'boolean', required: true, description: 'Controls visibility.' },
    { name: 'onClose', type: '() => void', required: true, description: 'Close callback (Escape, overlay).' },
    { name: 'side', type: "'left' | 'right' | 'top' | 'bottom'", description: 'Edge the panel slides from.' },
    {
      name: 'width / height',
      type: 'ResponsiveSize',
      description: 'Fixed value or per-breakpoint object (mobile→tablet→desktop). width for left/right, height for top/bottom.'
    },
    { name: 'overlay', type: 'boolean', description: 'Show backdrop overlay.' },
    { name: 'overlayBlur', type: 'boolean', description: 'Blur the overlay.' },
    { name: 'transition', type: "'slide' | 'bounce' | 'premium'", description: 'Entry animation.' },
    { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Close with Escape.' },
    { name: 'lockScroll', type: 'boolean', default: 'true', description: 'Lock body scroll while open.' },
    { name: 'portal', type: 'boolean', default: 'true', description: 'Render in document.body via portal.' },
    { name: 'zIndex', type: 'number', default: 'theme.zIndex.modal (400)', description: 'Stacking order.' },
    { name: 'ariaLabel / ariaLabelledBy', type: 'string', description: 'Accessible dialog name (use one or the other).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
    { name: 'tokens', type: 'DrawerTokens', description: 'overlayBg, panelBg overrides.' }
  ],
  'masked-popup': [
    { name: 'isOpen', type: 'boolean', required: true, description: 'Controls visibility.' },
    { name: 'onClose', type: '() => void', required: true, description: 'Close callback (Escape, overlay).' },
    { name: 'width / maxWidth', type: 'string', description: 'Panel sizing.' },
    { name: 'overlayBlur', type: 'boolean', description: 'Blur the overlay.' },
    { name: 'transition', type: "'pop' | 'fade' | 'slide-up' | 'blur'", description: 'Entry animation.' },
    { name: 'closeOnOverlay', type: 'boolean', default: 'true', description: 'Close on overlay click.' },
    { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Close with Escape.' },
    { name: 'lockScroll', type: 'boolean', default: 'true', description: 'Lock body scroll while open.' },
    { name: 'portal', type: 'boolean', default: 'true', description: 'Render in document.body via portal.' },
    { name: 'zIndex', type: 'number', default: 'theme.zIndex.popover (500)', description: 'Stacking order.' },
    { name: 'ariaLabel / ariaLabelledBy', type: 'string', description: 'Accessible dialog name (use one or the other).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
    { name: 'tokens', type: 'PopupTokens', description: 'overlayBg, panelBg overrides.' }
  ],
  'masked-breadcrumb': [
    {
      name: 'items',
      type: 'BreadcrumbItem[]',
      required: true,
      description: '{ label, href? } — item without href (or last) renders as current page.'
    },
    { name: 'variant', type: "'default' | 'compact'", default: "'default'", description: "Density; 'compact' collapses to maxItems=3." },
    { name: 'separator', type: 'ReactNode', default: "'/'", description: 'Decorative separator (aria-hidden).' },
    { name: 'maxItems', type: 'number', description: 'Middle items collapse into "…" above this.' },
    { name: 'label', type: 'string', description: 'Accessible nav label (localized default).' },
    { name: 'tokens', type: 'BreadcrumbTokenOverrides', description: 'Granular --mc-breadcrumb-* overrides.' }
  ],
  'masked-dropdown-menu': [
    {
      name: 'items',
      type: 'MenuEntry[]',
      required: true,
      description: 'MenuItem { id, label, icon?, shortcut?, disabled?, danger?, onSelect? } or { type: "separator" }.'
    },
    { name: 'mode', type: "'dropdown' | 'context'", default: "'dropdown'", description: "'context' opens on right-click at cursor over children." },
    { name: 'trigger', type: 'ReactNode', description: "Button content (required in 'dropdown' mode)." },
    { name: 'children', type: 'ReactNode', description: "Right-click sensitive area ('context' mode)." },
    { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', description: 'Controlled or uncontrolled open state.' },
    {
      name: 'placement',
      type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'",
      default: "'bottom-start'",
      description: 'Anchor side (dropdown mode).'
    },
    { name: 'label', type: 'string', description: 'Accessible menu label (localized via MaskedConfigProvider).' },
    { name: 'disabled', type: 'boolean', description: 'Disables the trigger.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' },
    { name: 'tokens', type: 'MenuTokenOverrides', description: 'Granular --mc-menu-* overrides.' }
  ],
  'masked-user-menu': [
    { name: 'name', type: 'string', required: true, description: 'User name — avatar initials and menu header.' },
    { name: 'items', type: 'MenuEntry[]', required: true, description: 'Same shape as MaskedDropdownMenu items.' },
    { name: 'email', type: 'string', description: 'Secondary line under the name in the header.' },
    { name: 'src', type: 'string', description: 'Avatar photo (passed to MaskedAvatar).' },
    { name: 'status', type: "'online' | 'away' | 'busy' | 'offline'", description: 'Avatar presence.' },
    { name: 'showName', type: 'boolean', default: 'false', description: 'Show name next to the avatar trigger.' },
    { name: 'avatarSize', type: "'sm' | 'md' | 'lg'", description: 'Trigger avatar size.' },
    { name: 'open / defaultOpen / onOpenChange', type: 'boolean / boolean / (open) => void', description: 'Controlled or uncontrolled open state.' },
    { name: 'placement', type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", default: "'bottom-end'", description: 'Anchor side.' },
    { name: 'label', type: 'string', default: '"Menu de {name}"', description: 'Accessible menu label.' },
    { name: 'disabled', type: 'boolean', description: 'Disables the trigger.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key.' }
  ],
  'masked-notification-center': [
    {
      name: 'notifications',
      type: 'NotificationItem[]',
      required: true,
      description: '{ id, title, description?, time?, icon?, unread?, onClick? } — read state managed internally.'
    },
    { name: 'trigger', type: 'ReactNode', description: 'Custom trigger (default: bell with unread badge).' },
    { name: 'title', type: 'ReactNode', description: 'Panel heading.' },
    { name: 'emptyMessage', type: 'ReactNode', description: 'Content when there are no notifications.' },
    { name: 'markAllReadLabel / clearLabel', type: 'ReactNode | null', description: 'Action labels — pass null to hide.' },
    { name: 'onChange', type: '(notifications) => void', description: 'State changes (for backend persistence).' },
    { name: 'badgeMax', type: 'number', description: 'Cap for the unread count badge.' },
    { name: 'side / align', type: "'top'|'bottom'|'left'|'right' / 'start'|'center'|'end'", description: 'Panel placement.' },
    { name: 'maxHeight', type: 'string', description: 'Scrollable list height.' },
    { name: 'disabled', type: 'boolean', description: 'Disables the trigger.' },
    { name: 'tokens', type: 'MaskedNotificationCenterTokens', description: 'bg, fg, muted, border, accent, unreadBg, radius.' }
  ],
  'masked-description-list': [
    { name: 'items', type: 'DescriptionListItem[]', required: true, description: '{ term (dt), description (dd) }.' },
    { name: 'layout', type: "'stacked' | 'inline'", description: 'dt above dd, or dt | dd on the same row.' },
    { name: 'termWidth', type: 'string', description: "Term column width in 'inline' layout (e.g. '12rem', '30%')." },
    { name: 'divided', type: 'boolean', description: 'Show dividers between items.' },
    { name: 'tokens', type: 'Record<string, string>', description: 'Overrides for --mc-dl-* tokens.' }
  ],
  'masked-stepper': [
    { name: 'steps', type: 'StepItem[]', required: true, description: '{ id?, label, description? }.' },
    { name: 'current', type: 'number', required: true, description: 'Current step index (0-based); earlier steps count as complete.' },
    { name: 'variant', type: "'horizontal' | 'vertical' | 'dots' | 'progress'", default: "'horizontal'", description: 'Layout.' },
    { name: 'onStepClick', type: '(index: number) => void', description: 'Makes reached steps clickable; without it the stepper is informational.' },
    { name: 'label', type: 'string', description: 'Accessible list label (localized default).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Palette for completed/current steps.' },
    { name: 'tokens', type: 'StepperTokenOverrides', description: 'Granular --mc-stepper-* overrides.' }
  ],
  'masked-div': [
    {
      name: 'variant',
      type: "'plain' | 'card' | 'outlined' | 'glass'",
      default: "'plain'",
      description: 'Visual style; plain = neutral box, no paint.'
    },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Rendered element (polymorphic).' },
    {
      name: 'direction',
      type: "'row' | 'column'",
      description: 'Enables flex in this direction. Without it, Div is a neutral block — for semantic gap flow use MaskedStack.'
    },
    { name: 'align / justify / wrap', type: 'CSSProperties', description: 'Flex alignment (align-items, justify-content, flex-wrap).' },
    { name: 'gap', type: 'SpacingKey | number | string', description: 'Flex gap: theme.spacing key (2xs..5xl), px number or CSS value.' },
    { name: 'padding', type: 'SpacingKey | number | string', description: 'Inner padding: theme.spacing key, px number or CSS value.' },
    { name: 'fullWidth', type: 'boolean', description: 'Takes 100% of parent width.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key — derives --mc-div-* tokens.' },
    { name: 'tokens', type: 'DivTokenOverrides', description: 'Granular --mc-div-* overrides. Precedence: tokens > props > colorTheme > default.' }
  ],
  'masked-stack': [
    {
      name: 'variant',
      type: "'column' | 'row' | 'inline' | 'spread'",
      default: "'column'",
      description: 'Flow preset (spread = row with space-between).'
    },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Rendered element (polymorphic).' },
    { name: 'direction', type: "'row' | 'column'", description: 'Overrides the direction implied by variant.' },
    {
      name: 'gap',
      type: 'SpacingKey | number | string',
      default: "'md'",
      description: 'Gap between items: theme.spacing key, px number or CSS value.'
    },
    { name: 'align / justify', type: 'CSSProperties', description: 'Flex alignment.' },
    { name: 'wrap', type: 'boolean', description: 'Allow items to wrap.' },
    { name: 'divider', type: 'boolean | ReactNode', description: 'true = theme line between items; ReactNode = custom separator.' },
    { name: 'fullWidth', type: 'boolean', description: 'Takes 100% of parent width.' },
    { name: 'tokens', type: 'StackTokenOverrides', description: 'Granular --mc-stack-* overrides (gap, divider).' }
  ],
  'masked-grid': [
    { name: 'variant', type: "'equal' | 'auto' | 'feature' | 'sidebar'", default: "'equal'", description: 'Grid engine.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Rendered element (polymorphic).' },
    {
      name: 'cols',
      type: 'number | Partial<Record<GridBreakpoint, number>>',
      default: '3',
      description: '(equal) Columns — fixed number is responsive by default (tablet min(n,2), mobile 1) or per-breakpoint map.'
    },
    { name: 'minChildWidth', type: 'string', default: "'240px'", description: '(auto) Minimum child width for auto-fill.' },
    { name: 'sidebarWidth', type: 'string', default: "'240px'", description: '(sidebar) Sidebar column width; collapses on tablet.' },
    { name: 'gap', type: 'SpacingKey | number | string', description: 'Cell gap: theme.spacing key, px number or CSS value.' },
    { name: 'tokens', type: 'GridTokenOverrides', description: 'Granular --mc-grid-* overrides.' }
  ],
  'masked-container': [
    { name: 'variant', type: "'narrow' | 'default' | 'wide' | 'full'", default: "'default'", description: 'Max width of the content.' },
    { name: 'as', type: 'ElementType', default: "'div'", description: 'Rendered element (polymorphic).' },
    { name: 'centered', type: 'boolean', default: 'true', description: 'Centers horizontally (margin-inline: auto).' },
    { name: 'paddingX', type: 'SpacingKey | number | string', description: 'Lateral gutter; responsive default (lg / md on mobile).' },
    { name: 'paddingY', type: 'SpacingKey | number | string', default: '0', description: 'Vertical padding.' },
    { name: 'tokens', type: 'ContainerTokenOverrides', description: 'Granular --mc-container-* overrides.' }
  ],
  'masked-section': [
    { name: 'variant', type: "'plain' | 'tinted' | 'bordered' | 'gradient'", default: "'plain'", description: 'Section appearance.' },
    { name: 'as', type: 'ElementType', default: "'section'", description: 'Rendered element (polymorphic).' },
    { name: 'id', type: 'string', description: 'Anchor id; with title, labels the section via aria-labelledby.' },
    { name: 'title', type: 'ReactNode', description: 'Section title (rendered as h2 by default).' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '2', description: 'Heading level of the title.' },
    { name: 'description', type: 'ReactNode', description: 'Text under the title.' },
    { name: 'align', type: "'left' | 'center'", default: "'left'", description: 'Header alignment (title/description/actions).' },
    { name: 'actions', type: 'ReactNode', description: 'Action slot beside the header (buttons, links).' },
    { name: 'contained', type: 'boolean', default: 'true', description: 'Constrains content to page width, centered.' },
    { name: 'paddingY', type: 'SpacingKey | number | string', default: "'3xl' ('2xl' mobile)", description: 'Vertical padding.' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key (tinted/bordered/gradient).' },
    { name: 'tokens', type: 'SectionTokenOverrides', description: 'Granular --mc-section-* overrides.' }
  ],
  'masked-divider': [
    { name: 'variant', type: "'horizontal' | 'vertical' | 'labeled'", default: "'horizontal'", description: 'Orientation/shape.' },
    { name: 'label', type: 'ReactNode', description: '(labeled) Text/node centered between the lines.' },
    {
      name: 'decorative',
      type: 'boolean',
      default: 'true',
      description: 'true = aria-hidden; false = semantic role="separator" with aria-orientation.'
    },
    { name: 'spacing', type: 'SpacingKey | number | string', description: 'Margin around: theme.spacing key, px number or CSS value.' },
    { name: 'thickness', type: 'string', default: "'1px'", description: 'Line thickness (CSS).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key — paints the line (default: theme border).' },
    { name: 'tokens', type: 'DividerTokenOverrides', description: 'Granular --mc-divider-* overrides.' }
  ],
  'masked-hero': [
    { name: 'variant', type: "'centered' | 'split' | 'gradient' | 'minimal'", default: "'centered'", description: 'Hero layout.' },
    { name: 'as', type: 'ElementType', default: "'section'", description: 'Rendered element (polymorphic).' },
    { name: 'eyebrow', type: 'ReactNode', description: 'Short text above the title (category, announcement).' },
    { name: 'title', type: 'ReactNode', required: true, description: 'Main title.' },
    { name: 'headingLevel', type: '1 | 2', default: '1', description: 'Heading level of the title.' },
    { name: 'description', type: 'ReactNode', description: 'Text under the title.' },
    { name: 'actions', type: 'ReactNode', description: 'CTA buttons slot (e.g. MaskedButton).' },
    { name: 'media', type: 'ReactNode', description: "Media slot (image, video, mockup). Beside text in 'split', below otherwise." },
    { name: 'mediaPosition', type: "'start' | 'end'", default: "'end'", description: "Media side in 'split' variant." },
    { name: 'colorTheme', type: 'ColorThemeName', description: "Registered palette key (eyebrow color; background in 'gradient')." },
    { name: 'tokens', type: 'HeroTokenOverrides', description: 'Granular --mc-hero-* overrides.' },
    { name: 'children', type: 'ReactNode', description: 'Extra content below (stats, logos).' }
  ],
  'masked-features': [
    { name: 'variant', type: "'grid' | 'split' | 'spotlight' | 'timeline'", default: "'grid'", description: 'Feature list layout.' },
    { name: 'items', type: 'FeatureItem[]', required: true, description: '{ id?, icon?, title, description? } — icon is decorative (aria-hidden).' },
    { name: 'cols', type: '2 | 3 | 4', default: '3', description: 'Grid columns on desktop (2 tablet, 1 mobile).' },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'FeaturesTokenOverrides', description: 'Granular --mc-features-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, align, actions, paddingY, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-stats': [
    { name: 'variant', type: "'row' | 'grid' | 'highlight'", default: "'row'", description: 'Stats layout.' },
    { name: 'items', type: 'StatItem[]', required: true, description: "{ id?, value, label, trend?: { value, direction: 'up'|'down'|'flat' } }." },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'StatsTokenOverrides', description: 'Granular --mc-stats-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-cta': [
    { name: 'variant', type: "'banner' | 'gradient' | 'split'", default: "'banner'", description: 'CTA layout.' },
    { name: 'as', type: 'ElementType', default: "'section'", description: 'Rendered element (polymorphic).' },
    { name: 'title', type: 'ReactNode', required: true, description: 'CTA title.' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '2', description: 'Heading level of the title.' },
    { name: 'description', type: 'ReactNode', description: 'Text under the title.' },
    { name: 'actions', type: 'ReactNode', description: 'Buttons slot (e.g. MaskedButton).' },
    {
      name: 'actionsLayout',
      type: "'row' | 'column' | 'grid'",
      default: "'row'",
      description: "Actions arrangement ('grid' = auto-fit, useful for 3+ buttons)."
    },
    {
      name: 'actionsAlign',
      type: "'start' | 'center' | 'end' | 'stretch'",
      default: "'center'",
      description: 'Actions alignment; stretch makes buttons full-width.'
    },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key — paints background with contrast text.' },
    { name: 'tokens', type: 'CTATokenOverrides', description: 'Granular --mc-cta-* overrides.' }
  ],
  'masked-logo-cloud': [
    { name: 'variant', type: "'row' | 'grid' | 'marquee'", default: "'row'", description: 'Logo cloud layout.' },
    {
      name: 'logos',
      type: 'ReactNode[]',
      required: true,
      description: 'Logos (usually <img alt="Company" />) — alt is the accessible name of each logo.'
    },
    { name: 'speed', type: 'number', default: '30', description: "Seconds per full loop in 'marquee' variant." },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'LogoCloudTokenOverrides', description: 'Granular --mc-logo-cloud-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-testimonials': [
    { name: 'variant', type: "'grid' | 'carousel' | 'spotlight'", default: "'grid'", description: 'Testimonials layout.' },
    { name: 'items', type: 'TestimonialItem[]', required: true, description: '{ id?, quote, author, role?, avatar? }.' },
    { name: 'carouselLabel', type: 'string', description: "Accessible label of the scrollable region in 'carousel' (localized default)." },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'TestimonialsTokenOverrides', description: 'Granular --mc-testimonials-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-faq': [
    { name: 'variant', type: "'list' | 'two-columns' | 'boxed'", default: "'list'", description: 'FAQ layout.' },
    { name: 'items', type: 'FAQItem[]', required: true, description: '{ id?, question, answer }.' },
    { name: 'multiple', type: 'boolean', default: 'true', description: 'Allow several answers open at once.' },
    { name: 'defaultOpen', type: 'number | number[]', description: 'Initially open index(es).' },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'FAQTokenOverrides', description: 'Granular --mc-faq-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-pricing': [
    { name: 'variant', type: "'cards' | 'table'", default: "'cards'", description: "Plans layout ('table' unions all features into rows)." },
    {
      name: 'plans',
      type: 'PricingPlan[]',
      required: true,
      description: '{ id, name, price (string or { monthly, yearly }), period?, description?, features, cta?: { label, href }, badge? }.'
    },
    {
      name: 'billing / defaultBilling / onBillingChange',
      type: "'monthly'|'yearly' / same / fn",
      description: 'Billing period (controlled or uncontrolled).'
    },
    { name: 'showBillingToggle', type: 'boolean', description: 'Show monthly/yearly toggle (default: only when a plan has per-period pricing).' },
    { name: 'yearlyBadge', type: 'string', description: 'Badge on the "Yearly" button (e.g. "-20%").' },
    { name: 'highlight', type: 'string', description: 'id of the highlighted plan.' },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'PricingTokenOverrides', description: 'Granular --mc-pricing-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-newsletter': [
    { name: 'variant', type: "'inline' | 'card' | 'band'", default: "'card'", description: 'Newsletter block appearance.' },
    { name: 'as', type: 'ElementType', default: "'section'", description: 'Rendered element (polymorphic).' },
    { name: 'title', type: 'ReactNode', description: 'Block title.' },
    { name: 'headingLevel', type: '2 | 3 | 4', default: '2', description: 'Heading level of the title.' },
    { name: 'description', type: 'ReactNode', description: 'Text under the title.' },
    {
      name: 'onSubmit',
      type: '(email: string) => void | Promise<void>',
      required: true,
      description: 'Called with the valid email; rejection shows the error message.'
    },
    { name: 'placeholder', type: 'string', default: "'seu@email.com'", description: 'Input placeholder.' },
    { name: 'inputLabel', type: 'string', description: 'Accessible input label, visually hidden (localized default).' },
    { name: 'buttonLabel / successMessage / errorMessage', type: 'string', description: 'Button text and feedback messages (localized defaults).' },
    { name: 'colorTheme', type: 'ColorThemeName', description: "Registered palette key (card highlight; 'band' background)." },
    { name: 'tokens', type: 'NewsletterTokenOverrides', description: 'Granular --mc-newsletter-* overrides.' }
  ],
  'masked-team': [
    { name: 'variant', type: "'grid' | 'list' | 'cards'", default: "'grid'", description: 'Team layout.' },
    {
      name: 'members',
      type: 'TeamMember[]',
      required: true,
      description: '{ id?, name, role?, bio?, avatar? (URL — falls back to initials), links?: { label, href }[] }.'
    },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'TeamTokenOverrides', description: 'Granular --mc-team-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-contact': [
    { name: 'variant', type: "'split' | 'card' | 'minimal'", default: "'card'", description: 'Contact block layout.' },
    {
      name: 'onSubmit',
      type: '(values: ContactValues) => void | Promise<void>',
      required: true,
      description: 'Called with { name, email, message }; rejection shows the error message.'
    },
    { name: 'info', type: 'ReactNode', description: "Contact info beside the form in 'split' (address, phone, hours)." },
    { name: 'labels', type: 'ContactLabels', description: 'Field and button texts: Partial<{ name, email, message, submit }> (localized defaults).' },
    { name: 'successMessage / errorMessage', type: 'string', description: 'Feedback messages (localized defaults).' },
    { name: 'sectionVariant', type: 'SectionVariant', default: "'plain'", description: 'Appearance of the wrapping section.' },
    { name: 'sectionTokens', type: 'SectionTokenOverrides', description: 'Overrides for --mc-section-* tokens.' },
    { name: 'tokens', type: 'ContactTokenOverrides', description: 'Granular --mc-contact-* overrides.' },
    {
      name: '…section props',
      type: 'MaskedSectionProps',
      description: 'Inherits id, title, description, headingLevel, colorTheme, as from MaskedSection.'
    }
  ],
  'masked-header': [
    { name: 'variant', type: "'static' | 'sticky' | 'transparent' | 'blur'", default: "'static'", description: 'Behavior/appearance.' },
    { name: 'as', type: 'ElementType', default: "'header'", description: 'Rendered element (polymorphic).' },
    { name: 'brand', type: 'ReactNode', description: 'Logo/brand (left). Wrap in a link to navigate home.' },
    { name: 'links', type: 'HeaderLink[]', description: '{ label, href, active? } — active sets aria-current="page".' },
    { name: 'actions', type: 'ReactNode', description: 'Action slot (login, theme, CTA); moves inside the mobile menu.' },
    { name: 'search', type: 'ReactNode', description: 'Search slot — desktop: between nav and actions; mobile: inside the menu.' },
    { name: 'searchRow', type: 'boolean', default: 'false', description: 'Renders search on a second full-width row below the bar.' },
    { name: 'mobileActions', type: 'ReactNode', description: 'Actions shown only inside the mobile menu (replaces actions there).' },
    {
      name: 'menuBreakpoint',
      type: "'mobile' | 'tablet' | 'desktop'",
      default: "'tablet'",
      description: 'Below this breakpoint the nav becomes a mobile menu.'
    },
    { name: 'navLabel', type: 'string', description: 'Accessible nav label (localized default).' },
    { name: 'navAlign', type: "'start' | 'center'", default: "'start'", description: 'Desktop nav alignment.' },
    {
      name: 'width',
      type: "'narrow' | 'default' | 'wide' | 'full'",
      default: "'default'",
      description: 'Content width, aligned with MaskedContainer.'
    },
    { name: 'contained', type: 'boolean', description: '@deprecated — use width. contained={false} ≡ width="full".' },
    { name: 'colorTheme', type: 'ColorThemeName', description: 'Registered palette key — paints background (and mobile menu).' }
  ]
}
