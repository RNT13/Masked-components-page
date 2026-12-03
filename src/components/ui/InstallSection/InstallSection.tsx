'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import {
  InstallSectionContainer,
  InstallSectionContent,
  SectionLabel
} from './InstallSection.styles'
import { MaskedTabs } from '../MaskedTabs/MaskedTabs'

const RUNNERS = [
  { id: 'install-npx', label: 'npx', run: 'npx' },
  { id: 'install-pnpm', label: 'pnpm', run: 'pnpm dlx' },
  { id: 'install-yarn', label: 'yarn 2+', run: 'yarn dlx' },
  { id: 'install-bun', label: 'bun', run: 'bunx' }
]

const CLI = 'masked-components'

const ITEMS = RUNNERS.map(({ id, label, run }) => ({
  id,
  label,
  content: (
    <InstallSectionContent>
      <MaskedAnimation variant="revealGlideLeft" trigger="scroll" once delay={0.3}>
        <CodeBlock title="Pick components interactively" code={`${run} ${CLI}`} />
      </MaskedAnimation>

      <MaskedAnimation variant="revealGlideLeft" trigger="scroll" once delay={0.4}>
        <CodeBlock
          title="Add specific components"
          code={`${run} ${CLI} masked-buttons masked-input masked-toaster`}
        />
      </MaskedAnimation>

      <MaskedAnimation variant="revealGlideLeft" trigger="scroll" once delay={0.5}>
        <CodeBlock
          title="Preview before writing anything"
          code={`${run} ${CLI} --list\n${run} ${CLI} masked-cards --dry-run`}
        />
      </MaskedAnimation>
    </InstallSectionContent>
  )
}))

export default function InstallSection() {
  return (
    <MaskedSection
      id="install"
      contained={false}
      title={
        <MaskedAnimation inline variant="revealGlideLeft" trigger="scroll" once>
          Installation
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideLeft" trigger="scroll" once>
          <SectionLabel>Copy-in components: the files become yours</SectionLabel>
        </MaskedAnimation>
      }
    >
      <MaskedStack>
        <MaskedAnimation variant="revealGlideLeft" trigger="scroll" once delay={0.2}>
          <InstallSectionContainer>
            <MaskedTabs items={ITEMS} />
          </InstallSectionContainer>
        </MaskedAnimation>
      </MaskedStack>
    </MaskedSection>
  )
}
