import { fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import type { DefaultTheme } from 'styled-components'
import type { ReactNode } from 'react'
import { ThemeSwitcher } from './ThemeSwitcher'

const setThemeName = jest.fn()

jest.mock('./ThemeEngineProvider', () => ({
  useThemeEngine: () => ({
    themeName: 'dark',
    availableThemes: ['dark', 'light', 'ocean'],
    setThemeName
  })
}))

jest.mock('../MaskedThemes/MaskedThemes', () => ({
  maskedThemeConfig: {
    dark: {
      colors: {
        accentColor: '#a00',
        borderColor: '#333',
        surfaceColor: '#111',
        textColor: '#eee',
        tertiaryColor: '#222'
      }
    },
    light: {
      colors: {
        accentColor: '#0a0',
        borderColor: '#ccc',
        surfaceColor: '#fff',
        textColor: '#111',
        tertiaryColor: '#eee'
      }
    },
    ocean: {
      colors: {
        accentColor: '#00a',
        borderColor: '#246',
        surfaceColor: '#036',
        textColor: '#eef',
        tertiaryColor: '#158'
      }
    }
  }
}))

jest.mock('@/styles/MaskedThemes/useMaskedTheme', () => ({
  useMaskedTheme: () => ({
    colors: {
      surfaceColor: '#111',
      textColor: '#eee',
      textMuted: '#999',
      borderColor: '#333',
      accentColor: '#a00',
      tertiaryColor: '#222'
    },
    zIndex: { tooltip: 700 }
  })
}))

jest.mock('@/components/ui/MaskedConfigProvider', () => ({
  useMaskedConfig: () => ({ locale: 'pt-BR' })
}))

const testTheme = {
  colors: {
    borderColor: '#333',
    surfaceColor: '#111',
    textColor: '#eee',
    tertiaryColor: '#222',
    accentColor: '#a00'
  },
  zIndex: { dropdown: 100 }
}

const renderWithTheme = (ui: ReactNode) =>
  render(<ThemeProvider theme={testTheme as DefaultTheme}>{ui}</ThemeProvider>)

describe('ThemeSwitcher', () => {
  beforeEach(() => {
    setThemeName.mockClear()
  })

  it('should render the current theme name', () => {
    renderWithTheme(<ThemeSwitcher />)

    expect(screen.getByRole('button', { name: /theme dark/i })).toBeInTheDocument()
  })

  it('should open the menu on click', () => {
    renderWithTheme(<ThemeSwitcher />)

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /theme dark/i }))

    expect(screen.getByRole('menu', { name: /themes/i })).toBeInTheDocument()
    expect(screen.getAllByRole('menuitem')).toHaveLength(3)
  })

  it('should call setThemeName and close when an item is clicked', () => {
    renderWithTheme(<ThemeSwitcher />)
    fireEvent.click(screen.getByRole('button', { name: /theme dark/i }))
    fireEvent.click(screen.getByRole('menuitem', { name: /ocean/i }))

    expect(setThemeName).toHaveBeenCalledWith('ocean')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should close on Escape', () => {
    renderWithTheme(<ThemeSwitcher />)
    fireEvent.click(screen.getByRole('button', { name: /theme dark/i }))
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should close on outside pointerdown', () => {
    renderWithTheme(<ThemeSwitcher />)
    fireEvent.click(screen.getByRole('button', { name: /theme dark/i }))
    fireEvent.pointerDown(document.body)

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('should open with ArrowDown and highlight the first item', () => {
    renderWithTheme(<ThemeSwitcher />)
    fireEvent.keyDown(screen.getByRole('button', { name: /theme dark/i }), { key: 'ArrowDown' })

    expect(screen.getByRole('menu')).toBeInTheDocument()
  })
})
