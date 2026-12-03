'use client'

import { BsClipboard2, BsClipboard2Check } from 'react-icons/bs'

import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { useMaskedConfig } from '@/components/ui/MaskedConfigProvider'
import { useClipboard } from '@/hooks/masked-hooks/useClipboard'
import { Block, BlockHeader, BlockTitle, CopyIcon, Pre } from './CodeBlock.styles'

type CodeBlockProps = {
  title?: string
  code: string
}

export function CodeBlock({ title = 'Code', code }: CodeBlockProps) {
  const config = useMaskedConfig()
  const { copied, copy } = useClipboard({ resetAfter: 1600 })

  const handleCopy = async () => {
    const ok = await copy(code)
    if (ok) config?.onSuccess?.('Copied to clipboard')
    else config?.onError?.('Could not copy')
  }

  return (
    <Block>
      <BlockHeader>
        <BlockTitle>{title}</BlockTitle>
        <MaskedButton variant="ghost" size="sm" onClick={handleCopy} aria-live="polite">
          <CopyIcon $copied={copied}>
            {copied ? <BsClipboard2Check /> : <BsClipboard2 />}
          </CopyIcon>
          {copied ? 'Copied' : 'Copy'}
        </MaskedButton>
      </BlockHeader>
      <Pre>
        <code>{code}</code>
      </Pre>
    </Block>
  )
}
