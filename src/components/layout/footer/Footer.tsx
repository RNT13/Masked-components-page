'use client'

import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedFooter } from '@/components/ui/MaskedFooter/MaskedFooter'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { FaAnglesUp, FaGithub, FaGlobe, FaLinkedin, FaNpm } from 'react-icons/fa6'
import { ButtonDiv, FooterCommand } from './Footer.styles'

const getCurrentYear = () => new Date().getFullYear()

export default function Footer() {
  return (
    <MaskedFooter
      variant="centered"
      brand={
        <MaskedAnimation trigger="scroll" variant="revealFadeInUp" once>
          <strong>Masked Components</strong>
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline trigger="scroll" variant="revealFadeInUp" delay={0.1} once>
          A polymorphic React component library. Open source and free. Created by RNT.
        </MaskedAnimation>
      }
      columns={[
        {
          title: 'Project',
          links: [
            { label: 'GitHub', href: 'https://github.com/RNT13/masked-components' },
            { label: 'npm', href: 'https://www.npmjs.com/package/masked-components' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/renato-minoita/' },
            { label: 'RNT dev page', href: 'https://renato-s-dev-page.vercel.app/' }
          ]
        }
      ]}
      social={
        <MaskedAnimation trigger="scroll" variant="revealFadeInUp" delay={0.2} once>
          <ButtonDiv as="div">
            <MaskedButton
              variant="ghost"
              size="sm"
              href="https://github.com/RNT13/masked-components"
              target="_blank"
              rel="noopener noreferrer"
              leftIcon={<FaGithub />}
              aria-label="GitHub"
            />
            <MaskedButton
              variant="ghost"
              size="sm"
              href="https://www.npmjs.com/package/masked-components"
              target="_blank"
              rel="noopener noreferrer"
              leftIcon={<FaNpm />}
              aria-label="npm"
            />
            <MaskedButton
              variant="ghost"
              size="sm"
              href="https://www.linkedin.com/in/renato-minoita/"
              target="_blank"
              rel="noopener noreferrer"
              leftIcon={<FaLinkedin />}
              aria-label="LinkedIn"
            />
            <MaskedButton
              variant="ghost"
              size="sm"
              href="https://renato-s-dev-page.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              leftIcon={<FaGlobe />}
              aria-label="RNT dev page"
            />
          </ButtonDiv>
        </MaskedAnimation>
      }
      copyright={`© ${getCurrentYear()} RNT Projects. All rights reserved.`}
    >
      <MaskedAnimation trigger="scroll" variant="revealFadeInUp" delay={0.15} once>
        <FooterCommand>npx masked-components</FooterCommand>
      </MaskedAnimation>

      <MaskedAnimation trigger="always" variant="continuousFloat">
        <MaskedButton
          variant="default"
          shape="circle"
          label="Back to top"
          leftIcon={<FaAnglesUp />}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        />
      </MaskedAnimation>
    </MaskedFooter>
  )
}
