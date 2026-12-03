'use client'

import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { RiDownload2Line } from 'react-icons/ri'
import { WiStars } from 'react-icons/wi'
import { MaskedButton } from '../MaskedButton/MaskedButton'
import { MaskedCTA } from '../MaskedCTA/MaskedCTA'
import { SvgDiv } from './DisclaimerSection.styles'

export default function DisclaimerSection() {
  return (
    <MaskedAnimation trigger="scroll" variant="revealFadeInUp" once>
      <MaskedCTA
        variant="banner"
        title={
          <>
            <SvgDiv>
              <MaskedAnimation inline trigger="scroll" variant="revealBlurIn">
                <WiStars className="svgGreen" />
              </MaskedAnimation>
            </SvgDiv>
            Let&apos;s get started
          </>
        }
        description="Install now and transform your forms and interfaces with modern polymorphic components."
        actions={
          <MaskedButton
            variant="default"
            size="lg"
            href="#install"
            label="Install"
            leftIcon={<RiDownload2Line />}
          >
            Install Masked Components
          </MaskedButton>
        }
      />
    </MaskedAnimation>
  )
}
