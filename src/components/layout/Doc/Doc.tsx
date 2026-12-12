'use client'

import type { ReactNode } from 'react'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'
import { ArticleBody, CalloutText, Description, Title } from './Doc.styles'
import { MaskedAnimation } from '@/styles/MaskedAnimations'

export function DocArticle({ children }: { children: ReactNode }) {
  return (
    <MaskedDiv as="article" fullWidth style={{ maxWidth: '46rem' }}>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
        <MaskedStack gap="2xl" fullWidth>
          {children}
        </MaskedStack>
      </MaskedAnimation>
    </MaskedDiv>
  )
}

export function DocHeader({ title, description }: { title: string; description?: string }) {
  return (
    <MaskedStack gap="sm" fullWidth>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
        <Title>{title}</Title>
      </MaskedAnimation>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
        {description && <Description>{description}</Description>}
      </MaskedAnimation>
    </MaskedStack>
  )
}

export function DocSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MaskedSection variant="plain" title={title} paddingY="md" contained={false}>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
        <ArticleBody>{children}</ArticleBody>
      </MaskedAnimation>
    </MaskedSection>
  )
}

export function DocSub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MaskedStack gap="xs" fullWidth>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
        <strong>{title}</strong>
      </MaskedAnimation>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
        {children}
      </MaskedAnimation>
    </MaskedStack>
  )
}

export function DocCallout({ children }: { children: ReactNode }) {
  return (
    <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children'>
      <MaskedDiv variant="outlined" colorTheme="accent" padding="md" fullWidth>
        <CalloutText>{children}</CalloutText>
      </MaskedDiv>
    </MaskedAnimation>
  )
}

export function DocPrevNext({
  prev,
  next
}: {
  prev?: { label: string; href: string }
  next?: { label: string; href: string }
}) {
  return (
    <MaskedDiv direction="row" justify="space-between" gap="md" padding="lg" fullWidth>
      {prev ? (
        <MaskedAnimation trigger='scroll' variant='revealFadeInRight' staggerTarget='children' >
          <MaskedButton variant="ghost" size="sm" href={prev.href} leftIcon={<RiArrowLeftLine />}>
            {prev.label}
          </MaskedButton>
        </MaskedAnimation>
      ) : (
        <span />
      )}
      {next ? (
        <MaskedAnimation trigger='scroll' variant='revealFadeInLeft' staggerTarget='children' >
          <MaskedButton variant="ghost" size="sm" href={next.href} rightIcon={<RiArrowRightLine />}>
            {next.label}
          </MaskedButton>
        </MaskedAnimation>
      ) : (
        <span />
      )}
    </MaskedDiv>
  )
}
