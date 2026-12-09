'use client'

import {
  FaAccessibleIcon,
  FaCubes,
  FaLayerGroup,
  FaPalette,
  FaPuzzlePiece,
  FaTerminal,
  FaWrench
} from 'react-icons/fa'
import { FaCode } from 'react-icons/fa6'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'
import { MaskedFeatures } from '../MaskedFeatures/MaskedFeatures'

const ITEMS = [
  {
    icon: <FaCode />,
    title: 'Own your components',
    description:
      'The CLI copies readable TypeScript source into your repo. Edit anything — nothing hides inside node_modules.',
  },
  {
    icon: <FaPalette />,
    title: 'Theme engine',
    description:
      '17 ready-made themes, runtime switching, colorTheme registry and --mc-* tokens on every component.'
  },
  {
    icon: <FaCubes />,
    title: 'Flexible by design',
    description:
      'Variants, appearances and polymorphic `as` give per-instance control without forking the code.'
  },
  {
    icon: <FaLayerGroup />,
    title: 'Presets',
    description:
      'masked-layout, masked-page, masked-marketing, masked-app and masked-forms install curated sets at once.'
  },
  {
    icon: <FaTerminal />,
    title: 'Interactive CLI',
    description:
      'Dependency resolution, --dry-run, --list, --force and safe re-installs that preserve your edits.'
  },
  {
    icon: <FaPuzzlePiece />,
    title: 'Hooks & primitives',
    description:
      'Portal, focus-trap, scroll-lock, observers, debounce, clipboard — the same internals the components use.'
  },
  {
    icon: <FaWrench />,
    title: 'Pure utilities',
    description:
      'SSR-safe helpers for currency, dates, durations, names, colors and errors — zero dependencies.'
  },
  {
    icon: <FaAccessibleIcon />,
    title: 'Accessible by default',
    description:
      'WAI-ARIA patterns, keyboard navigation, focus management and WCAG AA contrast guards tested in CI.'
  }
]

export default function ValuePropsSection() {
  return (
    <MaskedAnimation
      variant="revealFadeInUp"
      trigger="scroll"
      once
      stagger={0.08}
      staggerSelector="ul > li"
      delay={0.25}
    >
      <MaskedFeatures
        id="why"
        title={
          <MaskedAnimation inline variant="revealFadeInLeft" trigger="scroll" once delay={0.1}>
            Why Masked Components
          </MaskedAnimation>
        }
        description={
          <MaskedAnimation inline variant="revealFadeInLeft" trigger="scroll" once delay={0.2}>
            Not a dependency — an ecosystem you install once and own.
          </MaskedAnimation>
        }
        variant="grid"
        cols={4}
        items={ITEMS}
      />
    </MaskedAnimation>
  )
}
