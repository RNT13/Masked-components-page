'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { COMPONENT_PREVIEWS } from '@/components/layout/data/componentPreviews'
import { COMPONENT_GUIDES } from '@/components/layout/data/docsNav'
import {
  CATEGORY_LABELS,
  getRegistryItem,
  REGISTRY,
  type RegistryItem
} from '@/components/layout/data/registry'
import { RequireLink } from './componentDoc.styles'
import {
  DocArticle,
  DocCallout,
  DocHeader,
  DocPrevNext,
  DocSection
} from '@/components/layout/Doc/Doc'
import { DocParagraph } from '@/components/layout/Doc/Doc.styles'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedEmptyState } from '@/components/ui/MaskedEmptyState/MaskedEmptyState'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'

export function ComponentDoc({ item }: { item: RegistryItem }) {
  const Preview = COMPONENT_PREVIEWS[item.id]
  const guideHref = COMPONENT_GUIDES[item.id]

  const related = (item.requires ?? [])
    .map((id) => getRegistryItem(id))
    .filter((dep): dep is RegistryItem => Boolean(dep))

  // prev/next apenas entre páginas de componentes, na ordem do registry
  const siblings = REGISTRY
  const index = siblings.findIndex((i) => i.id === item.id)
  const prevItem = index > 0 ? siblings[index - 1] : undefined
  const nextItem = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : undefined

  return (
    <DocArticle>
      <DocHeader title={item.label} description={`${item.id} — ${item.description}`} />

      <MaskedStack direction="row" gap="sm" wrap>
        <MaskedBadge variant="soft">{CATEGORY_LABELS[item.category]}</MaskedBadge>
        {item.preset && <MaskedBadge variant="outline">preset</MaskedBadge>}
      </MaskedStack>

      <DocSection title="Install">
        <CodeBlock title="bash" code={`npx masked-components ${item.id}`} />
      </DocSection>

      <DocSection title="Preview">
        <MaskedDiv variant="outlined" padding="xl" fullWidth>
          {Preview ? (
            <Preview />
          ) : (
            <MaskedEmptyState
              variant="compact"
              title="Live preview coming soon"
              description="This entry is installable today — the interactive preview is being added."
            />
          )}
        </MaskedDiv>
      </DocSection>

      {item.preset && related.length > 0 && (
        <DocSection title="Installs">
          <DocParagraph>This preset installs the following entries:</DocParagraph>
          <MaskedStack direction="row" gap="sm" wrap>
            {related.map((dep) => (
              <RequireLink key={dep.id} href={`/docs/components/${dep.id}`}>
                {dep.id}
              </RequireLink>
            ))}
          </MaskedStack>
        </DocSection>
      )}

      {!item.preset && related.length > 0 && (
        <DocSection title="Dependencies">
          <DocParagraph>The CLI resolves these automatically:</DocParagraph>
          <MaskedStack direction="row" gap="sm" wrap>
            {related.map((dep) => (
              <RequireLink key={dep.id} href={`/docs/components/${dep.id}`}>
                {dep.id}
              </RequireLink>
            ))}
          </MaskedStack>
        </DocSection>
      )}

      {guideHref && (
        <DocCallout>
          This entry has a dedicated guide —{' '}
          <a href={guideHref}>read the full {item.label} guide</a>.
        </DocCallout>
      )}

      <MaskedStack direction="row" gap="md">
        <MaskedButton variant="outline" href="/components">
          Back to catalog
        </MaskedButton>
        {guideHref && (
          <MaskedButton variant="ghost" href={guideHref}>
            Read the guide
          </MaskedButton>
        )}
      </MaskedStack>

      <DocPrevNext
        prev={
          prevItem
            ? { label: prevItem.label, href: `/docs/components/${prevItem.id}` }
            : undefined
        }
        next={
          nextItem
            ? { label: nextItem.label, href: `/docs/components/${nextItem.id}` }
            : undefined
        }
      />
    </DocArticle>
  )
}
