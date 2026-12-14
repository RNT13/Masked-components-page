'use client'

import { useState, type ReactNode } from 'react'
import { RiMenuLine } from 'react-icons/ri'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { DocsSidebar } from '@/components/layout/DocsSidebar/DocsSidebar'
import { DocsBody, DocsContent, DocsShell, MobileMenuBar } from './docsLayout.styles'

export function DocsLayoutClient({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <DocsShell className="container">
      <MobileMenuBar>
        <MaskedButton
          variant="outline"
          size="sm"
          leftIcon={<RiMenuLine />}
          onClick={() => setMobileOpen(true)}
        >
          Docs menu
        </MaskedButton>
      </MobileMenuBar>

      <DocsBody>
        <DocsSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
        <DocsContent>{children}</DocsContent>
      </DocsBody>
    </DocsShell>
  )
}
