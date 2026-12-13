import type { ReactNode } from 'react'
import { DemoLabel, DemoStage } from './DocDemo.styles'

type DocDemoProps = {
  /** Rótulo opcional acima do palco (ex.: "Live demo"). */
  label?: string
  /**
   * Estoura o container do artigo (~1200px) para demos de layout
   * que precisam de largura real — dashboard, shell, page-header.
   * Em telas menores que o palco, respeita o viewport.
   */
  wide?: boolean
  children: ReactNode
}

export function DocDemo({ label = 'Live demo', wide, children }: DocDemoProps) {
  return (
    <DemoStage $wide={wide}>
      <DemoLabel>{label}</DemoLabel>
      {children}
    </DemoStage>
  )
}
