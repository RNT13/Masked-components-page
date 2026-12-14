import { renderWithProviders } from '@/tests/renderWithProviders'
import { screen } from '@testing-library/react'
import { DocDemo } from '../DocDemo'

describe('DocDemo', () => {
  it('renders children inside the stage', () => {
    renderWithProviders(
      <DocDemo>
        <button>Demo content</button>
      </DocDemo>
    )
    expect(screen.getByRole('button', { name: 'Demo content' })).toBeInTheDocument()
  })

  it('accepts the wide variant without breaking', () => {
    renderWithProviders(
      <DocDemo wide>
        <div>Wide demo</div>
      </DocDemo>
    )
    expect(screen.getByText('Wide demo')).toBeInTheDocument()
  })
})
