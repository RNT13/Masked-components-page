'use client'

import styled, { createGlobalStyle } from 'styled-components'
import { maskedTheme, media } from './MaskedThemes/MaskedThemes'

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  * { margin: 0; padding: 0; }

  html { scroll-behavior: smooth; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }

  ${media.mobile} {
    html { font-size: 15px; }
  }

  body {
    background: ${({ theme }) => theme.colors.primaryColor ?? maskedTheme.colors.baseBlack.base};
    color: ${({ theme }) => theme.colors.textColor ?? maskedTheme.colors.baseBlue.light30};
    font-family: var(--primary-font, system-ui), system-ui, sans-serif;
    line-height: ${({ theme }) => theme.lineHeight.normal};
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    transition: background ${({ theme }) => theme.transition.default},
                color ${({ theme }) => theme.transition.default};
  }

  button, input, textarea, select { font-family: inherit; }

  ::selection {
    background: ${({ theme }) => theme.colors.accentColor};
    color: ${({ theme }) => theme.colors.primaryColor};
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentColor};
    outline-offset: 2px;
    border-radius: ${({ theme }) => theme.radius.xs};
  }

  code, pre, kbd, samp {
    font-family: var(--mono-font, ui-monospace, monospace);
  }

  kbd {
    display: inline-flex;
    align-items: center;
    padding: 0 ${({ theme }) => theme.spacing.sm};
    min-height: 1.375rem;
    border: 1px solid ${({ theme }) => theme.colors.borderColor};
    border-bottom-width: 2px;
    border-radius: ${({ theme }) => theme.radius.xs};
    background: ${({ theme }) => theme.colors.tertiaryColor};
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: ${({ theme }) => theme.fontSize.xs};
    line-height: 1;
  }

  ::-webkit-scrollbar { width: 10px; height: 10px; }
  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.borderColor};
    border-radius: ${({ theme }) => theme.radius.full};
    border: 2px solid ${({ theme }) => theme.colors.primaryColor};
  }
  ::-webkit-scrollbar-track { background: transparent; }

  .container {
    width: min(100% - 2rem, ${({ theme }) => theme.grid.maxWidth});
    margin-inline: auto;
  }
  .container-wide {
    width: min(100% - 2rem, ${({ theme }) => theme.grid.maxWidthXl});
    margin-inline: auto;
  }

  .svgGreen { color: ${({ theme }) => theme.colors.successColor}; font-size: ${maskedTheme.fontSize['2xl']}; }
  .svgBlue  { color: ${({ theme }) => theme.colors.accentColor};  font-size: ${maskedTheme.fontSize['2xl']}; }
`

/* ---------- overlays / utilitários legados ---------- */

export const OverlayBlur = styled.div`
  position: absolute;
  inset: 0;
  backdrop-filter: blur(5px);
  z-index: ${({ theme }) => theme.zIndex.dropdown};
`

export const OverlayDarck = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: ${({ theme }) => theme.zIndex.raised};
`

export const CloseButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  padding: 0;
  border: transparent;
  border-radius: 50%;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.textMuted ?? 'inherit'};
  cursor: pointer;

  svg { font-size: 24px; }
  &:hover { color: ${({ theme }) => theme.colors.textColor ?? 'inherit'}; }
`

/* ---------- tipografia compartilhada ---------- */

export const TitleH2 = styled.h2`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.textColor};

  svg { font-size: 35px; }

  ${media.mobile} {
    font-size: ${({ theme }) => theme.fontSize.xl};
    svg { font-size: 28px; }
  }
`

export const TitleH3 = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSize.lg};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.textColor};

  ${media.mobile} {
    font-size: ${({ theme }) => theme.fontSize.md};
  }
`

export const MinorTextH4 = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSize.sm};
  line-height: ${({ theme }) => theme.lineHeight.relaxed};
  color: ${({ theme }) => theme.colors.textMuted ?? theme.colors.textColor};
`

export const GradientTextH2 = styled.h2`
  font-size: ${({ theme }) => theme.fontSize['3xl']};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  letter-spacing: -0.02em;
  background: ${({ theme }) => theme.colors.accentGradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  ${media.mobile} {
    font-size: ${({ theme }) => theme.fontSize['2xl']};
  }
`

export const GradientSpan = styled.span`
  font-size: ${({ theme }) => theme.fontSize['2xl']};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  background: ${({ theme }) => theme.colors.accentGradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  ${media.mobile} {
    font-size: ${({ theme }) => theme.fontSize.xl};
  }
`

export const Line = styled.span.attrs({ 'aria-hidden': true })`
  width: 80px;
  height: 2px;
  margin: 0 2px;
  background: ${({ theme }) => theme.colors.borderColor};
`

export const Dot = styled.span.attrs({ 'aria-hidden': true })`
  width: 4px;
  height: 4px;
  margin: 0 2px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accentColor};
`
