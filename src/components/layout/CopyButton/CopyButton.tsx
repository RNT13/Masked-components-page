'use client'

import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { useClipboard } from '@/hooks/masked-hooks/useClipboard'
import { RiCheckLine, RiFileCopyLine } from 'react-icons/ri'

export type CopyButtonProps = {
  text: string
  label?: string
  className?: string
}

export function CopyButton({ text, label, className }: CopyButtonProps) {
  const { copy, copied } = useClipboard()

  return (
    <MaskedButton
      variant="ghost"
      size="sm"
      className={className}
      leftIcon={copied ? <RiCheckLine /> : <RiFileCopyLine />}
      onClick={() => void copy(text)}
      aria-live="polite"
    >
      {copied ? 'Copied' : (label ?? 'Copy')}
    </MaskedButton>
  )
}
