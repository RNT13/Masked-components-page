'use client'

import { FaTerminal, FaFolderOpen, FaPenToSquare } from 'react-icons/fa6'

import { STATS } from '@/components/layout/data/catalog'
import { MaskedFeatures } from '@/components/ui/MaskedFeatures/MaskedFeatures'
import { MaskedStats } from '@/components/ui/MaskedStats/MaskedStats'

const STEPS = [
  {
    icon: <FaTerminal />,
    title: 'Pick packages',
    description: 'Run npx masked-components and choose what to install. Each package is independent — the CLI resolves internal dependencies for you.'
  },
  {
    icon: <FaFolderOpen />,
    title: 'Source lands in your repo',
    description: 'Readable TypeScript is copied into your components folder, with imports rewritten to your path alias. Nothing hides inside node_modules.'
  },
  {
    icon: <FaPenToSquare />,
    title: 'Make it yours',
    description: 'Edit styles, tokens and behavior freely. Re-running the CLI never overwrites your changes unless you pass --force.'
  }
]

const STATS_ITEMS = [
  { value: STATS.packages, label: 'installable packages' },
  { value: STATS.components, label: 'component families' },
  { value: STATS.buttonVariants + STATS.inputVariants + STATS.cardVariants, label: 'total variants' },
  { value: STATS.animations, label: 'animations' },
  { value: STATS.themes, label: 'themes' }
]

export default function AboutSection() {
  return (
    <>
      <MaskedFeatures
        id="about"
        title="How it works"
        description="Masked Components is not a dependency — it is source code you install once and own forever."
        variant="grid"
        cols={3}
        items={STEPS}
      />
      <MaskedStats variant="row" items={STATS_ITEMS} />
    </>
  )
}
