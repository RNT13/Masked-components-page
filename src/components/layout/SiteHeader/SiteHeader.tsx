'use client'

import { usePathname } from 'next/navigation'
import { FaGithub } from 'react-icons/fa6'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedBrand } from '@/components/ui/MaskedHeader/MaskedBrand'
import { ThemeSwitcher } from '@/styles/ThemeEngine/ThemeSwitcher'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { CopyButton } from '../CopyButton/CopyButton'
import { SiteSearchField } from '../SiteSearch/SiteSearchField'
import { AnimatedHeader } from './SiteHeader.styles'

const LINKS = [
  { label: 'Overview', href: '/' },
  { label: 'Docs', href: '/docs' },
  { label: 'Components', href: '/components' },
  { label: 'Playground', href: '/playground' }
]

const INSTALL_COMMAND = 'npx masked-components'

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <MaskedAnimation variant="revealGlideDown" trigger="mount" inline={false}>
      <AnimatedHeader
        variant="blur"
        menuBreakpoint="tablet"
        navLabel="Main"
        navAlign="start"
        width="wide"
        brand={
          <MaskedAnimation variant="revealClipUp" inline delay={0.15}>
            <MaskedBrand name="Masked Components" badge="v2" />
          </MaskedAnimation>
        }
        links={LINKS.map((link) => ({
          ...link,
          active: link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
        }))}
        search={
          <MaskedAnimation variant="revealClipUp" inline delay={0.45}>
            <SiteSearchField fullWidth />
          </MaskedAnimation>
        }
        mobileActions={<CopyButton text={INSTALL_COMMAND} label="Install" />}
        actions={
          <>
            <MaskedAnimation variant="revealClipUp" inline delay={0.55}>
              <CopyButton text={INSTALL_COMMAND} label="Install" />
            </MaskedAnimation>
            <MaskedAnimation variant="revealClipUp" inline delay={0.65}>
              <MaskedButton
                variant="ghost"
                size="sm"
                shape="square"
                href="https://github.com/RNT13/masked-components"
                target="_blank"
                rel="noopener noreferrer"
                leftIcon={<FaGithub />}
                aria-label="GitHub"
              />
            </MaskedAnimation>
            <MaskedAnimation variant="revealClipUp" inline delay={0.75}>
              <ThemeSwitcher />
            </MaskedAnimation>
          </>
        }
      />
    </MaskedAnimation>
  )
}
