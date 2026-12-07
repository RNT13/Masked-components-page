'use client'

import { useState } from 'react'
import { SiGithub, SiReact, SiStyledcomponents, SiTypescript, SiVite } from 'react-icons/si'
import { DemoCard } from '@/components/layout/DemoCard/DemoCard'
import { DemoStack, InfoNote } from '@/components/layout/DemoCard/DemoCard.styles'
import { MaskedFAQ } from '@/components/ui/MaskedFAQ/MaskedFAQ'
import { MaskedLogoCloud } from '@/components/ui/MaskedLogoCloud/MaskedLogoCloud'
import { MaskedNewsletter } from '@/components/ui/MaskedNewsletter/MaskedNewsletter'
import { MaskedPricing } from '@/components/ui/MaskedPricing/MaskedPricing'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedTestimonials } from '@/components/ui/MaskedTestimonials/MaskedTestimonials'
import { toast } from '@/components/ui/MaskedToaster/toast'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation/index'

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: { monthly: '$0', yearly: '$0' },
    description: 'For side projects',
    features: ['All components', 'MIT license', 'Community support'],
    cta: { label: 'Get started', href: '#install' }
  },
  {
    id: 'pro',
    name: 'Pro',
    price: { monthly: '$12', yearly: '$9' },
    period: '/mo',
    description: 'For professionals',
    features: ['Everything in Free', 'Priority support', 'Private registry'],
    badge: 'Most popular',
    cta: { label: 'Go Pro', href: '#install' }
  },
  {
    id: 'team',
    name: 'Team',
    price: { monthly: '$49', yearly: '$39' },
    period: '/mo',
    description: 'For teams',
    features: ['Everything in Pro', 'Design tokens audit', 'SSO'],
    cta: { label: 'Contact sales', href: '#install' }
  }
]

const TESTIMONIALS = [
  {
    quote: 'Copy-paste components that actually respect my theme. The token system is the best part.',
    author: 'Ana Souza',
    role: 'Frontend Engineer'
  },
  {
    quote: 'Replaced three UI libraries with masked-components. Bundle went down, a11y went up.',
    author: 'Carlos Lima',
    role: 'Tech Lead'
  },
  {
    quote: 'The CLI installs only what I need, with tests included. It feels like my own design system.',
    author: 'Marina Alves',
    role: 'Product Designer'
  }
]

const FAQ_ITEMS = [
  {
    question: 'Is it a dependency?',
    answer: 'No. The CLI copies the source into your project — you own the code and can change anything.'
  },
  {
    question: 'Does it work without a theme provider?',
    answer: 'Yes. Every component has fallbacks; the provider only unlocks theming and tokens.'
  },
  {
    question: 'React only?',
    answer: 'The templates target React + styled-components. Other frameworks are on the roadmap.'
  }
]

const LOGOS = [
  <SiReact key="react" size={32} aria-label="React" />,
  <SiTypescript key="ts" size={32} aria-label="TypeScript" />,
  <SiStyledcomponents key="sc" size={32} aria-label="styled-components" />,
  <SiVite key="vite" size={32} aria-label="Vite" />,
  <SiGithub key="gh" size={32} aria-label="GitHub" />
]

const pricingCode = `<MaskedPricing
  plans={plans}
  highlight="pro"
  yearlyBadge="-25%"
  title="Pricing"
/>`

const testimonialsCode = `<MaskedTestimonials
  variant="carousel"
  items={testimonials}
  title="Testimonials"
/>`

const faqCode = `<MaskedFAQ
  variant="boxed"
  items={faqItems}
  multiple={false}
  title="FAQ"
/>`

const logoCloudCode = `<MaskedLogoCloud
  variant="marquee"
  logos={logos}
  speed={20}
/>`

const newsletterCode = `<MaskedNewsletter
  variant="card"
  title="Stay in the loop"
  onSubmit={async (email) => subscribe(email)}
/>`

export function MarketingSection() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <MaskedSection
      id="marketing"
      title={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
          Marketing
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
          Full-page building blocks: pricing, testimonials, FAQ, logo clouds and newsletter — each one is a complete section with its own header.
        </MaskedAnimation>
      }
    >
      <DemoStack>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" delay={0.3}>
          <InfoNote>
            This section showcases ready-to-use marketing components for pricing, testimonials, FAQs, logo clouds, and newsletters. Each component provides a complete, customizable section for your website.
          </InfoNote>
        </MaskedAnimation>

        <DemoCard
          title="Pricing"
          description="Plan cards with a monthly/yearly billing toggle, highlight and badges. Renders its own section."
          code={pricingCode}
          stacked
        >
          <MaskedPricing
            plans={PLANS}
            billing={billing}
            onBillingChange={setBilling}
            highlight="pro"
            yearlyBadge="-25%"
          />
        </DemoCard>

        <DemoCard
          title="Testimonials"
          description="Grid, carousel or spotlight layouts for social proof."
          code={testimonialsCode}
          stacked
        >
          <MaskedTestimonials variant="grid" items={TESTIMONIALS} />
        </DemoCard>

        <DemoCard
          title="FAQ"
          description="Accessible accordion-style FAQ in list, two-columns or boxed layouts."
          code={faqCode}
          stacked
        >
          <MaskedFAQ variant="boxed" items={FAQ_ITEMS} multiple={false} />
        </DemoCard>

        <DemoCard
          title="LogoCloud"
          description="Row, grid or marquee of logos — marquee animates continuously."
          code={logoCloudCode}
          stacked
        >
          <MaskedLogoCloud variant="marquee" logos={LOGOS} speed={20} />
        </DemoCard>

        <DemoCard
          title="Newsletter"
          description="Standalone subscribe block with validation, success and error states."
          code={newsletterCode}
          stacked
        >
          <MaskedNewsletter
            variant="card"
            title="Stay in the loop"
            description="Get release notes and new components in your inbox."
            onSubmit={async (email) => {
              toast.success(`Subscribed: ${email}`)
            }}
          />
        </DemoCard>
      </DemoStack>
    </MaskedSection>
  )
}

export default MarketingSection
