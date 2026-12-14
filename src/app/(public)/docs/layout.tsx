import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { DocsLayoutClient } from './DocsLayoutClient'

export const metadata: Metadata = {
  title: {
    default: 'Docs — Masked Components',
    template: '%s — Masked Components'
  },
  description:
    'Documentation for the Masked Components ecosystem — installation, theming, components, hooks, utilities and CLI reference.'
}

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsLayoutClient>{children}</DocsLayoutClient>
}
