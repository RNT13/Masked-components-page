'use client'

import { MaskedCommandPalette } from '@/components/ui/MaskedCommandPalette/MaskedCommandPalette'
import type { CommandItem } from '@/components/ui/MaskedCommandPalette/MaskedCommandPalette.types'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { toast } from '@/components/ui/MaskedToaster'
import { useState } from 'react'

const ITEMS: CommandItem[] = [
  { id: 'docs', label: 'Go to Docs', group: 'Navigate', keywords: ['documentation', 'help'], shortcut: 'G D', onSelect: () => toast.info('Navigate → /docs') },
  { id: 'components', label: 'Go to Components', group: 'Navigate', keywords: ['catalog', 'library'], shortcut: 'G C', onSelect: () => toast.info('Navigate → /components') },
  { id: 'playground', label: 'Open Playground', group: 'Navigate', keywords: ['demo', 'try'], onSelect: () => toast.info('Navigate → /playground') },
  { id: 'theme', label: 'Toggle theme', group: 'Actions', keywords: ['dark', 'light'], onSelect: () => toast.success('Theme toggled') },
  { id: 'copy', label: 'Copy install command', group: 'Actions', keywords: ['npm', 'npx', 'cli'], onSelect: () => toast.success('npx masked-components copied') }
]

export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false)

  return (
    <MaskedStack gap="md" align="start">
      <MaskedButton variant="outline" onClick={() => setOpen(true)}>
        Open palette (or press Ctrl+K)
      </MaskedButton>
      <MaskedCommandPalette
        items={ITEMS}
        open={open}
        onOpenChange={setOpen}
        placeholder="Type a command or search…"
      />
    </MaskedStack>
  )
}
