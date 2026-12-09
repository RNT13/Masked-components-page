'use client'

import { FaCode, FaCubes, FaPalette, FaTerminal } from 'react-icons/fa6'
import { MaskedFeatures } from '@/components/ui/MaskedFeatures/MaskedFeatures'

const ITEMS = [
  {
    icon: <FaCode />,
    title: 'Own your components',
    description: 'The CLI copies readable source into your repo. Edit anything — nothing hides inside node_modules.'
  },
  {
    icon: <FaPalette />,
    title: 'Built with consistency',
    description: 'Shared tokens, colorTheme and a runtime theme engine keep every component on the same system.'
  },
  {
    icon: <FaCubes />,
    title: 'Flexible by design',
    description: 'Variants, appearances and --mc-* CSS tokens give you per-instance control without forks.'
  },
  {
    icon: <FaTerminal />,
    title: 'Developer friendly',
    description: 'Interactive CLI, dependency resolution, dry-run and safe re-installs that preserve your edits.'
  }
]

export default function ValuePropsSection() {
  return (
    <MaskedFeatures
      id="why"
      title="Why Masked Components"
      description="Not a dependency — an ecosystem you install once and own."
      variant="grid"
      cols={4}
      items={ITEMS}
    />
  )
}
