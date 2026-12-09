import styled from 'styled-components'
import { media } from '@/styles/MaskedThemes/MaskedThemes'

export const EcoGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: ${({ theme }) => theme.spacing['3xl']};

  ${media.tablet} {
    grid-template-columns: 1fr;
  }
`

export const NodeKind = styled.span`
  color: ${({ theme }) => theme.colors.accentColor};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize['2xs']};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  letter-spacing: 0.1em;
  text-transform: uppercase;
`

export const RootTitle = styled.strong`
  color: ${({ theme }) => theme.colors.textColor};
  font-size: ${({ theme }) => theme.fontSize.xl};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
`

export const RootCode = styled.code`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.sm};
`

export const NodeText = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.sm};
  line-height: ${({ theme }) => theme.lineHeight.relaxed};
`
