'use client'

import styled, { keyframes } from 'styled-components'
import { MaskedHeader } from '@/components/ui/MaskedHeader/MaskedHeader'

const linkReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const AnimatedHeader = styled(MaskedHeader)`
  nav li {
    opacity: 0;
    animation: ${linkReveal} 0.35s ease-out forwards;
  }

  nav li:nth-child(1) {
    animation-delay: 0.25s;
  }
  nav li:nth-child(2) {
    animation-delay: 0.32s;
  }
  nav li:nth-child(3) {
    animation-delay: 0.39s;
  }
  nav li:nth-child(4) {
    animation-delay: 0.46s;
  }
  nav li:nth-child(n + 5) {
    animation-delay: 0.53s;
  }

  @media (prefers-reduced-motion: reduce) {
    nav li {
      opacity: 1;
      animation: none;
    }
  }
`
