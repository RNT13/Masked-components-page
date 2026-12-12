import styled from 'styled-components'
import { media } from '@/styles/MaskedThemes/MaskedThemes'

export const SidebarWrap = styled.div`
  position: sticky;
  top: calc(4rem + ${({ theme }) => theme.spacing.xl});
  align-self: start;
  width: 15rem;
  flex-shrink: 0;
  max-height: calc(100vh - 6rem);
  overflow-y: auto;

  ${media.tablet} {
    display: none;
  }
`

export const GroupTitle = styled.p`
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSize['2xs']};
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`
