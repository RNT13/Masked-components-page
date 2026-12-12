'use client'

import styled from 'styled-components'

export const PageTitle = styled.h1<{ $size?: 'md' }>`
  color: ${({ theme }) => theme.colors.textColor};
  font-size: ${({ theme, $size }) => ($size === 'md' ? theme.fontSize.xl : theme.fontSize['3xl'])};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
`

export const PageDescription = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.md};
  line-height: ${({ theme }) => theme.lineHeight.relaxed};
  max-width: 60ch;
`

export const InstallRow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.surfaceColor};
  width: fit-content;

  code {
    font-family: var(--mono-font, monospace);
    font-size: ${({ theme }) => theme.fontSize.sm};
    color: ${({ theme }) => theme.colors.textColor};
  }
`

export const RequireLink = styled.a`
  color: ${({ theme }) => theme.colors.accentColor};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize.sm};
  text-decoration: none;
  padding: ${({ theme }) => theme.spacing['2xs']} ${({ theme }) => theme.spacing.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.sm};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentColor};
  }
`
