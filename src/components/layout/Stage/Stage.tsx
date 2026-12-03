'use client'

import { useState, type ReactNode } from 'react'
import { MaskedButtonGroup } from '@/components/ui/MaskedButton/MaskedButtonGroup'
import { StageRoot, StageToolbar, StageSurface } from './Stage.styles'

type StageProps = {
  children: ReactNode | ((mode: 'light' | 'dark') => ReactNode)
  defaultMode?: 'light' | 'dark'
}

/** Tokens que mantêm AA quando o stage fica escuro (ver tabela de contraste). */
export const STAGE_DARK_TOKENS: Record<string, string> = {
  'label-fg': '#8B90A4',
  placeholder: '#8B90A4'
}

const MODE_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' }
]

export function Stage({ children, defaultMode = 'light' }: StageProps) {
  const [mode, setMode] = useState<'light' | 'dark'>(defaultMode)

  return (
    <StageRoot>
      <StageToolbar>
        <span>Stage background</span>
        <MaskedButtonGroup
          options={MODE_OPTIONS}
          value={mode}
          onChange={(v) => setMode(v as 'light' | 'dark')}
          ariaLabel="Stage background"
        />
      </StageToolbar>
      <StageSurface $mode={mode}>
        {typeof children === 'function' ? children(mode) : children}
      </StageSurface>
    </StageRoot>
  )
}
