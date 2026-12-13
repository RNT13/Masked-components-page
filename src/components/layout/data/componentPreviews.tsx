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
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedModal } from '@/components/ui/MaskedModal/MaskedModal'
import { MaskedOtpInput } from '@/components/ui/MaskedOtpInput/MaskedOtpInput'
import { MaskedPagination } from '@/components/ui/MaskedPagination/MaskedPagination'
import { MaskedProgress } from '@/components/ui/MaskedProgress/MaskedProgress'
import { MaskedRating } from '@/components/ui/MaskedRating/MaskedRating'
import { MaskedSelect } from '@/components/ui/MaskedSelect/MaskedSelect'
import { MaskedSkeleton } from '@/components/ui/MaskedSkeleton/MaskedSkeleton'
import { MaskedSlider } from '@/components/ui/MaskedSlider/MaskedSlider'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'
import { MaskedTabs } from '@/components/ui/MaskedTabs/MaskedTabs'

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
  'masked-pagination': PaginationPreview
}
