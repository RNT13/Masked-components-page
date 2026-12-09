import { renderWithProviders } from '@/tests/renderWithProviders'
import { screen } from '@testing-library/react'
import Header from './SiteHeader'

jest.mock('@/styles/MaskedAnimations/AnimationProvider', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  AnimationProvider: ({ children }: any) => children
}))

describe('Header', () => {
  it('should render the brand', () => {
    renderWithProviders(<Header />)

    expect(screen.getAllByText('Masked Components').length).toBeGreaterThan(0)
  })

  it('should render the install link', () => {
    renderWithProviders(<Header />)

    expect(screen.getAllByRole('link', { name: /install/i }).length).toBeGreaterThan(0)
  })

  it('should render the GitHub link', () => {
    renderWithProviders(<Header />)

    expect(screen.getAllByRole('link', { name: /github/i }).length).toBeGreaterThan(0)
  })

  it('should render the theme switcher', () => {
    renderWithProviders(<Header />)

    expect(screen.getAllByRole('button', { name: /theme default/i }).length).toBeGreaterThan(0)
  })
})
