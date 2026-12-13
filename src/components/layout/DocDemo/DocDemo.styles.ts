import styled, { css } from 'styled-components'

export const DemoStage = styled.div<{ $wide?: boolean }>`
  position: relative;
  width: 100%;
  padding: ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.secondaryColor};
  overflow: hidden;

  /* Palco largo: estoura o container do artigo para demos de layout
     (dashboard, shell, page-header). Centralizado via translate. */
  ${({ $wide }) =>
    $wide &&
    css`
      width: min(1200px, calc(100vw - 320px));
      margin-left: 50%;
      transform: translateX(-50%);
      padding: ${({ theme }) => theme.spacing.md};
    `}
`

export const DemoLabel = styled.span`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ theme }) => theme.fontSize.xs};
  text-transform: uppercase;
  letter-spacing: 0.08em;
`
