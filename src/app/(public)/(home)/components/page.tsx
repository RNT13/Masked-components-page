'use client'

import { CopyButton } from '@/components/layout/CopyButton/CopyButton'
import { CATEGORY_LABELS, REGISTRY } from '@/components/layout/data/registry'
import { MaskedBadge } from '@/components/ui/MaskedBadge/MaskedBadge'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedEmptyState } from '@/components/ui/MaskedEmptyState/MaskedEmptyState'
import { MaskedGrid } from '@/components/ui/MaskedGrid/MaskedGrid'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { CatalogCard, CatalogDescription, CatalogId, CatalogTitle } from './catalogStyles'

export default function ComponentsCatalog() {
  return (
    <MaskedSection
      id="catalog"
      title="Components"
      description={`${REGISTRY.length} registry entries — every one installable with a single command.`}
      paddingY="4xl"
    >
      <MaskedInput
        variant="search"
        placeholder="Search components…"
        aria-label="Search components"
        data={REGISTRY}
        searchFields={['id', 'label', 'description']}
        filterField="category"
        filterLabels={CATEGORY_LABELS}
        filterGroupLabel="Category"
        sortOptions={[
          { key: 'label_asc', label: 'A–Z', field: 'label', direction: 'asc', type: 'string' },
          { key: 'label_desc', label: 'Z–A', field: 'label', direction: 'desc', type: 'string' },
          { key: 'id_asc', label: 'ID', field: 'id', direction: 'asc', type: 'string' }
        ]}
        sortGroupLabel="Sort by"
        resultCountFormatter={({ resultCount, total, activeFilterCount }) =>
          `${resultCount} of ${total} components` +
          (activeFilterCount > 0 ? ` · ${activeFilterCount} active filter${activeFilterCount > 1 ? 's' : ''}` : '')
        }
      >
        {(state) => (
          <MaskedStack gap="xl" fullWidth style={{ marginTop: 'var(--mc-space-lg, 1.5rem)' }}>
            {state.resultCount === 0 ? (
              <MaskedEmptyState
                variant="search"
                title="No components found"
                description={
                  state.search
                    ? `Nothing matches "${state.search}". Try a different term or clear the filters.`
                    : 'No components match the active filters.'
                }
                action={
                  <MaskedButton variant="outline" size="sm" onClick={state.clearFilters}>
                    Clear filters
                  </MaskedButton>
                }
              />
            ) : (
              <MaskedGrid cols={3} gap="lg">
                {state.filteredData.map((item) => (
                  <CatalogCard key={item.id} href={`/docs/components/${item.id}`}>
                    <MaskedDiv variant="outlined" padding="lg" fullWidth style={{ height: '100%' }}>
                      <MaskedStack gap="sm">
                        <MaskedStack direction="row" gap="sm" align="center">
                          <MaskedBadge variant="soft">{CATEGORY_LABELS[item.category]}</MaskedBadge>
                          {item.preset && <MaskedBadge variant="outline">preset</MaskedBadge>}
                        </MaskedStack>
                        <CatalogTitle>{item.label}</CatalogTitle>
                        <CatalogId>{item.id}</CatalogId>
                        <CatalogDescription>{item.description}</CatalogDescription>
                        <CopyButton text={`npx masked-components ${item.id}`} label="Copy install" />
                      </MaskedStack>
                    </MaskedDiv>
                  </CatalogCard>
                ))}
              </MaskedGrid>
            )}
          </MaskedStack>
        )}
      </MaskedInput>
    </MaskedSection>
  )
}
