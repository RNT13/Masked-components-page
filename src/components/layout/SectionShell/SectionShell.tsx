'use client'

import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import type { ReactNode } from 'react'

type SectionShellProps = {
  id: string
  title: string
  description?: string
  children: ReactNode
}

export function SectionShell({ id, title, description, children }: SectionShellProps) {
  return (
    <MaskedSection
      id={id}
      contained={false}
      title={
        <MaskedAnimation inline as="span" variant="revealGlideUp" trigger="scroll" once>
          {title}
        </MaskedAnimation>
      }
      description={
        description ? (
          <MaskedAnimation inline as="span" variant="revealGlideUp" trigger="scroll" once delay={0.1}>
            {description}
          </MaskedAnimation>
        ) : undefined
      }
    >
      {children}
    </MaskedSection>
  )
}
