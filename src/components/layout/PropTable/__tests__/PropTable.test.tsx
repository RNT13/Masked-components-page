import { renderWithProviders } from '@/tests/renderWithProviders'
import { screen } from '@testing-library/react'
import { PropTable } from '../PropTable'

const PROPS = [
  { name: 'items', type: 'Item[]', required: true, description: 'List.' },
  { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Size.' }
]

describe('PropTable', () => {
  it('renders prop names and types', () => {
    renderWithProviders(<PropTable props={PROPS} />)
    expect(screen.getByText('items')).toBeInTheDocument()
    expect(screen.getByText('Item[]')).toBeInTheDocument()
  })

  it('marks required props', () => {
    renderWithProviders(<PropTable props={PROPS} />)
    expect(screen.getByText('Yes')).toBeInTheDocument()
  })

  it('shows defaults', () => {
    renderWithProviders(<PropTable props={PROPS} />)
    expect(screen.getByText("'md'")).toBeInTheDocument()
  })
})
