'use client'

import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedGrid } from '@/components/ui/MaskedGrid/MaskedGrid'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedSkeleton } from '@/components/ui/MaskedSkeleton/MaskedSkeleton'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedTabs } from '@/components/ui/MaskedTabs/MaskedTabs'
import { toast } from '@/components/ui/MaskedToaster/toast'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { CardKind, CardLink, CardPreview, CardText, CardTitle } from './FeaturedSection.styles'

function TabsPreview() {
  return (
    <MaskedTabs
      variant="pills"
      items={[
        { id: 'preview', label: 'Preview', content: <></> },
        { id: 'code', label: 'Code', content: <></> }
      ]}
    />
  )
}

const FEATURED = [
  {
    id: 'masked-buttons',
    kind: 'Core',
    title: 'MaskedButton',
    text: 'Actions, links, toggles, switches and split menus in one API.',
    preview: (
      <>
        <MaskedButton variant="default" onClick={() => toast.success('Default clicked')}>
          Default
        </MaskedButton>
        <MaskedButton variant="gradient" onClick={() => toast.success('Gradient clicked')}>
          Gradient
        </MaskedButton>
        <MaskedButton variant="outline" onClick={() => toast('Outlined clicked')}>
          Outlined
        </MaskedButton>
      </>
    )
  },
  {
    id: 'masked-input',
    kind: 'Forms',
    title: 'MaskedInput',
    text: 'Text, masks, currency, select, search, textarea and file upload.',
    preview: <MaskedInput variant="masked" label="CPF" mask="000.000.000-00" />
  },
  {
    id: 'masked-skeleton',
    kind: 'Feedback',
    title: 'MaskedSkeleton',
    text: 'Loading placeholders with shimmer or pulse.',
    preview: (
      <MaskedStack gap="sm" fullWidth>
        <MaskedSkeleton circle width={40} height={40} />
        <MaskedSkeleton height={12} />
        <MaskedSkeleton height={12} width="70%" />
      </MaskedStack>
    )
  },
  {
    id: 'masked-tabs',
    kind: 'Navigation',
    title: 'MaskedTabs',
    text: 'WAI-ARIA tabs with roving tabindex and four variants.',
    preview: <TabsPreview />
  },
  {
    id: 'masked-badge',
    kind: 'Data',
    title: 'MaskedBadge',
    text: 'Status and labels with solid, soft, outline and dot variants.',
    preview: (
      <>
        <MaskedBadge variant="solid">new</MaskedBadge>
        <MaskedBadge variant="soft">beta</MaskedBadge>
        <MaskedBadge variant="outline">stable</MaskedBadge>
      </>
    )
  },
  {
    id: 'masked-div',
    kind: 'Layout',
    title: 'MaskedDiv',
    text: 'Polymorphic surface: plain, card, outlined and glass.',
    preview: (
      <MaskedDiv variant="glass" padding="md">
        <CardText>glass surface</CardText>
      </MaskedDiv>
    )
  }
]

export default function FeaturedSection() {
  return (
    <MaskedSection
      id="featured"
      title="Featured components"
      description="A sample of the library — every preview below is the real component running live. Click, type and switch tabs."
      contained={false}
    >
      <MaskedGrid variant="equal" cols={3} gap="lg">
        {FEATURED.map((item, i) => (
          <MaskedAnimation
            key={item.id}
            variant="revealFadeInUp"
            trigger="scroll"
            once
            delay={i * 0.05}
          >
            <MaskedDiv variant="outlined" fullWidth style={{ height: '100%' }}>
              <CardPreview>{item.preview}</CardPreview>
              <MaskedDiv padding="lg">
                <MaskedStack gap="xs">
                  <CardKind>{item.kind}</CardKind>
                  <CardTitle>
                    <CardLink href={`/components/${item.id}`}>{item.title}</CardLink>
                  </CardTitle>
                  <CardText>{item.text}</CardText>
                </MaskedStack>
              </MaskedDiv>
            </MaskedDiv>
          </MaskedAnimation>
        ))}
      </MaskedGrid>

      <MaskedDiv direction="row" justify="center" padding="xl">
        <MaskedButton variant="outline" size="lg" href="/components">
          Browse all components
        </MaskedButton>
      </MaskedDiv>
    </MaskedSection>
  )
}
