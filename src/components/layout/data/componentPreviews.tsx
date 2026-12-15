'use client'

import { useState, type ComponentType } from 'react'
import { toast } from '@/components/ui/MaskedToaster'
import { FormDemo } from '@/components/layout/demos/FormDemo'
import { DashboardDemo } from '@/components/layout/demos/DashboardDemo'
import { MaskedAnimation } from '@/styles/MaskedAnimations'
import { MaskedAccordion } from '@/components/ui/MaskedAccordion/MaskedAccordion'
import { MaskedAlert } from '@/components/ui/MaskedAlert/MaskedAlert'
import { MaskedAvatar } from '@/components/ui/MaskedAvatar/MaskedAvatar'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedBreadcrumb } from '@/components/ui/MaskedBreadcrumb/MaskedBreadcrumb'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'
import { MaskedCombobox } from '@/components/ui/MaskedCombobox/MaskedCombobox'
import { MaskedContact } from '@/components/ui/MaskedContact/MaskedContact'
import { MaskedContainer } from '@/components/ui/MaskedContainer/MaskedContainer'
import { MaskedCTA } from '@/components/ui/MaskedCTA/MaskedCTA'
import { MaskedDatePicker } from '@/components/ui/MaskedDatePicker/MaskedDatePicker'
import { MaskedDescriptionList } from '@/components/ui/MaskedDescriptionList/MaskedDescriptionList'
import { MaskedDivider } from '@/components/ui/MaskedDivider/MaskedDivider'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedDrawer } from '@/components/ui/MaskedDrawer/MaskedDrawer'
import { MaskedDropdownMenu } from '@/components/ui/MaskedDropdownMenu/MaskedDropdownMenu'
import { MaskedEmptyState } from '@/components/ui/MaskedEmptyState/MaskedEmptyState'
import { MaskedFAQ } from '@/components/ui/MaskedFAQ/MaskedFAQ'
import { MaskedFeatures } from '@/components/ui/MaskedFeatures/MaskedFeatures'
import { MaskedFooter } from '@/components/ui/MaskedFooter/MaskedFooter'
import { MaskedGrid } from '@/components/ui/MaskedGrid/MaskedGrid'
import { MaskedHeader } from '@/components/ui/MaskedHeader/MaskedHeader'
import { MaskedHero } from '@/components/ui/MaskedHero/MaskedHero'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedLink } from '@/components/ui/MaskedLink/MaskedLink'
import { MaskedLogoCloud } from '@/components/ui/MaskedLogoCloud/MaskedLogoCloud'
import { MaskedModal } from '@/components/ui/MaskedModal/MaskedModal'
import { MaskedNewsletter } from '@/components/ui/MaskedNewsletter/MaskedNewsletter'
import { MaskedNotificationCenter } from '@/components/ui/MaskedNotificationCenter/MaskedNotificationCenter'
import { MaskedOtpInput } from '@/components/ui/MaskedOtpInput/MaskedOtpInput'
import { MaskedPageHeader } from '@/components/ui/MaskedPageHeader/MaskedPageHeader'
import { MaskedPagination } from '@/components/ui/MaskedPagination/MaskedPagination'
import { MaskedPopover } from '@/components/ui/MaskedPopover/MaskedPopover'
import { MaskedPopup } from '@/components/ui/MaskedPopup/MaskedPopup'
import { MaskedPricing } from '@/components/ui/MaskedPricing/MaskedPricing'
import { MaskedProgress } from '@/components/ui/MaskedProgress/MaskedProgress'
import { MaskedRating } from '@/components/ui/MaskedRating/MaskedRating'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedSelect } from '@/components/ui/MaskedSelect/MaskedSelect'
import { MaskedShell } from '@/components/ui/MaskedShell/MaskedShell'
import { MaskedSkeleton } from '@/components/ui/MaskedSkeleton/MaskedSkeleton'
import { MaskedSlider } from '@/components/ui/MaskedSlider/MaskedSlider'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedStats } from '@/components/ui/MaskedStats/MaskedStats'
import { MaskedStepper } from '@/components/ui/MaskedStepper/MaskedStepper'
import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'
import { MaskedTabs } from '@/components/ui/MaskedTabs/MaskedTabs'
import { MaskedTeam } from '@/components/ui/MaskedTeam/MaskedTeam'
import { MaskedTestimonials } from '@/components/ui/MaskedTestimonials/MaskedTestimonials'
import { MaskedTooltip } from '@/components/ui/MaskedTooltip/MaskedTooltip'
import { MaskedUserMenu } from '@/components/ui/MaskedUserMenu/MaskedUserMenu'
import { MaskedImage } from '@/components/ui/MaskedImage/MaskedImage'

const ButtonsPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap align="center">
    <MaskedButton variant="default" onClick={() => toast('Default clicked')}>
      Default
    </MaskedButton>
    <MaskedButton variant="outline" onClick={() => toast('Outline clicked')}>
      Outline
    </MaskedButton>
    <MaskedButton variant="gradient" onClick={() => toast('Gradient clicked')}>
      Gradient
    </MaskedButton>
    <MaskedButton variant="neon" onClick={() => toast('Neon clicked')}>
      Neon
    </MaskedButton>
  </MaskedStack>
)

const BadgePreview: ComponentType = () => (
  <MaskedStack direction="row" gap="sm" wrap align="center">
    <MaskedBadge>Stable</MaskedBadge>
    <MaskedBadge colorTheme="accent">New</MaskedBadge>
  </MaskedStack>
)

const SkeletonPreview: ComponentType = () => (
  <MaskedStack gap="sm" fullWidth>
    <MaskedSkeleton circle width={48} height={48} />
    <MaskedSkeleton height={14} width="70%" />
    <MaskedSkeleton height={14} width="45%" />
  </MaskedStack>
)

const InputPreview: ComponentType = () => (
  <MaskedStack gap="md" style={{ maxWidth: 320 }}>
    <MaskedInput variant="default" label="Name" placeholder="Ada Lovelace" />
    <MaskedInput variant="password" label="Password" />
  </MaskedStack>
)

function LinkPreview() {
  return (
    <MaskedStack direction="column" gap="sm">
      <MaskedLink href="/docs">Internal link</MaskedLink>
      <MaskedLink href="https://github.com/RNT13/masked-components-cli" external>
        External link
      </MaskedLink>
      <MaskedLink href="/docs" variant="muted" underline="always">
        Muted with permanent underline
      </MaskedLink>
      <MaskedLink href="/docs" disabled>
        Disabled link
      </MaskedLink>
    </MaskedStack>
  )
}

function ImagePreview() {
  return (
    <MaskedStack direction="row" gap="md" wrap>
      <MaskedImage
        src="https://picsum.photos/seed/masked/320/200"
        alt="Random demo image"
        width={320}
        height={200}
        radius="md"
      />
      <MaskedImage
        src="https://invalid.example/broken.png"
        alt="Fallback demo"
        width={320}
        height={200}
        radius="md"
        fallback={<MaskedEmptyState title="Image unavailable" variant='compact' />}
      />
    </MaskedStack>
  )
}

const ToasterPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap>
    <MaskedButton variant="outline" onClick={() => toast.success('Success toast')}>
      Success
    </MaskedButton>
    <MaskedButton variant="outline" onClick={() => toast.error('Error toast')}>
      Error
    </MaskedButton>
    <MaskedButton variant="outline" onClick={() => toast.info('Info toast')}>
      Info
    </MaskedButton>
  </MaskedStack>
)

const CardsPreview: ComponentType = () => (
  <MaskedCards
    $variant="metric"
    label="Monthly revenue"
    value="$12,480"
    trend="up"
    trendValue="+18%"
    style={{ maxWidth: 280 }}
  />
)

