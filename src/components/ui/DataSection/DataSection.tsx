'use client'

import { useState } from 'react'
import { DemoCard } from '@/components/layout/DemoCard/DemoCard'
import { DemoStack, InfoNote, PreviewRow } from '@/components/layout/DemoCard/DemoCard.styles'
import { MaskedAvatar } from '@/components/ui/MaskedAvatar/MaskedAvatar'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedPopover } from '@/components/ui/MaskedPopover/MaskedPopover'
import { MaskedRating } from '@/components/ui/MaskedRating/MaskedRating'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedTable } from '@/components/ui/MaskedTable/MaskedTable'
import { MaskedTooltip } from '@/components/ui/MaskedTooltip/MaskedTooltip'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation/index'

type Component = {
  id: string
  name: string
  category: string
  version: string
  downloads: number
}

const COMPONENTS: Component[] = [
  { id: 'button', name: 'MaskedButton', category: 'Buttons', version: '2.2.0', downloads: 12400 },
  { id: 'input', name: 'MaskedInput', category: 'Forms', version: '2.2.0', downloads: 9800 },
  { id: 'table', name: 'MaskedTable', category: 'Data', version: '2.2.0', downloads: 6100 },
  { id: 'modal', name: 'MaskedModal', category: 'Overlays', version: '2.2.0', downloads: 8700 },
  { id: 'tabs', name: 'MaskedTabs', category: 'Navigation', version: '2.2.0', downloads: 7300 },
  { id: 'alert', name: 'MaskedAlert', category: 'Feedback', version: '2.2.0', downloads: 5400 },
  { id: 'card', name: 'MaskedCards', category: 'Layout', version: '2.2.0', downloads: 11200 },
  { id: 'select', name: 'MaskedSelect', category: 'Forms', version: '2.2.0', downloads: 4900 }
]

const tableCode = `const columns = [
  { key: 'name', header: 'Component', sortable: true, rowHeader: true },
  { key: 'category', header: 'Category', sortable: true },
  { key: 'version', header: 'Version' },
  { key: 'downloads', header: 'Downloads', sortable: true, align: 'end' }
]

<MaskedTable
  variant="striped"
  columns={columns}
  data={COMPONENTS}
  rowKey="id"
  caption="Component catalog"
  search={{ placeholder: 'Search components...' }}
  filters={[{ key: 'category', options: CATEGORIES }]}
  pagination={{ pageSize: 5 }}
/>`

const avatarCode = `<MaskedAvatar name="Renato Minoita" status="online" />
<MaskedAvatar name="Ana Souza" size="lg" colorTheme="violet" />
<MaskedAvatar variant="rounded" name="Carlos Lima" status="busy" />
<MaskedAvatar variant="square" name="Beta Tester" size="sm" />`

const badgeCode = `<MaskedBadge variant="solid" colorTheme="green">Stable</MaskedBadge>
<MaskedBadge variant="soft" colorTheme="blue">Beta</MaskedBadge>
<MaskedBadge variant="outline">Draft</MaskedBadge>
<MaskedBadge variant="dot" colorTheme="red">Deprecated</MaskedBadge>`

const ratingCode = `const [value, setValue] = useState(3)

<MaskedRating value={value} onChange={setValue} allowClear />
<MaskedRating variant="hearts" defaultValue={4} colorTheme="red" />
<MaskedRating variant="numbers" max={10} defaultValue={7} />
<MaskedRating value={4} readOnly />`

const tooltipCode = `<MaskedTooltip content="Copied to clipboard" side="top">
  <MaskedButton variant="outline">Hover me</MaskedButton>
</MaskedTooltip>

<MaskedTooltip content="Light variant" variant="light" side="bottom">
  <MaskedButton variant="ghost">Light tooltip</MaskedButton>
</MaskedTooltip>`

const popoverCode = `<MaskedPopover
  content={
    <div>
      <strong>Renato Minoita</strong>
      <p>Library author — online now</p>
    </div>
  }
  side="bottom"
>
  <MaskedButton variant="outline">Open popover</MaskedButton>
</MaskedPopover>

<MaskedPopover trigger="hover" content="Opens on hover">
  <MaskedButton variant="ghost">Hover card</MaskedButton>
</MaskedPopover>`

