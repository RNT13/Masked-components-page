import styled from 'styled-components'
import { media } from '@/styles/MaskedThemes/MaskedThemes'

export const Eyebrow = styled.span`
  color: ${({ theme }) => theme.colors.accentColor};
  font-family: var(--mono-font, monospace);
  font-size: ${({ theme }) => theme.fontSize.xs};
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  letter-spacing: 0.14em;
  text-transform: uppercase;
`

export const HeroTitle = styled.h1`
  color: ${({ theme }) => theme.colors.textColor};
  font-size: clamp(2.5rem, 5vw, 3.75rem);
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  letter-spacing: -0.03em;
  line-height: 1.05;
`

export const HeroSubtitle = styled.p`
  max-width: 34rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.lg};
  line-height: ${({ theme }) => theme.lineHeight.relaxed};
`

export const InstallCommand = styled.button<{ $copied: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme, $copied }) => ($copied ? theme.colors.accentColor : theme.colors.borderColor)};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.secondaryColor};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.sm};
  cursor: pointer;
  transition: border-color ${({ theme }) => theme.transition.fast};

  code {
    color: ${({ theme }) => theme.colors.textColor};
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.accentColor};
  }
`

export const ProofItem = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize.sm};
`

/* Composição visual — posicionamento é responsabilidade do site, não da lib */
export const Showcase = styled.div`
  position: relative;
  min-height: 26rem;

  ${media.tablet} {
    min-height: auto;
    display: grid;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`

export const ShowcaseGlow = styled.div`
  position: absolute;
  inset: 10% 5%;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accentColor};
  opacity: 0.14;
  filter: blur(80px);
  pointer-events: none;

  ${media.tablet} {
    display: none;
  }
`

export const ShowcaseMain = styled.div`
  position: relative;
  width: min(22rem, 85%);
  margin-left: auto;
  z-index: 1;

  ${media.tablet} {
    width: 100%;
    margin: 0;
  }
`

export const ShowcaseForm = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;
  width: min(20rem, 70%);
  z-index: 2;

  ${media.tablet} {
    position: static;
    width: 100%;
  }
`