const ModalPreview: ComponentType = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <MaskedButton variant="outline" onClick={() => setOpen(true)}>
        Open modal
      </MaskedButton>
      <MaskedModal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm action"
        description="This is a MaskedModal dialog."
        footer={
          <MaskedButton variant="default" onClick={() => setOpen(false)}>
            Got it
          </MaskedButton>
        }
      >
        Modal content goes here — forms, text or any node.
      </MaskedModal>
    </>
  )
}

const TabsPreview: ComponentType = () => (
  <MaskedTabs
    items={[
      { id: 'account', label: 'Account', content: 'Account settings panel.' },
      { id: 'billing', label: 'Billing', content: 'Billing panel.' },
      { id: 'team', label: 'Team', content: 'Team panel.' }
    ]}
  />
)

type Row = { id: string; name: string; role: string }
const TABLE_ROWS: Row[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Engineer' },
  { id: '2', name: 'Alan Turing', role: 'Researcher' },
  { id: '3', name: 'Grace Hopper', role: 'Admiral' }
]

const TablePreview: ComponentType = () => (
  <MaskedTable<Row>
    columns={[
      { key: 'name', header: 'Name', sortable: true },
      { key: 'role', header: 'Role' }
    ]}
    data={TABLE_ROWS}
    rowKey="id"
    caption="Team members"
  />
)

const AccordionPreview: ComponentType = () => (
  <MaskedAccordion
    items={[
      { id: 'a', title: 'What is Masked Components?', content: 'A copy-in React component library.' },
      { id: 'b', title: 'Does it need a runtime?', content: 'No — components are copied into your project.' }
    ]}
  />
)

const AlertPreview: ComponentType = () => (
  <MaskedStack gap="sm" fullWidth>
    <MaskedAlert tone="success" title="Deployed">
      Your changes are live.
    </MaskedAlert>
    <MaskedAlert tone="warning" variant="outline">
      This action cannot be undone.
    </MaskedAlert>
  </MaskedStack>
)

const ProgressPreview: ComponentType = () => (
  <MaskedStack gap="md" fullWidth style={{ maxWidth: 320 }}>
    <MaskedProgress value={64} label="Upload" showValue />
    <MaskedProgress variant="circle" value={80} showValue />
  </MaskedStack>
)

const AvatarPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" align="center">
    <MaskedAvatar name="Ada Lovelace" status="online" />
    <MaskedAvatar name="Alan Turing" size="lg" />
    <MaskedAvatar name="Grace Hopper" variant="rounded" />
  </MaskedStack>
)

const RatingPreview: ComponentType = () => (
  <MaskedStack gap="md">
    <MaskedRating defaultValue={4} label="Rating" />
    <MaskedRating variant="hearts" defaultValue={3} readOnly />
  </MaskedStack>
)

const SliderPreview: ComponentType = () => (
  <MaskedSlider
    label="Volume"
    defaultValue={40}
    showValue
    formatValue={(v) => `${v}%`}
    style={{ maxWidth: 320 }}
  />
)

const SELECT_OPTIONS = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' }
]

const SelectPreview: ComponentType = () => (
  <MaskedSelect
    options={SELECT_OPTIONS}
    placeholder="Pick a framework"
    label="Framework"
    style={{ maxWidth: 320 }}
  />
)

const ComboboxPreview: ComponentType = () => (
  <MaskedCombobox
    options={[
      { value: 'masked-button', label: 'masked-button', keywords: ['btn'] },
      { value: 'masked-table', label: 'masked-table', keywords: ['grid', 'data'] },
      { value: 'masked-modal', label: 'masked-modal', keywords: ['dialog'] }
    ]}
    placeholder="Search components…"
    clearable
    style={{ maxWidth: 320 }}
  />
)

const DatePickerPreview: ComponentType = () => (
  <MaskedDatePicker label="Due date" clearable style={{ maxWidth: 320 }} />
)

const OtpPreview: ComponentType = () => (
  <MaskedOtpInput length={6} onComplete={(v) => toast.success(`Code: ${v}`)} />
)

