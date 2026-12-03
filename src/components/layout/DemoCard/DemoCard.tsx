'use client'

import type { ReactNode } from 'react'
import { CodeBlock } from '../CodeBlock/CodeBlock'
import { Preview, Split } from './DemoCard.styles'
import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'

type DemoCardProps = {
  title: string
  description?: string
  code: string
  codeTitle?: string
  /** coloca o código abaixo da demo (útil para demos largas, como grades) */
  stacked?: boolean
  children: ReactNode
}

export function DemoCard({ title, description, code, codeTitle, stacked, children }: DemoCardProps) {
  return (
    <MaskedCards $variant="feature" title={title} description={description} appearance="elevated" fullWidth>
      <Split $stacked={stacked}>
        <Preview>{children}</Preview>
        <CodeBlock title={codeTitle ?? title} code={code} />
      </Split>
    </MaskedCards>
  )
}
