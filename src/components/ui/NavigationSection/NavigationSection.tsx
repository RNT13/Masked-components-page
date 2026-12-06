'use client'

import { useState } from 'react'
import { DemoCard } from '@/components/layout/DemoCard/DemoCard'
import { DemoStack, InfoNote, PreviewRow } from '@/components/layout/DemoCard/DemoCard.styles'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedAccordion } from '@/components/ui/MaskedAccordion/MaskedAccordion'
import { MaskedBreadcrumb } from '@/components/ui/MaskedBreadcrumb/MaskedBreadcrumb'
import { MaskedPagination } from '@/components/ui/MaskedPagination/MaskedPagination'
import { MaskedStepper } from '@/components/ui/MaskedStepper/MaskedStepper'
import { MaskedButton } from '@/components/ui/MaskedButton/MaskedButton'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation/index'

const accordionCode = `<MaskedAccordion
  items={[
    { id: 'install', title: 'How do I install?', content: 'Run npx masked-components and pick what you need.' },
    { id: 'theme', title: 'How do theming work?', content: 'Wrap the app in MaskedThemeProvider and pick a palette.' },
    { id: 'a11y', title: 'Is it accessible?', content: 'Yes — WAI-ARIA patterns, roving tabindex and focus management.' }
  ]}
  defaultValue={['install']}
/>

{/* multiple + collapsible */}
<MaskedAccordion items={items} multiple />

{/* boxed variant */}
<MaskedAccordion variant="boxed" items={items} />`

const breadcrumbCode = `<MaskedBreadcrumb
  items={[
    { label: 'Home', href: '#' },
    { label: 'Docs', href: '#' },
    { label: 'Components', href: '#' },
    { label: 'Breadcrumb' }
  ]}
/>

{/* compact: middle items collapse into "…" */}
<MaskedBreadcrumb variant="compact" items={items} />

{/* custom separator */}
<MaskedBreadcrumb separator="›" items={items} />`

const paginationCode = `const [page, setPage] = useState(1)

<MaskedPagination pageCount={10} page={page} onChange={setPage} />

{/* compact + edges variants */}
<MaskedPagination variant="compact" pageCount={10} page={page} onChange={setPage} />
<MaskedPagination variant="edges" pageCount={10} page={page} onChange={setPage} />

{/* real links via linkComponent (SEO-friendly) */}
<MaskedPagination pageCount={10} page={page} onChange={setPage} hrefBuilder={(p) => \`?page=\${p}\`} />`

const stepperCode = `const [step, setStep] = useState(1)

<MaskedStepper
  steps={[
    { label: 'Account', description: 'Create your login' },
    { label: 'Profile', description: 'Tell us about you' },
    { label: 'Done', description: 'Start building' }
  ]}
  current={step}
  onStepClick={setStep}
/>

{/* variants: vertical | dots | progress */}
<MaskedStepper variant="dots" steps={steps} current={step} />
<MaskedStepper variant="progress" steps={steps} current={step} />`

const ACCORDION_ITEMS = [
  { id: 'install', title: 'How do I install?', content: 'Run npx masked-components and pick what you need — the source lands in your project.' },
  { id: 'theme', title: 'How does theming work?', content: 'Wrap the app in the theme provider and switch palettes at runtime — every component follows.' },
  { id: 'a11y', title: 'Is it accessible?', content: 'Yes — WAI-ARIA patterns, roving tabindex, focus management and reduced-motion support.' }
]

const CRUMBS = [
  { label: 'Home', href: '#' },
  { label: 'Docs', href: '#' },
  { label: 'Components', href: '#' },
  { label: 'Breadcrumb' }
]

const STEPS = [
  { label: 'Account', description: 'Create your login' },
  { label: 'Profile', description: 'Tell us about you' },
  { label: 'Done', description: 'Start building' }
]

export function NavigationSection() {
  const [page, setPage] = useState(1)
  const [step, setStep] = useState(1)

  return (
    <MaskedSection
      title={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
          <span>Navigation</span>
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
          <span>Components for navigation, progress and hierarchy.</span>
        </MaskedAnimation>
      }
    >
      <DemoStack>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" delay={0.3}>
          <InfoNote>
            Every demo below is a real controlled component. Accordion, Breadcrumb, Pagination and Stepper are fully interactive.
          </InfoNote>
        </MaskedAnimation>

        <DemoCard
          title="Accordion"
          description="Single or multiple open items, collapsible, three variants."
          code={accordionCode}
        >
          <PreviewRow>
            <MaskedAccordion items={ACCORDION_ITEMS} defaultValue={['install']} />
          </PreviewRow>
          <PreviewRow>
            <MaskedAccordion variant="boxed" items={ACCORDION_ITEMS} multiple />
          </PreviewRow>
        </DemoCard>

        <DemoCard
          title="Breadcrumb"
          description="Trails with collapse, custom separators and real links."
          code={breadcrumbCode}
        >
          <PreviewRow>
            <MaskedBreadcrumb items={CRUMBS} />
          </PreviewRow>
          <PreviewRow>
            <MaskedBreadcrumb variant="compact" separator="›" items={CRUMBS} />
          </PreviewRow>
        </DemoCard>

        <DemoCard
          title="Pagination"
          description="Controlled pages, three layouts, optional real links for SEO."
          code={paginationCode}
        >
          <PreviewRow>
            <MaskedPagination pageCount={10} page={page} onChange={setPage} />
          </PreviewRow>
          <PreviewRow>
            <MaskedPagination variant="compact" pageCount={10} page={page} onChange={setPage} />
            <MaskedPagination variant="edges" pageCount={10} page={page} onChange={setPage} />
          </PreviewRow>
        </DemoCard>

        <DemoCard
          title="Stepper"
          description="Horizontal, vertical, dots and progress — clickable completed steps."
          code={stepperCode}
        >
          <PreviewRow>
            <MaskedStepper steps={STEPS} current={step} onStepClick={setStep} />
          </PreviewRow>
          <PreviewRow>
            <MaskedStepper variant="dots" steps={STEPS} current={step} />
            <MaskedStepper variant="progress" steps={STEPS} current={step} />
          </PreviewRow>
          <PreviewRow>
            <MaskedButton variant="ghost" size="sm" onClick={() => setStep((s) => Math.max(0, s - 1))}>
              Back
            </MaskedButton>
            <MaskedButton variant="default" size="sm" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
              Next step
            </MaskedButton>
          </PreviewRow>
        </DemoCard>
      </DemoStack>
    </MaskedSection>
  )
}

export default NavigationSection
