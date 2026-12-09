'use client'

import styled from 'styled-components'
import { media } from '@/styles/MaskedThemes/MaskedThemes'

export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  color: inherit;
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
  font-size: ${({ theme }) => theme.fontSize.md};
  letter-spacing: -0.01em;
  text-decoration: none;
  white-space: nowrap;
`

export const BrandMark = styled.span`
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.accentGradient};
  color: ${({ theme }) => theme.colors.basePureWhite.base};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
`

export const VersionBadge = styled.span`
  padding: 0 ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.full};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize['2xs']};
  line-height: 1.25rem;

  ${media.tablet} {
    display: none;
  }
`
