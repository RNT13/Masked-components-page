'use client'

import { useRouter } from 'next/navigation'
import { useMemo, useRef, useState } from 'react'
import styled from 'styled-components'
import { MaskedInput } from '@/components/ui/MaskedInput/MaskedInput'
import {
  REGISTRY,
  CATEGORY_LABELS,
  type RegistryItem,
} from '@/components/layout/data/registry'

const FieldWrap = styled.div<{ $full?: boolean }>`
  position: relative;
  width: ${({ $full }) => ($full ? '100%' : '15rem')};
  max-width: 100%;

  & > div,
  & input {
    width: 100%;
  }
`

const ResultsList = styled.ul`
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing.xs});
  left: 0;
  right: 0;
  max-height: 20rem;
  overflow-y: auto;
  margin: 0;
  padding: ${({ theme }) => theme.spacing.xs};
  list-style: none;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.secondaryColor};
  box-shadow: ${({ theme }) => theme.boxShadow.lg()};
  z-index: ${({ theme }) => theme.zIndex.dropdown};
`

const ResultItem = styled.li`
  a {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    border-radius: ${({ theme }) => theme.radius.xs};
    color: ${({ theme }) => theme.colors.textColor};
    font-size: ${({ theme }) => theme.fontSize.sm};
    text-decoration: none;

    &:hover, &:focus-visible {
      background: ${({ theme }) => theme.colors.tertiaryColor};
    }

    small {
      color: ${({ theme }) => theme.colors.textMuted};
      font-size: ${({ theme }) => theme.fontSize.xs};
    }
  }
`

export function SiteSearchField({ fullWidth = false }: { fullWidth?: boolean }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  const data = useMemo(() => REGISTRY, [])

  return (
    <FieldWrap
      ref={wrapRef}
      $full={fullWidth}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false)
      }}
    >
      <MaskedInput
        variant="search"
        name="site-search"
        placeholder="Search components…"
        data={data}
        searchFields={['label', 'description', 'id']}
        showResultCount={false}
        onChange={() => setOpen(true)}
        onSearch={() => setOpen(true)}
      >
        {(state) =>
          open && state.isFiltering ? (
            <ResultsList role="listbox">
              {state.filteredData.slice(0, 8).map((entry: RegistryItem) => (
                <ResultItem key={entry.id}>
                  <a
                    href={`/components/${entry.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      router.push(`/components/${entry.id}`)
                    }}
                  >
                    {entry.label}
                    <small>
                      {CATEGORY_LABELS[entry.category]} — {entry.id}
                    </small>
                  </a>
                </ResultItem>
              ))}
            </ResultsList>
          ) : null
        }
      </MaskedInput>
    </FieldWrap>
  )
}
