'use client'

import type { ReactNode } from 'react'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'
import {
  ArticleBody,
  CalloutText,
  Description,
  DocSubBlock,
  DocSubTitle,
  Title
} from './Doc.styles'
import { MaskedAnimation } from '@/styles/MaskedAnimations'

export function DocArticle({ children }: { children: ReactNode }) {
  return (
    <MaskedDiv as="article" fullWidth style={{ maxWidth: '46rem' }}>
      <MaskedStack gap="2xl" fullWidth>
        {children}
      </MaskedStack>
    </MaskedDiv>
  )
}

export function DocHeader({ title, description }: { title: string; description?: string }) {
  return (
    <MaskedStack gap="sm" fullWidth>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
        <Title>{title}</Title>
      </MaskedAnimation>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
        {description && <Description>{description}</Description>}
      </MaskedAnimation>
    </MaskedStack>
  )
}

export function DocSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MaskedSection variant="plain" title={title} paddingY="md" contained={false}>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
        <ArticleBody>{children}</ArticleBody>
      </MaskedAnimation>
    </MaskedSection>
  )
}

export function DocSub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <DocSubBlock>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
        <DocSubTitle>{title}</DocSubTitle>
      </MaskedAnimation>
      <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
        {children}
      </MaskedAnimation>
    </DocSubBlock>
  )
}

export function DocCallout({ children }: { children: ReactNode }) {
  return (
    <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
      <MaskedDiv variant="outlined" colorTheme="primary" padding="md" fullWidth>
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
        <MaskedAnimation trigger='scroll' variant='revealFadeInRight'>
          <MaskedButton variant="ghost" size="sm" href={prev.href} leftIcon={<RiArrowLeftLine />}>
            {prev.label}
          </MaskedButton>
        </MaskedAnimation>
      ) : (
        <span />
      )}
      {next ? (
        <MaskedAnimation trigger='scroll' variant='revealFadeInLeft'>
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
