'use client'

import { CodeBlock } from '@/components/layout/CodeBlock/CodeBlock'
import { CopyButton } from '@/components/layout/CopyButton/CopyButton'
import { COMPONENT_PREVIEWS } from '@/components/layout/data/componentPreviews'
import {
  CATEGORY_LABELS,
  getRegistryItem,
  type RegistryItem
} from '@/components/layout/data/registry'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedBreadcrumb } from '@/components/ui/MaskedBreadcrumb/MaskedBreadcrumb'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedEmptyState } from '@/components/ui/MaskedEmptyState/MaskedEmptyState'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { InstallRow, PageDescription, PageTitle, RequireLink } from './detailStyles'

const DOCS_LINKS: Record<string, string> = {
  'masked-input': '/docs/input',
  'masked-sidebar': '/docs/sidebar'
}

export function ComponentDetail({ item }: { item: RegistryItem }) {
  const Preview = COMPONENT_PREVIEWS[item.id]
  const docsHref = DOCS_LINKS[item.id]

  const related = (item.requires ?? [])
    .map((id) => getRegistryItem(id))
    .filter(Boolean)

  return (
    <MaskedSection paddingY="4xl" contained={false}>
      <MaskedStack gap="2xl" fullWidth>
        <MaskedStack gap="md">
          <MaskedBreadcrumb
            items={[
              { label: 'Components', href: '/components' },
              { label: item.label }
            ]}
          />
          <MaskedStack direction="row" gap="sm" align="center">
            <MaskedBadge variant="soft">{CATEGORY_LABELS[item.category]}</MaskedBadge>
            {item.preset && <MaskedBadge variant="outline">preset</MaskedBadge>}
          </MaskedStack>
          <PageTitle>{item.label}</PageTitle>
          <PageDescription>{item.description}</PageDescription>
          <InstallRow>
            <code>npx masked-components {item.id}</code>
            <CopyButton text={`npx masked-components ${item.id}`} />
          </InstallRow>
        </MaskedStack>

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

        {item.preset && (
          <MaskedStack gap="md">
            <PageTitle as="h2" $size="md">Installs</PageTitle>
            <MaskedStack direction="row" gap="sm" wrap>
              {(item.requires ?? []).map((id) => (
                <RequireLink key={id} href={`/components/${id}`}>{id}</RequireLink>
              ))}
            </MaskedStack>
          </MaskedStack>
        )}

        {!item.preset && related.length > 0 && (
          <MaskedStack gap="md">
            <PageTitle as="h2" $size="md">Also installs</PageTitle>
            <PageDescription>
              The CLI resolves these dependencies automatically:
            </PageDescription>
            <MaskedStack direction="row" gap="sm" wrap>
              {related.map((dep) => (
                <RequireLink key={dep!.id} href={`/components/${dep!.id}`}>
                  {dep!.id}
                </RequireLink>
              ))}
            </MaskedStack>
          </MaskedStack>
        )}

        <MaskedStack gap="md">
          <PageTitle as="h2" $size="md">Usage</PageTitle>
          <CodeBlock
            title="bash"
            code={`npx masked-components ${item.id}`}
          />
        </MaskedStack>

        <MaskedStack direction="row" gap="md">
          <MaskedButton variant="outline" href="/components">
            Back to catalog
          </MaskedButton>
          {docsHref && (
            <MaskedButton variant="ghost" href={docsHref}>
              Read the guide
            </MaskedButton>
          )}
        </MaskedStack>
      </MaskedStack>
    </MaskedSection>
  )
}