const PaginationPreview: ComponentType = () => (
  <MaskedPagination pageCount={8} defaultPage={3} />
)

const HeroPreview: ComponentType = () => (
  <MaskedHero
    variant="centered"
    eyebrow="Open source"
    title="Components you own"
    description="Installed into your project by a CLI — themes, tokens and variants included."
    actions={
      <MaskedStack direction="row" gap="sm" wrap>
        <MaskedButton variant="gradient" size="sm" onClick={() => toast('Get started')}>
          Get Started
        </MaskedButton>
        <MaskedButton variant="outline" size="sm" onClick={() => toast('Docs')}>
          Docs
        </MaskedButton>
      </MaskedStack>
    }
  />
)

const FeaturesPreview: ComponentType = () => (
  <MaskedFeatures
    variant="grid"
    cols={3}
    items={[
      { title: 'Copy into your project', description: 'You own the source.' },
      { title: 'Theme engine', description: 'Tokens and palettes built in.' },
      { title: 'Accessible', description: 'WAI-ARIA patterns by default.' }
    ]}
  />
)

const StatsPreview: ComponentType = () => (
  <MaskedStats
    items={[
      { value: '55+', label: 'Components' },
      { value: '17', label: 'Hooks' },
      { value: '0', label: 'Runtime deps' }
    ]}
  />
)

const CtaPreview: ComponentType = () => (
  <MaskedCTA
    variant="banner"
    title="Ready to ship?"
    description="Install only what you need."
    actions={
      <MaskedButton variant="default" size="sm" onClick={() => toast('CTA clicked')}>
        Start now
      </MaskedButton>
    }
  />
)

const LogoCloudPreview: ComponentType = () => (
  <MaskedLogoCloud
    variant="row"
    logos={['Acme', 'Globex', 'Initech', 'Umbrella']}
  />
)

const TestimonialsPreview: ComponentType = () => (
  <MaskedTestimonials
    variant="grid"
    items={[
      { quote: 'The CLI workflow is fantastic.', author: 'Ada Lovelace', role: 'Engineer' },
      { quote: 'Owning the source changed everything.', author: 'Alan Turing', role: 'CTO' }
    ]}
  />
)

const FaqPreview: ComponentType = () => (
  <MaskedFAQ
    items={[
      { question: 'Is it a dependency?', answer: 'No — the CLI copies the source into your project.' },
      { question: 'Can I theme it?', answer: 'Yes — tokens, palettes and per-component overrides.' },
      { question: 'Does it work with Next.js?', answer: 'Yes — App Router and Pages Router.' }
    ]}
  />
)

const PricingPreview: ComponentType = () => (
  <MaskedPricing
    plans={[
      {
        id: 'starter',
        name: 'Starter',
        price: '0',
        features: ['Core components', 'Community support'],
        cta: { label: 'Start free', href: '#' }
      },
      {
        id: 'pro',
        name: 'Pro',
        price: '29',
        features: ['All components', 'Theme engine', 'Priority support'],
        cta: { label: 'Go Pro', href: '#' }
      }
    ]}
  />
)

const NewsletterPreview: ComponentType = () => (
  <MaskedNewsletter
    title="Stay in the loop"
    description="Release notes and new components."
    onSubmit={(email) => {
      toast.success(`Subscribed: ${email}`)
    }}
  />
)

const TeamPreview: ComponentType = () => (
  <MaskedTeam
    variant="grid"
    members={[
      { name: 'Ada Lovelace', role: 'Engineer' },
      { name: 'Alan Turing', role: 'Researcher' },
      { name: 'Grace Hopper', role: 'Admiral' }
    ]}
  />
)

const ContactPreview: ComponentType = () => (
  <MaskedContact
    variant="card"
    title="Talk to us"
    onSubmit={(values) => {
      toast.success(`Message from ${values.name}`)
    }}
  />
)

const DivPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap>
    <MaskedDiv variant="card" padding="lg">card</MaskedDiv>
    <MaskedDiv variant="outlined" padding="lg">outlined</MaskedDiv>
    <MaskedDiv variant="glass" padding="lg">glass</MaskedDiv>
  </MaskedStack>
)

const StackPreview: ComponentType = () => (
  <MaskedStack gap="md" divider fullWidth>
    <span>First item</span>
    <span>Second item</span>
    <span>Third item</span>
  </MaskedStack>
)

const GridPreview: ComponentType = () => (
  <MaskedGrid cols={3} gap="md">
    <MaskedDiv variant="outlined" padding="md">1</MaskedDiv>
    <MaskedDiv variant="outlined" padding="md">2</MaskedDiv>
    <MaskedDiv variant="outlined" padding="md">3</MaskedDiv>
    <MaskedDiv variant="outlined" padding="md">4</MaskedDiv>
    <MaskedDiv variant="outlined" padding="md">5</MaskedDiv>
    <MaskedDiv variant="outlined" padding="md">6</MaskedDiv>
  </MaskedGrid>
)

const ContainerPreview: ComponentType = () => (
  <MaskedContainer>
    <MaskedDiv variant="outlined" padding="lg" fullWidth>
      Centered content constrained to the md container width.
    </MaskedDiv>
  </MaskedContainer>
)

const SectionPreview: ComponentType = () => (
  <MaskedSection
    title="Section title"
    description="Sections carry heading, description and an actions slot."
    actions={<MaskedButton variant="outline" size="sm" onClick={() => toast('Action')}>Action</MaskedButton>}
  >
    <MaskedDiv variant="outlined" padding="lg" fullWidth>Section content</MaskedDiv>
  </MaskedSection>
)

const DividerPreview: ComponentType = () => (
  <MaskedStack gap="md" fullWidth>
    <span>Above</span>
    <MaskedDivider label="or" />
    <span>Below</span>
  </MaskedStack>
)

const HeaderPreview: ComponentType = () => (
  <MaskedHeader
    variant="static"
    brand={<strong>Acme</strong>}
    actions={
      <>
        <MaskedStack direction="row" gap="md">
          <MaskedLink href="#docs">Docs</MaskedLink>
          <MaskedLink href="#blog">Blog</MaskedLink>
        </MaskedStack>
        <MaskedButton variant="default" size="sm" onClick={() => toast('Sign in')}>Sign in</MaskedButton>
      </>
    }
  />
)

const FooterPreview: ComponentType = () => (
  <MaskedFooter
    variant="columns"
    columns={[
      { title: 'Product', links: [{ label: 'Components', href: '#' }, { label: 'Pricing', href: '#' }] },
      { title: 'Company', links: [{ label: 'About', href: '#' }, { label: 'Contact', href: '#' }] }
    ]}
    copyright="© 2026 Acme"
  />
)

const PageHeaderPreview: ComponentType = () => (
  <MaskedPageHeader
    variant="banner"
    title="Dashboard"
    description="Overview of your workspace."
    actions={<MaskedButton variant="default" size="sm" onClick={() => toast('New')}>New</MaskedButton>}
  />
)

const ShellPreview: ComponentType = () => (
  <MaskedShell
    variant="site"
    header={
      <MaskedHeader
        variant="static"
        brand={<strong>Acme</strong>}
        actions={<MaskedLink href="#docs">Docs</MaskedLink>}
      />
    }
    footer={<MaskedFooter variant="simple" copyright="© 2026 Acme" />}
  >
    <MaskedDiv padding="lg" fullWidth>Page content inside MaskedShell.</MaskedDiv>
  </MaskedShell>
)

const TooltipPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap align="center">
    <MaskedTooltip content="Top tooltip" side="top">
      <MaskedButton variant="outline" size="sm">Top</MaskedButton>
    </MaskedTooltip>
    <MaskedTooltip content="Bottom tooltip" side="bottom">
      <MaskedButton variant="outline" size="sm">Bottom</MaskedButton>
    </MaskedTooltip>
  </MaskedStack>
)

