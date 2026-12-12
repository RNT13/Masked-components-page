'use client'

import { useState } from 'react'
import { RiMenuLine } from 'react-icons/ri'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { DocsSidebar } from '@/components/layout/DocsSidebar/DocsSidebar'
import { DocsShell, MobileMenuBar } from './docsLayout.styles'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <DocsShell className="container">
      <MobileMenuBar>
        <MaskedButton variant="outline" size="sm" leftIcon={<RiMenuLine />} onClick={() => setMenuOpen(true)}>
          Docs menu
        </MaskedButton>
      </MobileMenuBar>

      <MaskedDiv direction="row" gap="3xl" align="flex-start" fullWidth>
        <DocsSidebar mobileOpen={menuOpen} onMobileClose={() => setMenuOpen(false)} />
        {children}
      </MaskedDiv>
    </DocsShell>
  )
}
