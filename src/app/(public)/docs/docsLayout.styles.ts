import styled from 'styled-components'
import { media } from '@/styles/MaskedThemes/MaskedThemes'

export const DocsShell = styled.div`
  padding-block: ${({ theme }) => theme.spacing['2xl']};
`

export const MobileMenuBar = styled.div`
  display: none;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  ${media.tablet} {
    display: block;
  }
`
