import styled from 'styled-components'
import { media } from '@/styles/MaskedThemes/MaskedThemes'

export const DocsShell = styled.div`
  padding-block: ${({ theme }) => theme.spacing['2xl']};
`

export const DocsBody = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing['3xl']};
  width: 100%;
`

export const DocsContent = styled.div`
  flex: 1;
  min-width: 0; /* impede o artigo de estourar a coluna ao lado da sidebar */
`

export const MobileMenuBar = styled.div`
  display: none;
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  ${media.tablet} {
    display: block;
  }
`
