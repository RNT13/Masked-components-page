'use client'

import styled from 'styled-components'
import { MaskedDropdownMenu } from '@/components/ui/MaskedDropdownMenu/MaskedDropdownMenu'
import { maskedThemeConfig } from '../MaskedThemes/MaskedThemes'
import { useThemeEngine } from './ThemeEngineProvider'

const Root = styled.div`
  display: inline-flex;
  width: fit-content;

  /* Neutraliza o chrome do MenuTrigger: o visual do split-button
     fica inteiro no TriggerVisual (que é conteúdo, não <button>). */
  > button {
    padding: 0;
    border: 0;
    background: transparent;
    border-radius: 999px;
    font: inherit;
    color: inherit;
    cursor: pointer;
  }
`

const TriggerVisual = styled.span`
  display: inline-flex;
  align-items: stretch;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors?.borderColor ?? 'transparent'};
  background: ${({ theme }) => theme.colors?.surfaceColor ?? 'transparent'};
  color: ${({ theme }) => theme.colors?.textColor ?? 'inherit'};
  overflow: hidden;
`

const MainPart = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  min-height: 36px;
  font-size: 14px;

  strong {
    text-transform: capitalize;
  }
`

const ChevronPart = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  min-height: 36px;
  border-left: 1px solid ${({ theme }) => theme.colors?.borderColor ?? 'transparent'};

  svg {
    transition: transform 0.2s ease;
  }

  button[aria-expanded='true'] & svg {
    transform: rotate(180deg);
  }

  &:hover {
    background: ${({ theme }) => theme.colors?.tertiaryColor ?? 'rgba(128,128,128,.15)'};
  }
`

const Dot = styled.span<{ $themeName?: string }>`
  width: 12px;
  height: 12px;
  flex: none;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(128, 128, 128, 0.4);
  background: ${({ $themeName, theme }) => {
    if (!$themeName) return theme.colors?.accentColor ?? '#888'
    const t = maskedThemeConfig[$themeName as keyof typeof maskedThemeConfig]
    return t?.colors.accentColor ?? '#888'
  }};
`

export type ThemeSwitcherProps = {
  label?: string
  className?: string
}

/**
 * Split button visual sobre MaskedDropdownMenu: o corpo mostra o tema
 * atual, a seta indica o estado, e o menu (WAI-ARIA menu/menuitem com
 * navegação por teclado) aplica o tema na hora.
 */
export function ThemeSwitcher({ label = 'Theme', className }: ThemeSwitcherProps) {
  const { themeName, availableThemes, setThemeName } = useThemeEngine()

  return (
    <Root className={className}>
      <MaskedDropdownMenu
        label="Themes"
        items={availableThemes.map((name) => ({
          id: name,
          label: name,
          icon: <Dot $themeName={name} aria-hidden />,
          onSelect: () => setThemeName(name)
        }))}
        trigger={
          <TriggerVisual>
            <MainPart>
              <Dot aria-hidden />
              <span>{label}</span>
              <strong>{themeName}</strong>
            </MainPart>
            <ChevronPart aria-hidden>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </ChevronPart>
          </TriggerVisual>
        }
      />
    </Root>
  )
}
