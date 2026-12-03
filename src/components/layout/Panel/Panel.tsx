'use client'

import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'
import type { ReactNode } from 'react'

type PanelProps = {
  title?: string
  actions?: ReactNode
  children: ReactNode
  elevated?: boolean
  className?: string
}

export function Panel({ title, actions, children, elevated, className }: PanelProps) {
  return (
    <MaskedCards
      $variant="feature"
      title={title ?? ''}
      action={actions}
      appearance={elevated ? 'elevated' : 'outlined'}
      fullWidth
      className={className}
    >
      {children}
    </MaskedCards>
  )
}
