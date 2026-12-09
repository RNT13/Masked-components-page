
import SiteFooter from '@/components/layout/SiteFooter/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader/SiteHeader'
import { MaskedShell } from '@/components/ui/MaskedShell/MaskedShell'

export default function PublicLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <MaskedShell variant='site' stickyHeader header={<SiteHeader />} footer={<SiteFooter />}>
      {children}
    </MaskedShell>
  )
}
