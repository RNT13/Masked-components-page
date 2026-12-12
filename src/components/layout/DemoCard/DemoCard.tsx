'use client'

import type { ReactNode } from 'react'
import { CodeBlock } from '../CodeBlock/CodeBlock'
import { Preview, Split } from './DemoCard.styles'
import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'
import { MaskedAnimation } from '@/styles/MaskedAnimations'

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
    <MaskedAnimation inline variant="revealGlideRight" trigger="scroll" delay={0.01}>
      <MaskedCards $variant="feature" title={title} description={description} appearance="elevated" fullWidth>
        <Split $stacked={stacked}>
          <MaskedAnimation variant="revealGlideRight" trigger="scroll" once delay={0.01} stagger={0.03} staggerTarget='children'>
            <Preview>{children}</Preview>
          </MaskedAnimation>

          <MaskedAnimation variant="revealGlideLeft" trigger="scroll" once delay={0.01} stagger={0.03} staggerTarget='children'>
            <CodeBlock title={codeTitle ?? title} code={code} />
          </MaskedAnimation>
        </Split>
      </MaskedCards>
    </MaskedAnimation>
  )
}
