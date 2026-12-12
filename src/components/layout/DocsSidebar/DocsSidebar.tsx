'use client'

import { usePathname } from 'next/navigation'
import { MaskedSidebar } from '@/components/ui/MaskedSidebar/MaskedSidebar'
import { DOCS_NAV } from '@/components/layout/data/docsNav'

type DocsSidebarProps = {
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function DocsSidebar({ mobileOpen, onMobileClose }: DocsSidebarProps) {
  const pathname = usePathname()

  return (
    <MaskedSidebar
      variant="glass"
      collapsible={false}
      width="260px"
      topOffset="65px"
      groups={DOCS_NAV}
      activeId={pathname}
      navLabel="Documentation"
      itemAnimation="glideRight"
      itemStagger={0.08}
      mobileOpen={mobileOpen}
      onMobileClose={onMobileClose}
    />
  )
}
