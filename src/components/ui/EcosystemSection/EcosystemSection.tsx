'use client'

import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { EcoGrid, NodeKind, NodeText, RootCode, RootTitle } from './EcosystemSection.styles'

const NODES = [
  { kind: 'Components', text: 'Buttons, inputs, cards, overlays, navigation, data, marketing and dashboard UI.' },
  { kind: 'Presets', text: 'masked-layout, masked-page, masked-marketing, masked-app and masked-forms install curated sets at once.' },
  { kind: 'Themes', text: 'Theme engine, ready-made themes, colorTheme registry and --mc-* tokens.' },
  { kind: 'Hooks', text: 'Debounce, clipboard, observers, media queries and more — SSR-safe.' },
  { kind: 'Utilities', text: 'Primitives, config provider and pure helpers for currency, dates, colors and errors.' }
]

export default function EcosystemSection() {
  return (
    <MaskedSection
      id="ecosystem"
      title="One CLI, a whole ecosystem"
      description="npx masked-components installs more than visual components — presets, themes, hooks and utilities ship together."
      contained={false}
    >
      <EcoGrid>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" once>
          <MaskedDiv variant="glass" padding="2xl" colorTheme="accent" fullWidth>
            <MaskedStack gap="sm">
              <NodeKind>CLI</NodeKind>
              <RootTitle>masked-components</RootTitle>
              <RootCode>npx masked-components</RootCode>
            </MaskedStack>
          </MaskedDiv>
        </MaskedAnimation>

        <MaskedStack gap="md" divider fullWidth>
          {NODES.map((node, i) => (
            <MaskedAnimation
              key={node.kind}
              variant="revealGlideLeft"
              trigger="scroll"
              once
              delay={i * 0.06}
            >
              <MaskedDiv variant="outlined" padding="lg" fullWidth>
                <MaskedStack gap="xs">
                  <NodeKind>{node.kind}</NodeKind>
                  <NodeText>{node.text}</NodeText>
                </MaskedStack>
              </MaskedDiv>
            </MaskedAnimation>
          ))}
        </MaskedStack>
      </EcoGrid>
    </MaskedSection>
  )
}
