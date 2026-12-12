'use client'

import styled from 'styled-components'

export const CatalogCard = styled.a`
  display: block;
  text-decoration: none;
  color: inherit;
  border-radius: ${({ theme }) => theme.radius.lg};
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentColor};
    outline-offset: 2px;
  }
`

export const CatalogTitle = styled.strong`
  color: ${({ theme }) => theme.colors.textColor};
  font-size: ${({ theme }) => theme.fontSize.md};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
`

export const CatalogId = styled.code`
  color: ${({ theme }) => theme.colors.accentColor};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize.xs};
`

export const CatalogDescription = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.sm};
  line-height: ${({ theme }) => theme.lineHeight.relaxed};
`
