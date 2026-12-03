import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { media } from '@/styles/MaskedThemes/MaskedThemes'
import { styled } from 'styled-components'

export const HomeContainer = styled.div``

/* ritmo vertical de seção: 64px desktop / 48px mobile — gap responsivo
   fica no styled wrapper porque a prop gap do MaskedStack não é responsiva */
export const HomeContent = styled(MaskedStack)`
  width: 100%;
  min-height: 100vh;
  gap: 64px;
  padding-bottom: 64px;

  ${media.tablet} {
    gap: 48px;
    padding-bottom: 48px;
  }
`
