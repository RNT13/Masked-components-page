'use client'

import { useState, type ComponentType } from 'react'
import { toast } from '@/components/ui/MaskedToaster'
import { MaskedAccordion } from '@/components/ui/MaskedAccordion/MaskedAccordion'
import { MaskedAlert } from '@/components/ui/MaskedAlert/MaskedAlert'
import { MaskedAvatar } from '@/components/ui/MaskedAvatar/MaskedAvatar'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'
import { MaskedCombobox } from '@/components/ui/MaskedCombobox/MaskedCombobox'
import { MaskedDatePicker } from '@/components/ui/MaskedDatePicker/MaskedDatePicker'
import { MaskedDivider } from '@/components/ui/MaskedDivider/MaskedDivider'
import { MaskedEmptyState } from '@/components/ui/MaskedEmptyState/MaskedEmptyState'
import { MaskedFooter } from '@/components/ui/MaskedFooter/MaskedFooter'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedModal } from '@/components/ui/MaskedModal/MaskedModal'
import { MaskedOtpInput } from '@/components/ui/MaskedOtpInput/MaskedOtpInput'
import { MaskedPageHeader } from '@/components/ui/MaskedPageHeader/MaskedPageHeader'
import { MaskedPagination } from '@/components/ui/MaskedPagination/MaskedPagination'
import { MaskedProgress } from '@/components/ui/MaskedProgress/MaskedProgress'
import { MaskedRating } from '@/components/ui/MaskedRating/MaskedRating'
import { MaskedSelect } from '@/components/ui/MaskedSelect/MaskedSelect'
import { MaskedSkeleton } from '@/components/ui/MaskedSkeleton/MaskedSkeleton'
import { MaskedSlider } from '@/components/ui/MaskedSlider/MaskedSlider'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'
import { MaskedTabs } from '@/components/ui/MaskedTabs/MaskedTabs'
import { MaskedAnimation } from '@/styles/MaskedAnimations'
import { FaGithub, FaNpm, FaLinkedin } from 'react-icons/fa6'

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
  <MaskedStack gap="md" style={{ width: '100%', maxWidth: 320 }}>
    <MaskedProgress value={72} label="Profile completion" showValue />
    <MaskedProgress value={40} variant="linear" label="Uploading" showValue />
  </MaskedStack>
)

const AvatarPreview: ComponentType = () => (
  <MaskedStack direction="row" gap="md" align="center" wrap>
    <MaskedAvatar name="Ada Lovelace" size="lg" />
    <MaskedAvatar name="Grace Hopper" size="md" status="online" />
    <MaskedAvatar name="Alan Turing" size="sm" status="busy" />
  </MaskedStack>
)

const RatingPreview: ComponentType = () => {
  const [value, setValue] = useState(3)
  return (
    <MaskedStack gap="md">
      <MaskedRating value={value} onChange={setValue} />
      <MaskedRating value={4.5} readOnly size="sm" />
    </MaskedStack>
  )
}

const SliderPreview: ComponentType = () => {
  const [value, setValue] = useState(40)
  return (
    <MaskedStack gap="md" style={{ width: '100%', maxWidth: 320 }}>
      <MaskedSlider value={value} onChange={setValue} label="Volume" showValue />
      <MaskedSlider value={70} disabled label="Disabled" showValue />
    </MaskedStack>
  )
}

const SELECT_OPTIONS = [
  { value: 'react', label: 'React' },
  { value: 'next', label: 'Next.js' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' }
]

const SelectPreview: ComponentType = () => (
  <MaskedStack gap="md" style={{ width: '100%', maxWidth: 320 }}>
    <MaskedSelect label="Framework" placeholder="Choose one" options={SELECT_OPTIONS} />
    <MaskedSelect label="Disabled" options={SELECT_OPTIONS} disabled />
  </MaskedStack>
)

const ComboboxPreview: ComponentType = () => (
  <MaskedCombobox
    label="Framework"
    placeholder="Search frameworks…"
    options={SELECT_OPTIONS}
    style={{ maxWidth: 320 }}
  />
)

const DatePickerPreview: ComponentType = () => (
  <MaskedDatePicker label="Start date" placeholder="Pick a date" style={{ maxWidth: 320 }} />
)

const OtpPreview: ComponentType = () => (
  <MaskedStack gap="md" align="center">
    <MaskedOtpInput length={6} onComplete={(code) => toast.info(`Code: ${code}`)} />
  </MaskedStack>
)

const PaginationPreview: ComponentType = () => {
  const [page, setPage] = useState(3)
  return <MaskedPagination page={page} pageCount={12} onChange={setPage} />
}

const DividerPreview: ComponentType = () => (
  <MaskedStack gap="md" style={{ width: '100%', maxWidth: 320 }}>
    <span>Section one</span>
    <MaskedDivider />
    <span>Section two</span>
    <MaskedDivider label="or" />
    <span>Section three</span>
  </MaskedStack>
)

const EmptyStatePreview: ComponentType = () => (
  <MaskedEmptyState
    variant="search"
    title="No results"
    description="Try adjusting your search or filters."
  />
)

const PageHeaderPreview: ComponentType = () => (
  <MaskedPageHeader
    title="Billing"
    description="Manage invoices and payment methods."
    breadcrumbs={
      <>
        <a href="#">Settings</a>
        <span>Billing</span>
      </>
    }
    actions={<MaskedButton size="sm" variant="gradient">New invoice</MaskedButton>}
  />
)

const FooterPreview: ComponentType = () => (
  <MaskedFooter
    variant="columns"
    brand={
      <MaskedAnimation inline variant="revealFadeInLeft" trigger="scroll" once>
        <strong>Masked Components</strong>
      </MaskedAnimation>
    }
    description="Polymorphic React + TypeScript components installed into your project. Open source, no runtime dependency."
    columns={[
      {
        title: 'Docs',
        links: [
          { label: 'Getting Started', href: '/docs/getting-started' },
          { label: 'Installation', href: '/docs/installation' },
          { label: 'Theming', href: '/docs/theming' },
          { label: 'CLI Reference', href: '/docs/cli' }
        ]
      },
    ]}
    social={
      <>
        <MaskedButton variant="ghost" size="sm" shape="square" href="https://github.com/RNT13/masked-components" target="_blank" rel="noopener noreferrer" leftIcon={<FaGithub />} aria-label="GitHub" />
        <MaskedButton variant="ghost" size="sm" shape="square" href="https://www.npmjs.com/package/masked-components" target="_blank" rel="noopener noreferrer" leftIcon={<FaNpm />} aria-label="npm" />
        <MaskedButton variant="ghost" size="sm" shape="square" href="https://www.linkedin.com/in/renato-minoita/" target="_blank" rel="noopener noreferrer" leftIcon={<FaLinkedin />} aria-label="LinkedIn" />
      </>
    }
    copyright={`© 2026 RNT Projects. All rights reserved.`}
  />
)

export const COMPONENT_PREVIEWS: Record<string, ComponentType> = {
  'masked-buttons': ButtonsPreview,
  'masked-badge': BadgePreview,
  'masked-skeleton': SkeletonPreview,
  'masked-input': InputPreview,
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
  'masked-otp': OtpPreview,
  'masked-pagination': PaginationPreview,
  'masked-divider': DividerPreview,
  'masked-empty-state': EmptyStatePreview,
  'masked-page-header': PageHeaderPreview,
  'masked-footer': FooterPreview
}
