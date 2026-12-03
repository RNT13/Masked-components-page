'use client'

import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedHeader } from '@/components/ui/MaskedHeader/MaskedHeader'
import { GradientTextH2 } from '@/styles/globalStyles'
import { ThemeSwitcher } from '@/styles/ThemeEngine/ThemeSwitcher'
import { FaGithub } from 'react-icons/fa6'
import { RiDownload2Line } from 'react-icons/ri'

export default function Header() {
  return (
    <MaskedHeader
      variant="blur"
      brand={
        <MaskedButton variant="link" href="/" aria-label="Masked Components — início">
          <GradientTextH2>Masked Components</GradientTextH2>
        </MaskedButton>
      }
      links={[
        { label: 'Playground', href: '#playground' },
      ]}
      actions={
        <>
          <MaskedButton
            variant="default"
            size="sm"
            href="#install"
            leftIcon={<RiDownload2Line />}
            className="shineButton"
          >
            Install
          </MaskedButton>
          <MaskedButton
            variant="ghost"
            size="sm"
            href="https://github.com/RNT13/masked-components"
            target="_blank"
            rel="noopener noreferrer"
            leftIcon={<FaGithub />}
          >
            GitHub
          </MaskedButton>
          <ThemeSwitcher />
        </>
      }
    />
  )
}