const PopoverPreview: ComponentType = () => (
  <MaskedPopover
    side="bottom"
    content={
      <MaskedStack gap="sm">
        <strong>Popover content</strong>
        <span>Anchored interactive content.</span>
      </MaskedStack>
    }
  >
    <MaskedButton variant="outline" size="sm">
      Open popover
    </MaskedButton>
  </MaskedPopover>
)

const BreadcrumbPreview: ComponentType = () => (
  <MaskedBreadcrumb
    items={[
      { label: 'Home', href: '/' },
      { label: 'Docs', href: '/docs' },
      { label: 'Components' }
    ]}
  />
)

const DropdownMenuPreview: ComponentType = () => (
  <MaskedDropdownMenu
    trigger={<MaskedButton variant="outline" size="sm">Menu</MaskedButton>}
    items={[
      { id: 'profile', label: 'Profile', onSelect: () => toast('Profile') },
      { id: 'settings', label: 'Settings', onSelect: () => toast('Settings') },
      { id: 'sign-out', label: 'Sign out', onSelect: () => toast('Sign out') }
    ]}
  />
)

const UserMenuPreview: ComponentType = () => (
  <MaskedUserMenu
    name="Ada Lovelace"
    email="ada@example.com"
    items={[
      { id: 'account', label: 'Account', onSelect: () => toast('Account') },
      { id: 'sign-out', label: 'Sign out', onSelect: () => toast('Sign out') }
    ]}
  />
)

const NotificationCenterPreview: ComponentType = () => (
  <MaskedNotificationCenter
    notifications={[
      { id: '1', title: 'Deploy finished', description: 'Production build succeeded.', time: '2m ago' },
      { id: '2', title: 'New comment', description: 'On "Audit report".', time: '1h ago' }
    ]}
    onMarkAllRead={() => toast('All read')}
  />
)

const DescriptionListPreview: ComponentType = () => (
  <MaskedDescriptionList
    layout="inline"
    divided
    items={[
      { term: 'Package', description: 'masked-components' },
      { term: 'Install', description: 'npx masked-components <id>' },
      { term: 'Runtime deps', description: 'None' }
    ]}
  />
)

const EmptyStatePreview: ComponentType = () => (
  <MaskedEmptyState
    title="No results"
    description="Try adjusting your search or filters."
    action={<MaskedButton variant="outline" size="sm" onClick={() => toast('Reset')}>Reset filters</MaskedButton>}
  />
)

const StepperPreview: ComponentType = () => (
  <MaskedStepper
    steps={[
      { label: 'Account' },
      { label: 'Profile' },
      { label: 'Confirm' }
    ]}
    current={1}
    onStepClick={(i) => toast(`Step ${i + 1}`)}
  />
)

const DrawerPreview: ComponentType = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <MaskedButton variant="outline" size="sm" onClick={() => setOpen(true)}>
        Open drawer
      </MaskedButton>
      <MaskedDrawer isOpen={open} onClose={() => setOpen(false)} side="right" ariaLabel="Example drawer">
        <MaskedDiv padding="lg" fullWidth>
          <MaskedStack gap="md">
            <strong>Drawer panel</strong>
            <span>Slides from the edge with overlay and scroll lock.</span>
            <MaskedButton variant="ghost" size="sm" onClick={() => setOpen(false)}>Close</MaskedButton>
          </MaskedStack>
        </MaskedDiv>
      </MaskedDrawer>
    </>
  )
}

const PopupPreview: ComponentType = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <MaskedButton variant="outline" size="sm" onClick={() => setOpen(true)}>
        Open popup
      </MaskedButton>
      <MaskedPopup isOpen={open} onClose={() => setOpen(false)} ariaLabel="Example popup">
        <MaskedDiv padding="lg" fullWidth>
          <MaskedStack gap="md">
            <strong>Popup</strong>
            <span>Centered dialog — lighter than MaskedModal.</span>
            <MaskedButton variant="ghost" size="sm" onClick={() => setOpen(false)}>Close</MaskedButton>
          </MaskedStack>
        </MaskedDiv>
      </MaskedPopup>
    </>
  )
}

