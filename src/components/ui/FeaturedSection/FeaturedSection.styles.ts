import styled from 'styled-components'

export const CardPreview = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  min-height: 9rem;
  padding: ${({ theme }) => theme.spacing.lg};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderColor};
`

export const CardKind = styled.span`
  color: ${({ theme }) => theme.colors.accentColor};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize['2xs']};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`

export const CardTitle = styled.strong`
  font-size: ${({ theme }) => theme.fontSize.md};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
`

export const CardLink = styled.a`
  color: ${({ theme }) => theme.colors.textColor};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.accentColor};
  }
`

export const CardText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.sm};
  line-height: ${({ theme }) => theme.lineHeight.relaxed};
`
