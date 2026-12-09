import { renderWithProviders } from '@/tests/renderWithProviders'
import { screen } from '@testing-library/react'
import { SiteHeader } from './SiteHeader'

jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  usePathname: () => '/',
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn() }),
  useSelectedLayoutSegment: () => '',
  useSelectedLayoutSegments: () => []
}))

jest.mock('@/styles/MaskedAnimations/provider/AnimationProvider', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  AnimationProvider: ({ children }: any) => children
}))

describe('SiteHeader', () => {
  it('should render the brand', () => {
    renderWithProviders(<SiteHeader />)

    expect(screen.getAllByText('Masked Components').length).toBeGreaterThan(0)
  })

  it('should render the navigation links', () => {
    renderWithProviders(<SiteHeader />)

    expect(screen.getAllByRole('link', { name: /overview/i }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /docs/i }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /components/i }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /playground/i }).length).toBeGreaterThan(0)
  })

  it('should mark the current page link as active', () => {
    renderWithProviders(<SiteHeader />)

    const overview = screen.getAllByRole('link', { name: /overview/i })[0]
    expect(overview).toHaveAttribute('aria-current', 'page')
  })

  it('should render the install copy buttons', () => {
    renderWithProviders(<SiteHeader />)

    expect(screen.getAllByRole('button', { name: /install/i }).length).toBeGreaterThan(0)
  })

  it('should render the GitHub link', () => {
    renderWithProviders(<SiteHeader />)

    expect(screen.getAllByRole('link', { name: /github/i }).length).toBeGreaterThan(0)
  })

  it('should render the search field', () => {
    renderWithProviders(<SiteHeader />)

    expect(screen.getAllByPlaceholderText(/search components/i).length).toBeGreaterThan(0)
  })

  it('should render the theme switcher', () => {
    renderWithProviders(<SiteHeader />)

    expect(screen.getAllByRole('button', { name: /theme default/i }).length).toBeGreaterThan(0)
  })
})
