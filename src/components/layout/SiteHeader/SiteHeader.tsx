'use client'

import { usePathname } from 'next/navigation'
import { FaGithub } from 'react-icons/fa6'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedHeader } from '@/components/ui/MaskedHeader/MaskedHeader'
import { ThemeSwitcher } from '@/styles/ThemeEngine/ThemeSwitcher'
import { CopyButton } from '../CopyButton/CopyButton'
import { SiteSearchField } from '../SiteSearch/SiteSearchField'
import { MaskedBrand } from '@/components/ui/MaskedHeader/MaskedBrand'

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
    <MaskedHeader
      variant="blur"
      menuBreakpoint="tablet"
      navLabel="Main"
      navAlign="start"
      brand={<MaskedBrand name="Masked Components" badge="v2" />}
      links={LINKS.map((link) => ({
        ...link,
        active: link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
      }))}
      search={<SiteSearchField fullWidth />}
      mobileActions={<CopyButton text={INSTALL_COMMAND} label="Install" />}
      actions={
        <>
          <CopyButton text={INSTALL_COMMAND} label="Install" />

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

          <ThemeSwitcher />
        </>
      }
    />
  )
}
