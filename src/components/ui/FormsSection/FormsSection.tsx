'use client'

import { useState } from 'react'
import { DemoCard } from '@/components/layout/DemoCard/DemoCard'
import { DemoStack, InfoNote, PreviewRow } from '@/components/layout/DemoCard/DemoCard.styles'
import { MaskedCombobox } from '@/components/ui/MaskedCombobox/MaskedCombobox'
import { MaskedDatePicker } from '@/components/ui/MaskedDatePicker/MaskedDatePicker'
import { MaskedOtpInput } from '@/components/ui/MaskedOtpInput/MaskedOtpInput'
import { MaskedSection } from '@/components/ui/MaskedSection/MaskedSection'
import { MaskedSelect } from '@/components/ui/MaskedSelect/MaskedSelect'
import { MaskedSlider } from '@/components/ui/MaskedSlider/MaskedSlider'
import { MaskedAnimation } from '@/styles/MaskedAnimations/MaskedAnimation'

const selectCode = `const [framework, setFramework] = useState('')

<MaskedSelect
  label="Framework"
  placeholder="Pick one..."
  options={[
    { value: 'next', label: 'Next.js' },
    { value: 'vite', label: 'Vite' },
    { value: 'remix', label: 'Remix' },
    { value: 'astro', label: 'Astro', disabled: true }
  ]}
  value={framework}
  onChange={setFramework}
/>`

const comboboxCode = `const [country, setCountry] = useState('')

<MaskedCombobox
  label="Country"
  placeholder="Search countries..."
  clearable
  emptyMessage="No country found"
  options={[
    { value: 'br', label: 'Brazil', keywords: ['brasil'] },
    { value: 'us', label: 'United States', keywords: ['usa', 'america'] },
    { value: 'pt', label: 'Portugal' },
    { value: 'jp', label: 'Japan', keywords: ['nippon'] }
  ]}
  value={country}
  onChange={setCountry}
/>`

const datePickerCode = `const [date, setDate] = useState<string | null>(null)

<MaskedDatePicker
  label="Start date"
  value={date}
  onChange={setDate}
  weekStart={1}
  clearable
/>

{/* Inline variant renders the calendar directly */}
<MaskedDatePicker
  variant="inline"
  value={date}
  onChange={setDate}
  weekStart={1}
/>`

const inlineCode = `const [date, setDate] = useState<string | null>(null)

<MaskedDatePicker
  variant="inline"
  value={date}
  onChange={setDate}
  weekStart={1}
/>`

const otpCode = `const [code, setCode] = useState('')

<MaskedOtpInput
  length={6}
  value={code}
  onChange={setCode}
  onComplete={(v) => console.log('complete:', v)}
/>

{/* PIN mode hides the characters */}
<MaskedOtpInput length={4} masked />`

const sliderCode = `const [volume, setVolume] = useState(40)

<MaskedSlider
  label="Volume"
  showValue
  formatValue={(v) => \`\${v}%\`}
  value={volume}
  onChange={setVolume}
/>

<MaskedSlider
  variant="steps"
  label="Rating"
  min={0}
  max={10}
  step={1}
  showValue
/>`

const FRAMEWORKS = [
  { value: 'next', label: 'Next.js' },
  { value: 'vite', label: 'Vite' },
  { value: 'remix', label: 'Remix' },
  { value: 'astro', label: 'Astro', disabled: true }
]

const COUNTRIES = [
  { value: 'br', label: 'Brazil', keywords: ['brasil'] },
  { value: 'us', label: 'United States', keywords: ['usa', 'america'] },
  { value: 'pt', label: 'Portugal' },
  { value: 'jp', label: 'Japan', keywords: ['nippon'] },
  { value: 'de', label: 'Germany', keywords: ['deutschland'] }
]

export default function FormsSection() {
  const [framework, setFramework] = useState('')
  const [country, setCountry] = useState('')
  const [code, setCode] = useState('')
  const [volume, setVolume] = useState(40)
  const [date, setDate] = useState<string | null>(null)
  const [inlineDate, setInlineDate] = useState<string | null>(null)

  return (
    <MaskedSection
      id="forms"
      title={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.1}>
          Forms
        </MaskedAnimation>
      }
      description={
        <MaskedAnimation inline variant="revealGlideRight" trigger="always" delay={0.2}>
          Advanced form controls — select, combobox, date picker, OTP and slider. All keyboard-navigable and form-ready.
        </MaskedAnimation>
      }
    >
      <DemoStack>
        <MaskedAnimation variant="revealGlideRight" trigger="scroll" delay={0.3}>
          <InfoNote>
            Native-feel dropdown with keyboard navigation, disabled options and token overrides.
          </InfoNote>
        </MaskedAnimation>
        <DemoCard
          title="Select"
          description="Native-feel dropdown with keyboard navigation, disabled options and token overrides."
          code={selectCode}
        >
          <PreviewRow>
            <MaskedSelect
              label="Framework"
              placeholder="Pick one..."
              options={FRAMEWORKS}
              value={framework}
              onChange={setFramework}
            />
          </PreviewRow>
        </DemoCard>

        <DemoCard
          title="Combobox"
          description="Searchable select with keyword matching, clear button and empty state."
          code={comboboxCode}
        >
          <PreviewRow>
            <MaskedCombobox
              label="Country"
              placeholder="Search countries..."
              clearable
              emptyMessage="No country found"
              options={COUNTRIES}
              value={country}
              onChange={setCountry}
            />
          </PreviewRow>
        </DemoCard>


        <DemoCard title="DatePicker" description="Popover calendar with min/max, disabled dates and locale-aware week start." code={datePickerCode}>
          <PreviewRow>
            <MaskedDatePicker label="Start date" value={date} onChange={setDate} weekStart={1} clearable />
          </PreviewRow>
        </DemoCard>

        <DemoCard title="DatePicker — inline" description="Always-open calendar for embedding in forms and sidebars." code={inlineCode}>
          <PreviewRow>
            <MaskedDatePicker variant="inline" value={inlineDate} onChange={setInlineDate} weekStart={1} />
          </PreviewRow>
        </DemoCard>

        <DemoCard
          title="OtpInput"
          description="One-time-code cells with auto-advance, paste support, numeric-only and masked PIN modes."
          code={otpCode}
        >
          <PreviewRow>
            <MaskedOtpInput
              length={6}
              value={code}
              onChange={setCode}
              onComplete={(v) => console.log('complete:', v)}
            />
          </PreviewRow>
          <PreviewRow>
            <MaskedOtpInput length={4} masked />
          </PreviewRow>
        </DemoCard>

        <DemoCard
          title="Slider"
          description="Range input with filled/steps variants, formatted output and full keyboard support."
          code={sliderCode}
        >
          <PreviewRow>
            <MaskedSlider
              label="Volume"
              showValue
              formatValue={(v) => `${v}%`}
              value={volume}
              onChange={setVolume}
            />
          </PreviewRow>
          <PreviewRow>
            <MaskedSlider
              variant="steps"
              label="Rating"
              min={0}
              max={10}
              step={1}
              showValue
            />
          </PreviewRow>
        </DemoCard>
      </DemoStack>
    </MaskedSection>
  )
}

