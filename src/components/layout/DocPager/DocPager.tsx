'use client'

import { usePathname } from 'next/navigation'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { DOCS_FLAT } from '@/components/layout/data/docsNav'
import { PagerLink, PagerLabel, PagerTitle } from './DocPager.styles'

export function DocPager() {
  const pathname = usePathname()
  const index = DOCS_FLAT.findIndex((item) => item.href === pathname)
  const prev = index > 0 ? DOCS_FLAT[index - 1] : null
  const next = index >= 0 && index < DOCS_FLAT.length - 1 ? DOCS_FLAT[index + 1] : null

  if (!prev && !next) return null

  return (
    <MaskedDiv direction="row" justify="space-between" gap="md" padding="lg" fullWidth>
      {prev ? (
        <PagerLink href={prev.href}>
          <PagerLabel>← Previous</PagerLabel>
          <PagerTitle>{prev.label}</PagerTitle>
        </PagerLink>
      ) : (
        <span />
      )}
      {next ? (
        <PagerLink href={next.href} $align="right">
          <PagerLabel>Next →</PagerLabel>
          <PagerTitle>{next.label}</PagerTitle>
        </PagerLink>
      ) : (
        <span />
      )}
    </MaskedDiv>
  )
}
