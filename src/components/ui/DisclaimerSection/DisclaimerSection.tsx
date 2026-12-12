'use client'

import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { MaskedButton } from '../MaskedButton/MaskedButton'
import { MaskedCTA } from '../MaskedCTA/MaskedCTA'

export default function DisclaimerSection() {
  return (
    <MaskedAnimation variant='continuousGoldBorderPremium' target='layer2'>

      <MaskedCTA
        variant="banner"
        actionsAlign="center"
        title={
          <MaskedAnimation inline variant="revealClipUp" trigger="scroll" once>
            Build something great with Masked Components.
          </MaskedAnimation>
        }
        description={
          <MaskedAnimation inline variant="revealFadeInUp" trigger="scroll" once delay={0.15}>
            Install the CLI, pick your components and own the code.
          </MaskedAnimation>
        }
        actions={
          <>
            <MaskedAnimation inline variant="revealFadeInUp" trigger="scroll" once delay={0.3}>
              <MaskedButton variant="gradient" size="lg" href="/components">
                Explore the library
              </MaskedButton>
            </MaskedAnimation>

            <MaskedAnimation inline variant="revealFadeInUp" trigger="scroll" once delay={0.42}>
              <MaskedButton variant="outline" size="lg" href="/docs">
                Read the documentation
              </MaskedButton>
            </MaskedAnimation>

            <MaskedAnimation inline variant="revealFadeInUp" trigger="scroll" once delay={0.42}>
              <MaskedButton variant="neon" size="lg" href="/playground">
                Explore the components
              </MaskedButton>
            </MaskedAnimation>
          </>
        }
      />
    </MaskedAnimation>
  )
}
