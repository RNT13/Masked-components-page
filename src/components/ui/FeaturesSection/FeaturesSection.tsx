'use client'

import {
  FaBolt, FaCode, FaCubes, FaPalette, FaServer, FaShieldHalved, FaUniversalAccess, FaWandMagicSparkles
} from 'react-icons/fa6'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { CATALOG, STATS } from '@/components/layout/data/catalog'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedFeatures } from '@/components/ui/MaskedFeatures/MaskedFeatures'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import {
  Badge, Block, CatalogCard, CatalogGrid, CatalogHead, CatalogName,
  Highlights, InstallLine, TileText
} from './FeaturesSection.styles'

const FEATURES = [
  { icon: <FaCode />, title: 'Copy-in, you own the code', description: 'The CLI copies readable source into your project. Edit anything; nothing hides behind node_modules.' },
  { icon: <FaCubes />, title: 'One API, many variants', description: `${STATS.buttonVariants} button, ${STATS.inputVariants} input and ${STATS.cardVariants} card variants behind a single polymorphic component each.` },
  { icon: <FaPalette />, title: 'Themes at runtime', description: `${STATS.themes} themes, plus colorTheme and --mc-* tokens for per-instance overrides.` },
  { icon: <FaWandMagicSparkles />, title: 'A real motion system', description: `${STATS.animations} animations: soft reveals, bold entrances, loops and one-shot feedback. All respect reduced motion.` },
  { icon: <FaUniversalAccess />, title: 'Accessible by default', description: 'Keyboard navigation, ARIA roles, focus traps, 44px touch targets and contrast-checked palettes.' },
  { icon: <FaServer />, title: 'SSR-safe', description: 'Works with Next.js, Vite, Remix and CRA. Portals and storage are guarded for the server.' },
  { icon: <FaShieldHalved />, title: 'Safe updates', description: 'Re-running the CLI never overwrites your edits unless you pass --force. Use --dry-run to preview.' },
  { icon: <FaBolt />, title: 'Install only what you need', description: 'Each package is independent. The CLI resolves internal dependencies for you.' }
]

export default function FeaturesSection() {
  return (
    <>
      <MaskedFeatures
        id="features"
        title={
          <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
            <span>Everything you need</span>
          </MaskedAnimation>
        }
        description={
          <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
            <span>
              {`${STATS.packages} installable packages. Pick one or take them all: the CLI resolves what each one needs.`}
            </span>
          </MaskedAnimation>
        }
        variant="grid"
        cols={4}
        items={FEATURES}
      />

      <MaskedSection id="catalog" title="The catalog" contained={false}>
        <Block>
          <CatalogGrid>
            {CATALOG.map((entry, i) => (
              <MaskedAnimation key={entry.id} variant="revealGlideUp" trigger="scroll" once delay={(i % 2) * 0.08}>
                <CatalogCard>
                  <CatalogHead>
                    <CatalogName>{entry.title}</CatalogName>
                    {entry.variants ? <Badge>{entry.variants} variants</Badge> : null}
                  </CatalogHead>
                  <TileText>{entry.summary}</TileText>
                  <Highlights>
                    {entry.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </Highlights>
                  <CodeBlock title="Usage" code={entry.snippet} />
                  <InstallLine>npx masked-components {entry.id}</InstallLine>
                </CatalogCard>
              </MaskedAnimation>
            ))}
          </CatalogGrid>
        </Block>
      </MaskedSection  >
    </>
  )
}
