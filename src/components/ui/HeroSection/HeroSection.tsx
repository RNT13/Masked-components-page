'use client'

import { useCallback, useRef, useState } from 'react'
import { FiCheck, FiCopy, FiTerminal } from 'react-icons/fi'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedCards } from '@/components/ui/MaskedCards/MaskedCards'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { toast } from '@/components/ui/MaskedToaster/toast'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import {
  Eyebrow,
  HeroSubtitle,
  HeroTitle,
  InstallCommand,
  ProofItem,
  Showcase,
  ShowcaseForm,
  ShowcaseGlow,
  ShowcaseMain
} from './HeroSection.styles'
import { MaskedGrid } from '../MaskedGrid/MaskedGrid'

const COMMAND = 'npx masked-components'

async function copyCommand(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(COMMAND)
    return true
  } catch {
    try {
      const ta = document.createElement('textarea')
      ta.value = COMMAND
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand('copy')
      ta.remove()
      return ok
    } catch {
      return false
    }
  }
}

export default function HeroSection() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleCopy = useCallback(async () => {
    const ok = await copyCommand()
    if (ok) {
      setCopied(true)
      toast.success('Copied to clipboard')
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2000)
    } else {
      toast.error('Could not copy — select and copy manually')
    }
  }, [])

  return (
    <MaskedSection paddingY="4xl" contained={false}>
      <MaskedGrid variant="equal" cols={2} gap="3xl">
        <MaskedStack gap="lg" align='initial'>
          <MaskedAnimation inline variant="revealGlideUp" trigger="mount">
            <Eyebrow>Open source · React · TypeScript</Eyebrow>
          </MaskedAnimation>

          <MaskedAnimation inline variant="revealGlideUp" trigger="mount" delay={0.08}>
            <HeroTitle>Build interfaces with freedom.</HeroTitle>
          </MaskedAnimation>

          <MaskedAnimation inline variant="revealGlideUp" trigger="mount" delay={0.16}>
            <HeroSubtitle>
              Customizable React + TypeScript components installed straight into your
              project by a CLI. You own the source — themes, tokens and variants included.
            </HeroSubtitle>
          </MaskedAnimation>

          <MaskedAnimation inline variant="revealGlideUp" trigger="mount" delay={0.24}>
            <MaskedStack variant="inline" gap="md" wrap>
              <MaskedButton variant="gradient" size="lg" href="/components">
                Explore Components
              </MaskedButton>
              <MaskedButton variant="outline" size="lg" href="/docs/getting-started">
                Get Started
              </MaskedButton>
            </MaskedStack>
          </MaskedAnimation>

          <MaskedAnimation inline variant="revealGlideUp" trigger="mount" delay={0.32}>
            <InstallCommand
              type="button"
              onClick={handleCopy}
              $copied={copied}
              aria-label={`Copy install command: ${COMMAND}`}
            >
              <FiTerminal aria-hidden />
              <code>{COMMAND}</code>
              {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
            </InstallCommand>
          </MaskedAnimation>

          <MaskedAnimation inline variant="revealGlideUp" trigger="mount" delay={0.4}>
            <MaskedStack variant="inline" gap="md" divider wrap>
              <ProofItem>Copy into your project</ProofItem>
              <ProofItem>No runtime dependency</ProofItem>
              <ProofItem>React + TypeScript</ProofItem>
            </MaskedStack>
          </MaskedAnimation>
        </MaskedStack>

        <MaskedAnimation variant="revealFadeInUp" trigger="mount" delay={0.2}>
          <Showcase aria-hidden>
            <ShowcaseGlow />
            <ShowcaseMain>
              <MaskedCards
                $variant="pricing"
                planName="Pro"
                price={29}
                priceFormat={{ locale: 'en-US', currency: 'USD' }}
                features={[{ label: 'All components' }, { label: 'Theme engine' }]}
                appearance="elevated"
              />
            </ShowcaseMain>

            <ShowcaseForm>
              <MaskedDiv variant="glass" padding="lg" fullWidth>
                <MaskedStack gap="md">
                  <MaskedInput variant="search" label="Search" placeholder="Search components…" />
                  <MaskedStack variant="inline" gap="sm" align="center">
                    <MaskedButton variant="default" size="sm">
                      Deploy
                    </MaskedButton>
                    <MaskedButton variant="ghost" size="sm">
                      Cancel
                    </MaskedButton>
                    <MaskedBadge variant="soft">beta</MaskedBadge>
                  </MaskedStack>
                </MaskedStack>
              </MaskedDiv>
            </ShowcaseForm>
          </Showcase>
        </MaskedAnimation>
      </MaskedGrid>
    </MaskedSection>
  )
}
