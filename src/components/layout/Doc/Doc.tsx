'use client'

import type { ReactNode } from 'react'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedDiv } from '@/components/ui/MaskedDiv/MaskedDiv'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedStack } from '@/components/ui/MaskedStack/MaskedStack'
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'
import { ArticleBody, CalloutText, Description, Title } from './Doc.styles'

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
      <Title>{title}</Title>
      {description && <Description>{description}</Description>}
    </MaskedStack>
  )
}

export function DocSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MaskedSection variant="plain" title={title} paddingY="md" contained={false}>
      <ArticleBody>{children}</ArticleBody>
    </MaskedSection>
  )
}

export function DocSub({ title, children }: { title: string; children: ReactNode }) {
  return (
    <MaskedStack gap="xs" fullWidth>
      <strong>{title}</strong>
      {children}
    </MaskedStack>
  )
}

export function DocCallout({ children }: { children: ReactNode }) {
  return (
    <MaskedDiv variant="outlined" colorTheme="accent" padding="md" fullWidth>
      <CalloutText>{children}</CalloutText>
    </MaskedDiv>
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
        <MaskedButton variant="ghost" size="sm" href={prev.href} leftIcon={<RiArrowLeftLine />}>
          {prev.label}
        </MaskedButton>
      ) : (
        <span />
      )}
      {next ? (
        <MaskedButton variant="ghost" size="sm" href={next.href} leftIcon={<RiArrowRightLine />}>
          {next.label}
        </MaskedButton>
      ) : (
        <span />
      )}
    </MaskedDiv>
  )
}
