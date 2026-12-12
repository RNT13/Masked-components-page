'use client'

import { MaskedFooter } from '@/components/ui/MaskedFooter/MaskedFooter'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { FaGithub, FaLinkedin, FaNpm } from 'react-icons/fa6'
import styled from 'styled-components'

const SocialRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs};
`

const getCurrentYear = () => new Date().getFullYear()

export default function SiteFooter() {
  return (
    <MaskedAnimation
      variant="revealFadeInUp"
      trigger="scroll"
      once
      threshold={0.1}
      stagger={0.05}
      staggerTarget="items"
    >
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
          {
            title: 'Library',
            links: [
              { label: 'Components', href: '/components' },
              { label: 'Playground', href: '/playground' },
              { label: 'Changelog', href: '/docs/changelog' }
            ]
          },
          {
            title: 'Project',
            links: [
              { label: 'GitHub', href: 'https://github.com/RNT13/masked-components' },
              { label: 'npm', href: 'https://www.npmjs.com/package/masked-components' }
            ]
          }
        ]}
        social={
          <MaskedAnimation
            variant="revealFadeInUp"
            trigger="scroll"
            once
            delay={0.4}
            stagger={0.08}
            staggerTarget="children"
          >
            <SocialRow>
              <MaskedButton variant="ghost" size="sm" shape="square" href="https://github.com/RNT13/masked-components" target="_blank" rel="noopener noreferrer" leftIcon={<FaGithub />} aria-label="GitHub" />
              <MaskedButton variant="ghost" size="sm" shape="square" href="https://www.npmjs.com/package/masked-components" target="_blank" rel="noopener noreferrer" leftIcon={<FaNpm />} aria-label="npm" />
              <MaskedButton variant="ghost" size="sm" shape="square" href="https://www.linkedin.com/in/renato-minoita/" target="_blank" rel="noopener noreferrer" leftIcon={<FaLinkedin />} aria-label="LinkedIn" />
            </SocialRow>
          </MaskedAnimation>
        }
        copyright={`© ${getCurrentYear()} RNT Projects. All rights reserved.`}
      />
    </MaskedAnimation>
  )
}