const AnimationsPreview: ComponentType = () => (
  <MaskedAnimation
    variant="revealFadeInUp"
    trigger="mount"
    stagger={0.1}
    target="children"
  >
    <MaskedStack direction="row" gap="md" wrap>
      <MaskedDiv variant="card" padding="lg">Reveal</MaskedDiv>
      <MaskedDiv variant="card" padding="lg">Staggered</MaskedDiv>
      <MaskedDiv variant="card" padding="lg">Children</MaskedDiv>
    </MaskedStack>
  </MaskedAnimation>
)

const ThemesPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" wrap align="center">
    <MaskedButton variant="default" size="sm" colorTheme="primary">
      primary
    </MaskedButton>
    <MaskedButton variant="default" size="sm" colorTheme="success">
      success
    </MaskedButton>
    <MaskedButton variant="default" size="sm" colorTheme="danger">
      danger
    </MaskedButton>
    <MaskedBadge variant="soft" colorTheme="warning">warning</MaskedBadge>
    <MaskedBadge variant="soft" colorTheme="info">info</MaskedBadge>
  </MaskedStack>
)

export const COMPONENT_PREVIEWS: Record<string, ComponentType> = {
  'masked-buttons': ButtonsPreview,
  'masked-badge': BadgePreview,
  'masked-animations': AnimationsPreview,
  'masked-themes': ThemesPreview,
  'masked-skeleton': SkeletonPreview,
  'masked-input': InputPreview,
  'masked-link': LinkPreview,
  'masked-image': ImagePreview,
  'masked-toaster': ToasterPreview,
  'masked-cards': CardsPreview,
  'masked-modal': ModalPreview,
  'masked-tabs': TabsPreview,
  'masked-table': TablePreview,
  'masked-accordion': AccordionPreview,
  'masked-alert': AlertPreview,
  'masked-progress': ProgressPreview,
  'masked-avatar': AvatarPreview,
  'masked-rating': RatingPreview,
  'masked-slider': SliderPreview,
  'masked-select': SelectPreview,
  'masked-combobox': ComboboxPreview,
  'masked-date-picker': DatePickerPreview,
  'masked-otp-input': OtpPreview,
  'masked-pagination': PaginationPreview,
  'masked-hero': HeroPreview,
  'masked-features': FeaturesPreview,
  'masked-stats': StatsPreview,
  'masked-cta': CtaPreview,
  'masked-logo-cloud': LogoCloudPreview,
  'masked-testimonials': TestimonialsPreview,
  'masked-faq': FaqPreview,
  'masked-pricing': PricingPreview,
  'masked-newsletter': NewsletterPreview,
  'masked-team': TeamPreview,
  'masked-contact': ContactPreview,
  'masked-div': DivPreview,
  'masked-stack': StackPreview,
  'masked-grid': GridPreview,
  'masked-container': ContainerPreview,
  'masked-section': SectionPreview,
  'masked-divider': DividerPreview,
  'masked-header': HeaderPreview,
  'masked-footer': FooterPreview,
  'masked-page-header': PageHeaderPreview,
  'masked-shell': ShellPreview,
  'masked-tooltip': TooltipPreview,
  'masked-popover': PopoverPreview,
  'masked-breadcrumb': BreadcrumbPreview,
  'masked-dropdown-menu': DropdownMenuPreview,
  'masked-user-menu': UserMenuPreview,
  'masked-notification-center': NotificationCenterPreview,
  'masked-description-list': DescriptionListPreview,
  'masked-empty-state': EmptyStatePreview,
  'masked-stepper': StepperPreview,
  'masked-drawer': DrawerPreview,
  'masked-popup': PopupPreview,
  'masked-form': FormDemo,
  'masked-dashboard': DashboardDemo
}
