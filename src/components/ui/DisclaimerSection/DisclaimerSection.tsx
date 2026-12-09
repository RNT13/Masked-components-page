'use client'

import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { MaskedButton } from '../MaskedButton/MaskedButton'
import { MaskedCTA } from '../MaskedCTA/MaskedCTA'

export default function DisclaimerSection() {
  return (
    <MaskedAnimation trigger="scroll" variant="revealFadeInUp" once>
      <MaskedCTA
        variant="banner"
        title="Build something great with Masked Components."
        description="Install the CLI, pick your components and own the code."
        actions={
          <>
            <MaskedButton variant="gradient" size="lg" href="/components">
              Explore the library
            </MaskedButton>
            <MaskedButton variant="outline" size="lg" href="/docs">
              Read the documentation
            </MaskedButton>
          </>
        }
      />
    </MaskedAnimation>
  )
}
