import { continuousAnimations } from '@/styles/MaskedAnimations/animations/continuousAnimations'
import { styled } from 'styled-components'

export const ButtonDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  button {
    ${continuousAnimations.continuousGlowDiagonal}
  }
`

export const FooterCommand = styled.code`
  font-family: monospace;
  font-size: ${({ theme }) => theme.fontSize.sm};
  color: ${({ theme }) => theme.colors.accentColor ?? theme.colors.textColor};
  background: ${({ theme }) => theme.colors.primaryColor ?? 'transparent'};
  border: 1px solid ${({ theme }) => theme.colors.borderColor ?? 'transparent'};
  border-radius: ${({ theme }) => theme.radius?.md ?? '8px'};
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
`
