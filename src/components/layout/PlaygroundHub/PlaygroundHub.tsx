'use client'

import { SectionShell } from '@/components/layout/SectionShell/SectionShell'
import AnimationSection from '@/components/ui/AnimationSection/AnimationSection'
import { ButtonSection } from '@/components/ui/ButtonSection/ButtonSection'
import CardSection from '@/components/ui/CardSection/CardSection'
import { InputSection } from '@/components/ui/InputSection/InputSection'
import { MaskedTabs } from '@/components/ui/MaskedTabs/MaskedTabs'
import OverlaySection from '@/components/ui/OverlaySection/OverlaySection'
import ThemeSection from '@/components/ui/ThemeSection/ThemeSection'

/* fora do componente: referência estável (o Tabs usa `items` em useEffect) */
const ITEMS = [
  { id: 'buttons', label: 'Buttons', content: <ButtonSection /> },
  { id: 'inputs', label: 'Inputs', content: <InputSection /> },
  { id: 'cards', label: 'Cards', content: <CardSection /> },
  { id: 'overlays', label: 'Overlays', content: <OverlaySection /> },
  { id: 'animations', label: 'Animations', content: <AnimationSection /> },
  { id: 'themes', label: 'Themes', content: <ThemeSection /> }
]

export function PlaygroundHub() {
  return (
    <SectionShell
      id="playground"
      title="Playground"
      description="Every component below is the real thing, running live. Pick a tab, click, type, and switch the theme."
    >
      <MaskedTabs items={ITEMS} />
    </SectionShell>
  )
}
