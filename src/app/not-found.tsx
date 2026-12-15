'use client'

import styled from 'styled-components'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'

const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  text-align: center;
  padding: 20px;

  h1 {
    font-size: 4rem;
    color: ${({ theme }) => theme.colors.accentColor};
    margin-bottom: 20px;
  }

  h2 {
    font-size: 2rem;
    color: ${({ theme }) => theme.colors.textColor};
    margin-bottom: 20px;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted ?? theme.colors.textColor};
    margin-bottom: 30px;
    max-width: 500px;
  }
`

export default function NotFound() {
  return (
    <NotFoundContainer>
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist or was moved.</p>
      <MaskedButton variant="default" href="/">
        Back to home
      </MaskedButton>
    </NotFoundContainer>
  )
}