export function DataSection() {
  const [rating, setRating] = useState(3)

  return (
    <MaskedSection
      id="data"
      title={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
          <span>Data display</span>
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
          <span>Tables, avatars, badges, ratings and floating content — all theme-aware.</span>
        </MaskedAnimation>
      }
    >
      <DemoStack>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" delay={0.3}>
          <InfoNote>
            Each demo below is a real controlled component. Tables, avatars, badges, ratings and floating content are fully interactive.
          </InfoNote>
        </MaskedAnimation>

        <DemoCard
          title="Table"
          description="Sorting, search, column filters and pagination built in."
          code={tableCode}
          stacked
        >
          <MaskedTable
            variant="striped"
            columns={[
              { key: 'name', header: 'Component', sortable: true, rowHeader: true },
              { key: 'category', header: 'Category', sortable: true },
              { key: 'version', header: 'Version' },
              { key: 'downloads', header: 'Downloads', sortable: true, align: 'end' }
            ]}
            data={COMPONENTS}
            rowKey="id"
            caption="Component catalog"
            search={{ placeholder: 'Search components...' }}
            filters={[
              {
                key: 'category',
                options: [
                  { value: 'Buttons', label: 'Buttons' },
                  { value: 'Forms', label: 'Forms' },
                  { value: 'Data', label: 'Data' },
                  { value: 'Overlays', label: 'Overlays' },
                  { value: 'Navigation', label: 'Navigation' },
                  { value: 'Feedback', label: 'Feedback' },
                  { value: 'Layout', label: 'Layout' }
                ]
              }
            ]}
            pagination={{ pageSize: 5 }}
          />
        </DemoCard>

        <DemoCard title="Avatar" description="Initials fallback, sizes, shapes and presence status." code={avatarCode}>
          <PreviewRow>
            <MaskedAvatar name="Renato Minoita" status="online" />
            <MaskedAvatar name="Ana Souza" size="lg" colorTheme="violet" />
            <MaskedAvatar variant="rounded" name="Carlos Lima" status="busy" />
            <MaskedAvatar variant="square" name="Beta Tester" size="sm" />
          </PreviewRow>
        </DemoCard>

        <DemoCard title="Badge" description="Solid, soft, outline and dot variants with color themes." code={badgeCode}>
          <PreviewRow>
            <MaskedBadge variant="solid" colorTheme="green">Stable</MaskedBadge>
            <MaskedBadge variant="soft" colorTheme="blue">Beta</MaskedBadge>
            <MaskedBadge variant="outline">Draft</MaskedBadge>
            <MaskedBadge variant="dot" colorTheme="red">Deprecated</MaskedBadge>
          </PreviewRow>
        </DemoCard>

        <DemoCard title="Rating" description="Stars, hearts and numbers — interactive or read-only." code={ratingCode}>
          <PreviewRow>
            <MaskedRating value={rating} onChange={setRating} allowClear />
            <MaskedRating variant="hearts" defaultValue={4} colorTheme="red" />
            <MaskedRating variant="numbers" max={10} defaultValue={7} />
            <MaskedRating value={4} readOnly />
          </PreviewRow>
        </DemoCard>

        <DemoCard title="Tooltip" description="Hover or focus to reveal — dark and light variants." code={tooltipCode}>
          <PreviewRow>
            <MaskedTooltip content="Copied to clipboard" side="top">
              <MaskedButton variant="outline">Hover me</MaskedButton>
            </MaskedTooltip>
            <MaskedTooltip content="Light variant" variant="light" side="bottom">
              <MaskedButton variant="ghost">Light tooltip</MaskedButton>
            </MaskedTooltip>
          </PreviewRow>
        </DemoCard>

        <DemoCard title="Popover" description="Interactive floating content — click or hover trigger." code={popoverCode}>
          <PreviewRow>
            <MaskedPopover
              content={
                <div>
                  <strong>Renato Minoita</strong>
                  <p style={{ margin: '4px 0 0' }}>Library author — online now</p>
                </div>
              }
              side="bottom"
            >
              <MaskedButton variant="outline">Open popover</MaskedButton>
            </MaskedPopover>
            <MaskedPopover trigger="hover" content="Opens on hover">
              <MaskedButton variant="ghost">Hover card</MaskedButton>
            </MaskedPopover>
          </PreviewRow>
        </DemoCard>
      </DemoStack>
    </MaskedSection>
  )
}

export default DataSection
