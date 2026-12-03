import Footer from '@/components/layout/footer/Footer'
import Header from '@/components/layout/header/Header'
import { MaskedShell } from '@/components/ui/MaskedShell/MaskedShell'

export default function PublicLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <MaskedShell header={<Header />} footer={<Footer />}>
      {children}
    </MaskedShell>
  )
}
