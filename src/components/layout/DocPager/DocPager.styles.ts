import styled from 'styled-components'

export const PagerLink = styled.a<{ $align?: 'left' | 'right' }>`
  display: grid;
  gap: ${({ theme }) => theme.spacing['2xs']};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.md};
  text-decoration: none;
  text-align: ${({ $align }) => ($align === 'right' ? 'right' : 'left')};
  transition: border-color ${({ theme }) => theme.transition.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentColor};
  }
`

export const PagerLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize['2xs']};
`

export const PagerTitle = styled.span`
  color: ${({ theme }) => theme.colors.textColor};
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
`
