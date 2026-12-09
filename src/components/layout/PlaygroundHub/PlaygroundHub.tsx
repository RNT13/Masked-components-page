'use client'

import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import AnimationSection from '@/components/ui/AnimationSection/AnimationSection'
import ButtonSection from '@/components/ui/ButtonSection/ButtonSection'
import CardSection from '@/components/ui/CardSection/CardSection'
import FeedbackSection from '@/components/ui/FeedbackSection/FeedbackSection'
import { InputSection } from '@/components/ui/InputSection/InputSection'
import { MaskedTabs } from '@/components/ui/MaskedTabs/MaskedTabs'
import OverlaySection from '@/components/ui/OverlaySection/OverlaySection'
import ThemeSection from '@/components/ui/ThemeSection/ThemeSection'
import { NavigationSection } from '@/components/ui/NavigationSection/NavigationSection'
import { DataSection } from '@/components/ui/DataSection/DataSection'
import FormsSection from '@/components/ui/FormsSection/FormsSection'
import { MarketingSection } from '@/components/ui/MarketingSection/MarketingSection'
import { OverlaysIISection } from '@/components/ui/OverlaysIISection/OverlaysIISection'
import { MaskedAnimation } from '@/styles/MaskedAnimations'

/* fora do componente: referência estável (o Tabs usa `items` em useEffect) */
const ITEMS = [
  { id: 'buttons', label: 'Buttons', content: <ButtonSection /> },
  { id: 'inputs', label: 'Inputs', content: <InputSection /> },
  { id: 'cards', label: 'Cards', content: <CardSection /> },
  { id: 'overlays', label: 'Overlays', content: <OverlaySection /> },
  { id: 'animations', label: 'Animations', content: <AnimationSection /> },
  { id: 'themes', label: 'Themes', content: <ThemeSection /> },
  { id: 'feedback', label: 'Feedback', content: <FeedbackSection /> },
  { id: 'navigation', label: 'Navigation', content: <NavigationSection /> },
  { id: 'data', label: 'Data', content: <DataSection /> },
  { id: 'forms', label: 'Forms', content: <FormsSection /> },
  { id: 'marketing', label: 'Marketing', content: <MarketingSection /> },
  { id: 'overlays-ii', label: 'Overlays II', content: <OverlaysIISection /> }
]

export default function PlaygroundHub() {
  return (
    <MaskedSection
      id="playground"
      title="Playground"
      description="Every component below is the real thing, running live. Pick a tab, click, type, and switch the theme."
    >
      <MaskedAnimation
        variant="revealBlurRise"
        trigger="scroll"
        once
        delay={0.1}
        stagger={0.04}
        staggerSelector="[role='tab']"
      >
        <MaskedTabs variant="line" items={ITEMS} />
      </MaskedAnimation>
    </MaskedSection>
  )
}
